import administrations from './administrations.json';
import serviceRecords from './services.json';

export { administrations };

const administrationsById = new Map(administrations.map((item) => [item.id, item]));

export function getAdministration(id) {
  return administrationsById.get(id);
}

/** Every service, with its administration ids replaced by the full administration objects. */
export const services = serviceRecords.map(({ administrationIds, ...service }) => ({
  ...service,
  administrations: administrationIds.map(getAdministration),
}));
