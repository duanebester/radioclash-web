import histology from '../../assets/histology.svg?raw'
import skeletalMuscle from '../../assets/skeletal-muscle.svg?raw'
import us1500v from '../../assets/us-1500v.svg?raw'
import { Art } from '../Art'
import './Evidence.css'

const regulatory = [
  { state: 'done', title: 'FDA Q-Sub', text: '510(k) designation.', when: '2021–23 · Done' },
  {
    state: 'done',
    title: 'Integrated system',
    text: 'Spin 1 probe and generator built with Biotex.',
    when: '2026 Q2 · Done',
  },
  {
    state: 'done',
    title: 'Animal pilot',
    text: 'Non-GLP live pig study with ultrasound-visible ablation zones and histopathology.',
    when: '2026 Q3 · Done',
  },
  {
    state: 'now',
    title: 'Final spin + GLP study',
    text: 'Production design and GLP animal study.',
    when: '2027 · Now',
  },
  {
    state: '',
    title: '510(k) submission',
    text: 'Class II, surgical soft tissue ablation, NanoKnife as predicate.',
    when: '2028 Q1 target',
  },
]

const publications = [
  ['Qiao Y. et al. · JVIR', 'Founder research: electroporation with drug uptake across cancer cell types.'],
  [
    'Zhao J. et al. · Nature Communications',
    'Electroporation with immunotherapy in metastatic pancreatic cancer models.',
  ],
  ['Melancon M.P. et al. · Radiology', 'IRE with nanoparticle chemotherapy in bone.'],
  ['KEYNOTE-695 · NCT03132675', 'Electroporation-delivered immunotherapy in stage 4 melanoma.'],
  [
    'AFFINITY · NCT05890872',
    'Aliya pulsed electric field ablation before standard-of-care therapy in stage 4 lung cancer; completed 2025.',
  ],
  ['BackTable Podcast, Ep. 423', 'Next Level Electroporation Therapy: The RadioClash Story (Mar 2024).'],
]

// Hidden until each advisor approves being listed on the site.
const showAdvisors = false

const advisors = [
  ['MD Anderson', 'Joshua Kuban, MD', 'Director, Interventional Oncology Clinic'],
  ['MD Anderson', 'Rahul Sheth, MD', 'Director of Research, Interventional Radiology'],
  ['Columbia', 'John Chabot, MD, FACS', 'Executive Director, Pancreas Center'],
  ['Becton Dickinson', 'Carrie Byington, MD', 'Board of Directors'],
  ['Alleviant Medical', 'Jacob Kriegel, MD', 'Co-Founder & Chief Medical Officer'],
  ["Queen's Health System", 'Ferdinand Hui, MD', 'Medical Director, Neurointerventional Surgery'],
]

export const Evidence = () => (
  <>
    <section className="bp">
      <div className="frame eh">
        <span className="chip" style={{ marginBottom: 28 }}>
          Science &amp; Evidence
        </span>
        <h1 className="d">
          Proof, <em>not promises.</em>
        </h1>
        <p className="small" style={{ margin: '20px auto 0' }}>
          Every claim on this site traces back to data. This page grows as the evidence does.
        </p>
      </div>
    </section>

    <section className="proof">
      <div className="frame">
        <div className="cells two">
          <div>
            <span className="kick">Gross pathology · live pig</span>
            <Art
              className="art"
              style={{ marginTop: 30, aspectRatio: '820 / 620', objectFit: 'contain' }}
              svg={skeletalMuscle}
              width="1060"
              height="680"
              alt="Schematic of the skeletal muscle specimen showing the outlined ablation zone and the separate probe insertion injury"
            />
            <h4>Skeletal muscle ablation</h4>
            <p>A day-of-treatment specimen shows the outlined ablation zone and the separate probe insertion injury.</p>
          </div>
          <div>
            <span className="kick">Ultrasound · live pig kidney</span>
            <span className="wt">
              Voltage<b>1500 V</b>
            </span>
            <Art
              className="art"
              style={{ marginTop: 30 }}
              svg={us1500v}
              width="820"
              height="620"
              alt="Schematic of the left kidney ultrasound at 1500 V with the probe echo labeled and the ablation zone outlined"
            />
            <h4>Left kidney</h4>
            <p>Ablation 3 in the live pig pilot study.</p>
          </div>
        </div>
        <div className="cells hr wide">
          <div>
            <span className="kick">Histopathology · H&amp;E</span>
            <Art
              className="art"
              style={{ marginTop: 30 }}
              svg={histology}
              width="1060"
              height="680"
              alt="Drawing of an H&E liver section with the ablation zone outlined"
            />
            <h4>Confirmed by histology</h4>
            <p>A full-slide section of live pig liver shows the ablation zone, its rim and the probe tract.</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <span className="kick">Pilot</span>
              <span className="wt">
                Status<b>Done</b>
              </span>
              <h4 style={{ marginTop: 60 }}>Integrated pilot</h4>
              <p>
                A non-GLP animal pilot of the full RED probe and generator system, imaged on ultrasound and confirmed by
                histopathology.
              </p>
            </div>
            <span className="serif" style={{ fontSize: 56, color: 'var(--blue)', letterSpacing: '-.04em' }}>
              Completed
            </span>
          </div>
        </div>
        <p className="note" style={{ padding: '18px 24px 30px' }}>
          Schematics are not to scale.
        </p>
      </div>
    </section>

    <section className="hr" id="regulatory" style={{ scrollMarginTop: 68 }}>
      <div className="frame reg">
        <span className="lab">Regulatory path</span>
        <h2 className="d" style={{ marginTop: 14 }}>
          Where we are. <em>Where we're going.</em>
        </h2>
        <table className="regt">
          <tbody>
            {regulatory.map(({ state, title, text, when }) => (
              <tr key={title} className={state || undefined}>
                <td>{title}</td>
                <td>{text}</td>
                <td>{when}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="note" style={{ marginTop: 16 }}>
          Development, testing and manufacturing with Biotex (ISO 13485, FDA registered).
        </p>
      </div>
    </section>

    <section className="hr">
      <div className="frame pubs">
        <h2 className="d">
          On the <em>record.</em>
        </h2>
        <div>
          {publications.map(([title, text], i) => (
            <details key={title} open={i === 0}>
              <summary>
                <span>{String(i + 1).padStart(2, '0')}</span>
                {title}
              </summary>
              <p>{text}</p>
            </details>
          ))}
        </div>
      </div>
    </section>

    {showAdvisors && (
      <section className="hr">
        <div className="frame">
          <div style={{ padding: '80px 24px 30px' }}>
            <span className="lab">Advisory board</span>
            <h2 className="d" style={{ marginTop: 14 }}>
              The people who'll hold us <em>to the data.</em>
            </h2>
          </div>
          <div className="adv hr">
            {advisors.map(([org, name, role]) => (
              <div key={name}>
                <span className="kick">{org}</span>
                <b>{name}</b>
                <span>{role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    )}
  </>
)
