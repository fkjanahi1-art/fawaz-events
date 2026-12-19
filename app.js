// Shared code for every page: database client, language, formatting, helpers.
const C = window.CONFIG;
const sb = window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY);

const T = {
  ar: {
    brand: C.BRAND_AR, upcoming: "الفعاليات القادمة", noEvents: "ما فيه فعاليات قادمة حالياً.", organizers: "دخول المنظمين",
    addcal: "أضف للتقويم", dir: "الاتجاهات", qrnote: "ⓘ تذكرتك رمز QR تعرضه عند الباب، ما تحتاج تطبعه.", about: "عن الفعالية",
    free: "مجاناً", quick: "التسجيل أقل من دقيقة", reg: "سجّل", closed: "التسجيل مغلق", full: "اكتمل العدد",
    seatsLeft: n => `باقي ${n} مقعد`, closesOn: "يغلق التسجيل في ",
    regh: "التسجيل", regp: "عبّ بياناتك وبتوصلك التذكرة فوراً.", name: "الاسم الكامل", phone: "رقم الهاتف", email: "البريد الإلكتروني",
    cancel: "إلغاء", confirm: "تأكيد التسجيل", sending: "جاري التسجيل…",
    tixh: "تذكرتك", done: "تم التسجيل ✓", saveLink: "احفظ هذي الصفحة أو صوّرها، فيها تذكرتك.", copyLink: "نسخ رابط التذكرة", openEvent: "صفحة الفعالية",
    attendedT: "تم تسجيل حضورك ✓", ticketNF: "التذكرة غير موجودة.", eventNF: "الفعالية غير موجودة أو غير منشورة.",
    errFill: "عبّ كل الحقول المطلوبة بشكل صحيح.", errDup: "هذا الرقم مسجّل في الفعالية من قبل.", errClosed: "التسجيل مغلق.", errFull: "اكتمل العدد.", errNet: "صار خطأ، حاول مرة ثانية.",
    yes: "نعم", copied: "تم النسخ", choose: "اختر…",
    // auth
    login: "تسجيل الدخول", signup: "حساب جديد", password: "كلمة المرور", haveAcc: "عندك حساب؟ سجّل دخول", noAcc: "ما عندك حساب؟ سوّ حساب منظّم",
    checkEmail: "تم إنشاء الحساب. إذا طلب منك تأكيد البريد، افتح الإيميل وأكده ثم سجّل دخول.", badLogin: "البريد أو كلمة المرور غير صحيحة.",
    logout: "خروج", pending: "حسابك بانتظار موافقة المسؤول. بتقدر تسوي فعاليات بعد الموافقة.",
    // dashboard
    myEvents: "فعالياتي", allEvents: "كل الفعاليات", users: "المستخدمين", newEvent: "+ فعالية جديدة",
    draft: "مسودة", live: "منشورة", past: "انتهت", registered: "مسجّل", attended: "حضر", capacity: "السعة", rate: "نسبة الحضور",
    edit: "تعديل", del: "حذف", view: "عرض", checkin: "تسجيل الحضور", export: "تصدير Excel", publicLink: "رابط التسجيل", copy: "نسخ",
    title: "عنوان الفعالية", descr: "الوصف", location: "المكان", mapUrl: "رابط الموقع (Google Maps)", starts: "يبدأ", ends: "ينتهي",
    closes: "آخر موعد للتسجيل (اختياري)", cap: "الحد الأقصى للمسجلين (اختياري)", publish: "منشورة (تظهر للناس)",
    fields: "أسئلة إضافية في التسجيل", addField: "+ سؤال", fLabel: "السؤال", fType: "النوع", fReq: "مطلوب", fOpts: "الخيارات (افصلها بفاصلة)",
    tText: "نص", tNumber: "رقم", tSelect: "قائمة اختيار", tCheck: "مربع تأكيد",
    save: "حفظ", saved: "تم الحفظ", back: "← رجوع", confirmDel: "متأكد تبي تحذف؟ ما تقدر ترجع عنها.",
    search: "بحث بالاسم أو الرقم أو الرمز…", code: "الرمز", time: "وقت التسجيل", status: "الحالة", actions: "",
    markIn: "سجّل حضور", undo: "تراجع", scanTitle: "امسح تذكرة", startCam: "تشغيل الكاميرا", stopCam: "إيقاف الكاميرا", manual: "أو اكتب الرمز",
    check: "تحقق", okIn: "أهلاً ", already: "سجّل حضوره قبل: ", notFound: "التذكرة مو لهذي الفعالية أو غير موجودة.", camErr: "ما قدرنا نفتح الكاميرا. استخدم إدخال الرمز.",
    role: "الدور", rPending: "بانتظار الموافقة", rOrganizer: "منظّم", rAdmin: "مسؤول", owner: "المنظّم", none: "ما فيه شي هنا بعد.", noAccess: "ما عندك صلاحية."
  },
  en: {
    brand: C.BRAND_EN, upcoming: "Upcoming events", noEvents: "No upcoming events right now.", organizers: "Organizer login",
    addcal: "Add to calendar", dir: "Directions", qrnote: "ⓘ Your ticket is a QR code you show at the door. No need to print it.", about: "About",
    free: "Free", quick: "Takes less than a minute", reg: "Register", closed: "Registration closed", full: "Fully booked",
    seatsLeft: n => `${n} seats left`, closesOn: "Registration closes on ",
    regh: "Register", regp: "Fill in your details and get your ticket instantly.", name: "Full name", phone: "Phone number", email: "Email",
    cancel: "Cancel", confirm: "Confirm", sending: "Registering…",
    tixh: "Your ticket", done: "You're registered ✓", saveLink: "Save or screenshot this page — it holds your ticket.", copyLink: "Copy ticket link", openEvent: "Event page",
    attendedT: "Checked in ✓", ticketNF: "Ticket not found.", eventNF: "Event not found or not published.",
    errFill: "Please fill in all required fields correctly.", errDup: "This phone number is already registered.", errClosed: "Registration is closed.", errFull: "The event is full.", errNet: "Something went wrong, please try again.",
    yes: "Yes", copied: "Copied", choose: "Choose…",
    login: "Sign in", signup: "New account", password: "Password", haveAcc: "Have an account? Sign in", noAcc: "No account? Create an organizer account",
    checkEmail: "Account created. If asked to confirm your email, open the email, confirm, then sign in.", badLogin: "Wrong email or password.",
    logout: "Sign out", pending: "Your account is waiting for admin approval. You can create events once approved.",
    myEvents: "My events", allEvents: "All events", users: "Users", newEvent: "+ New event",
    draft: "Draft", live: "Published", past: "Ended", registered: "Registered", attended: "Attended", capacity: "Capacity", rate: "Attendance",
    edit: "Edit", del: "Delete", view: "Open", checkin: "Check-in", export: "Export Excel", publicLink: "Registration link", copy: "Copy",
    title: "Event title", descr: "Description", location: "Location", mapUrl: "Map link (Google Maps)", starts: "Starts", ends: "Ends",
    closes: "Registration deadline (optional)", cap: "Max registrations (optional)", publish: "Published (visible to the public)",
    fields: "Extra registration questions", addField: "+ Question", fLabel: "Question", fType: "Type", fReq: "Required", fOpts: "Options (comma separated)",
    tText: "Text", tNumber: "Number", tSelect: "Dropdown", tCheck: "Checkbox",
    save: "Save", saved: "Saved", back: "← Back", confirmDel: "Are you sure? This can't be undone.",
    search: "Search name, phone or code…", code: "Code", time: "Registered at", status: "Status", actions: "",
    markIn: "Check in", undo: "Undo", scanTitle: "Scan a ticket", startCam: "Start camera", stopCam: "Stop camera", manual: "or type the code",
    check: "Check", okIn: "Welcome ", already: "Already checked in: ", notFound: "Ticket not for this event or not found.", camErr: "Couldn't open the camera. Use code entry.",
    role: "Role", rPending: "Pending", rOrganizer: "Organizer", rAdmin: "Admin", owner: "Organizer", none: "Nothing here yet.", noAccess: "You don't have access."
  }
};

