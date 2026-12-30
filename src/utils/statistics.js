import { CHART_YEAR } from '../config.js';

/** The four numbers at the top of the page. */
export function getSummary(services) {
  const administrationIds = services.flatMap((service) =>
    service.administrations.map(({ id }) => id),
  );
  const launchDates = services.map((service) => service.launchDate).filter(Boolean);

  return {
    serviceCount: services.length,
    administrationCount: new Set(administrationIds).size,
    workingLinkCount: services.filter(
      ({ links, isLinkBroken }) => links.length > 0 && !isLinkBroken,
    ).length,
    latestLaunchDate: launchDates.sort().at(-1) ?? null,
  };
}

/** Administrations with their number of services, largest first. A joint service counts for each. */
export function countByAdministration(services) {
  const counts = new Map();
  services.forEach((service) => {
    service.administrations.forEach((administration) => {
      counts.set(administration, (counts.get(administration) ?? 0) + 1);
    });
  });

  return [...counts]
    .map(([administration, count]) => ({ administration, count }))
    .sort((a, b) => b.count - a.count);
}

/** Groups the services of the chart year into 12 months, and counts those left out. */
export function groupByMonth(services) {
  const months = Array.from({ length: 12 }, () => []);
  let undatedCount = 0;
  let outsideYearCount = 0;

  const newestFirst = [...services].sort((a, b) =>
    (b.launchDate ?? '').localeCompare(a.launchDate ?? ''),
  );

  newestFirst.forEach((service) => {
    if (!service.launchDate) {
      undatedCount += 1;
      return;
    }
    const [year, month] = service.launchDate.split('-').map(Number);
    if (year === CHART_YEAR) months[month - 1].push(service);
    else outsideYearCount += 1;
  });

  return { months, undatedCount, outsideYearCount };
}
