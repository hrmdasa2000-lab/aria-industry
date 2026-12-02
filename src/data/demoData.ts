import type {
  Conversation,
  DemoAccount,
  DepartmentAssistantConfig,
  DepartmentId,
  EmployeeRecord,
  NotificationItem,
  SampleDocument,
} from '../types';

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    id: 'acc-admin',
    role: 'admin',
    email: 'admin@ariaindustry.com',
    password: 'AriaAdmin!2026',
    name: { en: 'Kaveh Farhadi', fa: 'کاوه فرهادی' },
    title: { en: 'Chief Systems Administrator', fa: 'مدیر ارشد سیستم‌ها و فناوری' },
    department: 'it',
    avatarInitials: 'KF',
    accentColor: '#2563eb',
  },
  {
    id: 'acc-manager',
    role: 'manager',
    email: 'manager@ariaindustry.com',
    password: 'AriaMgr!2026',
    name: { en: 'Sara Bahrami', fa: 'سارا بهرامی' },
    title: { en: 'Sales & Marketing Manager', fa: 'مدیر دپارتمان فروش و بازاریابی' },
    department: 'sales',
    avatarInitials: 'SB',
    accentColor: '#7c3aed',
  },
  {
    id: 'acc-employee',
    role: 'employee',
    email: 'employee@ariaindustry.com',
    password: 'AriaEmp!2026',
    name: { en: 'Amirhossein Karimi', fa: 'امیرحسین کریمی' },
    title: { en: 'Technical Support Specialist', fa: 'کارشناس پشتیبانی فنی' },
    department: 'tech_support',
    avatarInitials: 'AK',
    accentColor: '#0d9488',
  },
];

export const INITIAL_EMPLOYEES: EmployeeRecord[] = [
  {
    id: 'emp-01',
    name: { en: 'Kaveh Farhadi', fa: 'کاوه فرهادی' },
    email: 'admin@ariaindustry.com',
    department: 'it',
    role: 'admin',
    title: { en: 'Chief Systems Administrator', fa: 'مدیر ارشد سیستم‌ها و فناوری' },
    status: 'active',
    lastActive: { en: '2 mins ago', fa: '۲ دقیقه پیش' },
    aiRequests: 412,
    joinedDate: '2021-03-15',
    location: { en: 'Tehran HQ · Floor 4', fa: 'دفتر مرکزی تهران · طبقه ۴' },
  },
  {
    id: 'emp-02',
    name: { en: 'Sara Bahrami', fa: 'سارا بهرامی' },
    email: 'manager@ariaindustry.com',
    department: 'sales',
    role: 'manager',
    title: { en: 'Sales & Marketing Manager', fa: 'مدیر فروش و بازاریابی' },
    status: 'active',
    lastActive: { en: '8 mins ago', fa: '۸ دقیقه پیش' },
    aiRequests: 368,
    joinedDate: '2022-01-10',
    location: { en: 'Tehran HQ · Floor 3', fa: 'دفتر مرکزی تهران · طبقه ۳' },
  },
  {
    id: 'emp-03',
    name: { en: 'Amirhossein Karimi', fa: 'امیرحسین کریمی' },
    email: 'employee@ariaindustry.com',
    department: 'tech_support',
    role: 'employee',
    title: { en: 'Technical Support Specialist', fa: 'کارشناس پشتیبانی فنی' },
    status: 'active',
    lastActive: { en: '14 mins ago', fa: '۱۴ دقیقه پیش' },
    aiRequests: 194,
    joinedDate: '2023-06-04',
    location: { en: 'Industrial Plant · Unit B', fa: 'کارخانه صنعتی · واحد B' },
  },
  {
    id: 'emp-04',
    name: { en: 'Mehrdad Rahimi', fa: 'مهرداد رحیمی' },
    email: 'm.rahimi@ariaindustry.com',
    department: 'management',
    role: 'manager',
    title: { en: 'Chief Operations Director', fa: 'مدیر عملیات و برنامه‌ریزی' },
    status: 'active',
    lastActive: { en: '25 mins ago', fa: '۲۵ دقیقه پیش' },
    aiRequests: 285,
    joinedDate: '2019-09-01',
    location: { en: 'Tehran HQ · Floor 5', fa: 'دفتر مرکزی تهران · طبقه ۵' },
  },
  {
    id: 'emp-05',
    name: { en: 'Niloofar Tavakoli', fa: 'نیلوفر توکلی' },
    email: 'n.tavakoli@ariaindustry.com',
    department: 'hr',
    role: 'manager',
    title: { en: 'HR & Talent Lead', fa: 'سرپرست منابع انسانی' },
    status: 'active',
    lastActive: { en: '1 hour ago', fa: '۱ ساعت پیش' },
    aiRequests: 334,
    joinedDate: '2021-11-18',
    location: { en: 'Tehran HQ · Floor 2', fa: 'دفتر مرکزی تهران · طبقه ۲' },
  },
  {
    id: 'emp-06',
    name: { en: 'Reza Mohammadi', fa: 'رضا محمدی' },
    email: 'r.mohammadi@ariaindustry.com',
    department: 'finance',
    role: 'manager',
    title: { en: 'Senior Financial Controller', fa: 'کنترلر ارشد مالی' },
    status: 'active',
    lastActive: { en: '35 mins ago', fa: '۳۵ دقیقه پیش' },
    aiRequests: 298,
    joinedDate: '2020-05-12',
    location: { en: 'Tehran HQ · Floor 2', fa: 'دفتر مرکزی تهران · طبقه ۲' },
  },
  {
    id: 'emp-07',
    name: { en: 'Hamed Alizadeh', fa: 'حامد علیزاده' },
    email: 'h.alizadeh@ariaindustry.com',
    department: 'warehouse',
    role: 'manager',
    title: { en: 'Warehouse & Logistics Supervisor', fa: 'سرپرست انبار و لجستیک' },
    status: 'active',
    lastActive: { en: '42 mins ago', fa: '۴۲ دقیقه پیش' },
    aiRequests: 221,
    joinedDate: '2020-08-22',
    location: { en: 'Central Depot · Gate 2', fa: 'انبار مرکزی · درب ۲' },
  },
  {
    id: 'emp-08',
    name: { en: 'Parisa Sadeghi', fa: 'پریسا صادقی' },
    email: 'p.sadeghi@ariaindustry.com',
    department: 'procurement',
    role: 'manager',
    title: { en: 'Procurement & Vendor Manager', fa: 'مدیر تدارکات و تامین‌کنندگان' },
    status: 'active',
    lastActive: { en: '50 mins ago', fa: '۵۰ دقیقه پیش' },
    aiRequests: 256,
    joinedDate: '2022-04-03',
    location: { en: 'Tehran HQ · Floor 1', fa: 'دفتر مرکزی تهران · طبقه ۱' },
  },
  {
    id: 'emp-09',
    name: { en: 'Sina Moradi', fa: 'سینا مرادی' },
    email: 's.moradi@ariaindustry.com',
    department: 'sales',
    role: 'employee',
    title: { en: 'B2B Account Executive', fa: 'کارشناس فروش سازمانی B2B' },
    status: 'active',
    lastActive: { en: '2 hours ago', fa: '۲ ساعت پیش' },
    aiRequests: 179,
    joinedDate: '2023-02-14',
    location: { en: 'Tehran HQ · Floor 3', fa: 'دفتر مرکزی تهران · طبقه ۳' },
  },
  {
    id: 'emp-10',
    name: { en: 'Maryam Hosseini', fa: 'مریم حسینی' },
    email: 'm.hosseini@ariaindustry.com',
    department: 'hr',
    role: 'employee',
    title: { en: 'Onboarding & Payroll Officer', fa: 'کارشناس جذب و حقوق دستمزد' },
    status: 'active',
    lastActive: { en: '3 hours ago', fa: '۳ ساعت پیش' },
    aiRequests: 147,
    joinedDate: '2024-01-08',
    location: { en: 'Tehran HQ · Floor 2', fa: 'دفتر مرکزی تهران · طبقه ۲' },
  },
  {
    id: 'emp-11',
    name: { en: 'Babak Jafari', fa: 'بابک جعفری' },
    email: 'b.jafari@ariaindustry.com',
    department: 'it',
    role: 'employee',
    title: { en: 'Network & Helpdesk Engineer', fa: 'مهندس شبکه و پشتیبانی IT' },
    status: 'active',
    lastActive: { en: '19 mins ago', fa: '۱۹ دقیقه پیش' },
    aiRequests: 263,
    joinedDate: '2022-09-19',
    location: { en: 'Tehran HQ · Floor 4', fa: 'دفتر مرکزی تهران · طبقه ۴' },
  },
  {
    id: 'emp-12',
    name: { en: 'Fatemeh Rostami', fa: 'فاطمه رستمی' },
    email: 'f.rostami@ariaindustry.com',
    department: 'finance',
    role: 'employee',
    title: { en: 'Accounts Payable Analyst', fa: 'کارشناس حسابرسی اسناد پرداختنی' },
    status: 'active',
    lastActive: { en: '4 hours ago', fa: '۴ ساعت پیش' },
    aiRequests: 132,
    joinedDate: '2023-10-11',
    location: { en: 'Tehran HQ · Floor 2', fa: 'دفتر مرکزی تهران · طبقه ۲' },
  },
  {
    id: 'emp-13',
    name: { en: 'Omid Eskandari', fa: 'امید اسکندری' },
    email: 'o.eskandari@ariaindustry.com',
    department: 'warehouse',
    role: 'employee',
    title: { en: 'Inventory Control Coordinator', fa: 'مسئول کنترل موجودی انبار' },
    status: 'active',
    lastActive: { en: 'Yesterday', fa: 'دیروز' },
    aiRequests: 98,
    joinedDate: '2024-03-20',
    location: { en: 'Central Depot · Bay 4', fa: 'انبار مرکزی · سوله ۴' },
  },
  {
    id: 'emp-14',
    name: { en: 'Elnaz Ghasemi', fa: 'الناز قاسمی' },
    email: 'e.ghasemi@ariaindustry.com',
    department: 'procurement',
    role: 'employee',
    title: { en: 'Purchasing Specialist', fa: 'کارشناس خرید تجهیزات صنعتی' },
    status: 'active',
    lastActive: { en: '5 hours ago', fa: '۵ ساعت پیش' },
    aiRequests: 158,
    joinedDate: '2023-07-29',
    location: { en: 'Tehran HQ · Floor 1', fa: 'دفتر مرکزی تهران · طبقه ۱' },
  },
  {
    id: 'emp-15',
    name: { en: 'Dariush Ahmadi', fa: 'داریوش احمدی' },
    email: 'd.ahmadi@ariaindustry.com',
    department: 'tech_support',
    role: 'employee',
    title: { en: 'Field Calibration Technician', fa: 'تکنسین کالیبراسیون میدانی' },
    status: 'inactive',
    lastActive: { en: '6 days ago', fa: '۶ روز پیش' },
    aiRequests: 44,
    joinedDate: '2022-02-01',
    location: { en: 'Isfahan Regional Hub', fa: 'شعبه منطقه‌ای اصفهان' },
  },
  {
    id: 'emp-16',
    name: { en: 'Shirin Kazemi', fa: 'شیرین کاظمی' },
    email: 'sh.kazemi@ariaindustry.com',
    department: 'sales',
    role: 'employee',
    title: { en: 'Industrial Key Account Rep', fa: 'کارشناس مشتریان کلیدی صنعتی' },
    status: 'active',
    lastActive: { en: '1 hour ago', fa: '۱ ساعت پیش' },
    aiRequests: 205,
    joinedDate: '2023-04-17',
    location: { en: 'Tehran HQ · Floor 3', fa: 'دفتر مرکزی تهران · طبقه ۳' },
  },
];

