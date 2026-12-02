import type { AssistantId, DepartmentId, Language, SampleDocument } from '../types';

interface EngineOutput {
  text: string;
  referencedDocIds: string[];
}

export function generateDemoResponse(
  prompt: string,
  lang: Language,
  assistantId: AssistantId,
  department: DepartmentId,
  availableDocs: SampleDocument[],
  variationSeed = 0
): EngineOutput {
  const q = prompt.toLowerCase();
  const docById = (id: string) => availableDocs.find((d) => d.id === id);
  const refs: string[] = [];

  const pickDoc = (id: string) => {
    const found = docById(id);
    if (found && !refs.includes(found.id)) refs.push(found.id);
    return found;
  };

  // Keyword matching across HR / Leave / Onboarding / Attendance
  if (
    /leave|vacation|sick|carry|holiday|attendance|shift|onboard|handbook|مرخصی|استحقاقی|استعلاجی|شیفت|حضور|آنبوردینگ|دفترچه|استخدام/.test(
      q
    ) ||
    assistantId === 'hr' ||
    department === 'hr'
  ) {
    if (/leave|vacation|carry|sick|مرخصی|استحقاقی|استعلاجی/.test(q)) {
      pickDoc('doc-leave-policy');
      return {
        referencedDocIds: refs,
        text:
          lang === 'fa'
            ? 'بر اساس سیاست‌نامه مرخصی سالانه آریا صنعت:\n• سهمیه مرخصی استحقاقی: ۲۶ روز کاری در سال (۲/۱۶ روز در ماه).\n• سقف انتقال: حداکثر ۹ روز مرخصی استفاده‌نشده با تایید مدیر مستقیم تا پیش از ۲۰ اسفند به سال مالی بعد منتقل می‌شود.\n• مرخصی استعلاجی: از روز سوم متوالی به بعد ارائه گواهی پزشک معتمد در پورتال منابع انسانی الزامی است.'
            : 'Based on the ARIA INDUSTRY Annual Leave Policy:\n• Full-time entitlement: 26 paid working days per year (2.16 days/month).\n• Carry-over limit: Up to 9 unused days may carry over with line-manager approval before March 10.\n• Medical leave: 3+ consecutive days require an accredited medical certificate.',
      };
    }

    pickDoc('doc-handbook');
    return {
      referencedDocIds: refs,
      text:
        lang === 'fa'
          ? 'طبق دفترچه پرسنلی شرکت آریا صنعت (شامل حدود ۱۵۰ پرسنل در دفتر مرکزی و کارخانه):\n• ساعات کاری دفتر مرکزی: شنبه تا چهارشنبه ۸:۳۰ تا ۱۷:۰۰ (شناوری ±۳۰ دقیقه).\n• شیفت‌های کارخانه: شیفت A (۷:۰۰ تا ۱۵:۳۰) و شیفت B (۱۵:۰۰ تا ۲۳:۳۰).\n• برای پرسنل جدید، چک‌لیست ایمنی کارخانه و آشنایی ۳۰-۶۰-۹۰ روزه توسط سرپرست واحد تکمیل می‌شود.'
          : 'According to the ARIA INDUSTRY Employee Handbook:\n• HQ core hours: Sat–Wed 08:30–17:00 (±30 min flexibility).\n• Plant shifts: Shift A (07:00–15:30) and Shift B (15:00–23:30).\n• New hires follow a 30-60-90 day onboarding plan including mandatory PPE safety orientation.',
    };
  }

  // Sales / Reports / Email Draft / Products
  if (
    /sales|revenue|q3|pump|compressor|valve|quote|email|draft|client|فروش|درآمد|فصل|پمپ|کمپرسور|شیرآلات|پیش‌فاکتور|ایمیل|مشتری/.test(
      q
    ) ||
    assistantId === 'sales' ||
    department === 'sales'
  ) {
    if (/email|draft|follow|quote|ایمیل|پیش‌نویس|پیگیری|پیش‌فاکتور/.test(q)) {
      pickDoc('doc-sales-report');
      return {
        referencedDocIds: refs,
        text:
          lang === 'fa'
            ? 'پیش‌نویس ایمیل پیگیری B2B (دمو):\n\nموضوع: پیگیری پیش‌فاکتور تجهیزات صنعتی — آریا صنعت\nبا سلام و احترام،\nپیرو ارسال پیش‌فاکتور پمپ‌های گریز از مرکز سری AX-400 و شیرآلات کنترلی، خوشحال می‌شویم در صورت نیاز به بررسی مشخصات فنی، زمان تحویل از انبار مرکزی یا تنظیم جلسه آنلاین با تیم مهندسی فروش ما در خدمتتان باشیم.\nبا احترام — تیم فروش سازمانی آریا صنعت'
            : 'Draft B2B Follow-Up Email (Demo):\n\nSubject: Follow-up on Industrial Equipment Quotation — ARIA INDUSTRY\nDear Partner,\nFollowing up on our recent quotation for the AX-400 Centrifugal Pump & Control Valve package, please let us know if your engineering team needs updated datasheets, delivery lead-time confirmation, or a technical call.\nBest regards,\nARIA INDUSTRY Sales Team',
      };
    }

    pickDoc('doc-sales-report');
    return {
      referencedDocIds: refs,
      text:
        lang === 'fa'
          ? 'خلاصه عملکرد فروش فصل سوم آریا صنعت (داده‌های نمونه):\n• رشد درآمد سالانه: +۱۸/۴٪ نسبت به مدت مشابه سال قبل.\n• ترکیب سفارش‌ها: پمپ‌های گریز از مرکز سری AX-400 (۴۲٪)، کمپرسورهای اسکرو (۳۱٪)، شیرآلات کنترلی (۱۹٪) و کیت‌های نگهداری (۸٪).\n• میانگین چرخه تبدیل پیش‌فاکتور به قرارداد از ۲۴ روز به ۱۹ روز بهبود یافته است.'
          : 'Q3 Sales Performance Summary (Sample Data):\n• Revenue increased +18.4% YoY across industrial B2B accounts.\n• Bookings mix: AX-400 Centrifugal Pumps (42%), Rotary Screw Compressors (31%), Automated Control Valves (19%), After-sales Kits (8%).\n• Average quote-to-close cycle improved from 24 days to 19 days.',
    };
  }

  // Finance / Invoice / Budget / Expense
  if (
    /finance|invoice|budget|expense|cutoff|payment|matching|مالی|فاکتور|بودجه|تنخواه|پرداخت|تطبیق|هزینه/.test(
      q
    ) ||
    assistantId === 'finance' ||
    department === 'finance'
  ) {
    pickDoc('doc-finance-proc');
    return {
      referencedDocIds: refs,
      text:
        lang === 'fa'
          ? 'بر اساس دستورالعمل رویه‌های مالی آریا صنعت:\n۱. تسویه فاکتور تامین‌کنندگان نیازمند تطبیق سه‌جانبه است: سفارش خرید تاییدشده (PO) + رسید ورود انبار + فاکتور رسمی معتبر.\n۲. مهلت ارسال اسناد مالی هر ماه روز ۲۵ام و بستن دفاتر مراکز هزینه روز ۲۸ام ساعت ۱۶:۰۰ است.\n۳. اسناد تنخواه و ماموریت باید حداکثر ظرف ۱۰ روز کاری ثبت شوند.'
          : 'Per ARIA INDUSTRY Financial Procedures:\n1. Supplier settlements require 3-way matching: Approved PO + Warehouse Goods Receipt Note + Official Tax Invoice.\n2. Monthly vendor invoice submission cutoff is the 25th; cost-center ledgers lock on the 28th at 16:00.\n3. Travel and field-support expense claims must be logged within 10 business days.',
    };
  }

  // IT Support / VPN / CAD / SLA / Password
  if (
    /vpn|erp|cad|sla|ticket|helpdesk|password|mfa|software|hardware|laptop|it|تیکت|پشتیبانی|نرم‌افزار|سخت‌افزار|رمز|شبکه/.test(
      q
    ) ||
    assistantId === 'it' ||
    department === 'it'
  ) {
    pickDoc('doc-it-manual');
    return {
      referencedDocIds: refs,
      text:
        lang === 'fa'
          ? 'راهنمای پشتیبانی IT آریا صنعت:\n• سطوح SLA: اولویت ۱ (قطعی بحرانی) پاسخ ۱۵ دقیقه‌ای و رفع تا ۲ ساعت؛ اولویت ۲ (اختلال دپارتمانی) پاسخ ۱ ساعته؛ اولویت ۳ (درخواست نرم‌افزار/سخت‌افزار) تا ۲۴ ساعت.\n• دسترسی از راه دور ERP از طریق WireGuard VPN همراه با توکن MFA انجام می‌شود.\n• نصب نرم‌افزارهای تخصصی CAD/CAM پس از تایید مدیر دپارتمان در پورتال انجام می‌گیرد.'
          : 'ARIA INDUSTRY IT Support Guidance:\n• SLA Tiers: Priority 1 (15-min response, 2-hr fix target), Priority 2 (1-hr response, same-day), Priority 3 (24-hr standard request).\n• Remote ERP access requires corporate WireGuard VPN + MFA.\n• Licensed CAD/CAM installations require Department Manager approval prior to IT deployment.',
    };
  }

  // Warehouse / Inventory / Stock / Seal / Cycle count
  if (
    /warehouse|inventory|stock|sku|cycle|seal|ax-400|depot|bay|انبار|موجودی|قطعات|انبارگردانی|کالا|سوله|آب‌بند/.test(
      q
    ) ||
    assistantId === 'warehouse' ||
    department === 'warehouse'
  ) {
    pickDoc('doc-warehouse-proc');
    return {
      referencedDocIds: refs,
      text:
        lang === 'fa'
          ? 'بر اساس دستورالعمل انبار و کنترل موجودی (داده‌های نمونه):\n• کنترل ورودی: تطبیق محموله با سفارش خرید ظرف ۴ ساعت کاری و الصاق برچسب QR قفسه.\n• وضعیت نمونه قطعات حیاتی: آب‌بند مکانیکی AX-400 با موجودی نمونه ۴۲ عدد (نقطه سفارش مجدد: ۲۰ عدد) در وضعیت ایمن است.\n• شمارش دوره‌ای (Cycle Count): اقلام رده A ماهانه و رده B و C به‌صورت فصلی بررسی می‌شوند.'
          : 'Per Warehouse & Inventory Procedures (Sample Data):\n• Receiving SLA: Inbound shipments are matched against POs within 4 business hours and tagged with QR bin labels.\n• Sample Critical Spare Status: AX-400 Mechanical Seals currently show 42 sample units on hand (reorder threshold: 20).\n• Cycle Counts: Class-A parts are audited monthly; Class-B/C items quarterly.',
    };
  }

  // Procurement / Vendor / RFQ / Purchase
  if (
    /procurement|purchase|rfq|vendor|supplier|oem|تدارکات|خرید|استعلام|تامین|فروشنده/.test(q) ||
    assistantId === 'procurement' ||
    department === 'procurement'
  ) {
    pickDoc('doc-procurement');
    return {
      referencedDocIds: refs,
      text:
        lang === 'fa'
          ? 'مطابق دستورالعمل تدارکات و خرید آریا صنعت:\n• سطح ۱ (اقلام مصرفی جاری): با تایید مدیر دپارتمان انجام می‌شود.\n• سطح ۲ (قطعات استاندارد صنعتی): نیازمند حداقل ۳ استعلام قیمت کتبی (RFQ)، تایید مدیر تدارکات و کنترل مالی است (مگر در موارد انحصاری تاییدشده OEM).\n• سطح ۳ (ماشین‌آلات سرمایه‌ای): مستلزم تایید نهایی مدیریت ارشد است.'
          : 'Per ARIA INDUSTRY Procurement Guidelines:\n• Tier 1 (Routine consumables): Department Manager approval.\n• Tier 2 (Standard industrial parts): Requires at least 3 comparable written vendor quotes (RFQ), Procurement Manager sign-off, and Finance review (unless an OEM sole-source exception applies).\n• Tier 3 (Capital machinery): Executive Management approval.',
    };
  }

  // Technical support calibration
  if (/calibration|vibration|commissioning|کالیبراسیون|ارتعاش|راه‌اندازی|فنی/.test(q) || department === 'tech_support') {
    pickDoc('doc-tech-calibration');
    return {
      referencedDocIds: refs,
      text:
        lang === 'fa'
          ? 'بر اساس چک‌لیست کالیبراسیون میدانی و خدمات فنی:\nپیش از راه‌اندازی تجهیز در سایت مشتری باید هم‌راستایی شفت (تلرانس کمتر از ۰/۰۵ میلی‌متر)، فشار فلاش آب‌بند مکانیکی و مقاومت عایقی الکتروموتور ثبت و امضا شود.'
          : 'Per the Field Calibration & Service Checklist:\nBefore commissioning industrial pumps on site, verify shaft alignment (<0.05 mm tolerance), mechanical seal flush pressure, and motor insulation resistance.',
    };
  }

  // Check if the query specifically mentions any document title from local docs (including simulated uploaded docs)
  const matchedDoc = availableDocs.find((d) => {
    const titleLower = `${d.title.en} ${d.title.fa}`.toLowerCase();
    return titleLower.split(/\s+/).some((word) => word.length > 3 && q.includes(word));
  });

  if (matchedDoc) {
    refs.push(matchedDoc.id);
    return {
      referencedDocIds: refs,
      text:
        lang === 'fa'
          ? `خلاصه سند «${matchedDoc.title.fa}» (${matchedDoc.version}):\n${matchedDoc.summary.fa}\n\nاگر درباره بخش خاصی از این سند پرسش دارید، می‌توانید موضوع را دقیق‌تر بپرسید.`
          : `Summary of "${matchedDoc.title.en}" (${matchedDoc.version}):\n${matchedDoc.summary.en}\n\nAsk a more specific question about this document to inspect its rules in detail.`,
    };
  }

  // Default contextual demo response
  const altEn = [
    'In DEMO MODE, I can answer questions grounded in ARIA INDUSTRY sample policies across HR, Sales, Finance, IT Support, Warehouse, and Procurement. Try asking about annual leave carry-over, Q3 pump sales, 3-way invoice matching, IT SLAs, AX-400 stock, or RFQ thresholds.',
    'This simulated assistant responds using local ARIA INDUSTRY sample documents (~150 staff across 8 departments). Select a specific department context or reference a topic like "leave policy", "Q3 sales", "RFQ quotes", or "VPN SLA" for detailed answers.',
  ];
  const altFa = [
    'در حالت دمو می‌توانم پرسش‌های شما را بر اساس اسناد نمونه آریا صنعت در حوزه‌های منابع انسانی، فروش، مالی، پشتیبانی IT، انبار و تدارکات پاسخ دهم. برای نمونه درباره انتقال مرخصی، فروش فصل سوم، تطبیق سه‌جانبه فاکتور، SLA تیکت‌های IT یا موجودی انبار بپرسید.',
    'این دستیار شبیه‌سازی‌شده بر پایه داده‌های نمونه سازمان آریا صنعت (حدود ۱۵۰ پرسنل در ۸ دپارتمان) پاسخ می‌دهد. برای دریافت پاسخ دقیق‌تر می‌توانید دپارتمان زمینه را انتخاب کنید یا درباره موضوعاتی مثل «سیاست‌نامه مرخصی»، «گزارش فروش» یا «استعلام سه قیمت» بپرسید.',
  ];

  return {
    referencedDocIds: [],
    text: lang === 'fa' ? altFa[variationSeed % altFa.length] : altEn[variationSeed % altEn.length],
  };
}
