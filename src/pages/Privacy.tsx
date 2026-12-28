import '../scss/privacy.scss';
import { useEffect, useState } from 'react';
import {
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
    document.title = `${copy.title} · MovieWatcht 2.0 · ${copy.draft}`;
  }, [language, copy]);

  const ids = copy.sections.map((section) => section.id);
  const [open, setOpen] = useState(() => {
    const selected = new URLSearchParams(location.hash.slice(1)).get('open')?.split(',');
    return ids.filter((id) => selected?.includes(id));
  });
  const allOpen = open.length === ids.length;
  const link =
    (norwegian ? '/privacy' : '/privacy/nb') + (open.length ? '#open=' + open.join(',') : '');

  return (
    <>
      <meta name='robots' content='noindex' />
      <meta name='theme-color' content='#101012' />
      <header>
        <strong>MovieWatcht</strong>
        <a href={link} hrefLang={other} lang={other}>
          <Globe aria-hidden />
          {norwegian ? 'English' : 'Bokmål'}
        </a>
      </header>
      <main>
        <div className='intro'>
          <img className='mark' src={shield} alt='' />
          <h1>{copy.title}</h1>
          {copy.intro}
        </div>
        <div className='sections'>
          <div className='actions'>
            <span>MovieWatcht 2.0 · {copy.draft}</span>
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
                  open={open.includes(id)}
                  onToggle={(event) => {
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
                    <Icon aria-hidden />
                    {title}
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