export const DEPARTMENT_ASSISTANTS: DepartmentAssistantConfig[] = [
  {
    id: 'hr',
    department: 'hr',
    accent: '#7c3aed',
    name: { en: 'HR Assistant', fa: 'دستیار منابع انسانی' },
    shortRole: { en: 'People, Leave & Policies', fa: 'امور پرسنلی، مرخصی و آیین‌نامه‌ها' },
    description: {
      en: 'Guides employees and managers through annual leave rules, attendance schedules, recruitment workflows, and onboarding checklists.',
      fa: 'راهنمای کارکنان و مدیران در قوانین مرخصی سالانه، حضور و غیاب، فرآیندهای استخدام و چک‌لیست‌های آنبوردینگ.',
    },
    capabilities: {
      en: [
        'Annual & medical leave balance rules',
        'Attendance & shift scheduling policies',
        'Recruitment & interview rubric templates',
        '30-60-90 day employee onboarding steps',
      ],
      fa: [
        'توضیح قوانین مرخصی استحقاقی و استعلاجی',
        'ضوابط حضور و غیاب و شیفت‌های کارخانه',
        'الگوهای جذب، مصاحبه و ارزیابی داوطلبان',
        'برنامه ۳۰-۶۰-۹۰ روزه ورود پرسنل جدید',
      ],
    },
    suggestedQuestions: {
      en: [
        'How many annual leave days do full-time staff receive?',
        'What is the onboarding checklist for a new plant engineer?',
        'How are late arrivals or shift swaps recorded?',
      ],
      fa: [
        'سقف مرخصی استحقاقی سالانه پرسنل تمام‌وقت چقدر است؟',
        'مراحل آنبوردینگ یک مهندس جدید در کارخانه چیست؟',
        'تغییر شیفت یا تاخیر ورود چگونه ثبت می‌شود؟',
      ],
    },
    exampleConversation: {
      user: {
        en: 'Can unused annual leave days carry over into the next year?',
        fa: 'آیا روزهای مرخصی استفاده‌نشده به سال بعد منتقل می‌شود؟',
      },
      assistant: {
        en: 'Per the ARIA INDUSTRY Annual Leave Policy (Section 2), up to 9 unused paid leave days may carry over into the next fiscal year with line-manager approval submitted before March 10.',
        fa: 'مطابق بخش دوم سیاست‌نامه مرخصی آریا صنعت، حداکثر ۹ روز مرخصی استحقاقی استفاده‌نشده با تایید مدیر مستقیم تا پیش از ۲۰ اسفند قابل انتقال به سال مالی جدید است.',
      },
      docId: 'doc-leave-policy',
    },
  },
  {
    id: 'sales',
    department: 'sales',
    accent: '#2563eb',
    name: { en: 'Sales Assistant', fa: 'دستیار فروش و بازاریابی' },
    shortRole: { en: 'Pipeline, Quotes & Clients', fa: 'گزارش فروش، محصولات و مکاتبات مشتری' },
    description: {
      en: 'Supports B2B sales teams with industrial equipment summaries, quarterly performance highlights, and tailored client follow-up drafts.',
      fa: 'پشتیبان تیم فروش سازمانی برای خلاصه‌سازی گزارش‌های فصلی، مشخصات تجهیزات صنعتی و پیش‌نویس ایمیل به مشتریان.',
    },
    capabilities: {
      en: [
        'Quarterly & regional sales performance summaries',
        'Industrial pump, compressor & valve line briefs',
        'B2B customer quotation & follow-up drafts',
        'Account renewal and lead prioritization tips',
      ],
      fa: [
        'خلاصه عملکرد فروش فصلی و منطقه‌ای',
        'معرفی خطوط پمپ‌های صنعتی، کمپرسورها و شیرآلات',
        'نگارش پیش‌نویس پیش‌فاکتور و پیگیری مشتریان B2B',
        'اولویت‌بندی سرنخ‌ها و تمدید قراردادهای صنعتی',
      ],
    },
    suggestedQuestions: {
      en: [
        'Summarize our latest Q3 industrial equipment sales report.',
        'Draft a professional follow-up email for a valve quotation.',
        'Which product line led revenue growth this quarter?',
      ],
      fa: [
        'خلاصه‌ای از آخرین گزارش عملکرد فروش فصل سوم بده.',
        'یک ایمیل پیگیری حرفه‌ای برای پیش‌فاکتور شیرآلات صنعتی بنویس.',
        'کدام خط محصول بیشترین رشد درآمد را در این فصل داشته است؟',
      ],
    },
    exampleConversation: {
      user: {
        en: 'What was our strongest equipment segment in the Q3 Sales Report?',
        fa: 'پرفروش‌ترین بخش تجهیزات در گزارش فروش فصل سوم کدام بود؟',
      },
      assistant: {
        en: 'In the Q3 Sales Performance Report, High-Pressure Centrifugal Pumps (AX-400 Series) led revenue at 42% of total bookings, driven by petrochemical plant upgrades.',
        fa: 'بر اساس گزارش عملکرد فروش فصل سوم، پمپ‌های گریز از مرکز فشار بالا (سری AX-400) با سهم ۴۲ درصدی از کل سفارش‌ها، پیشتاز رشد درآمد بوده‌اند.',
      },
      docId: 'doc-sales-report',
    },
  },
  {
    id: 'finance',
    department: 'finance',
    accent: '#0d9488',
    name: { en: 'Finance Assistant', fa: 'دستیار مالی و حسابداری' },
    shortRole: { en: 'Budgets, Invoices & Expenses', fa: 'بودجه، فاکتورها و رویه‌های مالی' },
    description: {
      en: 'Clarifies expense reimbursement limits, vendor invoice verification steps, cost-center budgets, and monthly closing procedures.',
      fa: 'توضیح سقف هزینه‌های قابل بازپرداخت، مراحل کنترل فاکتور تامین‌کنندگان، بودجه مراکز هزینه و بستن حساب ماهانه.',
    },
    capabilities: {
      en: [
        'Expense reimbursement & travel per-diem rules',
        'Three-way invoice matching procedures',
        'Department budget variance overviews',
        'Month-end closing calendar & checklists',
      ],
      fa: [
        'ضوابط تنخواه و بازپرداخت هزینه‌های ماموریت',
        'فرآیند تطبیق سه‌جانبه فاکتور، رسید انبار و سفارش خرید',
        'مرور انحراف بودجه دپارتمان‌ها',
        'تقویم و چک‌لیست بستن حساب‌های پایان ماه',
      ],
    },
    suggestedQuestions: {
      en: [
        'What documents are required for vendor invoice settlement?',
        'Explain our expense approval thresholds.',
        'When is the monthly financial closing deadline?',
      ],
      fa: [
        'برای تسویه فاکتور تامین‌کنندگان چه مدارکی لازم است؟',
        'سطوح تایید هزینه‌ها و تنخواه چگونه است؟',
        'مهلت نهایی ارسال اسناد برای بستن حساب ماهانه چه زمانی است؟',
      ],
    },
    exampleConversation: {
      user: {
        en: 'What is required before paying an equipment supplier invoice?',
        fa: 'پیش از پرداخت فاکتور یک تامین‌کننده تجهیزات چه مواردی لازم است؟',
      },
      assistant: {
        en: 'Financial Procedures require three-way matching: (1) Approved Purchase Order, (2) Warehouse Goods Receipt Note, and (3) Tax-compliant Vendor Invoice submitted by the 25th of the month.',
        fa: 'طبق دستورالعمل رویه‌های مالی، تطبیق سه‌جانبه الزامی است: ۱) سفارش خرید تاییدشده، ۲) رسید ورود کالا از انبار و ۳) فاکتور رسمی معتبر تا پیش از روز ۲۵ هر ماه.',
      },
      docId: 'doc-finance-proc',
    },
  },
  {
    id: 'it',
    department: 'it',
    accent: '#06b6d4',
    name: { en: 'IT Support Assistant', fa: 'دستیار پشتیبانی فناوری اطلاعات' },
    shortRole: { en: 'Helpdesk, Hardware & Software', fa: 'پشتیبانی نرم‌افزار، سخت‌افزار و شبکه' },
    description: {
      en: 'Provides first-line software troubleshooting, VPN and ERP access guidance, workstation hardware policies, and ticket escalation paths.',
      fa: 'راهنمای رفع خطای نرم‌افزارها، اتصال VPN و دسترسی ERP، سیاست‌های سخت‌افزاری ایستگاه‌های کاری و مسیر ثبت تیکت.',
    },
    capabilities: {
      en: [
        'VPN & internal ERP login troubleshooting',
        'Workstation laptop & CAD workstation requests',
        'Password reset & MFA onboarding steps',
        'Security incident escalation guidelines',
      ],
      fa: [
        'رفع خطای اتصال VPN و دسترسی به سامانه ERP داخلی',
        'درخواست لپ‌تاپ، مانیتور و تجهیزات ایستگاه مهندسی',
        'مراحل بازیابی رمز عبور و فعال‌سازی تایید دومرحله‌ای',
        'مسیر گزارش فوری رخدادهای امنیتی',
      ],
    },
    suggestedQuestions: {
      en: [
        'How do I request CAD software installation on my workstation?',
        'My corporate VPN disconnects intermittently — what should I check?',
        'How long is the SLA for critical IT support tickets?',
      ],
      fa: [
        'چطور درخواست نصب نرم‌افزار CAD روی سیستم کاری بدهم؟',
        'اگر VPN سازمانی قطع و وصل شود چه مواردی را بررسی کنم؟',
        'زمان پاسخگویی (SLA) برای تیکت‌های بحرانی IT چقدر است؟',
      ],
    },
    exampleConversation: {
      user: {
        en: 'What is the SLA for a Priority-1 workstation outage?',
        fa: 'زمان پاسخگویی به قطعی اولویت ۱ سیستم کاری چقدر است؟',
      },
      assistant: {
        en: 'According to the IT Support Manual, Priority-1 incidents (production-blocking outages) receive an initial response within 15 minutes and on-site or remote resolution target within 2 hours.',
        fa: 'بر اساس راهنمای پشتیبانی IT، رخدادهای اولویت ۱ (متوقف‌کننده کار) ظرف ۱۵ دقیقه پاسخ اولیه دریافت می‌کنند و هدف رفع خطا حداکثر ۲ ساعت است.',
      },
      docId: 'doc-it-manual',
    },
  },
  {
    id: 'warehouse',
    department: 'warehouse',
    accent: '#f97316',
    name: { en: 'Warehouse Assistant', fa: 'دستیار انبار و موجودی' },
    shortRole: { en: 'Stock, SKU Lookup & Safety', fa: 'موجودی کالا، کد انبار و ایمنی انبارش' },
    description: {
      en: 'Helps coordinators check sample spare-part availability, minimum reorder points, goods receiving checks, and warehouse safety protocols.',
      fa: 'کمک به بررسی وضعیت موجودی قطعات نمونه، نقطه سفارش مجدد، کنترل تحویل کالا و پروتکل‌های ایمنی انبار.',
    },
    capabilities: {
      en: [
        'Sample industrial SKU stock & bin locations',
        'Minimum safety-stock alert thresholds',
        'Inbound goods inspection & receiving workflow',
        'Forklift & heavy pallet handling procedures',
      ],
      fa: [
        'استعلام موجودی نمونه کدهای کالا (SKU) و محل قفسه',
        'آستانه هشدار موجودی ایمن قطعات یدکی',
        'فرآیند کنترل کیفی و ثبت رسید ورود کالا',
        'دستورالعمل ایمنی لیفتراک و جابه‌جایی پالت‌های سنگین',
      ],
    },
    suggestedQuestions: {
      en: [
        'What are the inspection steps when a valve shipment arrives?',
        'Check sample stock status for AX-400 mechanical seals.',
        'Explain the cycle-count schedule for Bay 1–4.',
      ],
      fa: [
        'هنگام ورود محموله شیرآلات صنعتی چه مراحل بازرسی انجام می‌شود؟',
        'وضعیت موجودی نمونه آب‌بند مکانیکی سری AX-400 چگونه است؟',
        'برنامه انبارگردانی دوره‌ای سوله‌های ۱ تا ۴ چیست؟',
      ],
    },
    exampleConversation: {
      user: {
        en: 'How often do we perform cycle counts for Class-A spare parts?',
        fa: 'انبارگردانی دوره‌ای قطعات رده A هر چند وقت یک‌بار انجام می‌شود؟',
      },
      assistant: {
        en: 'Per Warehouse Procedures (Section 3), Class-A critical spare parts undergo physical cycle counts monthly, while Class-B and Class-C items are audited quarterly.',
        fa: 'طبق دستورالعمل انبار (بخش ۳)، قطعات یدکی حیاتی رده A به‌صورت ماهانه و اقلام رده B و C به‌صورت فصلی شمارش دوره‌ای می‌شوند.',
      },
      docId: 'doc-warehouse-proc',
    },
  },
  {
    id: 'procurement',
    department: 'procurement',
    accent: '#f43f5e',
    name: { en: 'Procurement Assistant', fa: 'دستیار تدارکات و خرید' },
    shortRole: { en: 'RFQs, Vendors & Approvals', fa: 'استعلام بها، تامین‌کنندگان و تاییدیه‌ها' },
    description: {
      en: 'Streamlines purchase requisition thresholds, three-quote vendor comparison requirements, and approved supplier onboarding.',
      fa: 'تسهیل فرآیند درخواست خرید، الزامات استعلام سه قیمت از تامین‌کنندگان و ارزیابی فروشندگان تاییدشده.',
    },
    capabilities: {
      en: [
        'Purchase requisition approval tiers',
        'Competitive RFQ (3-vendor quote) rules',
        'Approved industrial vendor onboarding checklist',
        'Emergency spare-part procurement fast-track',
      ],
      fa: [
        'سطوح تایید درخواست خرید (PR) بر اساس مبلغ',
        'ضوابط استعلام سه‌گانه قیمت (RFQ)',
        'چک‌لیست ارزیابی و ثبت تامین‌کننده جدید',
        'مسیر تسریع‌شده خرید قطعات یدکی اضطراری',
      ],
    },
    suggestedQuestions: {
      en: [
        'When do we need three competitive vendor quotes?',
        'What is the approval chain for a new machinery order?',
        'How are urgent factory spare-part purchases handled?',
      ],
      fa: [
        'از چه مبلغی به بعد استعلام سه قیمت رقابتی الزامی است؟',
        'زنجیره تایید برای سفارش خرید ماشین‌آلات جدید چیست؟',
        'خریدهای فوری قطعات یدکی خط تولید چگونه انجام می‌شود؟',
      ],
    },
    exampleConversation: {
      user: {
        en: 'Do all industrial equipment purchases require three quotes?',
        fa: 'آیا تمام خریدهای تجهیزات صنعتی نیاز به سه استعلام قیمت دارند؟',
      },
      assistant: {
        en: 'Under Procurement Guidelines, purchases above the Tier-2 threshold require at least three written vendor quotes (RFQ), unless covered by a pre-approved sole-source OEM exception.',
        fa: 'طبق دستورالعمل تدارکات، خریدهای بالاتر از سقف سطح ۲ نیازمند حداقل سه استعلام قیمت کتبی (RFQ) هستند، مگر اینکه مشمول تاییدیه انحصاری سازنده اصلی (OEM) باشند.',
      },
      docId: 'doc-procurement',
    },
  },
];

