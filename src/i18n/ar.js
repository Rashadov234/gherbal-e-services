/** Interface texts in Arabic. Every key must exist in both en.js and ar.js. */
export default {
  // Header and shortcuts
  pageTitle: 'الخدمات الإلكترونية الحكومية في لبنان',
  totalServices: 'مجموع الخدمات',
  totalAdministrations: 'عدد الإدارات',
  servicesWithWorkingLink: 'خدمات لها رابط يعمل',
  mostRecentLaunch: 'أحدث خدمة أُطلقت',
  navAdministrations: 'الإدارات',
  navMonths: 'بحسب الشهر',
  navServices: 'كل الخدمات',
  otherLanguage: 'English',

  // Search and filter
  filtersTitle: 'بحث وتصفية',
  serviceCount: '{shown} من أصل {total} خدمة',
  searchButton: 'ابحث',
  searchPlaceholder: 'ابحث عن خدمة أو إدارة، مثلاً: ضريبة',
  trySuggestions: 'جرّب:',
  administration: 'الإدارة',
  allAdministrations: 'كل الإدارات',
  administrationsSelected: 'الإدارات المختارة: {count}',
  launchDate: 'تاريخ الإطلاق',
  fromDate: 'من تاريخ',
  toDate: 'إلى تاريخ',
  hasServiceLink: 'هل لها رابط خدمة؟',
  all: 'الكل',
  yes: 'نعم',
  no: 'كلا',
  searchFilter: 'بحث',
  removeFilter: 'إزالة الفلتر',
  clearAll: 'مسح كل الفلاتر',
  undatedHidden: 'الخدمات غير المؤرخة لا تظهر عند اختيار تاريخ.',

  // Services by administration
  administrationsTitle: 'الخدمات بحسب الإدارة',
  administrationsHelp: 'اضغط على إدارة لتصفية القائمة. الخدمة المشتركة تُحتسب لكل إدارة معنية.',

  // Services by month
  monthsTitle: 'الخدمات بحسب الشهر، {year}',
  monthsHelp: 'كل ورقة خدمة: اضغط عليها للانتقال إلى بطاقتها. الأزرق: الشهر الأعلى عدداً.',
  notInChart: 'غير مشمول في الرسم: {count} بلا تاريخ',
  outsideYear: '، {count} بتاريخ خارج {year}',

  // Service list
  servicesTitle: 'الخدمات',
  sortBy: 'ترتيب',
  sortNewest: 'الأحدث أولاً',
  sortOldest: 'الأقدم أولاً',
  sortService: 'الخدمة',
  exportCsv: 'تصدير CSV',
  noResults: 'لا توجد خدمات تطابق هذه الفلاتر. جرّب كلمة أخرى أو امسح الفلاتر.',
  noDate: 'NA',
  availableThrough: 'الخدمة متاحة عبر',
  notes: 'ملاحظات',
  goToService: 'انتقل إلى الخدمة',
  noServiceLink: 'لا رابط للخدمة',
  linkBroken: 'أُفيد بأن الرابط لا يعمل',
  newsSource: 'مصدر الخبر',

  searchSuggestions: ['eSIM', 'ضريبة', 'جواز سفر', 'إقامة', 'ترخيص', 'الضمان'],

  monthNames: [
    'كانون الثاني',
    'شباط',
    'آذار',
    'نيسان',
    'أيار',
    'حزيران',
    'تموز',
    'آب',
    'أيلول',
    'تشرين الأول',
    'تشرين الثاني',
    'كانون الأول',
  ],

  // Column titles of the exported CSV file
  csvHeaders: [
    'الإدارة',
    'الإدارة (بالإنكليزية)',
    'الخدمة',
    'الخدمة (بالإنكليزية)',
    'التاريخ',
    'رابط الخدمة',
    'مصدر الخبر',
    'ملاحظات',
    'ملاحظات (بالإنكليزية)',
  ],
};
