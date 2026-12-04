import { type FormEvent, useState } from 'react'
import irSuite from '../../assets/ir-suite.jpg'
import './Clinicians.css'

const email = 'info@radioclash.co'
const interestOptions = ['Future studies', 'Advisory board', 'Training', 'Site partnership']

const steps = [
  ['Plan', 'Size the target on CT or ultrasound and set the ablation zone to fit it.'],
  ['Place', 'Insert the single RED probe under image guidance.'],
  ['Program', 'Set mode and pulse parameters on the generator.'],
  ['Deliver', 'EKG-synced pulses ablate the zone you set, with saline irrigation.'],
]

const faq = [
  [
    'Is RED available today?',
    'No. RED is an investigational device. It is not cleared by the FDA and is not available for sale.',
  ],
  [
    'What is the planned regulatory pathway?',
    'A 510(k) for surgical soft tissue ablation, targeted for submission in 2028.',
  ],
  [
    'How large is the treatment zone?',
    'RED is designed to deliver the largest adjustable ablation zone from a single probe. This is based on preclinical, non-GLP animal studies compared with published specifications of cleared ablation devices.',
  ],
  ['How can my center get involved?', 'Choose “Site partnership” above, then open and send the email draft.'],
]

// Opens a prefilled email draft; nothing is sent from the site.
const InterestForm = () => {
  const [interests, setInterests] = useState(['Future studies'])

  const toggle = (option: string) =>
    setInterests(current => (current.includes(option) ? current.filter(item => item !== option) : [...current, option]))

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    if (interests.length) fields.set('Interests', interestOptions.filter(o => interests.includes(o)).join(', '))
    const body = [...fields]
      .map(([label, value]) => [label, String(value).trim()])
      .filter(([, value]) => value)
      .map(([label, value]) => `${label}: ${value}`)
      .join('\r\n')
    window.location.href = `mailto:${email}?subject=RadioClash%20clinical%20inquiry&body=${encodeURIComponent(body)}`
  }

  return (
    <form onSubmit={submit} style={{ display: 'grid', gap: 12 }}>
      <label>
        Name
        <input name="Name" required autoComplete="name" placeholder="Dr. Jane Rivera" />
      </label>
      <label>
        Institution
        <input name="Institution" autoComplete="organization" placeholder="Hospital or practice" />
      </label>
      <label>
        Specialty
        <select name="Specialty">
          <option>Interventional radiology</option>
          <option>Surgical oncology</option>
          <option>Other</option>
        </select>
      </label>
      <label>
        Email
        <input name="Email" type="email" required autoComplete="email" placeholder="you@hospital.org" />
      </label>
      <div className="chips2">
        {interestOptions.map(option => (
          <button key={option} type="button" aria-pressed={interests.includes(option)} onClick={() => toggle(option)}>
            {option}
          </button>
        ))}
      </div>
      <button className="btn blue" type="submit" style={{ border: 0, cursor: 'pointer', justifyContent: 'center' }}>
        Open email draft
      </button>
    </form>
  )
}

export const Clinicians = () => (
  <>
    <section className="ch">
      <div className="frame">
        <img className="duo" src={irSuite} alt="" />
        <div className="t">
          <span className="lab">For clinicians</span>
          <h1 className="d" style={{ marginTop: 14 }}>
            Built by interventional radiologists.
            <br />
            <em>For the suite.</em>
          </h1>
          <p className="small" style={{ marginTop: 18, maxWidth: 520 }}>
            Help shape the studies that bring RED to your patients.
          </p>
        </div>
      </div>
    </section>

    <section className="steps hr">
      <div className="frame">
        <div style={{ padding: '70px 24px 30px' }}>
          <span className="lab">Procedure concept</span>
          <h2 className="d" style={{ marginTop: 14 }}>
            Four steps. <em>One needle.</em>
          </h2>
        </div>
        <div className="cells">
          {steps.map(([title, text], i) => (
            <div key={title}>
              <span className="n">{String(i + 1).padStart(2, '0')}</span>
              <h4>{title}</h4>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <p className="note" style={{ padding: '18px 24px 30px' }}>
          Concept workflow for an investigational device. Not a cleared indication.
        </p>
      </div>
    </section>

    <section className="hr" id="interest">
      <div className="frame" style={{ padding: '70px 24px' }}>
        <div className="split2 form">
          <div className="l">
            <span className="chip" style={{ alignSelf: 'flex-start' }}>
              Clinical inquiries
            </span>
            <div>
              <h2 className="d">
                Be first <em>in the room.</em>
              </h2>
              <p className="small" style={{ marginTop: 14 }}>
                Tell us which RadioClash clinical programs you’d like to hear about.
              </p>
            </div>
          </div>
          <div className="r">
            <InterestForm />
            <p className="note">
              Nothing is sent until you send the draft. You can also email <a href={`mailto:${email}`}>{email}</a>{' '}
              directly.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section className="hr">
      <div className="frame faq">
        <h2 className="d">
          Questions, <em>answered.</em>
        </h2>
        <div>
          {faq.map(([question, answer], i) => (
            <details key={question} open={i === 0}>
              <summary>
                <span>Q{i + 1}</span>
                {question}
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  </>
)
