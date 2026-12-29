import '../scss/privacy.scss';
import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Globe,
  HardDrive,
  Mail,
  SquarePlay,
  Search,
  ShieldCheck,
  UserRound,
} from 'lucide-react';
import { en } from './privacy/en';
import { nb } from './privacy/nb';
import shield from './privacy/shield.svg';

const icons = {
  search: Search,
  account: UserRound,
  play: SquarePlay,
  storage: HardDrive,
  mail: Mail,
  rights: ShieldCheck,
};

export default function Privacy({ language }: { language: 'en' | 'nb' }) {
  const norwegian = language === 'nb';
  const copy = norwegian ? nb : en;
  const other = norwegian ? 'en' : 'nb';
  useEffect(() => {
    document.documentElement.lang = language;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#101012');
    document.title = `${copy.title} · MovieWatcht · ${copy.draft}`;
  }, [language, copy]);

  const [printing, setPrinting] = useState(false);
  useEffect(() => {
    const beforePrint = () => flushSync(() => setPrinting(true));
    const afterPrint = () => setPrinting(false);
    window.addEventListener('beforeprint', beforePrint);
    window.addEventListener('afterprint', afterPrint);
    return () => {
      window.removeEventListener('beforeprint', beforePrint);
      window.removeEventListener('afterprint', afterPrint);
    };
  }, []);

  const ids = copy.sections.map((section) => section.id);
  const [open, setOpen] = useState(() => {
    const selected = new URLSearchParams(location.hash.slice(1)).get('open')?.split(',');
    return ids.filter((id) => selected?.includes(id));
  });
  const allOpen = open.length === ids.length;
  const fromPortfolio = new URLSearchParams(location.search).get('from') === 'moviewatcht';
  const link =
    (norwegian ? '/privacy' : '/privacy/nb') +
    (fromPortfolio ? '?from=moviewatcht' : '') +
    (open.length ? '#open=' + open.join(',') : '');

  return (
    <>
      <meta name='robots' content='noindex' />
      <header>
        {fromPortfolio ? (
          <a
            href='/moviewatcht'
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              if (document.referrer.split(/[?#]/)[0] === event.currentTarget.href && history.length > 1) {
                event.preventDefault();
                history.back();
              }
            }}
            aria-label={norwegian ? 'Tilbake til MovieWatcht' : 'Back to MovieWatcht'}
          >
            <ArrowLeft aria-hidden />
            <strong>MovieWatcht</strong>
          </a>
        ) : (
          <strong>MovieWatcht</strong>
        )}
        <Link to={link} replace hrefLang={other} lang={other}>
          <Globe aria-hidden />
          {norwegian ? 'English' : 'Bokmål'}
        </Link>
      </header>
      <main>
        <div className='intro'>
          <img className='mark' src={shield} alt='' />
          <h1>{copy.title}</h1>
          {copy.intro}
        </div>
        <div className='sections'>
          <div className='actions'>
            <span>{copy.draft}</span>
            <button type='button' onClick={() => setOpen(allOpen ? [] : ids)}>
              {allOpen ? copy.collapse : copy.expand}
            </button>
          </div>
          <div className='rows'>
            {copy.sections.map(({ id, title, content }) => {
              const Icon = icons[id];
              return (
                <details
                  key={id}
                  open={printing || open.includes(id)}
                  onToggle={(event) => {
                    if (printing) return;
                    const expanded = event.currentTarget.open;
                    setOpen((current) =>
                      current.includes(id) === expanded
                        ? current
                        : expanded
                          ? [...current, id]
                          : current.filter((item) => item !== id),
                    );
                  }}
                >
                  <summary>
                    <h2>
                      <Icon aria-hidden />
                      {title}
                    </h2>
                  </summary>
                  {content}
                </details>
              );
            })}
          </div>
        </div>
        <footer>{copy.contact}</footer>
      </main>
    </>
  );
}
