import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SEO from '../components/SEO';
import { CURRENCIES, PLANS, formatPrice } from '../data/pricing';
import { useCurrency } from '../data/useCurrency';
import './Home.css';

const NICHES = ['Cafe', 'Creator', 'Clinic', 'Coach', 'Restaurant'];

const STRIP = ['INSTAGRAM', 'TIKTOK', 'YOUTUBE', 'LINKEDIN', 'CAFES', 'CLINICS', 'CREATORS', 'COACHES'];

const PROOF = [
  {
    image: '/home/proof-video-editing-reel.jpg',
    title: 'Video editing',
    text: 'Live on Instagram. Hook in the first two seconds, captions nobody skips.'
  },
  {
    image: '/home/proof-website-reel.jpg',
    title: 'Websites · Sample',
    text: 'Fast, clear pages built to turn visits into enquiries.'
  },
  {
    image: '/home/proof-social-reel.jpg',
    title: 'Social content · Sample',
    text: 'A feed with a reason to exist, planned and kept moving.'
  }
];

/* Exact client quotes. Do not reword. */
const REVIEWS = [
  {
    quote: 'Great work, very professional and quick delivery. Exceeded my expectations on every project.',
    author: 'Adam Thompson · Berringham, UK'
  },
  {
    quote: 'Highly recommended, smooth communication and top quality edits. Will definitely work together again.',
    author: 'Denijel Kuzma · Serbia'
  },
  {
    quote: 'Creative, reliable, and always delivers beyond expectations. Truly unique to the table.',
    author: 'Nabeel Akhtar · Islamabad, Pakistan'
  }
];

const METRICS = [
  ['12', 'Reels in queue'],
  ['3', 'Websites in build'],
  ['48h', 'Typical reel turnaround'],
  ['1', 'Team for video, web, social']
];

const AUDIT = [
  ['01 · Video', 'Hook, pacing, captions and the first two seconds.'],
  ['02 · Social', 'Profile clarity, posting rhythm and content angles.'],
  ['03 · Website', 'Speed, message and how easy it is to enquire.']
];

const SERVICES = [
  ['Video editing', 'Reels and Shorts with hooks in the first two seconds, captions nobody skips, real sound design on every cut.', '1-2 business days'],
  ['Motion graphics', 'Kinetic type, product films and explainers that feel premium, not templated.', 'Per project quote'],
  ['Websites', 'Fast, clear pages built to turn visits into enquiries, not just look pretty.', '3-4 days standard'],
  ['Social media', 'Content plans, captions, scheduling and a feed with a reason to exist.', 'Monthly, kept moving'],
  ['Long-form & podcasts', 'Story-first cuts, B-roll matched to every line, chapters and clips from every episode.', '3-5 days'],
  ['Ad creatives', 'Scroll-stopping video ads for Instagram, TikTok and YouTube, hooks tested first.', 'Per project quote']
];

const STEPS = [
  ['Free mini audit', 'Send your handle. Three real observations, video, social, website.'],
  ['Sample first', 'One brief sample edit so you judge real work, not promises.'],
  ['We make it buzz', 'Hooks, pacing, captions, sound, colour. Revision rounds agreed in writing before work starts.'],
  ['Post and grow', 'Scheduled, captioned, covered, and kept moving every week.']
];

const FAQS = [
  ['How fast is delivery?', 'Reels in 1-2 business days, standard websites in 3-4 days, long-form in 3-5 days.'],
  ['Do you work outside Pakistan?', 'Yes. Clients in the US, UK, Canada and Europe, payments by Wise or bank transfer.'],
  ['Can I start small?', 'Yes. Start with the free mini audit and one sample edit, then a package only if it works.'],
  ['What is agreed before work starts?', 'Exact deliverables and revision rounds are agreed in writing before work starts, so there are no surprises.']
];

