import { Fragment, useEffect } from 'react';
import { AlertTriangle } from 'lucide-react';
import { useLang } from '../contexts/LanguageContext';
import { legalT, type LegalBlock } from '../i18n/legal';

/** Text with every [placeholder] highlighted, so the parts still to fill in are easy to spot. */
function WithPlaceholders({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\])/g).map((part, i) =>
        part.startsWith('[') ? (
          <mark key={i} className="bg-amber-400/15 text-amber-300 rounded px-1">{part}</mark>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === 'string') {
    return <p className="leading-relaxed"><WithPlaceholders text={block} /></p>;
  }
  return (
    <ul className="list-disc pl-6 space-y-2">
      {block.list.map((item) => (
        <li key={item} className="leading-relaxed"><WithPlaceholders text={item} /></li>
      ))}
    </ul>
  );
}

/** Terms of Service / Privacy Policy, in the visitor's language, marked as a draft. */
export default function LegalPage({ doc }: { doc: 'privacy' | 'terms' }) {
  const { lang } = useLang();
  const t = legalT[lang];
  const d = t[doc];

  useEffect(() => {
    document.title = d.metaTitle;
    return () => { document.title = 'Coreflow Automation | AI Automation Agency'; };
  }, [d.metaTitle]);

  return (
    <div className="relative">
      <section className="relative py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-start gap-3 bg-amber-400/10 border border-amber-400/30 rounded-xl p-4 mb-10">
            <AlertTriangle size={20} className="text-amber-300 flex-shrink-0 mt-0.5" />
            <p className="text-amber-100 text-sm leading-relaxed">{t.draft}</p>
          </div>
          <h1 className="text-4xl font-bold mb-3 text-slate-100">{d.title}</h1>
          <p className="text-slate-400 mb-8">{d.version}</p>
          <p className="text-lg text-slate-300 leading-relaxed mb-12">{d.intro}</p>
          <div className="space-y-10 text-slate-300">
            {d.sections.map((s) => (
              <div key={s.h}>
                <h2 className="text-2xl font-semibold mb-4 text-slate-100">{s.h}</h2>
                <div className="space-y-4">
                  {s.body.map((b, i) => <Block key={i} block={b} />)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
