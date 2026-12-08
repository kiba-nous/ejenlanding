import { motion } from 'framer-motion';
import { ArrowUpRight, CalendarDays, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { trackEvent } from '../utils/analytics';
import { SURVEY_FORM_URL, SURVEY_SHORT_URL, isSurveyLive } from '../config/surveyPromo';
import { Button } from './ui/button';
import { reveal } from './ui/motion';

/**
 * Home-page version of the survey poster, so visitors who closed (or never
 * saw) the popup still learn about the lucky draw. Hidden once it ends.
 */
function SurveyPromo() {
  const { pick } = useLanguage();

  if (!isSurveyLive()) return null;

  const details = [
    {
      icon: CalendarDays,
      label: pick('Tarikh', 'Date'),
      value: pick('Selasa, 22 Disember 2026', 'Tuesday, 22 December 2026'),
    },
    {
      icon: MapPin,
      label: pick('Tempat', 'Venue'),
      value: 'Menara Suezcap, KL Gateway Mall',
    },
  ];

  const prizes = [
    {
      label: pick('Cabutan bertuah', 'Lucky draw'),
      value: pick('1 hari', '1 day'),
      note: pick('Bersama ejen cukai', 'With a tax agent'),
    },
    {
      label: pick('Buat peserta yang menang', 'For the winner'),
      value: 'RM20',
      note: "Touch 'n Go eWallet",
    },
  ];

  return (
    <section id="kaji-selidik" className="scroll-mt-20 bg-white pb-16 pt-4 md:pb-20">
      <div className="container-x">
        <motion.div
          {...reveal()}
          className="relative overflow-hidden rounded-xl3 bg-ink-50 ring-1 ring-inset ring-ink-200"
        >
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[70%] bg-ledger [background-size:28px_28px] [mask-image:linear-gradient(to_bottom,#000_40%,transparent)]"
            aria-hidden="true"
          />

          <div className="relative grid gap-10 px-6 py-12 md:px-12 md:py-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <span className="eyebrow">{pick('Kaji selidik eCukai', 'eCukai survey')}</span>

              <div className="mt-4 flex items-end gap-4">
                <div className="min-w-0 flex-1">
                  <h2 className="text-balance text-display-sm text-ink-900 md:text-display-md">
                    {pick(
                      <>Menangi sesi percuma <span className="text-brand-600">bersama ejen cukai berlesen.</span></>,
                      <>Win a free session <span className="text-brand-600">with a licensed tax agent.</span></>
                    )}
                  </h2>
                  <p className="mt-4 text-pretty text-[17px] font-semibold leading-relaxed text-ink-600">
                    {pick('30 tahun pengalaman di LHDN.', '30 years of experience at LHDN.')}
                  </p>
                </div>
                {/* Mobile only: on wide screens the mascot sits in its own column. */}
                <img
                  src="/tuan-tapir.png"
                  alt=""
                  width={290}
                  height={519}
                  loading="lazy"
                  className="hidden h-48 w-auto shrink-0 sm:block lg:hidden"
                />
              </div>

              <dl className="mt-8 grid gap-4 rounded-2xl bg-white p-5 ring-1 ring-inset ring-ink-200 sm:grid-cols-2">
                {details.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-3.5">
                    <span
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-800"
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-500">{label}</dt>
                      <dd className="text-[16px] font-bold leading-snug text-ink-900">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>

              <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                {prizes.map(({ label, value, note }) => (
                  <li key={label} className="rounded-2xl bg-white p-5 ring-1 ring-inset ring-ink-200">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-500">{label}</p>
                    <p className="mt-2 text-[40px] font-extrabold leading-none tracking-[-0.03em] text-ink-900">{value}</p>
                    <div className="mt-3 h-0.5 bg-ink-900" aria-hidden="true" />
                    <p className="mt-3 text-[16px] font-bold text-ink-900">{note}</p>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                <Button
                  href={SURVEY_FORM_URL}
                  size="lg"
                  onClick={() => trackEvent('survey_section_click', { cta: 'button' })}
                >
                  {pick('Isi borang sekarang', 'Fill in the form')}
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
                <span className="text-[14px] font-medium text-ink-500">{SURVEY_SHORT_URL}</span>
              </div>
            </div>

            <div className="hidden flex-col items-center justify-center gap-10 lg:col-span-5 lg:flex">
              <img
                src="/tuan-tapir.png"
                alt=""
                width={290}
                height={519}
                loading="lazy"
                className="h-[300px] w-auto"
              />
              {/* Desktop visitors can scan with their phone instead. */}
              <div className="flex items-center gap-4 rounded-2xl bg-ink-950 p-4 pr-6 text-white">
                <img
                  src="/survey-ecukai-qr.png"
                  alt={pick('Kod QR ke borang kaji selidik eCukai', 'QR code for the eCukai survey form')}
                  width={160}
                  height={160}
                  loading="lazy"
                  className="h-[120px] w-[120px] rounded-lg bg-white p-1.5"
                />
                <div>
                  <p className="text-[13px] font-bold text-brand-300">{pick('Lebih mudah di telefon?', 'Easier on your phone?')}</p>
                  <p className="mt-1 text-[18px] font-extrabold leading-tight">
                    {pick('Imbas untuk isi borang.', 'Scan to fill in the form.')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export { SurveyPromo };