export const INITIAL_DOCUMENTS: SampleDocument[] = [
  {
    id: 'doc-handbook',
    title: { en: 'ARIA INDUSTRY Employee Handbook', fa: 'دفترچه پرسنلی شرکت آریا صنعت' },
    department: 'hr',
    type: 'handbook',
    accessLevel: 'all',
    updatedAt: '2026-10-12',
    version: 'v3.2',
    author: { en: 'Niloofar Tavakoli (HR Lead)', fa: 'نیلوفر توکلی (سرپرست منابع انسانی)' },
    summary: {
      en: 'Core workplace standards, working hours, hybrid office guidelines, plant safety expectations, and internal communication norms for all ~150 ARIA INDUSTRY staff.',
      fa: 'استانداردهای محیط کار، ساعات کاری دفتر مرکزی و کارخانه، ضوابط ایمنی صنعتی و اصول ارتباطات داخلی برای حدود ۱۵۰ نفر پرسنل آریا صنعت.',
    },
    sections: [
      {
        heading: { en: '1. Company Mission & Scope', fa: '۱. ماموریت شرکت و دامنه کاربرد' },
        body: {
          en: 'ARIA INDUSTRY manufactures and trades precision industrial pumps, valves, compressors, and automation assemblies. This handbook applies to all headquarters and industrial plant personnel.',
          fa: 'شرکت آریا صنعت در زمینه تولید و بازرگانی پمپ‌های صنعتی، شیرآلات، کمپرسورها و تجهیزات اتوماسیون فعالیت می‌کند و این دفترچه شامل تمامی کارکنان دفتر مرکزی و کارخانه است.',
        },
      },
      {
        heading: { en: '2. Working Hours & Attendance', fa: '۲. ساعات کاری و حضور و غیاب' },
        body: {
          en: 'Headquarters core hours are Saturday–Wednesday 08:30 to 17:00 (with flexible ±30 minute window). Plant operations run across Shift A (07:00–15:30) and Shift B (15:00–23:30).',
          fa: 'ساعات کاری دفتر مرکزی شنبه تا چهارشنبه از ۸:۳۰ تا ۱۷:۰۰ (با شناوری ±۳۰ دقیقه) است. کارخانه در دو نوبت شیفت A (۷:۰۰ تا ۱۵:۳۰) و شیفت B (۱۵:۰۰ تا ۲۳:۳۰) فعالیت دارد.',
        },
      },
      {
        heading: { en: '3. Workplace Safety & AI Usage', fa: '۳. ایمنی محیط کار و استفاده از دستیار هوشمند' },
        body: {
          en: 'PPE is mandatory in all warehouse and assembly bays. Internal AI assistant tools are provided for productivity; confidential client pricing must never be pasted into unapproved external tools.',
          fa: 'استفاده از تجهیزات حفاظت فردی در سالن‌های مونتاژ و انبار الزامی است. ابزار دستیار هوشمند داخلی برای افزایش بهره‌وری ارائه شده و ورود اطلاعات محرمانه به ابزارهای بیرونی مجاز نیست.',
        },
      },
    ],
    keywords: ['handbook', 'hours', 'shift', 'safety', 'ppe', 'دفترچه', 'ساعات کاری', 'شیفت', 'ایمنی'],
  },
  {
    id: 'doc-leave-policy',
    title: { en: 'Annual Leave & Attendance Policy', fa: 'سیاست‌نامه مرخصی سالانه و حضور و غیاب' },
    department: 'hr',
    type: 'policy',
    accessLevel: 'all',
    updatedAt: '2026-11-02',
    version: 'v2.4',
    author: { en: 'Niloofar Tavakoli (HR Lead)', fa: 'نیلوفر توکلی (سرپرست منابع انسانی)' },
    summary: {
      en: 'Defines paid annual leave accrual (26 working days/year), carry-over cap (9 days), emergency leave requests, and medical documentation thresholds.',
      fa: 'تبیین میزان مرخصی استحقاقی سالانه (۲۶ روز کاری در سال)، سقف انتقال به سال بعد (۹ روز)، مرخصی اضطراری و مدارک مرخصی استعلاجی.',
    },
    sections: [
      {
        heading: { en: '1. Annual Paid Leave Entitlement', fa: '۱. سهمیه مرخصی استحقاقی سالانه' },
        body: {
          en: 'All full-time employees accrue 26 paid working days per year (2.16 days per month). Requests exceeding 3 consecutive days should be submitted at least 7 days in advance.',
          fa: 'تمامی کارکنان تمام‌وقت سالانه ۲۶ روز کاری مرخصی استحقاقی (۲/۱۶ روز در ماه) دریافت می‌کنند. درخواست‌های بیش از ۳ روز متوالی باید حداقل ۷ روز پیش‌تر ثبت شوند.',
        },
      },
      {
        heading: { en: '2. Carry-Over & Year-End Settlement', fa: '۲. انتقال مرخصی به سال بعد' },
        body: {
          en: 'Up to 9 unused annual leave days may carry over into the next fiscal year upon line-manager approval before March 10.',
          fa: 'حداکثر ۹ روز مرخصی استفاده‌نشده با تایید مدیر مستقیم تا پیش از ۲۰ اسفند قابل انتقال به سال مالی جدید است.',
        },
      },
      {
        heading: { en: '3. Sick & Emergency Leave', fa: '۳. مرخصی استعلاجی و اضطراری' },
        body: {
          en: 'Up to 2 consecutive sick days require manager notification; 3 or more days require an accredited medical certificate uploaded via the HR portal.',
          fa: 'تا ۲ روز مرخصی استعلاجی متوالی با اطلاع به مدیر مستقیم انجام می‌شود و از روز سوم به بعد ارائه گواهی پزشک معتمد الزامی است.',
        },
      },
    ],
    keywords: ['leave', 'vacation', 'annual', 'sick', 'carry', 'مرخصی', 'استحقاقی', 'استعلاجی', 'غیاب'],
  },
  {
    id: 'doc-procurement',
    title: { en: 'Procurement & Vendor Guidelines', fa: 'دستورالعمل تدارکات و ارزیابی تامین‌کنندگان' },
    department: 'procurement',
    type: 'procedure',
    accessLevel: 'all',
    updatedAt: '2026-11-18',
    version: 'v4.0',
    author: { en: 'Parisa Sadeghi (Procurement Mgr)', fa: 'پریسا صادقی (مدیر تدارکات)' },
    summary: {
      en: 'Approval tiers for purchase requisitions, 3-quote RFQ requirements, approved vendor registration, and emergency spare-part fast-track rules.',
      fa: 'سطوح تایید درخواست خرید، الزامات استعلام سه قیمت (RFQ)، شرایط عضویت تامین‌کنندگان و مسیر خرید فوری قطعات خط تولید.',
    },
    sections: [
      {
        heading: { en: '1. Purchase Approval Tiers', fa: '۱. سطوح تایید درخواست خرید' },
        body: {
          en: 'Tier 1 (Routine consumables): Department Manager approval. Tier 2 (Standard industrial parts): Procurement Manager + Finance review with 3 written quotes. Tier 3 (Capital machinery): Executive Management sign-off.',
          fa: 'سطح ۱ (اقلام مصرفی جاری): تایید مدیر دپارتمان. سطح ۲ (قطعات استاندارد صنعتی): مدیر تدارکات + کنترل مالی همراه با ۳ استعلام کتبی. سطح ۳ (ماشین‌آلات سرمایه‌ای): تایید مدیریت ارشد.',
        },
      },
      {
        heading: { en: '2. Competitive RFQ & Sole-Source Exceptions', fa: '۲. استعلام سه قیمت و موارد انحصاری' },
        body: {
          en: 'Every Tier-2 and Tier-3 purchase requires at least 3 comparable vendor quotes unless a signed OEM sole-source technical justification is attached.',
          fa: 'تمام خریدهای سطح ۲ و ۳ نیازمند حداقل ۳ پیش‌فاکتور قابل مقایسه هستند، مگر اینکه توجیه فنی تاییدشده انحصار سازنده اصلی (OEM) ضمیمه شود.',
        },
      },
    ],
    keywords: ['procurement', 'purchase', 'vendor', 'rfq', 'quote', 'supplier', 'تدارکات', 'خرید', 'استعلام', 'تامین'],
  },
  {
    id: 'doc-sales-report',
    title: { en: 'Q3 Sales Performance Report', fa: 'گزارش عملکرد فروش فصل سوم' },
    department: 'sales',
    type: 'report',
    accessLevel: 'manager',
    updatedAt: '2026-11-15',
    version: 'v1.1',
    author: { en: 'Sara Bahrami (Sales Manager)', fa: 'سارا بهرامی (مدیر فروش)' },
    summary: {
      en: 'Quarterly B2B bookings breakdown across industrial pumps, rotary compressors, and control valves, highlighting +18.4% YoY revenue growth.',
      fa: 'تحلیل سفارش‌های B2B در سه‌ماهه سوم برای پمپ‌های صنعتی، کمپرسورهای دوار و شیرآلات کنترلی با رشد ۱۸/۴ درصدی نسبت به سال قبل.',
    },
    sections: [
      {
        heading: { en: '1. Revenue Mix by Equipment Line', fa: '۱. ترکیب درآمد به تفکیک خط محصول' },
        body: {
          en: 'Centrifugal Pumps (AX-400 Series): 42% of bookings. Rotary Screw Compressors: 31%. Automated Control Valves: 19%. After-sales Maintenance Kits: 8%.',
          fa: 'پمپ‌های گریز از مرکز (سری AX-400): ۴۲ درصد کل سفارش‌ها. کمپرسورهای اسکرو: ۳۱ درصد. شیرآلات کنترلی اتوماتیک: ۱۹ درصد. کیت‌های نگهداری پس از فروش: ۸ درصد.',
        },
      },
      {
        heading: { en: '2. Regional Demand & Pipeline Outlook', fa: '۲. تقاضای منطقه‌ای و چشم‌انداز فروش' },
        body: {
          en: 'Strongest expansion came from Khuzestan and Isfahan petrochemical and water-treatment contracts. Average quote-to-close cycle improved from 24 days to 19 days.',
          fa: 'بیشترین رشد تقاضا از پروژه‌های پتروشیمی و تصفیه‌خانه در خوزستان و اصفهان ثبت شد و میانگین زمان تبدیل پیش‌فاکتور به قرارداد از ۲۴ روز به ۱۹ روز کاهش یافت.',
        },
      },
    ],
    keywords: ['sales', 'report', 'revenue', 'q3', 'pump', 'compressor', 'valve', 'فروش', 'گزارش', 'پمپ', 'کمپرسور'],
  },
  {
    id: 'doc-it-manual',
    title: { en: 'IT Support & Helpdesk Manual', fa: 'دفترچه راهنمای پشتیبانی فنی و IT' },
    department: 'it',
    type: 'manual',
    accessLevel: 'all',
    updatedAt: '2026-10-28',
    version: 'v3.0',
    author: { en: 'Kaveh Farhadi (SysAdmin)', fa: 'کاوه فرهادی (مدیر سیستم‌ها)' },
    summary: {
      en: 'Incident SLA tiers, VPN/ERP connectivity checklist, workstation software approval steps, and MFA security onboarding.',
      fa: 'سطوح SLA تیکت‌ها، راهنمای رفع خطای VPN و ERP، فرآیند درخواست نرم‌افزارهای مهندسی و راه‌اندازی ورود دومرحله‌ای.',
    },
    sections: [
      {
        heading: { en: '1. Ticket Priority & SLA Matrix', fa: '۱. اولویت تیکت‌ها و زمان پاسخگویی (SLA)' },
        body: {
          en: 'Priority 1 (Critical outage): 15-minute response, 2-hour target fix. Priority 2 (Department impairment): 1-hour response, same-day resolution. Priority 3 (Standard software/hardware request): 24-hour turnaround.',
          fa: 'اولویت ۱ (قطعی بحرانی): پاسخ در ۱۵ دقیقه و رفع تا ۲ ساعت. اولویت ۲ (اختلال دپارتمانی): پاسخ در ۱ ساعت و رفع در همان روز. اولویت ۳ (درخواست نرم‌افزار/سخت‌افزار): حداکثر ۲۴ ساعت.',
        },
      },
      {
        heading: { en: '2. VPN & Engineering Software Requests', fa: '۲. اتصال VPN و نصب نرم‌افزارهای مهندسی' },
        body: {
          en: 'Remote ERP access requires corporate WireGuard VPN + MFA token. Licensed CAD/CAM packages require Department Manager sign-off prior to IT deployment.',
          fa: 'دسترسی از راه دور به ERP مستلزم اتصال WireGuard VPN و توکن MFA است. نصب نرم‌افزارهای تخصصی CAD/CAM پس از تایید مدیر دپارتمان توسط تیم IT انجام می‌شود.',
        },
      },
    ],
    keywords: ['it', 'helpdesk', 'vpn', 'erp', 'sla', 'cad', 'password', 'پشتیبانی', 'فناوری', 'تیکت', 'نرم‌افزار'],
  },
  {
    id: 'doc-warehouse-proc',
    title: { en: 'Warehouse & Inventory Procedures', fa: 'دستورالعمل‌های انبار و کنترل موجودی' },
    department: 'warehouse',
    type: 'procedure',
    accessLevel: 'all',
    updatedAt: '2026-11-09',
    version: 'v2.7',
    author: { en: 'Hamed Alizadeh (Warehouse Supv)', fa: 'حامد علیزاده (سرپرست انبار)' },
    summary: {
      en: 'Inbound goods inspection, barcode bin tagging, ABC cycle-count frequency, and minimum safety-stock thresholds for plant spares.',
      fa: 'بازرسی محموله‌های ورودی، برچسب‌گذاری قفسه‌ها، برنامه شمارش دوره‌ای ABC و حداقل موجودی ایمن قطعات یدکی.',
    },
    sections: [
      {
        heading: { en: '1. Goods Receiving & Quality Verification', fa: '۱. تحویل کالا و کنترل کیفی ورودی' },
        body: {
          en: 'Every inbound shipment must be cross-checked against the Purchase Order within 4 business hours, photographed if damaged, and assigned a QR bin label before shelving.',
          fa: 'هر محموله ورودی ظرف ۴ ساعت کاری با سفارش خرید تطبیق داده می‌شود، در صورت آسیب عکس‌برداری شده و پیش از قفسه‌گذاری برچسب QR دریافت می‌کند.',
        },
      },
      {
        heading: { en: '2. Cycle Counts & Safety Stock (Sample Data)', fa: '۲. انبارگردانی دوره‌ای و موجودی ایمن' },
        body: {
          en: 'Class-A critical spares (e.g., AX-400 Mechanical Seals — sample stock: 42 units, reorder point: 20) are counted monthly; Class-B/C items are counted quarterly.',
          fa: 'قطعات حیاتی رده A (مانند آب‌بند مکانیکی سری AX-400 با موجودی نمونه ۴۲ عدد و نقطه سفارش ۲۰) ماهانه و اقلام رده B و C فصلی شمارش می‌شوند.',
        },
      },
    ],
    keywords: ['warehouse', 'inventory', 'stock', 'sku', 'cycle', 'seal', 'ax-400', 'انبار', 'موجودی', 'قطعات', 'انبارگردانی'],
  },
  {
    id: 'doc-finance-proc',
    title: { en: 'Financial & Invoice Procedures', fa: 'رویه‌های مالی، بودجه و تسویه فاکتورها' },
    department: 'finance',
    type: 'procedure',
    accessLevel: 'manager',
    updatedAt: '2026-11-05',
    version: 'v3.5',
    author: { en: 'Reza Mohammadi (Controller)', fa: 'رضا محمدی (کنترلر مالی)' },
    summary: {
      en: 'Three-way invoice matching protocol, expense claim ceilings, monthly cutoff dates, and department budget variance reporting.',
      fa: 'پروتکل تطبیق سه‌جانبه فاکتور، سقف تنخواه و هزینه‌های ماموریت، تاریخ قطع اسناد ماهانه و گزارش انحراف بودجه.',
    },
    sections: [
      {
        heading: { en: '1. Three-Way Matching & Settlement', fa: '۱. تطبیق سه‌جانبه و پرداخت' },
        body: {
          en: 'Supplier invoices are cleared for payment only after matching (1) Approved PO, (2) Warehouse Goods Receipt Note, and (3) Official Tax Invoice submitted by the 25th.',
          fa: 'فاکتور تامین‌کنندگان تنها پس از تطبیق ۱) سفارش خرید تاییدشده، ۲) رسید ورود انبار و ۳) فاکتور رسمی تا ۲۵ هر ماه در صف پرداخت قرار می‌گیرد.',
        },
      },
      {
        heading: { en: '2. Expense Reimbursements & Month-End Cutoff', fa: '۲. بازپرداخت هزینه و بستن حساب ماهانه' },
        body: {
          en: 'Travel and field-support receipts must be logged within 10 business days. Monthly cost-center ledgers lock on the 28th at 16:00.',
          fa: 'اسناد هزینه ماموریت و پشتیبانی میدانی باید ظرف ۱۰ روز کاری ثبت شوند و دفاتر مراکز هزینه در روز ۲۸ هر ماه ساعت ۱۶:۰۰ بسته می‌شوند.',
        },
      },
    ],
    keywords: ['finance', 'invoice', 'budget', 'expense', 'matching', 'payment', 'مالی', 'فاکتور', 'بودجه', 'تنخواه', 'پرداخت'],
  },
  {
    id: 'doc-tech-calibration',
    title: { en: 'Field Calibration & Service Checklist', fa: 'چک‌لیست کالیبراسیون میدانی و خدمات فنی' },
    department: 'tech_support',
    type: 'manual',
    accessLevel: 'all',
    updatedAt: '2026-10-30',
    version: 'v1.9',
    author: { en: 'Amirhossein Karimi (Tech Support)', fa: 'امیرحسین کریمی (پشتیبانی فنی)' },
    summary: {
      en: 'Standard diagnostic steps for pressure transmitters, pump vibration checks, and customer commissioning sign-off forms.',
      fa: 'مراحل استاندارد عیب‌یابی ترانسمیترهای فشار، تست ارتعاش پمپ و فرم تحویل راه‌اندازی به مشتری.',
    },
    sections: [
      {
        heading: { en: '1. Pre-Commissioning Diagnostics', fa: '۱. عیب‌یابی پیش از راه‌اندازی' },
        body: {
          en: 'Verify shaft alignment tolerance (<0.05 mm), seal flush pressure, and motor insulation resistance prior to startup.',
          fa: 'پیش از راه‌اندازی، هم‌راستایی شفت (کمتر از ۰/۰۵ میلی‌متر)، فشار فلاش آب‌بند و مقاومت عایقی الکتروموتور کنترل گردد.',
        },
      },
    ],
    keywords: ['calibration', 'pump', 'vibration', 'commissioning', 'technical', 'کالیبراسیون', 'فنی', 'راه‌اندازی'],
  },
];

