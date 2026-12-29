import React, { useEffect, useState } from 'react';
import { Check, Copy, Send } from 'lucide-react';
import { CONTACT_EMAIL, PROCESS_STEPS, SERVICES } from '../data/portfolio';
import { DangleWordmark } from './DangleWordmark';

interface ProcessAndContactProps {
  selectedService: string;
}

export function ProcessAndContact({ selectedService }: ProcessAndContactProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [service, setService] = useState(selectedService || SERVICES[0].title);
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
      setSubmitted(false);
    }
  }, [selectedService]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      // Clipboard fallback silently handled
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !details.trim()) {
      setError('يرجى تعبئة الاسم ووسيلة التواصل ونبذة مختصرة عن المشروع.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setContact('');
    setDetails('');
    setSubmitted(false);
    setError('');
  };

  return (
    <>
      <section
        id="process"
        className="surface-pistachio-weave py-20 sm:py-28 text-[#66023C]"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {/* 3-Step Workflow */}
          <div className="pb-16 border-b border-[#66023C]/18">
            <div className="max-w-2xl space-y-3 mb-12">
              <p className="text-xs sm:text-sm font-semibold text-[#66023C]/80">
                مسار العمل
              </p>
              <h2 className="text-[clamp(2rem,3.8vw,3.15rem)] font-extrabold leading-[1.15] tracking-tight text-[#66023C]">
                من الفكرة إلى موقع جاهز للإطلاق
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="space-y-3 border-t border-[#66023C]/22 pt-6"
                >
                  <span className="block text-3xl font-extrabold text-[#66023C] tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="text-xl font-bold text-[#230717]">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#230717]/80">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Project Inquiry Split */}
          <div
            id="contact"
            className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
          >
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs sm:text-sm font-semibold text-[#66023C]/80">
                جاهزة لمشروعك القادم
              </p>
              <h2 className="text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.15] tracking-tight text-[#66023C]">
                لنبنِ موقعاً يشبه
                <span className="block text-[#230717]">قيمة عملك</span>
              </h2>
              <p className="text-base leading-relaxed text-[#230717]/82">
                أرسلي أو أرسل لي تفاصيل صفحتك أو موقعك المطلوب، وسأعود لك بخطة واضحة وتصور أولي
                مناسب لأهدافك.
              </p>

              {/* Direct Copyable Email */}
              <div className="pt-2 space-y-2">
                <p className="text-xs font-medium text-[#66023C]/80">
                  التواصل المباشر عبر البريد
                </p>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-3 rounded-full bg-[#66023C] px-5 py-3 text-sm font-semibold text-[#CAD183] hover:bg-[#430127] transition-colors"
                >
                  <span dir="ltr" lang="en">
                    {CONTACT_EMAIL}
                  </span>
                  {copied ? (
                    <Check className="h-4 w-4 text-[#CAD183]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
                {copied && (
                  <p className="text-xs font-semibold text-[#66023C]">
                    تم نسخ البريد الإلكتروني
                  </p>
                )}
              </div>
            </div>

            {/* Clean Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-[28px] bg-[#F8F5EE] p-6 sm:p-9 text-[#1E0714] shadow-[0_24px_60px_-28px_rgba(35,7,23,0.28)] border border-[#66023C]/12">
                {submitted ? (
                  <div className="py-8 text-center space-y-4">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#66023C] text-[#CAD183]">
                      <Check className="h-7 w-7" />
                    </div>
                    <h3 className="text-2xl font-extrabold text-[#66023C]">
                      وصلت رسالتك بنجاح
                    </h3>
                    <p className="mx-auto max-w-md text-sm sm:text-base leading-relaxed text-[#1E0714]/78">
                      شكراً لك، {name}. تم تسجيل طلبك لخدمة <strong>{service}</strong> وسأقوم
                      بالتواصل معك عبر ({contact}) في أقرب وقت.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-2 inline-flex items-center justify-center rounded-full border border-[#66023C]/28 px-6 py-2.5 text-sm font-semibold text-[#66023C] hover:bg-[#CAD183]/45 transition-colors"
                    >
                      إرسال طلب آخر
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <label className="block space-y-2">
                        <span className="text-sm font-semibold text-[#1E0714]">الاسم</span>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="مثال: سارة العتيبي"
                          className="w-full rounded-xl border border-[#66023C]/20 bg-white px-4 py-3 text-sm text-[#1E0714] placeholder:text-[#1E0714]/40 focus:border-[#66023C] focus:outline-none focus:ring-2 focus:ring-[#66023C]/20"
                        />
                      </label>

                      <label className="block space-y-2">
                        <span className="text-sm font-semibold text-[#1E0714]">
                          البريد الإلكتروني أو الجوال
                        </span>
                        <input
                          type="text"
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          placeholder="name@example.com أو 05X XXX XXXX"
                          className="w-full rounded-xl border border-[#66023C]/20 bg-white px-4 py-3 text-sm text-[#1E0714] placeholder:text-[#1E0714]/40 focus:border-[#66023C] focus:outline-none focus:ring-2 focus:ring-[#66023C]/20"
                        />
                      </label>
                    </div>

                    <label className="block space-y-2">
                      <span className="text-sm font-semibold text-[#1E0714]">
                        الخدمة المطلوبة
                      </span>
                      <select
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full rounded-xl border border-[#66023C]/20 bg-white px-4 py-3 text-sm text-[#1E0714] focus:border-[#66023C] focus:outline-none focus:ring-2 focus:ring-[#66023C]/20"
                      >
                        {SERVICES.map((item) => (
                          <option key={item.id} value={item.title}>
                            {item.title}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="block space-y-2">
                      <span className="text-sm font-semibold text-[#1E0714]">
                        نبذة عن المشروع
                      </span>
                      <textarea
                        rows={4}
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        placeholder="اكتب هدف الموقع، نوع النشاط، أو رابط الموقع الحالي إن وجد..."
                        className="w-full resize-none rounded-xl border border-[#66023C]/20 bg-white px-4 py-3 text-sm leading-relaxed text-[#1E0714] placeholder:text-[#1E0714]/40 focus:border-[#66023C] focus:outline-none focus:ring-2 focus:ring-[#66023C]/20"
                      />
                    </label>

                    {error && (
                      <p role="alert" className="text-sm font-medium text-[#8C063E]">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#66023C] px-8 py-3.5 text-sm sm:text-base font-semibold text-[#CAD183] hover:bg-[#430127] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#66023C] focus-visible:ring-offset-2"
                    >
                      <span>إرسال تفاصيل المشروع</span>
                      <Send className="h-4 w-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Footer with Dangling Reema Wordmark & Site Palette Signature */}
      <footer className="bg-[#66023C] text-[#F8F5EE] pt-16 pb-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col items-center text-center pb-10 border-b border-[#CAD183]/18">
            <DangleWordmark variant="footer" tone="pistachio" />
            <p className="-mt-6 text-sm text-[#F8F5EE]/78 max-w-md">
              تصميم وتطوير المواقع وصفحات الهبوط وتجارب الويب التفاعلية.
            </p>
          </div>

          <div className="mt-8 flex items-center justify-center text-xs text-[#F8F5EE]/70">
            <p>© {new Date().getFullYear()} Reema. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
