import React, { useState } from "react";

// ✅ Landing page احترافية لمبادرة جيل المبرمجين
// - TailwindCSS جاهز للاستخدام في المعاينة
// - أقسام: Hero, About, Tracks (Tabs), Job Post, Benefits, Timeline, FAQ, Contact, Footer
// - تفاعلات: Tabs للمسارات، Accordion للأسئلة، شريط تنقل ثابت
// - زر تسجيل يوجّه إلى Google Form الخاص بالمدربين

const tracks = [
  {
    key: "foundations",
    title: "المرحلة 1+2 — التأسيس",
    age: "4–10 سنوات",
    desc:
      "ScratchJr / Scratch، منطق برمجي، ألعاب تفاعلية، مهارات رقمية أساسية، مشاريع قصص وألعاب.",
    bullets: [
      "التعرف على الواجهة المرئية والسحب والإفلات",
      "الحلقات والشروط والمتغيرات المبسطة",
      "مشروع لعبة بسيطة أو قصة تفاعلية",
    ],
  },
  {
    key: "specialization",
    title: "المرحلة 3 — التخصص",
    age: "11–14 سنة",
    desc: "Python، JavaScript، أساسيات الويب، تفكير خوارزمي، مشاريع تطبيقية.",
    bullets: [
      "Python Basics + Turtle + Input/Output",
      "JavaScript أساسيات والمنطق",
      "موقع شخصي بسيط HTML/CSS",
    ],
  },
  {
    key: "applied",
    title: "المرحلة 4 — مسارات متقدمة",
    age: "15–18 سنة",
    desc:
      "AI – Web – Cyber Security – Data Analysis. تعلم قائم على المشاريع ومحاكاة سوق العمل.",
    bullets: [
      "تحليل بيانات بـ Python/Pandas + رسوم بيانية",
      "مفاهيم ذكاء اصطناعي وتعلم آلي مصغّر",
      "أمن سيبراني تمهيدي وممارسات حماية",
    ],
  },
];

