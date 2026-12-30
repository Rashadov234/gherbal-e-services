import { Component, createRef } from 'react';
import { prefersReducedMotion } from '../../utils/motion.js';

const DURATION_MS = 520;
const DELAY_PER_ITEM_MS = 16;
const MAX_DELAYED_ITEMS = 14;
const OFFSCREEN_MARGIN_PX = 500; // items further away than this are not animated

const NEW_ITEM_KEYFRAMES = [
  { opacity: 0, transform: 'translateY(-30px) rotate(-4deg) scale(.9)' },
  { opacity: 1, transform: 'none' },
];

function isNearViewport({ top, bottom }) {
  return top < window.innerHeight + OFFSCREEN_MARGIN_PX && bottom > -OFFSCREEN_MARGIN_PX;
}

/**
 * Animates a list when its content changes: items that stay slide from their old place
 * to the new one, and new items drop in.
 *
 * Mark each item with a unique `data-slide-id`.
 *
 * Props:
 * - as: the HTML tag to render ('div' by default)
 * - trigger: the animation runs each time this value changes
 *
 * This is a class because it needs getSnapshotBeforeUpdate, which reads the old positions
 * just before React changes the page. Hooks have no equivalent.
 */
export default class SlideTransition extends Component {
  containerRef = createRef();
  runningAnimations = [];

  componentDidMount() {
    this.animateFrom(new Map());
  }

  getSnapshotBeforeUpdate(previousProps) {
    if (previousProps.trigger === this.props.trigger) return null;
    return new Map(
      this.getItems().map((item) => [item.dataset.slideId, item.getBoundingClientRect()]),
    );
  }

  componentDidUpdate(previousProps, previousState, oldPositions) {
    if (oldPositions) this.animateFrom(oldPositions);
  }

  componentWillUnmount() {
    this.cancelAnimations();
  }

  getItems() {
    return [...this.containerRef.current.querySelectorAll('[data-slide-id]')];
  }

  cancelAnimations() {
    this.runningAnimations.forEach((animation) => animation.cancel());
    this.runningAnimations = [];
  }

  animateFrom(oldPositions) {
    if (prefersReducedMotion) return;
    this.cancelAnimations(); // so that the new positions are measured at rest

    // Measure everything first, then animate.
    const items = this.getItems().map((element) => ({
      element,
      position: element.getBoundingClientRect(),
    }));

    items.forEach(({ element, position }, index) => {
      if (!isNearViewport(position)) return;

      const keyframes = this.getKeyframes(oldPositions.get(element.dataset.slideId), position);
      if (!keyframes) return;

      this.runningAnimations.push(
        element.animate(keyframes, {
          duration: DURATION_MS,
          easing: 'cubic-bezier(.22, .9, .3, 1)',
          delay: Math.min(index, MAX_DELAYED_ITEMS) * DELAY_PER_ITEM_MS,
          fill: 'backwards',
        }),
      );
    });
  }

  getKeyframes(oldPosition, newPosition) {
    if (!oldPosition) return NEW_ITEM_KEYFRAMES;

    const offsetX = oldPosition.left - newPosition.left;
    const offsetY = oldPosition.top - newPosition.top;
    const hasMoved = Math.abs(offsetX) + Math.abs(offsetY) > 1;
    if (!hasMoved) return null;

    return [{ transform: `translate(${offsetX}px, ${offsetY}px)` }, { transform: 'none' }];
  }

  render() {
    const { as: Tag = 'div', trigger, children, ...htmlProps } = this.props;
    return (
      <Tag ref={this.containerRef} {...htmlProps}>
        {children}
      </Tag>
    );
  }
}
