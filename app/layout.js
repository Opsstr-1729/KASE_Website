import './globals.css';
import Header from '@/components/Header';
import Ticker from '@/components/Ticker';
import Footer from '@/components/Footer';
import ToastHost from '@/components/ToastHost';
import RevealObserver from '@/components/RevealObserver';
import SiteBackground from '@/components/SiteBackground';
import { getContent, REVALIDATE_SECONDS } from '@/lib/content';

export const revalidate = 300; // keep in step with REVALIDATE_SECONDS

export const metadata = {
  title: { default: 'KASE – Kerala Academy for Skills Excellence', template: '%s – KASE' },
  description: 'Kerala Academy for Skills Excellence (KASE) – the State Skill Development Mission of the Government of Keralam, under the Department of Labour and Skills.',
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined,
};

export const viewport = { themeColor: '#0E5774', width: 'device-width', initialScale: 1 };

// Runs before the page paints: enables reveal animations and the splash screen.
const BOOT = `document.documentElement.classList.add('js','loading');`;
const SPLASH = `(function(){var r=document.documentElement,s=document.getElementById('splash');if(!s)return;
var seen=false;try{seen=sessionStorage.getItem('kase-splash')==='1';sessionStorage.setItem('kase-splash','1');}catch(e){}
if(seen){s.classList.add('hide');s.style.display='none';r.classList.remove('loading');return;}
var red=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,MIN=red?300:1700,MAX=4500,t0=Date.now(),d=false;
function hide(){if(d)return;d=true;s.classList.add('hide');setTimeout(function(){r.classList.remove('loading')},red?0:250);setTimeout(function(){s.style.display='none'},900);}
if(document.readyState==='complete')setTimeout(hide,MIN);else window.addEventListener('load',function(){setTimeout(hide,Math.max(0,MIN-(Date.now()-t0)))});
setTimeout(hide,MAX);})();`;

export default async function RootLayout({ children }) {
  const c = await getContent();
  void REVALIDATE_SECONDS;
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Noto+Sans+Malayalam:wght@500;600&display=swap" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Serif:wdth,wght@62.5..100,500..700&display=swap" />
      </head>
      <body>
        <div className="splash" id="splash" role="status" aria-label="Loading Kerala Academy for Skills Excellence" suppressHydrationWarning>
          <div className="splash-logo">
            <span className="splash-glow" aria-hidden="true" />
            <img src="/assets/kase-gok-logo.png" alt="" width={575} height={190} />
            <span className="splash-sheen" aria-hidden="true" />
          </div>
          <div className="splash-bar" aria-hidden="true"><span /></div>
        </div>
        <script dangerouslySetInnerHTML={{ __html: SPLASH }} />
        <SiteBackground />
        <a className="skip" href="#main">Skip to content</a>
        <Header contact={c.settings.contact} centres={c.centres.map(({ slug, tab_label, location }) => ({ slug, tab_label, location }))} />
        <Ticker items={c.ticker} />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer contact={c.settings.contact} rti={c.rti} rtiLink={c.settings.rti_link} social={c.social} />
        <ToastHost />
        <RevealObserver />
      </body>
    </html>
  );
}
