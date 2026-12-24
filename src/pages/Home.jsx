import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import SEO from '../components/SEO';
import { CURRENCIES, PLANS, formatPrice } from '../data/pricing';
import { chooseCurrency, useCurrencyState } from '../data/useCurrency';
import './Home.css';

gsap.registerPlugin(ScrollTrigger);

const MOTION_OK = '(prefers-reduced-motion: no-preference)';

/* Starting state per data-reveal value; three-up rows come in left, up, right */
const REVEALS = {
  left: { x: -36 },
  up: { y: 26 },
  right: { x: 36 },
  zoom: { scale: 0.94 }
};
const ROW = ['left', 'up', 'right'];

const NAV_LINKS = [
  ['Services', '#services'],
  ['Work', '#work'],
  ['Team', '#team'],
  ['Packages', '#packages']
];

const STRIP = ['WEBSITES', 'VIDEO EDITING', 'MOTION GRAPHICS', 'CAROUSELS', 'BRAND CREATIVES'];

const SERVICES = [
  ['Websites', 'A fast, clean website that makes your brand look serious and makes it easy to buy or book.'],
  ['Video editing & motion graphics', 'Reels and ads with a strong hook, clean cuts and motion that holds attention till the end.'],
  ['Creatives', 'Carousels and designs that make your page look premium, so people trust you before they message you.']
];

const TEAM = [
  ['Sami Saif', 'Video Editor', '/home/sami-saif.jpg'],
  ['Omer Irfan', 'Websites', '/home/omer-irfan.jpg'],
  ['Nafay Anjum', 'Creatives', '/home/nafay-anjum.jpg']
];

const STEPS = [
  ['We look at your brand', 'Send your page and website. We tell you honestly what is weak.'],
  ['You see a sample', 'One sample first, so you judge the work, not our words.'],
  ['We keep it moving', 'Videos, creatives and website, handled every month.']
];

const FAQS = [
  ['How fast do we get our videos?', 'Usually 1–2 working days for a reel. Websites take 3–4 days for a standard build.'],
  ['Do we need to shoot anything?', 'Just send us your raw clips and photos. We handle the edit, design and posting plan.'],
  ['Can we start small?', 'Yes. Start with a sample, then pick a package if you like the work.'],
  ['Where are you based?', 'Pakistan. We work with brands in the US, UK, Canada and Europe.']
];

const FOOTER_LINKS = [
  ['Work', '/work'],
  ['Services', '/services'],
  ['Process', '/how-it-works'],
  ['Why Prismbee', '/why-prismbee'],
  ['Packages', '/packages'],
  ['Contact', '/contact']
];