let lang = (() => { try { return localStorage.getItem("lang") || "ar"; } catch { return "ar"; } })();
const t = k => T[lang][k] ?? k;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const qs = k => new URLSearchParams(location.search).get(k);
const safeUrl = u => /^https:\/\//i.test(u || "") ? u : "";

function fmt(d, o) {
  return new Intl.DateTimeFormat(lang === "ar" ? "ar-BH" : "en-GB", { timeZone: C.TIMEZONE, ...o }).format(new Date(d));
}
const fDate = d => fmt(d, { weekday: "short", day: "numeric", month: "short", year: "numeric" });
const fTime = d => fmt(d, { hour: "numeric", minute: "2-digit" });
const fFull = d => fmt(d, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

function gcalLink(ev) {
  const z = d => new Date(d).toISOString().replace(/[-:]|\.\d{3}/g, "");
  return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(ev.title) +
    "&dates=" + z(ev.starts_at) + "/" + z(ev.ends_at) + "&details=" + encodeURIComponent(ev.description || "") +
    "&location=" + encodeURIComponent(ev.location || "");
}

function toast(msg) {
  const d = document.createElement("div"); d.className = "toast"; d.textContent = msg;
  document.body.append(d); setTimeout(() => d.remove(), 2600);
}
async function copyText(s) {
  try { await navigator.clipboard.writeText(s); toast(t("copied")); } catch { prompt("", s); }
}
function errText(e) {
  const m = String(e?.message || e || "");
  for (const k of ["DUPLICATE", "CLOSED", "FULL", "INVALID", "EVENT_NOT_FOUND"]) if (m.includes(k))
    return { DUPLICATE: t("errDup"), CLOSED: t("errClosed"), FULL: t("errFull"), INVALID: t("errFill"), EVENT_NOT_FOUND: t("eventNF") }[k];
  return t("errNet");
}

// Header: brand + language toggle. Pages call applyLang() after rendering.
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-t]").forEach(e => e.textContent = t(e.dataset.t));
  document.querySelectorAll("[data-ph]").forEach(e => e.placeholder = t(e.dataset.ph));
  const lb = $("langBtn"); if (lb) lb.textContent = lang === "ar" ? "EN" : "ع";
  const lg = $("logo"); if (lg) lg.textContent = C.LOGO_LETTER;
}
function initLang(onChange) {
  applyLang();
  $("langBtn")?.addEventListener("click", () => {
    lang = lang === "ar" ? "en" : "ar";
    try { localStorage.setItem("lang", lang); } catch {}
    applyLang(); onChange?.();
  });
}

const HERO = `<svg viewBox="0 0 560 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="#fff" stroke-opacity=".15" stroke-width="2"><circle cx="460" cy="60" r="120"/><circle cx="460" cy="60" r="80"/><circle cx="460" cy="60" r="40"/><path d="M0 170 Q140 120 280 170 T560 170"/><path d="M0 195 Q140 145 280 195 T560 195"/></g><g fill="#fff"><rect x="60" y="110" width="14" height="60" rx="3" fill-opacity=".9"/><circle cx="67" cy="98" r="12" fill-opacity=".9"/><rect x="100" y="120" width="14" height="50" rx="3" fill-opacity=".55"/><circle cx="107" cy="108" r="11" fill-opacity=".55"/><rect x="136" y="120" width="14" height="50" rx="3" fill-opacity=".55"/><circle cx="143" cy="108" r="11" fill-opacity=".55"/><rect x="172" y="120" width="14" height="50" rx="3" fill-opacity=".55"/><circle cx="179" cy="108" r="11" fill-opacity=".55"/></g></svg>`;
