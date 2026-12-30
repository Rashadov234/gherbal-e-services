import { t } from '../i18n/index.js';

const FILE_NAME = 'gherbal-e-services.csv';
const BYTE_ORDER_MARK = '\uFEFF'; // lets Excel read the Arabic text correctly

function escapeCell(value) {
  let text = String(value);
  // Stops spreadsheet programs from running the text as a formula.
  if (/^[=+\-@]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

function formatLinks(links) {
  return links.map(({ url, label }) => (label ? `${label.ar} ${url}` : url));
}

function toRow(service) {
  const joinNames = (language) =>
    service.administrations.map(({ name }) => name[language]).join(' / ');
  const access = service.accessChannels ? [service.accessChannels.ar] : [];

  return [
    joinNames('ar'),
    joinNames('en'),
    service.name.ar,
    service.name.en,
    service.launchDate ?? t('noDate'),
    [...formatLinks(service.links), ...access].join('\n'),
    formatLinks(service.sources).join('\n'),
    service.notes?.ar ?? '',
    service.notes?.en ?? '',
  ];
}

/** Downloads the given services as a CSV file. */
export function exportServicesToCsv(services) {
  const rows = [t('csvHeaders'), ...services.map(toRow)];
  const csv = rows.map((row) => row.map(escapeCell).join(',')).join('\r\n');

  const file = new Blob([BYTE_ORDER_MARK + csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = FILE_NAME;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