/* Cards lean towards the mouse. CSS handles the easing. */
const tilt = {
  onPointerMove: (e) => {
    if (e.pointerType !== 'mouse' || !window.matchMedia(MOTION_OK).matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`;
  },
  onPointerLeave: (e) => {
    e.currentTarget.style.transform = '';
  }
};

function HomeNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="hb-nav" aria-label="Primary navigation">
      <Link className="logo" to="/">
        Prism<b>bee.</b>
      </Link>
      <div id="hb-links" className={`links ${isOpen ? 'open' : ''}`}>
        {NAV_LINKS.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setIsOpen(false)}>{label}</a>
        ))}
      </div>
      <div className="nav-actions">
        <button
          type="button"
          className="btn ghost menu"
          aria-expanded={isOpen}
          aria-controls="hb-links"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? 'Close' : 'Menu'}
        </button>
        <a className="btn" href="#contact">Message us</a>
      </div>
    </nav>
  );
}

function HomeHero() {
  const phonesRef = useRef(null);

  // Phones drift with the mouse
  useEffect(() => {
    if (!window.matchMedia(MOTION_OK).matches) return undefined;
    const moveX = gsap.quickTo(phonesRef.current, 'x', { duration: 0.5, ease: 'power2.out' });
    const moveY = gsap.quickTo(phonesRef.current, 'y', { duration: 0.5, ease: 'power2.out' });
    const onPointerMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      moveX((e.clientX / window.innerWidth - 0.5) * 14);
      moveY((e.clientY / window.innerHeight - 0.5) * 8);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      moveX.tween.kill();
      moveY.tween.kill();
    };
  }, []);

  return (
    <header className="hero wrap">
      <svg className="hex" viewBox="0 0 600 520" aria-hidden="true">
        <polygon className="hex-base" points="300,18 548,160 548,360 300,502 52,360 52,160" />
        <polygon className="hex-run" pathLength="1600" points="300,18 548,160 548,360 300,502 52,360 52,160" />
        <polygon className="hex-base" points="300,70 500,184 500,336 300,450 100,336 100,184" opacity=".5" />
        <polygon className="hex-run2" pathLength="1300" points="300,70 500,184 500,336 300,450 100,336 100,184" />
      </svg>
      <p className="eyebrow">PRISMBEE</p>
      <h1>
        <span className="w">Make them</span>
        <br />
        <span className="w accent">buzz.</span>
      </h1>
      <p className="sub">
        We help brands get more customers. Better videos, a website that works, and creatives people actually
        stop for.
      </p>
      <div className="herocta">
        <a className="btn" href="#contact">Start a project</a>
        <a className="btn ghost" href="#work">See the work</a>
      </div>
      <div className="phones-scroll">
        <div className="phones" ref={phonesRef}>
          <div className="phone l"><img src="/home/proof-website-reel.jpg" alt="Website work" /></div>
          <div className="phone c"><img src="/home/proof-video-editing-reel.jpg" alt="Video editing work" /></div>
          <div className="phone r"><img src="/home/proof-social-reel.jpg" alt="Creatives work" /></div>
        </div>
      </div>
      <div className="strip">
        {[0, 1, 2, 3].map((track) => (
          <div className="track" key={track} aria-hidden={track > 0}>
            {STRIP.map((item) => <span key={item}>{item}</span>)}
          </div>
        ))}
      </div>
    </header>
  );
}

function BeforeAfter() {
  const [split, setSplit] = useState(52);

  return (
    <div className="ba panel" data-reveal="zoom">
      <img className="before" src="/home/proof-video-editing-reel.jpg" alt="Raw clip" loading="lazy" />
      <img
        className="after"
        src="/home/proof-video-editing-reel.jpg"
        alt="Edited reel"
        loading="lazy"
        style={{ clipPath: `inset(0 0 0 ${split}%)` }}
      />
      <span className="tag a">RAW CLIP</span>
      <span className="tag b">EDITED BY US</span>
      <input
        type="range"
        min="0"
        max="100"
        value={split}
        aria-label="Before and after slider"
        onChange={(e) => setSplit(Number(e.target.value))}
      />
    </div>
  );
}

function Packages() {
  const { currency, locked } = useCurrencyState();
  const { symbol, monthly, note } = CURRENCIES[currency];

  return (
    <section id="packages">
      <h2>Packages.</h2>
      <p className="lead">Simple monthly plans. 40% off the first month.</p>
      {/* Pakistan visitors get PKR only, no switcher */}
      {!locked && (
        <div className="curswitch" role="group" aria-label="Currency">
          {Object.keys(CURRENCIES).map((code) => (
            <button key={code} type="button" aria-pressed={code === currency} onClick={() => chooseCurrency(code)}>
              {code}
            </button>
          ))}
        </div>
      )}
      <div className="grid">
        {PLANS.map((plan, i) => (
          <article key={plan.id} className={`pack panel ${plan.featured ? 'hot' : ''}`} data-reveal={ROW[i]}>
            {plan.featured && <span className="badge">POPULAR</span>}
            <h3>{plan.name}</h3>
            <div className="price">
              {symbol}<span>{monthly[plan.id].toLocaleString('en-US')}</span>/mo
            </div>
            <ul>
              {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
              <li>First month {formatPrice(currency, plan.id, 'first')}</li>
            </ul>
            <Link
              className={`btn ${plan.featured ? '' : 'ghost'}`}
              to={`/contact?plan=${plan.id}`}
              aria-label={`Start here with ${plan.name}`}
            >
              Start here
            </Link>
          </article>
        ))}
      </div>
      <p className="rate-note">{note}</p>
    </section>
  );
}

export default function Home() {
  const rootRef = useRef(null);
  const progressRef = useRef(null);

  // Smooth scroll, scroll progress and reveals. Skipped for reduced motion.
  // Layout effect, so revealed elements never flash before they are hidden.
  useLayoutEffect(() => {
    const media = gsap.matchMedia(rootRef);

    media.add(MOTION_OK, () => {
      const lenis = new Lenis({ anchors: true });
      const raf = (time) => lenis.raf(time * 1000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } }
      );
      gsap.to('.phones-scroll', {
        y: -26,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
      });

      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        const direction = el.dataset.reveal;
        // CSS transitions (hover, tilt) would fight the tween; clearProps restores them
        gsap.set(el, { transition: 'none' });
        gsap.from(el, {
          ...REVEALS[direction],
          opacity: 0,
          duration: 0.8,
          delay: Math.max(ROW.indexOf(direction), 0) * 0.08,
          ease: 'power3.out',
          clearProps: 'transform,translate,rotate,scale,opacity,transition',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true }
        });
      });

      return () => {
        gsap.ticker.remove(raf);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
      };
    });

    return () => media.revert();
  }, []);

  return (
    <div className="hb" ref={rootRef}>
      <SEO
        title="Web & Creative Agency for Video, Content and Growth | Prismbee"
        description="Prismbee is a web agency and creative agency for brands in the US, UK, Canada and Europe: video editing, social media management and web design that converts."
        canonical="https://www.prismbee.site/"
      />
      <div className="progress" ref={progressRef} aria-hidden="true" />
      <div className="glow" aria-hidden="true" />
      <HomeNav />
      <HomeHero />

      <div className="wrap">
        <section id="services">
          <h2>What we do.</h2>
          <p className="lead">Three things, done properly. All of it pointed at one goal: more customers for your brand.</p>
          <div className="grid">
            {SERVICES.map(([title, text], i) => (
              <article key={title} className="svc panel" data-reveal={ROW[i]} {...tilt}>
                <div className="num">0{i + 1}</div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="work">
          <h2>Same clip.<br /><span>Different result.</span></h2>
          <p className="lead">
            Drag it. Left is the raw look. Right is after our edit: pacing, captions, colour and sound.
          </p>
          <BeforeAfter />
          {/* Both sides are one graphic with a filter. Drop "Simulated example"
              once a real raw clip and its edit are in place. */}
          <p className="lead">One gets skipped, the other gets watched. <small>Simulated example.</small></p>
        </section>

        <section id="team">
          <h2>The team.</h2>
          <p className="lead">Three people. Each one owns his part.</p>
          <div className="grid">
            {TEAM.map(([name, role, photo], i) => (
              <article key={name} className="member" data-reveal={ROW[i]} {...tilt}>
                <img src={photo} alt={name} loading="lazy" />
                <div className="fade" />
                <div className="info"><h3>{name}</h3><p>{role}</p></div>
              </article>
            ))}
          </div>
        </section>

        <Packages />

        <section id="process">
          <h2>How it works.</h2>
          <div className="grid">
            {STEPS.map(([title, text], i) => (
              <div key={title} className="step panel" data-reveal={ROW[i]}>
                <b>STEP {i + 1}</b><h3>{title}</h3><p>{text}</p>
              </div>
            ))}
          </div>
          <div className="faq">
            {FAQS.map(([question, answer]) => (
              <details key={question} className="panel"><summary>{question}</summary><p>{answer}</p></details>
            ))}
          </div>
        </section>

        <section className="cta panel" id="contact" data-reveal="zoom">
          <h2>Want more customers?</h2>
          <p>Send us your page. We will tell you what we would fix first.</p>
          <Link className="btn" to="/contact">Message us</Link>
        </section>
      </div>

      <footer className="wrap">
        <span>Prismbee</span>
        <nav aria-label="Footer navigation">
          {FOOTER_LINKS.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}
          <a href="https://www.instagram.com/prismbee.co/" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="https://www.linkedin.com/company/prismbee/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </nav>
        <a href="mailto:contact@prismbee.site">contact@prismbee.site</a>
      </footer>
    </div>
  );
}