export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv-1',
    title: { en: 'Q3 Pump Revenue & Stock Check', fa: 'بررسی درآمد پمپ‌ها در فصل سوم و موجودی' },
    assistantId: 'general',
    department: 'sales',
    updatedAt: '10:24',
    ownerRole: 'admin',
    messages: [
      {
        id: 'm-1',
        sender: 'user',
        text: 'Summarize our Q3 Sales Performance Report highlights and key product line.',
        timestamp: '10:23',
      },
      {
        id: 'm-2',
        sender: 'assistant',
        text: 'Based on the Q3 Sales Performance Report:\n• Revenue grew +18.4% YoY across industrial accounts.\n• Top line: High-Pressure Centrifugal Pumps (AX-400 Series) accounted for 42% of bookings, followed by Rotary Screw Compressors (31%).\n• Average quote-to-close cycle improved from 24 to 19 days.',
        timestamp: '10:24',
        referencedDocIds: ['doc-sales-report'],
        feedback: 'up',
      },
    ],
  },
  {
    id: 'conv-2',
    title: { en: 'Annual Leave Carry-Over Policy', fa: 'قوانین انتقال مرخصی سالانه' },
    assistantId: 'hr',
    department: 'hr',
    updatedAt: 'Yesterday',
    ownerRole: 'employee',
    messages: [
      {
        id: 'm-3',
        sender: 'user',
        text: 'How many unused leave days can carry over to next year?',
        timestamp: '14:10',
      },
      {
        id: 'm-4',
        sender: 'assistant',
        text: 'Per the Annual Leave & Attendance Policy, full-time staff receive 26 paid working days per year and may carry over up to 9 unused days with manager approval prior to March 10.',
        timestamp: '14:11',
        referencedDocIds: ['doc-leave-policy'],
        feedback: null,
      },
    ],
  },
  {
    id: 'conv-3',
    title: { en: 'Vendor RFQ & 3-Way Invoice Match', fa: 'استعلام سه قیمت و تطبیق سه‌جانبه فاکتور' },
    assistantId: 'procurement',
    department: 'procurement',
    updatedAt: 'Nov 27',
    ownerRole: 'manager',
    messages: [
      {
        id: 'm-5',
        sender: 'user',
        text: 'What documents are required for Tier-2 procurement and finance payment?',
        timestamp: '09:40',
      },
      {
        id: 'm-6',
        sender: 'assistant',
        text: 'For Tier-2 industrial parts:\n1. Procurement requires at least 3 comparable written vendor quotes (RFQ) unless an OEM sole-source exception applies.\n2. Finance settlement requires 3-way matching: Approved PO + Warehouse Goods Receipt Note + Official Tax Invoice.',
        timestamp: '09:41',
        referencedDocIds: ['doc-procurement', 'doc-finance-proc'],
      },
    ],
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: { en: 'Updated HR Annual Leave Policy (v2.4)', fa: 'به‌روزرسانی سیاست‌نامه مرخصی سالانه (نسخه ۲.۴)' },
    message: {
      en: 'HR updated Section 2 regarding the 9-day annual leave carry-over submission deadline.',
      fa: 'واحد منابع انسانی بخش دوم دستورالعمل انتقال حداکثر ۹ روز مرخصی و مهلت ثبت آن را به‌روزرسانی کرد.',
    },
    category: 'policy',
    timestamp: { en: '25 mins ago', fa: '۲۵ دقیقه پیش' },
    read: false,
    targetRoute: 'documents',
    targetDocId: 'doc-leave-policy',
  },
  {
    id: 'notif-2',
    title: { en: 'Q3 Sales Performance Report Published', fa: 'گزارش عملکرد فروش فصل سوم منتشر شد' },
    message: {
      en: 'Sales & Marketing uploaded the Q3 industrial equipment bookings breakdown (+18.4% YoY).',
      fa: 'گزارش تحلیل فروش سه‌ماهه سوم تجهیزات صنعتی با رشد ۱۸/۴ درصدی در مرکز اسناد بارگذاری شد.',
    },
    category: 'report',
    timestamp: { en: '2 hours ago', fa: '۲ ساعت پیش' },
    read: false,
    targetRoute: 'documents',
    targetDocId: 'doc-sales-report',
  },
  {
    id: 'notif-3',
    title: { en: 'New Procurement RFQ Guidelines v4.0', fa: 'دستورالعمل جدید استعلام خرید و تدارکات (v4.0)' },
    message: {
      en: 'Clarifies Tier-2 three-quote competitive bidding and OEM sole-source exceptions.',
      fa: 'الزامات استعلام سه‌گانه قیمت در خریدهای سطح ۲ و استثنائات انحصاری OEM در نسخه جدید شفاف شد.',
    },
    category: 'procurement',
    timestamp: { en: 'Yesterday', fa: 'دیروز' },
    read: false,
    targetRoute: 'documents',
    targetDocId: 'doc-procurement',
  },
  {
    id: 'notif-4',
    title: { en: 'Scheduled System Maintenance Window', fa: 'زمان‌بندی نگهداری و به‌روزرسانی سیستم' },
    message: {
      en: 'Simulated ERP connector & IT helpdesk maintenance is scheduled for Friday 01:00–03:00.',
      fa: 'نگهداری دوره‌ای درگاه ERP و سامانه تیکتینگ IT برای بامداد جمعه ساعت ۱ تا ۳ برنامه‌ریزی شده است.',
    },
    category: 'system',
    timestamp: { en: '2 days ago', fa: '۲ روز پیش' },
    read: true,
    targetRoute: 'settings',
  },
  {
    id: 'notif-5',
    title: { en: 'Warehouse Class-A Cycle Count Reminder', fa: 'یادآوری انبارگردانی ماهانه اقلام رده A' },
    message: {
      en: 'Central Depot Bays 1–4 Class-A spare parts audit closes on the 28th.',
      fa: 'مهلت ثبت شمارش دوره‌ای قطعات یدکی رده A در سوله‌های ۱ تا ۴ تا روز ۲۸ ماه است.',
    },
    category: 'document',
    timestamp: { en: '4 days ago', fa: '۴ روز پیش' },
    read: true,
    targetRoute: 'documents',
    targetDocId: 'doc-warehouse-proc',
  },
];

