/* ==========================================================
   Language (English / Arabic) and theme (dark / light).
   Loaded in <head> so the page starts in the right direction and colours.
   Pick with ?lang=ar|en and ?theme=light|dark, the HUD buttons, or the L / T keys.
   Choice is remembered in this browser.
   Arabic: every English string maps to its translation below. To change wording,
   edit the Arabic side; to add a string, add a line. Untranslated text stays English.
   ========================================================== */
(function () {
  "use strict";
  const q = new URLSearchParams(location.search);
  const pick = (k, ok, def) => {
    let v = q.get(k);
    if (ok.includes(v)) { try { localStorage.setItem("coralya-" + k, v); } catch (_) {} return v; }
    try { v = localStorage.getItem("coralya-" + k); } catch (_) {}
    return ok.includes(v) ? v : def;
  };
  const LANG = pick("lang", ["en", "ar"], "en");
  const THEME = pick("theme", ["dark", "light"], "dark");
  const html = document.documentElement;
  html.lang = LANG;
  html.dir = LANG === "ar" ? "rtl" : "ltr";
  html.dataset.theme = THEME;
  window.LANG = LANG;
  window.THEME = THEME;

  const AR = {
    /* ---- stages, groups, devices ---- */
    "Book": "الحجز", "Before arrival": "قبل الوصول", "Arrival": "الوصول", "In stay": "أثناء الإقامة", "Departure": "المغادرة", "After": "بعد المغادرة",
    "Guests & clients": "الضيوف والعملاء", "Front of house": "الواجهة الأمامية", "Back of house": "العمليات الخلفية", "Office": "الإدارة",
    "Staff phone app": "تطبيق جوال الموظفين", "Tablet": "جهاز لوحي", "Desk · web app": "مكتب · تطبيق ويب", "Kitchen screen": "شاشة المطبخ",
    "Guest website": "موقع الضيوف", "WhatsApp": "واتساب", "Partner portal": "بوابة الشركاء",

    /* ---- phases ---- */
    "Start": "البداية", "W1 – W5": "الأسبوع 1 – 5", "Gate 1 · W5 · revenue results": "البوابة 1 · الأسبوع 5 · نتائج الإيرادات",
    "AI rate sheet every morning": "أسعار الذكاء الاصطناعي كل صباح", "Housekeeping & repairs on phones": "التدبير والصيانة على الجوال", "Owner flash at 07:00": "ملخص المالك الساعة 07:00",
    "Core switch": "الانتقال الأساسي", "W6 – W9": "الأسبوع 6 – 9", "Gate 2 · W8 · go / no-go": "البوابة 2 · الأسبوع 8 · قرار الانطلاق",
    "Front desk, folios, night audit": "الاستقبال والفواتير والتدقيق الليلي", "Booking site + channel manager": "موقع الحجز + مدير القنوات", "ZATCA · Shomoos · NTMP live": "تشغيل زاتكا · شموس · NTMP",
    "Complete": "الاكتمال", "W9 – W12": "الأسبوع 9 – 12", "Gate 3 · W12 · accept & hand over": "البوابة 3 · الأسبوع 12 · القبول والتسليم",
    "Restaurant POS + kitchen screen": "نقاط بيع المطعم + شاشة المطبخ", "Partner portal & CRM": "بوابة الشركاء وإدارة العملاء", "Ledger, purchasing, payroll, BI": "الحسابات والمشتريات والرواتب والتقارير",
    "Later": "لاحقاً", "After handover": "بعد التسليم", "Quoted separately": "يُسعّر بشكل منفصل",
    "Guest mobile app": "تطبيق جوال للضيوف", "Spa & events": "السبا والفعاليات", "Loyalty programme": "برنامج الولاء", "Second hotel": "الفندق الثاني",

    /* ---- agreement + first weeks ---- */
    "These 22 roles are everyone who uses the system": "هذه الأدوار الـ22 هي كل من يستخدم النظام",
    "Each journey matches how we really work": "كل رحلة تطابق طريقة عملنا الفعلية",
    "Phase-1 screens are where we start": "نبدأ بشاشات المرحلة الأولى",
    "Go-live order: revenue & housekeeping → front desk → outlets & office": "ترتيب التشغيل: الإيرادات والتدبير ← الاستقبال ← المنافذ والإدارة",
    "One named staff owner per role tests their screens": "موظف مسؤول لكل دور يختبر شاشاته",
    "Arabic + English on every screen": "العربية والإنجليزية في كل شاشة",
    "Gates at W5 · W8 · W12 — we decide at each": "بوابات في الأسابيع 5 · 8 · 12 — نقرر عند كل منها",
    "Every change goes through one shared change list": "كل تغيير يمر عبر قائمة تغييرات مشتركة واحدة",
    "Day 1": "اليوم 1", "Kick-off": "الانطلاق", "Week 1": "الأسبوع 1", "Name role owners": "تسمية مسؤولي الأدوار", "Old PMS data access": "الوصول لبيانات النظام القديم",
    "Week 2": "الأسبوع 2", "Clickable Phase-1 screens": "نماذج تفاعلية لشاشات المرحلة 1", "Test with real staff": "اختبار مع الموظفين الفعليين",

    /* ---- guest ---- */
    "Guest": "الضيف", "from search to review.": "من البحث إلى التقييم.", "Phone · web · WhatsApp": "جوال · ويب · واتساب",
    "Books online": "يحجز أونلاين", "Gets pre-arrival": "رسالة قبل الوصول", "Arrives": "يصل", "Orders by QR": "يطلب عبر QR", "Gets e-invoice": "يستلم الفاتورة", "Leaves review": "يكتب تقييماً",
    "Find & book": "البحث والحجز", "Pre-arrival": "قبل الوصول", "Check-in": "تسجيل الدخول", "Dine & request": "الطعام والطلبات", "Check-out": "تسجيل الخروج", "Review": "التقييم",
    "Booking site": "موقع الحجز", "Dates & guests": "التواريخ والضيوف", "Room types & rates": "أنواع الغرف والأسعار", "Pay · mada · Apple Pay": "الدفع · مدى · Apple Pay",
    "Arrival time?": "وقت الوصول؟", "15:00 please": "الساعة 15:00 لو سمحت", "Any requests?": "أي طلبات؟", "Extra pillows": "وسائد إضافية",
    "QR menu & requests": "قائمة QR والطلبات", "Menu by outlet": "القائمة حسب المنفذ", "Charge to room": "على حساب الغرفة", "Ask housekeeping": "طلب تدبير",
    "e-Invoice & review": "الفاتورة والتقييم", "Your invoice (ZATCA QR)": "فاتورتك (رمز زاتكا)", "Thank you!": "شكراً لكم!", "Rate your stay ★": "قيّم إقامتك ★",

    /* ---- client ---- */
    "Company & tour operator": "الشركات ومنظمو الرحلات", "from lead to loyal account.": "من فرصة إلى عميل دائم.",
    "Signs contract": "يوقّع العقد", "Sends rooming list": "يرسل قائمة النزلاء", "Gets invoice": "يستلم الفاتورة", "Account review": "مراجعة الحساب",
    "Enquiry": "استفسار", "Quote": "عرض سعر", "Contract": "العقد", "Rooming list": "قائمة النزلاء", "Invoices": "الفواتير",
    "Quote & contract": "العرض والعقد", "Dates & rooms": "التواريخ والغرف", "Contract rate": "سعر العقد", "Accept & sign": "قبول وتوقيع",
    "Upload names": "رفع الأسماء", "Room types": "أنواع الغرف", "Changes before cut-off": "التعديل قبل الموعد النهائي",
    "Statement": "كشف الحساب", "Open invoices": "الفواتير المفتوحة", "ZATCA PDFs": "ملفات زاتكا PDF", "Payments": "المدفوعات",
    "Account dashboard": "لوحة الحساب", "Room nights": "ليالي الغرف", "Spend": "الإنفاق", "Upcoming stays": "الإقامات القادمة",

    /* ---- sales ---- */
    "Sales & reservations": "المبيعات والحجوزات", "every enquiry to a booking.": "كل استفسار يصبح حجزاً.",
    "Quotes & confirms": "يسعّر ويؤكد", "Confirms details": "يؤكد التفاصيل", "Follows up": "يتابع",
    "New lead": "فرصة جديدة", "Check availability": "فحص التوفر", "Build quote": "إعداد العرض", "Contract → rate + block": "العقد ← سعر + حجز غرف",
    "Confirm booking": "تأكيد الحجز", "Follow up": "المتابعة",
    "Leads pipeline": "مسار الفرص", "Stages": "المراحل", "Source": "المصدر", "Next action": "الإجراء التالي",
    "Availability & rates": "التوفر والأسعار", "90-day grid": "جدول 90 يوماً", "By room type": "حسب نوع الغرفة", "Group blocks": "حجوزات المجموعات",
    "Quote builder": "منشئ العروض", "Rate plan": "خطة السعر", "Send PDF / WhatsApp": "إرسال PDF / واتساب",
    "Reservation": "الحجز", "Guest search": "البحث عن ضيف", "Rate & deposit": "السعر والعربون", "Company billing": "فوترة الشركات",

    /* ---- reception ---- */
    "Receptionist": "موظف الاستقبال", "arrivals to cash-up.": "من الوصول إلى إغلاق الصندوق.", "Front-desk PC": "حاسوب الاستقبال",
    "Checks in · scans ID": "يسجل الدخول · يمسح الهوية", "Posts charges": "يقيد الرسوم", "Checks out": "يسجل الخروج",
    "Today's arrivals": "وصول اليوم", "Scan ID": "مسح الهوية", "Room & key": "الغرفة والمفتاح", "Post charges": "قيد الرسوم", "Close shift": "إغلاق الوردية",
    "Arrivals & departures": "الوصول والمغادرة", "Arrivals list": "قائمة الوصول", "VIP · returning": "كبار الضيوف · العائدون", "Rooms ready": "الغرف الجاهزة",
    "ID / passport scan": "مسح الهوية / الجواز", "Shomoos auto-report": "إبلاغ شموس تلقائياً", "Deposit & key": "العربون والمفتاح",
    "Room rack": "لوحة الغرف", "Drag stays": "سحب الإقامات", "Room status": "حالة الغرفة", "Out of order": "خارج الخدمة",
    "Guest folio": "حساب الضيف", "Charges & payments": "الرسوم والمدفوعات", "Split / company bill": "تقسيم / فاتورة شركة", "ZATCA invoice": "فاتورة زاتكا",
    "Cashier shift": "وردية الصندوق", "Cash count": "عدّ النقد", "Card totals": "إجمالي البطاقات", "Hand-over": "التسليم",

    /* ---- waiter ---- */
    "Waiter & outlet cashier": "النادل وكاشير المنفذ", "every sale in the right place.": "كل بيع في مكانه الصحيح.", "Tablet POS": "نقطة بيع لوحية",
    "Serves · charges room": "يخدم · يحمّل الغرفة", "Open table": "فتح طاولة", "Take order": "أخذ الطلب", "Send to kitchen": "إرسال للمطبخ",
    "Charge room?": "على الغرفة؟", "Pay · ZATCA": "الدفع · زاتكا",
    "Tables": "الطاولات", "Floor plan": "مخطط الصالة", "Open checks": "الفواتير المفتوحة", "QR orders": "طلبات QR",
    "Order": "الطلب", "Menu": "القائمة", "Modifiers": "الإضافات", "Course": "الطبق",
    "Payment": "الدفع", "Room still in house?": "الضيف ما زال مقيماً؟", "Card / cash": "بطاقة / نقد", "ZATCA QR": "رمز زاتكا",

    /* ---- room attendant ---- */
    "Room attendant": "عامل الغرف", "one tap per room.": "لمسة واحدة لكل غرفة.", "Phone app · offline": "تطبيق جوال · بدون إنترنت",
    "Preps VIP room": "يجهز غرفة كبار الضيوف", "Cleans · minibar": "ينظف · الميني بار", "Turns the room": "يجهز الغرفة للضيف التالي",
    "My rooms": "غرفي", "Clean": "التنظيف", "Minibar": "الميني بار", "Report fault": "الإبلاغ عن عطل", "Lost & found": "المفقودات", "Mark clean": "تحديد كنظيفة",
    "Rooms by priority": "الغرف حسب الأولوية", "Tap status": "تحديث الحالة بلمسة", "Works offline": "يعمل بدون إنترنت",
    "Room checklist": "قائمة فحص الغرفة", "Checklist": "قائمة الفحص", "Minibar count": "جرد الميني بار", "Photo": "صورة",
    "Report a fault": "الإبلاغ عن عطل", "Category": "الفئة", "Urgent?": "عاجل؟",

    /* ---- supervisor ---- */
    "Housekeeping supervisor": "مشرف التدبير", "clean, checked, released.": "نظيفة، مفحوصة، جاهزة.", "Tablet + phone": "جهاز لوحي + جوال",
    "Releases room": "يطلق الغرفة", "Inspects": "يفحص", "Room board": "لوحة الغرف", "Assign rooms": "توزيع الغرف", "Inspect": "الفحص",
    "Release to desk": "إطلاق للاستقبال", "Day report": "تقرير اليوم",
    "All rooms by floor": "كل الغرف حسب الطابق", "Drag to assign": "اسحب للتوزيع", "Block out of order": "إيقاف غرفة معطلة",
    "Inspection": "الفحص", "Checklist score": "نتيجة الفحص", "Pass / redo": "ناجح / إعادة",

    /* ---- maintenance ---- */
    "Maintenance technician": "فني الصيانة", "from fault to back on sale.": "من العطل إلى العودة للبيع.", "Phone app": "تطبيق جوال",
    "Fixes the AC": "يصلح المكيف", "Room back on sale": "الغرفة متاحة للبيع",
    "Ticket arrives": "وصول البلاغ", "Asset history": "سجل الأصل", "Fix + photo": "الإصلاح + صورة", "Need a part": "طلب قطعة",
    "Close → on sale": "إغلاق ← متاحة للبيع", "Planned jobs": "الصيانة الدورية",
    "My tickets": "بلاغاتي", "By urgency": "حسب الأولوية", "Room / area": "الغرفة / المنطقة", "Time left": "الوقت المتبقي",
    "Ticket": "البلاغ", "Photos": "الصور", "Parts used": "القطع المستخدمة", "Close & release room": "إغلاق وإطلاق الغرفة",
    "Repeat faults": "الأعطال المتكررة", "Warranty": "الضمان",

    /* ---- chef ---- */
    "Chef & kitchen": "الشيف والمطبخ", "orders in, waste down.": "طلبات أكثر، هدر أقل.", "Kitchen screen + tablet": "شاشة المطبخ + جهاز لوحي",
    "Cooks room service": "يطهو خدمة الغرف", "Order on screen": "الطلب على الشاشة", "Cook by station": "الطهي حسب القسم", "Bump when ready": "تأكيد الجاهزية",
    "Stock deducted": "خصم المخزون", "Low stock → request": "نقص المخزون ← طلب", "Log waste": "تسجيل الهدر",
    "Kitchen display": "شاشة المطبخ", "Grill": "المشويات", "Cold": "البارد", "Pastry": "المعجنات",
    "Recipes & costing": "الوصفات والتكلفة", "Recipe cards": "بطاقات الوصفات", "Cost per plate": "تكلفة الطبق", "Allergens": "مسببات الحساسية",
    "Store request": "طلب من المستودع", "Items & qty": "الأصناف والكميات", "Needed by": "مطلوب قبل", "Waste log": "سجل الهدر",

    /* ---- storekeeper ---- */
    "Storekeeper & purchasing": "أمين المستودع والمشتريات", "request to paid.": "من الطلب إلى السداد.", "Desk + phone": "مكتب + جوال",
    "Request arrives": "وصول الطلب", "Approve PO": "اعتماد أمر الشراء", "Receive goods": "استلام البضاعة", "3-way match": "المطابقة الثلاثية",
    "Issue to kitchen": "الصرف للمطبخ", "Stock count": "جرد المخزون",
    "Requests & POs": "الطلبات وأوامر الشراء", "Requests": "الطلبات", "PO approval": "اعتماد أمر الشراء", "Suppliers": "الموردون",
    "Goods receipt": "استلام البضاعة", "Scan PO": "مسح أمر الشراء", "Photo of delivery": "صورة التسليم", "Short / damaged": "ناقص / تالف",
    "Count by store": "الجرد حسب المستودع", "Variance": "الفروقات",

    /* ---- revenue ---- */
    "Revenue manager": "مدير الإيرادات", "08:00, every day.": "الساعة 08:00، كل يوم.",
    "Prices every day": "يسعّر يومياً", "Reads reviews": "يقرأ التقييمات",
    "Open rate sheet": "فتح جدول الأسعار", "Pace & market": "وتيرة الحجز والسوق", "Approve / change": "اعتماد / تعديل",
    "Publish everywhere": "النشر في كل القنوات", "Review signals": "مؤشرات التقييمات", "Override log": "سجل التعديلات اليدوية",
    "Morning rate sheet": "جدول أسعار الصباح", "90 days × room type": "90 يوماً × نوع الغرفة", "AI vs current": "الذكاء الاصطناعي مقابل الحالي", "Approve all": "اعتماد الكل",
    "Pace curve": "منحنى الوتيرة", "Competitor rates": "أسعار المنافسين", "Events": "الفعاليات",
    "Reputation": "السمعة", "Score by area": "التقييم حسب المجال", "Review inbox": "صندوق التقييمات", "Reply drafts": "مسودات الردود",

    /* ---- accountant ---- */
    "Accountant": "المحاسب", "night audit to month end.": "من التدقيق الليلي إلى إقفال الشهر.",
    "Night audit": "التدقيق الليلي", "B2B invoice cleared": "اعتماد فاتورة الشركات", "ZATCA queue": "قائمة زاتكا", "Company balances": "أرصدة الشركات",
    "Pay suppliers": "سداد الموردين", "Close month": "إقفال الشهر", "Report": "التقرير",
    "Exceptions": "الاستثناءات", "Shift totals": "إجماليات الورديات", "Lock the day": "إقفال اليوم",
    "e-Invoice queue": "قائمة الفواتير الإلكترونية", "Cleared · reported": "معتمدة · مُبلّغ عنها", "Rejected → fix": "مرفوضة ← تصحيح",
    "City ledger": "ذمم الشركات", "Statements": "كشوف الحساب", "Ageing": "أعمار الديون",
    "Payables": "الدائنون", "PO · receipt · invoice": "أمر شراء · استلام · فاتورة", "Payment run": "دفعة السداد",
    "Ledger & close": "الأستاذ العام والإقفال", "Journal": "القيود", "Trial balance": "ميزان المراجعة", "Month close": "إقفال الشهر",

    /* ---- hr ---- */
    "HR & payroll": "الموارد البشرية والرواتب", "roster to Mudad.": "من جدول المناوبات إلى مدد.",
    "Build roster": "إعداد جدول المناوبات", "Clock in": "تسجيل الحضور", "Leave & swaps": "الإجازات والتبديل", "Payroll prep": "تجهيز الرواتب",
    "Mudad file": "ملف مدد", "Saudisation": "السعودة",
    "Roster": "جدول المناوبات", "Week grid": "جدول الأسبوع", "By department": "حسب القسم", "Cover gaps": "سد النقص",
    "Clock in / out": "الحضور / الانصراف", "My shifts": "وردياتي", "Leave request": "طلب إجازة",
    "Hours & overtime": "الساعات والعمل الإضافي", "Mudad export": "تصدير مدد", "Saudisation %": "نسبة السعودة",

    /* ---- owner ---- */
    "Owner & GM": "المالك والمدير العام", "2 minutes a day.": "دقيقتان في اليوم.", "Phone + desk": "جوال + مكتب",
    "Daily flash": "الملخص اليومي", "Complaint alert": "تنبيه شكوى", "Month result": "نتيجة الشهر",
    "07:00 flash": "ملخص 07:00", "Dashboard": "لوحة المؤشرات", "Approvals": "الموافقات", "Gate decisions": "قرارات البوابات",
    "Occupancy 71%": "الإشغال 71%", "ADR 232 · RevPAR 165": "متوسط السعر 232 · العائد للغرفة 165", "3 repairs late": "3 صيانات متأخرة",
    "Rate overrides": "تعديلات الأسعار", "Discounts": "الخصومات", "POs over limit": "أوامر شراء فوق الحد",
    "Owner dashboard": "لوحة المالك", "KPIs": "المؤشرات", "Channels": "القنوات", "Needs attention": "يحتاج متابعة",


    /* ---- roles added from the Kwentra role list ---- */
    "Front office manager": "مدير المكتب الأمامي", "approves, overrides, fixes.": "يعتمد ويستثني ويصلح.", "Handles VIPs & groups": "يتابع كبار الضيوف والمجموعات",
    "Shift briefing": "إيجاز الوردية", "Approve rate override": "اعتماد تعديل السعر", "Cancel · no-show fee": "الإلغاء · رسوم عدم الحضور",
    "Group split & moves": "تقسيم المجموعات والنقل", "Check cashier shifts": "مراجعة ورديات الصندوق", "Hand over to night": "التسليم للوردية الليلية",
    "Shift board": "لوحة الوردية", "Arrivals vs rooms ready": "الوصول مقابل الغرف الجاهزة", "Overbooking risk": "خطر الحجز الزائد", "VIPs & groups": "كبار الضيوف والمجموعات",
    "Desk approvals": "موافقات الاستقبال", "Rate below limit": "سعر أقل من الحد", "Waive cancellation fee": "إعفاء من رسوم الإلغاء", "Refunds": "المبالغ المستردة",
    "Night auditor": "المدقق الليلي", "close the day, open the next.": "يقفل اليوم ويفتح التالي.",
    "In-house & no-shows": "المقيمون وعدم الحضور", "Post room & tax": "قيد الغرفة والضريبة", "Balance folios & shifts": "موازنة الحسابات والورديات",
    "ZATCA check": "فحص زاتكا", "Roll business date": "ترحيل يوم العمل", "Morning reports": "تقارير الصباح",
    "Night reports": "تقارير الليل", "Manager's report": "تقرير المدير", "Arrivals pack": "ملف الوصول", "Offline backup pack": "ملف الطوارئ دون اتصال",
    "Guest relations & bell desk": "علاقات الضيوف والحمّالون", "know them, fix it fast.": "نعرفهم ونحل بسرعة.", "Tablet + phone": "جهاز لوحي + جوال",
    "Preps VIP welcome": "يجهز استقبال كبار الضيوف", "Solves complaint": "يحل الشكوى",
    "VIP & returning list": "قائمة كبار الضيوف والعائدين", "Pre-arrival requests": "طلبات ما قبل الوصول", "Welcome & luggage": "الاستقبال والأمتعة",
    "Complaint → task": "شكوى ← مهمة", "Follow until fixed": "المتابعة حتى الحل", "Courtesy call": "اتصال مجاملة",
    "VIP & arrivals": "كبار الضيوف والوصول", "Returning guests": "الضيوف العائدون", "Preferences": "التفضيلات", "Luggage & escort": "الأمتعة والمرافقة",
    "Guest cases": "حالات الضيوف", "Open complaints": "الشكاوى المفتوحة", "Owner & deadline": "المسؤول والموعد", "Guest told when done": "إبلاغ الضيف عند الحل",
    "Outlet manager": "مدير المنفذ", "menus, voids, end of day.": "القوائم والإلغاءات ونهاية اليوم.", "Tablet + desk": "جهاز لوحي + مكتب",
    "Menu & prices": "القائمة والأسعار", "Breakfast check": "تحقق الإفطار", "Approve void / discount": "اعتماد إلغاء / خصم",
    "Cashier close": "إقفال الكاشير", "End of day": "نهاية اليوم", "Sales & food cost": "المبيعات وتكلفة الطعام",
    "Menu & outlet setup": "إعداد القائمة والمنفذ", "Items & modifiers": "الأصناف والإضافات", "Prices by outlet": "الأسعار حسب المنفذ", "Sales by item": "المبيعات حسب الصنف",
    "Meal plan included?": "الوجبة مشمولة؟", "Covers count": "عدد الضيوف",
    "Voids & day close": "الإلغاءات وإقفال اليوم", "Void / discount approvals": "موافقات الإلغاء / الخصم", "Cashier totals": "إجماليات الكاشير", "Day close": "إقفال اليوم",
    "Storekeeper": "أمين المستودع", "in, out, counted.": "وارد وصادر وجرد.", "Phone + tablet": "جوال + جهاز لوحي",
    "Expected deliveries": "التوريدات المتوقعة", "Receive vs PO": "الاستلام مقابل أمر الشراء", "Issue to departments": "الصرف للأقسام", "Store to store transfer": "التحويل بين المستودعات",
    "Issues & transfers": "الصرف والتحويلات", "Requests to fill": "طلبات للتنفيذ", "Store → store": "مستودع ← مستودع", "Signed by receiver": "توقيع المستلم",
    "Purchasing & cost control": "المشتريات ومراقبة التكاليف", "best price, no leaks.": "أفضل سعر، بلا هدر.",
    "Approved request": "طلب معتمد", "Compare quotes": "مقارنة العروض", "PO through approval levels": "أمر الشراء عبر مستويات الاعتماد",
    "Recipe & room cost": "تكلفة الوصفة والغرفة", "Month-end stock value": "قيمة المخزون آخر الشهر",
    "Quote comparison": "مقارنة العروض", "Suppliers side by side": "الموردون جنباً إلى جنب", "Best price": "أفضل سعر", "Choose & justify": "الاختيار والتبرير",
    "Cost control": "مراقبة التكاليف", "Food cost %": "نسبة تكلفة الطعام", "Cost per occupied room": "التكلفة لكل غرفة مشغولة", "Variance by store": "الفروقات حسب المستودع",
    "Department head": "رئيس القسم", "my team, my budget.": "فريقي وميزانيتي.",
    "Team today": "الفريق اليوم", "Request supplies": "طلب مستلزمات", "Approve requests · level 1": "اعتماد الطلبات · المستوى 1",
    "Approve store usage": "اعتماد الصرف من المستودع", "Department KPIs": "مؤشرات القسم", "Cost vs budget": "التكلفة مقابل الميزانية",
    "Department view": "لوحة القسم", "Staff on shift": "الموظفون في الوردية", "Open tasks": "المهام المفتوحة",
    "My approvals": "موافقاتي", "Purchase requests": "طلبات الشراء", "Store usage": "الصرف من المستودع", "Transfers": "التحويلات",
    "Income auditor": "مدقق الإيرادات", "every riyal checked by 10:00.": "كل ريال مدقق قبل 10:00.",
    "Night audit report": "تقرير التدقيق الليلي", "Rates vs contracts": "الأسعار مقابل العقود", "POS vs folios": "نقاط البيع مقابل الحسابات",
    "Cards & cash vs bank": "البطاقات والنقد مقابل البنك", "Corrections": "التصحيحات", "Sign off the day": "اعتماد اليوم",
    "Revenue check": "تدقيق الإيرادات", "Rate exceptions": "استثناءات الأسعار", "Discounts & voids": "الخصومات والإلغاءات", "Comps & rebates": "المجاني والمرتجعات",
    "Payments match": "مطابقة المدفوعات", "Gateway settlement": "تسوية بوابة الدفع", "Terminal batches": "دفعات أجهزة الدفع", "Differences": "الفروقات",
    "ledgers to month end.": "من الدفاتر إلى إقفال الشهر.", "Statements & collection": "كشوف الحساب والتحصيل",
    "System administrator": "مسؤول النظام", "right people, right access.": "الشخص المناسب، الصلاحية المناسبة.",
    "Add a user": "إضافة مستخدم", "Give roles": "منح الأدوار", "Approval limits": "حدود الاعتماد", "Approval chains": "سلاسل الاعتماد",
    "Audit trail": "سجل التدقيق", "Rules & templates": "القواعد والقوالب",
    "Users & roles": "المستخدمون والأدوار", "Roles by job": "الأدوار حسب الوظيفة", "Extra permissions": "صلاحيات إضافية", "2-step sign-in": "الدخول بخطوتين",
    "Approval setup": "إعداد الاعتمادات", "Request · PO · receiving · transfer · usage": "طلب · أمر شراء · استلام · تحويل · صرف", "Up to 4 levels": "حتى 4 مستويات", "Limits by amount": "حدود حسب المبلغ",
    "Who changed what": "من غيّر ماذا", "Money · rates · access": "المال · الأسعار · الصلاحيات", "Cannot be edited": "لا يمكن تعديله",

    /* ---- data flow map ---- */
    "Guest check-in": "تسجيل دخول الضيف", "At the desk": "في الاستقبال", "Lands in": "يصل إلى",
    "Deposit · card": "العربون · بطاقة", "Returning guest?": "ضيف عائد؟", "Shomoos": "شموس", "NTMP": "NTMP",
    "Encrypted guest record": "سجل ضيف مشفر", "Room rack · occupied": "لوحة الغرف · مشغولة", "Folio opened": "فتح الحساب", "Door key encoded": "برمجة مفتاح الباب", "CRM profile": "ملف العميل",
    "Report the guest": "الإبلاغ عن الضيف", "Store in KSA": "حفظ داخل المملكة", "Occupancy report": "تقرير الإشغال", "Assign room": "تخصيص الغرفة",
    "Rate × nights": "السعر × الليالي", "Post deposit": "قيد العربون", "Room → key": "الغرفة ← المفتاح", "Match phone / ID": "مطابقة الجوال / الهوية",
    "OTA booking": "حجز من وكالة إلكترونية", "From Booking.com": "من Booking.com", "Guest name & contact": "اسم الضيف وبياناته", "Dates": "التواريخ",
    "Room type": "نوع الغرفة", "Rate paid": "السعر المدفوع", "Channel": "القناة",
    "Availability −1 everywhere": "التوفر −1 في كل القنوات", "Guest profile": "ملف الضيف", "Commission ledger": "سجل العمولات", "Revenue AI pickup": "تحديث ذكاء الإيرادات",
    "Create booking": "إنشاء الحجز", "Deduct all channels": "خصم من كل القنوات", "Merge or new": "دمج أو جديد", "Commission %": "نسبة العمولة",
    "Channel contract": "عقد القناة", "Pace update": "تحديث الوتيرة",
    "Restaurant sale": "بيع في المطعم", "At the POS": "في نقطة البيع", "Items ordered": "الأصناف المطلوبة", "Room number": "رقم الغرفة", "POS device": "جهاز نقطة البيع",
    "Stock": "المخزون", "ZATCA simplified invoice": "فاتورة زاتكا المبسطة", "Ledger": "الأستاذ العام",
    "Route by station": "توجيه حسب القسم", "Recipe deducts": "خصم حسب الوصفة", "Still checked in?": "ما زال مقيماً؟", "Spend tracked": "تتبع الإنفاق",
    "Report invoice": "الإبلاغ عن الفاتورة", "Device certificate": "شهادة الجهاز", "Post at night audit": "القيد في التدقيق الليلي",
    "At 23:00": "الساعة 23:00", "Produces": "ينتج", "Open folios": "الحسابات المفتوحة", "Room charges": "رسوم الغرف", "Cashier shifts": "ورديات الصندوق",
    "Card settlements": "تسويات البطاقات", "Ledger journal": "قيود الأستاذ", "Manager report": "تقرير المدير", "Business day locked": "إقفال يوم العمل",
    "Exceptions list": "قائمة الاستثناءات", "Post room + VAT": "قيد الغرفة + الضريبة", "Unbalanced?": "غير متوازن؟", "Close cash": "إقفال النقد",
    "Match the bank": "مطابقة البنك", "Occupancy · ADR": "الإشغال · متوسط السعر", "All closed → lock": "الكل مغلق ← إقفال",
    "Guest review": "تقييم الضيف", "From review sites": "من مواقع التقييم", "Becomes": "يتحول إلى", "Review text": "نص التقييم", "Score": "الدرجة",
    "Room mentioned": "غرفة مذكورة", "Staff mentioned": "موظف مذكور", "Area scores": "درجات المجالات", "Repair ticket (person confirms)": "بلاغ صيانة (بتأكيد موظف)",
    "Staff recognition": "تقدير الموظف", "Reply draft": "مسودة الرد", "Reputation → pricing": "السمعة ← التسعير",
    "Tag topics": "تصنيف المواضيع", "Weighted score": "درجة مرجحة", "Fault found": "اكتشاف عطل", "Praise found": "اكتشاف إشادة",
    "Draft AR / EN": "مسودة عربي / إنجليزي", "Reputation input": "مدخل السمعة",
    "direct": "مباشر", "calculated": "محسوب", "lookup": "بحث", "GOV": "حكومي", "gov link": "ربط حكومي",
    "Platform does": "المنصة تقوم بـ",

    /* ---- static slides ---- */
    "Trust Gate · Coralya Hotels Jazan": "ترست جيت · فنادق كوراليا جازان", "Platform plan · 2026": "خطة المنصة · 2026",
    "From the J. Servo proposal · the plan we agree on": "من عرض J. Servo · الخطة التي نتفق عليها",
    "Every user.": "كل مستخدم.", "Every journey.": "كل رحلة.", "Every screen.": "كل شاشة.",
    "roles": "دوراً", "journey steps": "خطوة في الرحلات", "screens to build": "شاشة للتنفيذ", "phases · 12 weeks": "مراحل · 12 أسبوعاً",
    "Click any role to open its journey · press E to edit any label": "اضغط على أي دور لفتح رحلته · اضغط E لتعديل أي نص",
    "02 · The cast": "02 · المستخدمون", "Click a role to open its journey": "اضغط على دور لفتح رحلته",
    "Everyone who touches the platform": "كل من يتعامل مع المنصة", "roles.": "دوراً.", "One system.": "نظام واحد.",
    "W1–5": "أ 1–5", "W6–9": "أ 6–9", "W9–12": "أ 9–12",
    "03 · Service blueprint": "03 · مخطط الخدمة", "Hover a stage · click a role": "مرّر على مرحلة · اضغط على دور",
    "One guest stay": "إقامة ضيف واحدة", "One stay.": "إقامة واحدة.", "Every role.": "كل الأدوار.",
    "26 · Behind the screens": "26 · خلف الشاشات", "Hover to trace · click a step to mark it": "مرّر للتتبع · اضغط على خطوة لتمييزها",
    "What one tap sets moving": "ما تحركه لمسة واحدة", "Behind the screens,": "خلف الشاشات،", "data flows.": "تتدفق البيانات.",
    "Direct": "مباشر", "Calculated": "محسوب", "Lookup": "بحث", "Gov link": "ربط حكومي",
    "Click a step": "اضغط على خطوة", "1× · discuss": "1× · للنقاش", "2× · out of scope": "2× · خارج النطاق", "3× · restore": "3× · استعادة", "0 marked": "لا شيء محدد",
    "27 · Screen inventory": "27 · قائمة الشاشات", "Filter by phase · click a screen to see its journey": "صفِّ حسب المرحلة · اضغط على شاشة لرؤية رحلتها",
    "What gets built": "ما سيتم بناؤه", "screens,": "شاشة،", "7 places.": "في 7 أماكن.",
    "28 · Where it is going": "28 · إلى أين نتجه", "Each phase ends at a gate · we decide there": "كل مرحلة تنتهي ببوابة · وهناك نقرر",
    "Go-live order": "ترتيب التشغيل", "Start small.": "نبدأ صغيراً.", "Switch. Complete.": "ننتقل. نكمل.",
    "29 · Agreement": "29 · الاتفاق", "Click to tick · saved in this browser": "اضغط للتأشير · يُحفظ في هذا المتصفح",
    "Before we leave the room": "قبل أن نغادر الاجتماع", "What we": "ما", "agree today.": "نتفق عليه اليوم.",
    "agreed": "تم الاتفاق", "Plan agreed": "الخطة معتمدة", "First two weeks": "أول أسبوعين",
    "30 · Close": "30 · الختام", "Thank you": "شكراً لكم", "In one line": "في سطر واحد",
    "One plan. Agreed.": "خطة واحدة. متفق عليها.", "Then built.": "ثم تُبنى.",
    "Roles": "الأدوار", "Journey steps": "خطوات الرحلات", "Screens": "الشاشات", "Gates": "البوابات",

    /* ---- chrome ---- */
    "Coralya Platform — User Journeys & Plan": "منصة كوراليا — رحلات المستخدمين والخطة",
    "Overview": "كل الشرائح", "✎ Edit": "✎ تعديل", "✎ Edit mode": "✎ وضع التعديل",
    "Click text to retype · drag diagram pieces · Alt+click hides an item · saved in this browser": "اضغط على النص لتعديله · اسحب عناصر الرسم · Alt+نقرة لإخفاء عنصر · يُحفظ في هذا المتصفح",
    "Reset this slide": "إعادة هذه الشريحة", "Reset all": "إعادة الكل", "Done": "تم",
    "All slides": "كل الشرائح", "Click a slide · Esc to close": "اضغط على شريحة · Esc للإغلاق",
    "Keyboard shortcuts": "اختصارات لوحة المفاتيح", "Next / previous": "التالي / السابق", "First / last": "الأولى / الأخيرة",
    "Edit mode": "وضع التعديل", "Full screen": "ملء الشاشة", "Print / save as PDF": "طباعة / حفظ PDF", "Close": "إغلاق",
    "Language": "اللغة", "Light / dark": "فاتح / داكن",
    "Title": "العنوان", "Who uses it": "من يستخدمه", "One stay, every role": "إقامة واحدة، كل الأدوار",
    "Behind the screens": "خلف الشاشات", "Screen inventory": "قائمة الشاشات", "Where it is going": "إلى أين نتجه", "What we agree today": "ما نتفق عليه اليوم",
    "Previous (←)": "السابق (←)", "Next (→)": "التالي (→)", "Overview (O)": "كل الشرائح (O)", "Edit mode (E)": "وضع التعديل (E)", "Full screen (F)": "ملء الشاشة (F)",
    "Language (L)": "اللغة (L)", "Light / dark (T)": "فاتح / داكن (T)",
    "Intro": "مقدمة", "Cast": "المستخدمون", "Blueprint": "المخطط", "Journeys": "الرحلات", "Data flow": "تدفق البيانات", "Closing": "الختام", "Plan": "الخطة", "Agree": "الاتفاق",
  };

  Object.assign(AR, window.AR_EXTRA || {}); // pages can add their own strings (landing/ar.js)

  const T = (s) => {
    if (LANG !== "ar" || s == null) return s;
    const k = String(s).trim();
    return Object.prototype.hasOwnProperty.call(AR, k) ? AR[k] : s;
  };
  // translate every text node and the title / data-title / data-section attributes under root
  function translateTree(root) {
    if (LANG !== "ar") return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.parentNode && /^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
    });
    const nodes = [];
    while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach((n) => {
      const k = n.nodeValue.trim();
      if (!k || !Object.prototype.hasOwnProperty.call(AR, k)) return;
      n.nodeValue = n.nodeValue.replace(k, AR[k]);
    });
    if (root === document.body) document.title = T(document.title);
    root.querySelectorAll("[title], [data-title], [data-section]").forEach((el) => {
      ["title", "data-title", "data-section"].forEach((a) => { if (el.hasAttribute(a)) el.setAttribute(a, T(el.getAttribute(a))); });
    });
  }
  window.T = T;
  window.translateTree = translateTree;
  window.setPref = (k, v) => {
    try { localStorage.setItem("coralya-" + k, v); } catch (_) {}
    const u = new URL(location.href);
    u.searchParams.delete(k);
    if (k === "theme") { html.dataset.theme = v; window.THEME = v; history.replaceState(null, "", u); return; }
    location.replace(u.toString());
  };
})();
