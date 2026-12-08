import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { trackEvent } from '../utils/analytics';
import { SURVEY_FORM_URL, isSurveyLive } from '../config/surveyPromo';
import { Button } from './ui/button';

const SHOW_DELAY_MS = 1500;

// Conversion flows and legal pages: a popup there costs more than it earns.
const HIDDEN_ON = ['/form', '/konsultasi-peribadi', '/ebook', '/booking', '/privacy-policy', '/terms-of-service'];

// Shown on every visit (each time the site is opened or reloaded), but only
// once per page load: moving between pages inside the site doesn't bring it
// back. A module-level flag resets on every full load, unlike localStorage.
let shownThisLoad = false;

/**
 * Popup for the current promo poster (eCukai survey lucky draw).
 *
 * Shown on every visit, after a short delay so it doesn't land before the
 * page has painted. Retires itself when the promo ends.
 */
export function PromoPopup() {
  const { pick } = useLanguage();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const hiddenHere = HIDDEN_ON.some((path) => pathname === path || pathname.startsWith(`${path}/`));

  useEffect(() => {
    if (hiddenHere || shownThisLoad || !isSurveyLive()) return;

    const timer = window.setTimeout(() => {
      shownThisLoad = true;
      setOpen(true);
      trackEvent('survey_popup_view', { page: pathname });
    }, SHOW_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [hiddenHere, pathname]);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss('escape');
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [open]);

  function dismiss(via: string) {
    setOpen(false);
    trackEvent('survey_popup_dismiss', { via });
  }

  function register(via: string) {
    trackEvent('survey_popup_click', { via });
    setOpen(false);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink-950/60 p-4 backdrop-blur-sm"
          onClick={() => dismiss('backdrop')}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="promo-popup-title"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            // Width follows the viewport height too, so the A4 poster
            // (1 : 1.414) plus the close and form buttons never overflow a
            // short screen.
            style={{
              width: 'min(420px, calc((100dvh - 11.5rem) / 1.414), calc(100vw - 2rem))',
            }}
            className="relative mt-11"
          >
            <h2 id="promo-popup-title" className="sr-only">
              {pick(
                'Kaji selidik eCukai: menangi sesi percuma bersama ejen cukai berlesen',
                'eCukai survey: win a free session with a licensed tax agent'
              )}
            </h2>

            {/* Sits above the card so it never covers the poster. */}
            <button
              ref={closeRef}
              type="button"
              onClick={() => dismiss('close_button')}
              aria-label={pick('Tutup', 'Close')}
              className="absolute -top-11 right-0 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="overflow-hidden rounded-2xl bg-white shadow-float">
              <a href={SURVEY_FORM_URL} target="_blank" rel="noopener noreferrer" onClick={() => register('poster')}>
                <img
                  src="/survey-ecukai.webp"
                  alt="Menangi sesi percuma bersama ejen cukai berlesen, 30 tahun pengalaman di LHDN. Selasa, 22 Disember 2026 di Menara Suezcap, KL Gateway Mall. Cabutan bertuah: 1 hari bersama ejen cukai, dan RM20 Touch 'n Go eWallet buat peserta yang menang. Isi borang di bit.ly/surveyecukai."
                  width={1191}
                  height={1685}
                  className="block aspect-[794/1123] w-full"
                />
              </a>

              <div className="flex items-center gap-2 p-3">
                <Button href={SURVEY_FORM_URL} onClick={() => register('button')} className="flex-1">
                  {pick('Isi borang sekarang', 'Fill in the form')}
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
                <Button variant="ghost" onClick={() => dismiss('later_button')}>
                  {pick('Lain kali', 'Maybe later')}
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
