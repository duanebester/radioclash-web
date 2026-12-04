import biotexLogo from '../../assets/biotex.png'
import biotexLogoWhite from '../../assets/biotex-white.png'
import generator from '../../assets/generator.svg?raw'
import probe from '../../assets/probe.svg?raw'
import ashok from '../../assets/team/ashok.jpg'
import damir from '../../assets/team/damir.jpg'
import duane from '../../assets/team/duane.jpg'
import john from '../../assets/team/john.jpg'
import kamal from '../../assets/team/kamal.jpg'
import manish from '../../assets/team/manish.jpg'
import samantha from '../../assets/team/samantha.jpg'
import { zoneFootnote } from '../../copy'
import { Art } from '../Art'
import './Home.css'

const capabilities = [
  {
    icon: (
      <>
        <ellipse cx="9" cy="9" rx="8" ry="5" />
        <ellipse cx="9" cy="9" rx="4" ry="2.5" />
      </>
    ),
    tag: ['Zone', 'Largest*'],
    title: 'Adjustable zone',
    text: 'Field strength and ablation zone size set from one probe, instead of spacing a cluster of needles.',
    link: ['/platform#probe', 'The probe ↗'],
  },
  {
    icon: <path d="M2 9h14M5 6v6M9 5v8M13 6v6" />,
    tag: ['Pores', 'Multi'],
    title: 'Infusion pores',
    text: 'Fluid delivered through the same needle. Used today for saline irrigation; designed for large-volume delivery.',
    link: ['/platform#probe', 'Infusion ↗'],
  },
  {
    icon: <path d="M1 10h4l2-6 3 10 2-4h5" />,
    tag: ['Sync', 'EKG'],
    title: 'Timed to the heartbeat',
    text: 'Pulses fire in the R–R′ interval, designed to reduce the risk of unintended defibrillation.',
    link: ['/platform#generator', 'Safety ↗'],
  },
  {
    icon: (
      <>
        <rect x="2" y="4" width="14" height="10" />
        <path d="M5 11h3" />
      </>
    ),
    tag: ['Modes', '2'],
    title: 'Programmable generator',
    text: 'Voltage, pulse duration, pulse count and waveform, in reversible and irreversible modes.',
    link: ['/platform#generator', 'Generator ↗'],
  },
  {
    icon: (
      <>
        <circle cx="9" cy="9" r="7" />
        <path d="M9 4v5l3 2" />
      </>
    ),
    tag: ['Pathway', '510(k)'],
    title: 'Class II pathway',
    text: 'Planned 510(k) for surgical soft tissue ablation, with an established predicate device.',
    link: ['/evidence#regulatory', 'Regulatory path ↗'],
  },
  {
    icon: <path d="M3 15L15 3M10 3h5v5" />,
    tag: ['Future', 'R&D'],
    title: 'Built to extend',
    text: 'We’re exploring a flexible version of the RED probe.',
    link: ['/platform#roadmap', 'Roadmap ↗'],
  },
]

const road = [
  {
    state: 'done',
    when: '2021–23',
    title: 'Design & FDA Q-Sub',
    text: 'Prototype, design freeze, IP filings and a 510(k) designation.',
  },
  {
    state: 'done',
    when: '2026 Q2',
    title: 'Integrated system',
    text: 'Spin 1 probe and custom generator built with Biotex.',
  },
  {
    state: 'done',
    when: '2026 Q3',
    title: 'Animal pilot',
    text: 'Live pig study with ultrasound-visible ablation zones and histopathology.',
  },
  {
    state: 'now',
    when: 'Now · 2027 target',
    title: 'Final spin + GLP study',
    text: 'Production design, verification and GLP animal study.',
  },
  { state: '', when: '2028 Q1 target', title: '510(k) submission', text: 'Surgical soft tissue ablation, Class II.' },
]

const team = [
  [john, 'John Qiao', 'John Qiao, MD', 'Founder & Chief Executive Officer'],
  [duane, 'Duane Bester', 'Duane Bester, BS EE', 'Director R&D Engineering'],
  [damir, 'Damir Ljuboja', 'Damir Ljuboja, MD, MBA', 'Director of Business Development'],
  [samantha, 'Samantha Jayawickrama', 'Samantha Jayawickrama', 'Director of Operations'],
  [kamal, 'Mustafa Kamal Ahmed', 'Mustafa Kamal Ahmed', 'Principal Firmware Engineer'],
]

const board = [
  [ashok, 'Ashok Gowda', 'Ashok Gowda, PhD', 'Board of Directors · President, Biotex'],
  [manish, 'Manish Ahuja', 'Manish Ahuja', 'Board Observer · CEO, Biotex'],
]

