import generatorPlatform from '../../assets/generator-platform.svg?raw'
import probeWide from '../../assets/probe-wide.svg?raw'
import { zoneFootnote } from '../../copy'
import { Art } from '../Art'
import './Platform.css'

const specs = [
  ['Modes', 'Reversible · Irreversible'],
  ['Parameters', 'Voltage · Duration · Count · Waveform'],
  ['Waveform', 'Bipolar · Monopolar'],
  ['Synchronization', 'EKG, R–R′ interval'],
  ['Zone', 'Largest from a single probe*'],
]

const comparison = [
  ['Probes', 'Single', 'Multiple', 'Single'],
  ['Zone', 'Largest, adjustable*', 'Adjustable', 'Two fixed options'],
  ['Infusion', 'Large volume', 'None', 'Pinpoint'],
]

export const Platform = () => (
  <>
    <section id="probe">
      <div className="frame">
        <div className="ph">
          <span className="lab">RED · RadioClash Electroporation Device</span>
          <h1 className="d" style={{ marginTop: 16 }}>
            One probe. <em>Every zone.</em>
          </h1>
          <p className="small" style={{ marginTop: 18, maxWidth: 560 }}>
            A single probe with the largest adjustable ablation zone*, infusion pores along the shaft, and a
            programmable generator timed to the heartbeat.
          </p>
        </div>
        <div className="probe art hr">
          <Art
            svg={probeWide}
            width="1060"
            height="428"
            alt="Side profile of the RED probe, with a schematic ablation zone around the tip"
          />
        </div>
        <div className="anat hr">
          <div>
            <span className="kick">01 · Electrode tip</span>
            <h4>
              The largest <em className="b">adjustable zone*</em>
            </h4>
            <p>Field strength and zone size set from one device, with no multi-needle spacing to plan.</p>
          </div>
          <div>
            <span className="kick">02 · Infusion pores</span>
            <h4>
              Fluid <em className="b">through the needle</em>
            </h4>
            <p>
              Multi-infusion pores along the shaft, used for saline irrigation and designed for large-volume delivery.
            </p>
          </div>
          <div>
            <span className="kick">03 · Handpiece</span>
            <h4>
              Single-operator <em className="b">control</em>
            </h4>
            <p>Designed for interventional radiology suites and operating rooms.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="generator" className="hr">
      <div className="frame" style={{ padding: '80px 24px' }}>
        <span className="lab">RED Generator</span>
        <h2 className="d" style={{ margin: '14px 0 30px' }}>
          Real hardware. <em>Every pulse programmed.</em>
        </h2>
        <div className="split2 gen">
          <div className="l">
            <Art
              className="art"
              svg={generatorPlatform}
              width="1060"
              height="610"
              alt="Illustration of the RED generator with its screen and connector panel"
            />
            <span className="tag">Investigational use only</span>
          </div>
          <div className="r">
            <p style={{ fontSize: 15, lineHeight: 1.55 }}>
              A touchscreen generator built with Biotex. Clinicians set the waveform, then deliver it in sync with the
              patient's heart rhythm.
            </p>
            <table className="spec">
              <tbody>
                {specs.map(([key, value]) => (
                  <tr key={key}>
                    <td>{key}</td>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="note" style={{ marginTop: 16 }}>
              {zoneFootnote}
            </p>
          </div>
        </div>
      </div>
    </section>

    <section id="compare" className="hr">
      <div className="frame" style={{ padding: '80px 24px' }}>
        <span className="lab">How RED compares</span>
        <h2 className="d" style={{ margin: '14px 0 30px' }}>
          The largest adjustable zone. <em>From one probe.*</em>
        </h2>
        <table className="cmp">
          <thead>
            <tr>
              <th />
              <th className="us">RED</th>
              <th>NanoKnife</th>
              <th>Aliya</th>
            </tr>
          </thead>
          <tbody>
            {comparison.map(([key, us, ...others]) => (
              <tr key={key}>
                <td className="k">{key}</td>
                <td className="us">{us}</td>
                {others.map(value => (
                  <td key={value}>{value}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="note" style={{ marginTop: 16 }}>
          {zoneFootnote}
        </p>
      </div>
    </section>

    <section id="roadmap" className="hr">
      <div className="frame">
        <div className="ph" style={{ paddingBottom: 30 }}>
          <span className="lab">Platform roadmap</span>
          <h2 className="d" style={{ marginTop: 14 }}>
            Current design. <em>Future directions.</em>
          </h2>
        </div>
        <div className="cells">
          <div>
            <span className="wt">
              Status<b>Current</b>
            </span>
            <h4>Image-guided</h4>
            <p>Designed for CT- or ultrasound-guided placement.</p>
          </div>
          <div>
            <span className="wt">
              Status<b>Exploring</b>
            </span>
            <h4>Flexible probe</h4>
            <p>We’re exploring a flexible probe for potential use in endoscopy.</p>
          </div>
          <div>
            <span className="wt">
              Status<b>Future</b>
            </span>
            <h4>Broader PFA applications</h4>
            <p>
              We’re exploring how the same generator could power a broader range of pulsed field ablation (PFA) devices.
            </p>
          </div>
        </div>
      </div>
    </section>
  </>
)