export const DEPARTMENT_ACTIVITY_STATS: {
  department: DepartmentId;
  requests: number;
  activeUsers: number;
  credits: number;
  color: string;
}[] = [
  { department: 'sales', requests: 1240, activeUsers: 24, credits: 3100, color: '#2563eb' },
  { department: 'hr', requests: 890, activeUsers: 14, credits: 1950, color: '#7c3aed' },
  { department: 'it', requests: 1080, activeUsers: 16, credits: 2680, color: '#06b6d4' },
  { department: 'finance', requests: 760, activeUsers: 15, credits: 1840, color: '#0d9488' },
  { department: 'tech_support', requests: 940, activeUsers: 22, credits: 2290, color: '#10b981' },
  { department: 'warehouse', requests: 615, activeUsers: 18, credits: 1420, color: '#f97316' },
  { department: 'procurement', requests: 695, activeUsers: 13, credits: 1680, color: '#f43f5e' },
  { department: 'management', requests: 420, activeUsers: 8, credits: 1120, color: '#6366f1' },
];

export const MONTHLY_USAGE_SERIES = [
  { labelEn: 'Jun', labelFa: 'خرداد', requests: 4120, activeUsers: 98 },
  { labelEn: 'Jul', labelFa: 'تیر', requests: 4680, activeUsers: 107 },
  { labelEn: 'Aug', labelFa: 'مرداد', requests: 5190, activeUsers: 114 },
  { labelEn: 'Sep', labelFa: 'شهریور', requests: 5640, activeUsers: 121 },
  { labelEn: 'Oct', labelFa: 'مهر', requests: 6180, activeUsers: 126 },
  { labelEn: 'Nov', labelFa: 'آبان', requests: 6640, activeUsers: 130 },
];

