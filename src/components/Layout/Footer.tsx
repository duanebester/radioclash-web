import { Logo } from './Nav'

const TickerItems = () => (
  <>
    <span>
      <b>RED</b> <i>in TMC’s 2026 Accelerator for Cancer Medical Devices</i>
    </span>
    <span>
      <b>Adjustable</b> <i>ablation zone from a single probe</i>
    </span>
    <span>
      <b>Featured</b> <i>on the Nasdaq Tower, Times Square</i>
    </span>
    <span>
      <b>510(k)</b> <i>submission targeted for 2028</i>
    </span>
  </>
)

export const Footer = () => (
  <>
    <footer className="f">
      <div className="frame">
        <div className="bot">
          <div>
            <a className="brand" href="/">
              <Logo width={574} height={108} />
            </a>
            <h2 className="d">
              Shape the field.
              <br />
              <em>Change the procedure.</em>
            </h2>
            <p className="small" style={{ marginTop: 18 }}>
              5813 Fulton St, Houston, TX 77009 · <a href="mailto:info@radioclash.co">info@radioclash.co</a>
            </p>
          </div>
          <div>
            <h6>Platform</h6>
            <ul>
              <li>
                <a href="/platform">RED system</a>
              </li>
              <li>
                <a href="/evidence">Evidence</a>
              </li>
              <li>
                <a href="/evidence#regulatory">Regulatory path</a>
              </li>
              <li>
                <a href="/clinicians">Clinicians</a>
              </li>
            </ul>
          </div>
          <div>
            <h6>Company</h6>
            <ul>
              <li>
                <a href="/#company">Team &amp; board</a>
              </li>
              <li>
                <a href="/#news">Newsroom</a>
              </li>
              <li>
                <a href="https://www.linkedin.com/company/radioclash-inc/posts">LinkedIn ↗</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="ticker">
        <div className="ticker-track">
          <div>
            <TickerItems />
          </div>
          <div aria-hidden="true">
            <TickerItems />
          </div>
        </div>
      </div>
    </footer>
    <div className="legal">
      <div className="frame">
        <p>
          <b>The RadioClash Electroporation Device (RED) is an investigational device.</b> It is not cleared or approved
          by the FDA and is not available for sale in the United States.
        </p>
        <p>
          Preclinical results shown are from animal studies and may not predict results in humans. Future milestones are
          targets, not commitments.
        </p>
        <p>
          Nothing on this site is an offer to sell or a solicitation of an offer to buy securities. ©{' '}
          {new Date().getFullYear()} RadioClash, Inc.
        </p>
      </div>
    </div>
  </>
)
