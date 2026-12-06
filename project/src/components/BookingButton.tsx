import { CalendarCheck } from 'lucide-react';
import { useLang } from '../contexts/LanguageContext';
import { pagesT } from '../i18n/pages';
import { BOOKING_URL } from '../config/booking';

/** "Book a free diagnostic call": hidden until BOOKING_URL is set (src/config/booking.ts). */
export default function BookingButton({ className = '', wide = false }: { className?: string; wide?: boolean }) {
  const { lang } = useLang();
  const t = pagesT[lang].booking;
  if (!BOOKING_URL) return null;
  return (
    <div className={`flex flex-col items-center ${wide ? 'w-full' : ''} ${className}`}>
      <a
        href={BOOKING_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center ${wide ? 'w-full px-8 py-6 text-xl sm:text-2xl' : 'px-8 py-4 text-lg'} bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold rounded-lg transition-opacity duration-200 hover:opacity-90 shadow-lg shadow-cyan-500/30`}
      >
        <CalendarCheck className="mr-3 flex-shrink-0" size={wide ? 28 : 20} />
        {t.btn}
      </a>
      <p className={`text-slate-400 mt-2 ${wide ? 'text-sm' : 'text-xs'}`}>{t.note}</p>
    </div>
  );
}