export const RECENT_ACTIVITIES = [
  {
    id: 'act-1',
    dept: 'sales' as DepartmentId,
    en: 'Sara Bahrami generated a B2B valve quotation summary via Sales Assistant',
    fa: 'سارا بهرامی خلاصه پیش‌فاکتور شیرآلات B2B را با دستیار فروش تولید کرد',
    timeEn: '12m ago',
    timeFa: '۱۲ دقیقه پیش',
  },
  {
    id: 'act-2',
    dept: 'hr' as DepartmentId,
    en: 'Niloofar Tavakoli published Annual Leave Policy v2.4 in Document Center',
    fa: 'نیلوفر توکلی نسخه ۲.۴ سیاست‌نامه مرخصی را در مرکز اسناد منتشر کرد',
    timeEn: '25m ago',
    timeFa: '۲۵ دقیقه پیش',
  },
  {
    id: 'act-3',
    dept: 'warehouse' as DepartmentId,
    en: 'Hamed Alizadeh verified AX-400 seal safety-stock levels in Central Depot',
    fa: 'حامد علیزاده موجودی ایمن آب‌بندهای AX-400 را در انبار مرکزی بررسی کرد',
    timeEn: '48m ago',
    timeFa: '۴۸ دقیقه پیش',
  },
  {
    id: 'act-4',
    dept: 'it' as DepartmentId,
    en: 'Babak Jafari resolved CAD licensing inquiry using IT Support Assistant',
    fa: 'بابک جعفری درخواست مجوز نرم‌افزار CAD را با دستیار IT پاسخ داد',
    timeEn: '1h ago',
    timeFa: '۱ ساعت پیش',
  },
];
