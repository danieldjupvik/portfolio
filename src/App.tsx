import { lazy, Suspense } from 'react';
import { Outlet, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { ScrollToTop } from '@/components/ScrollToTop';
import AI from '@/pages/AI';
import AIPrivacyPolicy from '@/pages/AIPrivacyPolicy';
import AITermsOfServicePage from '@/pages/AITermsOfServicePage';
import Home from '@/pages/Home';
import LegacyPrivacy from '@/pages/LegacyPrivacy';
import MovieWatcht from '@/pages/MovieWatcht';

const PortfolioLayout = lazy(() =>
  import('./PortfolioLayout').catch(() => ({ default: () => <Outlet /> })),
);
function PrivacyLoadError({ language }: { language: 'en' | 'nb' }) {
  const norwegian = language === 'nb';
  return (
    <div role="alert" lang={language}>
      <h1>{norwegian ? 'Personvern' : 'Privacy'}</h1>
      <p>{norwegian ? 'Kunne ikke laste siden.' : 'Couldn’t load the page.'}</p>
      <button type='button' onClick={() => window.location.reload()}>
        {norwegian ? 'Prøv igjen' : 'Try again'}
      </button>
    </div>
  );
}

const Privacy = lazy(() =>
  import('./pages/Privacy').catch(() => ({ default: PrivacyLoadError })),
);

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Suspense fallback={null}>
        <Routes>
          <Route path='/privacy' element={<Privacy language='en' />} />
          <Route path='/privacy/nb' element={<Privacy language='nb' />} />
          <Route element={<PortfolioLayout />}>
            <Route path='/privacy.html' element={<LegacyPrivacy />} />
            <Route path='/' element={<Home />} />
            <Route path='/moviewatcht' element={<MovieWatcht />} />
            <Route path='/ai' element={<AI />} />
            <Route path='/ai/privacy-policy' element={<AIPrivacyPolicy />} />
            <Route path='/ai/terms-of-service' element={<AITermsOfServicePage />} />
          </Route>
        </Routes>
      </Suspense>
      <Analytics />
    </Router>
  );
}