const FOOTER_LINKS = [
  ['Work', '/work'],
  ['Services', '/services'],
  ['Process', '/how-it-works'],
  ['Why Prismbee', '/why-prismbee'],
  ['Packages', '/packages'],
  ['Contact', '/contact']
];

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function HomeNav() {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <nav className="hb-nav" aria-label="Primary navigation">
      <Link className="logo" to="/">
        Prism<b>bee.</b>
      </Link>
      <div id="hb-links" className={`links ${isOpen ? 'open' : ''}`}>
        <Link to="/work" onClick={close}>Work</Link>
        <Link to="/services" onClick={close}>Services</Link>
        <a href="#proof" onClick={close}>Proof</a>
        <a href="#process" onClick={close}>Process</a>
        <Link to="/packages" onClick={close}>Packages</Link>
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
        <Link className="btn" to="/contact">Message us</Link>
      </div>
    </nav>
  );
}

function HomeHero() {
  const navigate = useNavigate();
  const [brand, setBrand] = useState('');
  const inputRef = useRef(null);
  const phonesRef = useRef(null);

  // Phones drift with the mouse and, gently, with scroll
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const phones = phonesRef.current;
    let frame = 0;

    const onPointerMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      const x = (e.clientX / window.innerWidth - 0.5) * 14;
      const y = (e.clientY / window.innerHeight - 0.5) * 8;
      phones.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        phones.style.translate = `0 ${-Math.min(window.scrollY * 0.04, 26)}px`;
      });
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate(`/contact?${new URLSearchParams({ audit: '1', brand: brand.trim() })}`);
  };

  return (
    <header className="hero wrap">
      <svg className="hex" viewBox="0 0 600 520" fill="none" aria-hidden="true">
        <polygon points="300,18 548,160 548,360 300,502 52,360 52,160" stroke="#2dffb0" strokeWidth="2" opacity=".65" />
        <polygon points="300,70 500,184 500,336 300,450 100,336 100,184" stroke="#2dffb0" strokeWidth="1" opacity=".35" />
      </svg>
      <p className="eyebrow">DIGITAL GROWTH AGENCY</p>
      <h1>
        <span className="w">Make</span> <span className="w">them</span>
        <br />
        <span className="w accent">buzz.</span>
      </h1>
      <p className="sub">
        We are Prismbee. Video editing that stops the scroll, social content with a reason to exist, and
        websites that turn visits into enquiries. One team, real work below, free mini audit.
      </p>
      <form className="pill" id="audit" onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          aria-label="Tell us your brand"
          placeholder="Tell us your brand..."
        />
        <button className="btn" type="submit">Continue</button>
      </form>
      <div className="chips">
        {NICHES.map((niche) => (
          <button
            key={niche}
            type="button"
            className="chip"
            onClick={() => {
              setBrand(`${niche} brand, `);
              inputRef.current.focus();
            }}
          >
            {niche}
          </button>
        ))}
      </div>
      <div className="phones" ref={phonesRef}>
        <div className="phone l"><img src="/home/proof-website-reel.jpg" alt="Website sample reel" /></div>
        <div className="phone c"><img src="/home/proof-video-editing-reel.jpg" alt="Video editing reel live on Instagram" /></div>
        <div className="phone r"><img src="/home/proof-social-reel.jpg" alt="Social media sample reel" /></div>
      </div>
      <p className="sample">CENTRE REEL LIVE ON INSTAGRAM · SIDE REELS LABELLED SAMPLE WORK</p>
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
  const rootRef = useRef(null);

  // One gentle nudge when first seen, then the visitor is in control
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const root = rootRef.current;
    let frame = 0;
    const stop = () => cancelAnimationFrame(frame);

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const step = (now) => {
        const p = Math.min(Math.max(now - start, 0) / 1600, 1);
        setSplit(52 + Math.sin(p * Math.PI * 2) * 20 * (1 - p));
        if (p < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }, { threshold: 0.3 });

    const takeOver = () => {
      observer.disconnect();
      stop();
    };
    observer.observe(root);
    root.addEventListener('pointerdown', takeOver);
    root.addEventListener('keydown', takeOver);
    return () => {
      takeOver();
      root.removeEventListener('pointerdown', takeOver);
      root.removeEventListener('keydown', takeOver);
    };
  }, []);

  return (
    <div className="ba panel" ref={rootRef}>
      <img className="before" src="/home/proof-remembered-reel.jpg" alt="Before sample" loading="lazy" />
      <img
        className="after"
        src="/home/proof-remembered-reel.jpg"
        alt="After sample"
        loading="lazy"
        style={{ clipPath: `inset(0 0 0 ${split}%)` }}
      />
      <span className="tag a">BEFORE</span>
      <span className="tag b">AFTER · SAMPLE</span>
      <input
        type="range"
        min="0"
        max="100"
        step="any"
        value={split}
        aria-label="Compare before and after"
        onChange={(e) => setSplit(Number(e.target.value))}
      />
    </div>
  );
}