const news = [
  {
    date: '2026-11',
    label: 'Nov 2026',
    title: 'TMC Accelerator for Cancer Medical Devices',
    href: 'https://www.tmc.edu/blog/the-inaugural-accelerator-for-cancer-medical-devices-acmd-cohort-has-been-selected-to-develop-cancer-focused-medical-devices/',
    text: 'RadioClash was selected as one of six companies in the inaugural Accelerator for Cancer Medical Devices cohort in Houston.',
  },
  {
    date: '2025-10-15',
    label: 'Oct 2025',
    title: 'Nasdaq Tower in Times Square',
    text: 'RadioClash was featured alongside the 64 companies graduating from the MedTech Innovator 2025 Accelerator.',
  },
  {
    date: '2025-06',
    label: 'Jun 2025',
    title: 'MedTech Innovator 2025 cohort',
    href: 'https://medtechinnovator.org/pressreleases/medtech-innovator-unveils-64-breakthrough-medtech-startups-in-its-2025-cohort',
    text: 'RadioClash was one of 64 companies selected from nearly 1,500 applicants.',
  },
  {
    date: '2025-03',
    label: 'Mar 2025',
    title: 'MedTech Innovator West Coast pitch',
    href: 'https://medtechinnovator.org/innovator-roadtour-2025',
    text: 'RadioClash pitched at the Los Angeles Road Tour event held with UCLA.',
  },
  {
    date: '2025-02-20',
    label: 'Feb 2025',
    title: 'HBS New Venture Competition',
    href: 'https://www.hbs-atlanta.org/nvc2025',
    text: 'RadioClash pitched in Atlanta as one of five Central Region finalists.',
  },
  {
    date: '2025-01',
    label: 'Jan 2025',
    title: 'RESI JPM in San Francisco',
    text: 'RadioClash pitched in the Innovator’s Pitch Challenge.',
  },
  {
    date: '2024-09',
    label: 'Sep 2024',
    title: 'RESI Boston BioTech Week',
    href: 'https://blog.lifesciencenation.com/2024/10/01/resi-boston-innovators-pitch-challenge-winners/',
    text: 'RadioClash placed third overall out of 56 companies in the Innovator’s Pitch Challenge.',
  },
  {
    date: '2024-07',
    label: 'Jul 2024',
    title: 'Biotex partnership',
    href: 'https://biotexmedical.com/',
    text: 'RadioClash partnered with Houston-based medical device developer Biotex.',
  },
  {
    date: '2024-03',
    label: 'Mar 2024',
    title: 'BackTable Podcast',
    href: 'https://www.backtable.com/shows/vi/podcasts/423/next-level-electroporation-therapy-the-radioclash-story',
    text: 'John Qiao joined BackTable for Episode 423: Next Level Electroporation Therapy: The RadioClash Story.',
  },
  {
    date: '2021-11',
    label: 'Nov 2021',
    title: 'Columbia-CareOne Healthcare Innovation Challenge',
    href: 'https://entrepreneurship.columbia.edu/2021/11/19/radioclash-wins-columbia-careone-healthcare-innovation-challenge-2021-columbia-venture-competition/',
    text: 'RadioClash won the Healthcare Innovation Challenge at the 2021 Columbia Venture Competition.',
  },
]

const People = ({ people }: { people: string[][] }) => (
  <div className="grid5">
    {people.map(([src, alt, name, role]) => (
      <div className="m" key={name}>
        <div className="portrait">
          <img src={src} alt={alt} />
        </div>
        <h5>{name}</h5>
        <span>{role}</span>
      </div>
    ))}
  </div>
)