const benefits = [
  {
    title: "للمدرسين (خريجي ITI وغيرهم)",
    items: [
      "فرص Part-time / Full-time",
      "حوافز شهرية لأفضل الأداء",
      "خبرة EdTech عملية داخل مدارس",
    ],
  },
  {
    title: "للمدارس الشريكة",
    items: [
      "برنامج جاهز بالتقييم والمناهج",
      "دعم تشغيل وإدارة أكاديمية داخل المدرسة",
      "قيمة تعليمية جاذبة للأهالي",
    ],
  },
  {
    title: "للطلاب",
    items: [
      "تعلم ممتع قائم على المشاريع",
      "مهارات تقنية وسلوكية مبكرة",
      "شهادات مشاركة وتحديات ومسابقات",
    ],
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("foundations");
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

  const formURL = "https://forms.gle/F262McsCQbCVieCv5"; // رابط التسجيل

  return (
    <div dir="rtl" className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white font-bold">ج</span>
            <span className="font-bold">مبادرة جيل المبرمجين</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <a href="#about" className="hover:text-indigo-700">عن المبادرة</a>
            <a href="#tracks" className="hover:text-indigo-700">المسارات</a>
            <a href="#job" className="hover:text-indigo-700">إعلان التوظيف</a>
            <a href="#contact" className="hover:text-indigo-700">التواصل</a>
          </div>
          <a
            href={formURL}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm hover:bg-indigo-700 shadow"
          >
            سجِّل كمدرّس
          </a>
        </div>
      </nav>

      {/* Hero */}
      <header className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
            نؤسس جيلاً يفهم التقنية — لا يحفظها
          </h1>
          <p className="mt-4 text-slate-600 leading-8">
            برنامج تدريبي متكامل للأطفال والشباب من 4 إلى 18 سنة عبر أربع مراحل: التأسيس، الأساسيات، التخصص، ثم التطبيق العملي.
            بالشراكة مع المدارس وخريجي ITI ومدربين معتمدين.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={formURL} target="_blank" rel="noreferrer" className="px-5 py-3 rounded-2xl bg-indigo-600 text-white hover:bg-indigo-700 shadow">قدّم كمدرّس</a>
            <a href="#job" className="px-5 py-3 rounded-2xl border border-slate-300 hover:border-slate-400">تفاصيل الوظيفة</a>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-video rounded-3xl bg-gradient-to-tr from-indigo-600 to-sky-500 shadow-2xl" />
          <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-lg border">
            <p className="text-sm font-medium">المراحل: تأسيس → تخصص → تطبيق</p>
          </div>
        </div>
      </header>

      {/* About */}
      <section id="about" className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-6">
          {benefits.map((b, i) => (
            <div key={i} className="p-6 rounded-2xl border bg-white shadow-sm">
              <h3 className="font-bold text-lg mb-3">{b.title}</h3>
              <ul className="space-y-2 text-slate-600">
                {b.items.map((it, j) => (
                  <li key={j} className="flex gap-2 items-start">
                    <span className="mt-1 h-2 w-2 rounded-full bg-indigo-600" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Tracks Tabs */}
      <section id="tracks" className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-6">المسارات التعليمية</h2>
        <div className="flex flex-wrap gap-2 mb-6">
          {tracks.map((t) => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              className={`px-4 py-2 rounded-xl border text-sm ${
                activeTab === t.key
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white hover:bg-slate-50"
              }`}
            >
              {t.title}
            </button>
          ))}
        </div>
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          {tracks.map((t) => (
            <div key={t.key} className={activeTab === t.key ? "block" : "hidden"}>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold">{t.title}</h3>
                  <p className="text-slate-600 mt-1">{t.age}</p>
                </div>
                <a href={formURL} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-xl bg-sky-600 text-white hover:bg-sky-700">انضم للتدريس في المسار</a>
              </div>
              <p className="mt-4 text-slate-700 leading-7">{t.desc}</p>
              <ul className="mt-4 grid md:grid-cols-3 gap-3">
                {t.bullets.map((b, i) => (
                  <li key={i} className="p-4 bg-slate-50 rounded-xl border text-sm">{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Job Post */}
      <section id="job" className="max-w-6xl mx-auto px-4 py-12">
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="text-2xl md:text-3xl font-extrabold">إعلان توظيف — مدربين برمجة</h2>
          <p className="mt-2 text-slate-600">كفر الدوار – البحيرة | Part-time / Full-time</p>

          <div className="grid md:grid-cols-3 gap-6 mt-6">
            <div>
              <h3 className="font-bold mb-2">المسؤوليات</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>تدريس محتوى مناسب للعمر (4–18).</li>
                <li>إدارة الحصص بنظام المشاريع والألعاب.</li>
                <li>متابعة التقدّم ورفع تقارير دورية.</li>
                <li>المساهمة في تطوير الأنشطة والمناهج.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-2">المتطلبات</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>خلفية برمجية (CS/IS أو خبرة مكافئة).</li>
                <li>قدرة على تبسيط المفاهيم للأطفال.</li>
                <li>إجادة أحد المسارات: Scratch / Web / Python / AI / Data / Cyber.</li>
                <li>التزام ومرونة في المواعيد.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-2">نظام العمل</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>حضوري بالمدارس (أونلاين لاحقًا).</li>
                <li>دوام جزئي أو كامل حسب التفرّغ.</li>
                <li>حوافز لأفضل أداء شهريًا.</li>
                <li>مقابل مُجزٍ بنظام الحصص ونسب.</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href={formURL} target="_blank" rel="noreferrer" className="px-5 py-3 rounded-2xl bg-indigo-600 text-white hover:bg-indigo-700">قدّم عبر النموذج</a>
            <a href="#contact" className="px-5 py-3 rounded-2xl border border-slate-300 hover:border-slate-400">تواصل معنا</a>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-6">خطة الإطلاق السريع</h2>
        <ol className="relative border-s border-slate-200 pl-6 space-y-6">
          {[
            { t: "توقيع مذكرة تفاهم مع المدارس الشريكة", s: "الأسبوع 1" },
            { t: "اختبار واختيار المدربين", s: "الأسبوع 2" },
            { t: "تجهيز المعامل والمحتوى", s: "الأسبوع 3" },
            { t: "بدء أول دفعة تدريبية", s: "الأسبوع 4" },
          ].map((it, i) => (
            <li key={i} className="relative">
              <span className="absolute -right-3 top-1.5 h-3 w-3 rounded-full bg-indigo-600" />
              <div className="bg-white border rounded-xl p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="font-bold">{it.t}</p>
                  <span className="text-xs text-slate-500">{it.s}</span>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* FAQ */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-6">أسئلة شائعة</h2>
        <div className="space-y-3">
          {[
            {
              q: "هل العمل أونلاين؟",
              a: "التدريس حضوري داخل المدارس حاليًا، والأونلاين قريبًا عبر المنصة.",
            },
            {
              q: "هل توجد مناهج جاهزة؟",
              a: "نعم، المناهج جاهزة ومقسمة حسب العمر مع مشاريع وتمارين وتقييمات.",
            },
            {
              q: "نظام المقابل؟",
              a: "مزيج من أجر الحصة ونسب، مع حوافز 3% لأفضل مدرّس شهريًا.",
            },
          ].map((f, i) => (
            <div key={i} className="border rounded-xl bg-white">
              <button
                className="w-full text-right p-4 font-medium flex items-center justify-between"
                onClick={() => setOpenFAQ(openFAQ === i ? null : i)}
              >
                <span>{f.q}</span>
                <span className="text-slate-400">{openFAQ === i ? "−" : "+"}</span>
              </button>
              {openFAQ === i && (
                <div className="px-4 pb-4 text-slate-600">{f.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-6 items-start">
          <div className="p-6 rounded-2xl border bg-white shadow-sm">
            <h3 className="font-bold text-xl">التواصل والعنوان</h3>
            <p className="mt-2 text-slate-600">كفر الدوار – البحيرة (والتوسّع لمحافظات مجاورة)</p>
            <div className="mt-3 text-sm space-y-1">
              <p>📧 hassanelgabry606@gmail.com</p>
              <p>📞 01018497192</p>
            </div>
            <div className="mt-4">
              <a href={formURL} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700">سجل كمدرّس الآن</a>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden border bg-white shadow-sm">
            <iframe
              title="map"
              src="https://www.google.com/maps?q=Kafr+El-Dawar&output=embed"
              className="w-full h-64"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white">
        <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-slate-500 flex flex-col md:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} مبادرة جيل المبرمجين</p>
          <div className="flex gap-4">
            <a href="#about" className="hover:text-slate-700">عن المبادرة</a>
            <a href="#job" className="hover:text-slate-700">الوظائف</a>
            <a href={formURL} target="_blank" rel="noreferrer" className="hover:text-slate-700">نموذج التسجيل</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