function KineticPlayground() {
  const [name, setName] = useState('');
  const [shown, setShown] = useState({ words: ['Your', 'brand,'], run: 0 });

  const animate = (e) => {
    e.preventDefault();
    setShown({ words: (name.trim() || 'Your brand').split(/\s+/), run: shown.run + 1 });
  };

  return (
    <div className="play panel">
      <span className="sample">TRY IT · LIVE SAMPLE</span>
      <div key={shown.run} className={`kinetic ${shown.run ? 'go' : ''}`} aria-live="polite">
        {shown.words.map((word, i) => (
          <span key={i} style={{ animationDelay: `${i * 0.12}s` }}>{word}&nbsp;</span>
        ))}
        <span className="accent" style={{ animationDelay: `${shown.words.length * 0.12}s` }}>buzzing.</span>
      </div>
      <form onSubmit={animate}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-label="Your brand name"
          placeholder="Type your brand name"
          maxLength={24}
        />
        <button className="btn" type="submit">Animate it</button>
      </form>
      <p className="lead">
        This is the kind of motion we put in your reels. Every reel we post for ourselves is a live sample of
        client work.
      </p>
    </div>
  );
}

function Packages() {
  const currency = useCurrency();
  const { symbol, monthly, note } = CURRENCIES[currency];

  return (
    <section id="packages" data-reveal>
      <h2>Packages, <span>priced clearly.</span></h2>
      <p className="lead">
        No &quot;DM for a quote&quot; guessing. 40% off your first month on every package for new clients. Same
        deliverables in every currency. Revision rounds agreed in writing before work starts.
      </p>
      <div className="grid">
        {PLANS.map((plan) => (
          <article key={plan.id} className={`pack panel ${plan.featured ? 'hot' : ''}`}>
            {plan.featured && <span className="badge">MOST POPULAR</span>}
            <h3>{plan.name}</h3>
            <div className="price">
              {symbol}<span>{monthly[plan.id].toLocaleString('en-US')}</span>/mo
            </div>
            <ul>
              {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
              <li>First month {formatPrice(currency, plan.id, 'first')} with launch offer</li>
            </ul>
            <Link className={`btn ${plan.featured ? '' : 'ghost'}`} to={`/contact?plan=${plan.id}`}>
              Start with {plan.name}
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

  // Scroll reveal. Layout effect, so nothing paints before it is hidden.
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const elements = rootRef.current.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08 });
    elements.forEach((el) => {
      el.classList.add('rv');
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="hb" ref={rootRef}>
      <SEO
        title="Web & Creative Agency for Video, Content and Growth | Prismbee"
        description="Prismbee is a web agency and creative agency for brands in the US, UK, Canada and Europe: video editing, social media management and web design that converts."
        canonical="https://www.prismbee.site/"
      />
      <div className="glow" aria-hidden="true" />
      <HomeNav />
      <HomeHero />

      <div className="wrap">
        <section data-reveal>
          <h2>Raw clip in.<br /><span>Scroll-stopper out.</span></h2>
          <p className="lead">
            Drag the slider. Sample edit shown honestly, same footage, Prismbee pacing, captions, sound and colour.
          </p>
          <BeforeAfter />
        </section>

        <section id="proof" data-reveal>
          <h2>Proof, not <span>promises.</span></h2>
          <p className="lead">Our own reels, portfolio work and reviews from people who actually hired the editing.</p>
          <div className="grid">
            {PROOF.map((item) => (
              <article key={item.title} className="card panel">
                <img src={item.image} alt="" loading="lazy" />
                <div><h3>{item.title}</h3><p>{item.text}</p></div>
              </article>
            ))}
            {REVIEWS.map((review) => (
              <article key={review.author} className="review panel">
                <div className="stars" role="img" aria-label="5 out of 5 stars">★★★★★</div>
                <p>&ldquo;{review.quote}&rdquo;</p>
                <small>{review.author}</small>
              </article>
            ))}
          </div>
        </section>

        <section data-reveal>
          <h2>One screen for<br /><span>your growth.</span></h2>
          <p className="lead">
            Content queue, website leads and next actions in one place. Sample dashboard with made-up numbers,
            yours carries your brand and your real data.
          </p>
          <div className="dash panel">
            <span className="sample">SAMPLE DASHBOARD · MADE-UP NUMBERS</span>
            <div className="dashrow">
              {METRICS.map(([value, label]) => (
                <div key={label} className="metric"><b>{value}</b><p>{label}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section data-reveal>
          <h2>The free <span>mini audit.</span></h2>
          <p className="lead">
            Paste your Instagram handle. We review one video, one social point and one website point. Three real
            observations, no price pitch inside.
          </p>
          <div className="grid">
            {AUDIT.map(([title, text]) => (
              <div key={title} className="svc panel"><h3>{title}</h3><p>{text}</p></div>
            ))}
          </div>
        </section>

        <section data-reveal>
          <h2>Everything your brand posts.<br /><span>Plus the website it lands on.</span></h2>
          <p className="lead">
            You shoot it, we make it look expensive. Pick one service, or let one team run video, social and web
            together. Clear turnaround on everything.
          </p>
          <div className="grid">
            {SERVICES.map(([title, text, turnaround]) => (
              <article key={title} className="svc panel">
                <h3>{title}</h3><p>{text}</p><span className="turn">{turnaround}</span>
              </article>
            ))}
          </div>
          <KineticPlayground />
        </section>

        <Packages />

        <section data-reveal>
          <h2>Real people.<br /><span>Real reviews.</span></h2>
          <div className="founder panel">
            <img src="/home/founder-sami.jpg" alt="Sami Saif" width="110" height="110" loading="lazy" />
            <div>
              <h3>Sami Saif · Video Editor, Islamabad</h3>
              <p>
                Two years editing for restaurants, cafes, YouTubers, podcasts and creators, including four months
                with a UK social media agency. Prismbee brings that editing eye together with web and social in one
                team, serving clients in the US, UK, Canada and Europe. Five-star reviews above are from people who
                actually hired the work.
              </p>
            </div>
          </div>
          <div className="steps" id="process">
            {STEPS.map(([title, text], i) => (
              <div key={title} className="panel"><b>STEP {i + 1}</b><h3>{title}</h3><p>{text}</p></div>
            ))}
          </div>
          <div className="faq">
            {FAQS.map(([question, answer]) => (
              <details key={question} className="panel"><summary>{question}</summary><p>{answer}</p></details>
            ))}
          </div>
        </section>

        <section className="cta panel" data-reveal>
          <h2>Want your brand<br /><span>remembered?</span></h2>
          <p>Send your handle and niche. We reply with the mini audit and one clear next step.</p>
          <a className="btn" href="#audit">Get my free mini audit</a>{' '}
          <Link className="btn ghost" to="/work">See the work</Link>
        </section>
      </div>

      <footer className="wrap">
        <span>Prismbee · Video · Web · Social</span>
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