export const Home = () => (
  <>
    <section className="hero">
      <div className="frame">
        <span className="side">A Houston medtech company</span>
        <div className="t">
          <div>
            <h1 className="d">
              RadioClash is the future of
              <br />
              <em>enhanced electroporation therapy.</em>
            </h1>
            <p className="small" style={{ marginTop: 20, maxWidth: 520 }}>
              RadioClash is building RED, the RadioClash Electroporation Device: a single probe with the largest
              adjustable ablation zone*, infusion pores along the shaft, and a generator the clinician programs.
            </p>
          </div>
          <a className="btn ink" href="/platform">
            Explore RED
          </a>
        </div>
        <div className="devices">
          <figure>
            <Art
              className="art"
              svg={generator}
              width="1060"
              height="610"
              alt="Illustration of the RED generator with its screen and connector panel"
            />
            <figcaption className="kick">01 · RED generator</figcaption>
          </figure>
          <figure>
            <Art
              className="art"
              svg={probe}
              width="1060"
              height="610"
              alt="Side profile of the RED probe, with a schematic ablation zone around the tip"
            />
            <figcaption className="kick">02 · RED probe</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section className="hr">
      <div className="frame">
        <div className="intro">
          <h2 className="d">
            Our platform is built around what we believe
            <br />
            clinicians need: <em>control of the field.</em>
          </h2>
          <p className="small" style={{ marginTop: 20 }}>
            An investigational system in active development with Biotex, an ISO 13485 certified, FDA registered device
            partner in Houston.
          </p>
        </div>
        <div className="cells">
          {capabilities.map(({ icon, tag, title, text, link }) => (
            <div key={title}>
              <svg className="ic" viewBox="0 0 18 18" fill="none" stroke="currentColor" aria-hidden="true">
                {icon}
              </svg>
              <span className="wt">
                {tag[0]}
                <b>{tag[1]}</b>
              </span>
              <h4>{title}</h4>
              <p>{text}</p>
              <a className="v" href={link[0]}>
                {link[1]}
              </a>
            </div>
          ))}
        </div>
        <p className="note in" style={{ padding: '20px 24px 30px' }}>
          {zoneFootnote}
        </p>
      </div>
    </section>

    <section className="hr">
      <div className="frame roadwrap">
        <span className="lab">Path to clearance</span>
        <h2 className="d" style={{ marginTop: 14 }}>
          Built. Tested. <em>Next: Final spin + GLP</em>
        </h2>
        <div className="road">
          {road.map(({ state, when, title, text }) => (
            <div key={title} className={state || undefined}>
              <div className="dot" style={state === 'now' ? { background: 'var(--blue)' } : undefined} />
              <span className="kick" style={state === 'now' ? { color: 'var(--blue)' } : undefined}>
                {when}
              </span>
              <h5>{title}</h5>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="bp">
      <div className="frame">
        <div className="bpwrap">
          <div>
            <p className="lab" id="ablation-challenges">
              Challenges in ablation
            </p>
            <ul className="bp-tags" aria-labelledby="ablation-challenges">
              <li className="chip">Fixed zones</li>
              <li className="chip">Multi-needle spacing</li>
              <li className="chip">Repeat placements</li>
              <li className="chip">Heat near critical structures</li>
            </ul>
          </div>
          <div>
            <h2 className="d">
              One probe. <em>An adjustable ablation zone.</em>
            </h2>
            <p className="small" style={{ margin: '20px auto 0' }}>
              RED is designed to let clinicians adjust the ablation zone without spacing multiple needles, and irrigate
              saline through the same probe to minimize heat and improve the safety of electroporation-based ablation.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section id="company">
      <div className="frame">
        <div className="intro" style={{ paddingBottom: 50 }}>
          <h2 className="d">
            Clinicians and engineers. <em>Building in Houston.</em>
          </h2>
          <p className="small" style={{ marginTop: 16 }}>
            Founded by interventional radiologists. Our board includes members from Biotex, the Houston device developer
            building RED.
          </p>
        </div>
        <div className="ppl hr">
          <span className="lab">Team</span>
          <People people={team} />
          <span className="lab" style={{ marginTop: 56 }}>
            Board
          </span>
          <People people={board} />
        </div>
        <div className="partner hr">
          <a className="partner-logo" href="https://biotexmedical.com/">
            <img className="logo-light" src={biotexLogo} width="180" height="174" alt="Biotex" />
            <img className="logo-dark" src={biotexLogoWhite} width="180" height="174" alt="Biotex" />
          </a>
          <div>
            <span className="lab">Development partner</span>
            <h3 className="d" style={{ marginTop: 14 }}>
              Built with Biotex. <em>Made in Houston.</em>
            </h3>
            <p className="small" style={{ marginTop: 14, maxWidth: 560 }}>
              Biotex is a Houston medical device developer. Since July 2024 it has worked with us on the design, testing
              and manufacturing of RED, under an ISO 13485 certified, FDA registered quality system.
            </p>
            <a className="v" href="https://biotexmedical.com/">
              biotexmedical.com ↗
            </a>
          </div>
        </div>
        <div className="fit hr">
          <h2 className="d">
            Built for the <em>procedure room.</em>
          </h2>
          <div className="box y">
            <span style={{ color: 'var(--blue)' }}>✓</span> Designed for:
            <br />· interventional radiology suites
            <br />· operating rooms
            <br />· open and laparoscopic surgery
            <br />· CT and ultrasound guidance
          </div>
          <div className="box">
            <span style={{ color: 'var(--red-ink)' }}>✕</span> Not yet:
            <br />· cleared by the FDA
            <br />· available for sale
            <br />· used in human patients
          </div>
        </div>
      </div>
    </section>

    <section className="hr" id="news">
      <div className="frame">
        <div className="intro">
          <span className="lab">Newsroom</span>
          <h2 className="d" style={{ marginTop: 14 }}>
            News and events
          </h2>
        </div>
        <ul className="news-items">
          {news.map(({ date, label, title, href, text }) => (
            <li key={title}>
              <time className="kick" dateTime={date}>
                {label}
              </time>
              <div>
                <h3>{href ? <a href={href}>{title}</a> : title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  </>
)
