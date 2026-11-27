
import { useState } from "react";
import "./App.css";

const findings = [
  {
    id: "F-01",
    title: "Invalid Email Accepted by Backend",
    risk: "Medium",
    status: "Review Required",
    observation: "Registration API accepted an invalid email format.",
    fix: "Implement server-side email validation."
  },
  {
    id: "F-02",
    title: "Weak Password Validation",
    risk: "Medium",
    status: "Review Required",
    observation: "Backend accepted the three-character password 123.",
    fix: "Enforce password policy on the server."
  },
  {
    id: "F-03",
    title: "Wildcard CORS Configuration",
    risk: "Informational",
    status: "Review Required",
    observation: "Access-Control-Allow-Origin: * was observed.",
    fix: "Restrict allowed origins where appropriate."
  },
  {
    id: "F-04",
    title: "Security Headers Not Observed",
    risk: "Informational",
    status: "Review Required",
    observation: "CSP, Referrer-Policy and Permissions-Policy were not observed.",
    fix: "Review and configure suitable security headers."
  },
  {
    id: "F-05",
    title: "Unexpected Server Error",
    risk: "Low",
    status: "Investigate",
    observation: "An unknown API route returned HTTP 500.",
    fix: "Handle unknown routes with an appropriate 404 response."
  }
];

const tests = [
  ["OPTIONS /", "204", "CORS response observed"],
  ["/rest/products/search?q=test", "200", "Product search successful"],
  ["/rest/user/whoami", "200", "Empty user object returned"],
  ["/rest/basket/1", "401", "Unauthorized"],
  ["Invalid email registration", "201", "Backend accepted invalid email"],
  ["/api/Users/26", "401", "Unauthorized"],
  ["Short password registration", "201", "Backend accepted short password"],
  ["Duplicate registration", "400", "Duplicate rejected"],
  ["Frontend short password", "Blocked", "Validation message displayed"],
  ["Frontend invalid email", "Blocked", "Validation message displayed"],
  ["/rest/basket/2", "401", "Unauthorized"],
  ["/api/Users/", "401", "Unauthorized"],
  ["Product search headers", "Checked", "Some security headers not observed"],
  ["/api/test-not-found", "500", "Unexpected server error"],
  ["Root response headers", "Checked", "Server headers not observed"],
  ["500-character search", "200", "No crash observed"]
];

function App() {
  const [activeTab, setActiveTab] = useState("overview");

  const medium = findings.filter(f => f.risk === "Medium").length;
  const informational = findings.filter(f => f.risk === "Informational").length;
  const low = findings.filter(f => f.risk === "Low").length;

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">⬡</span>
          <div>
            <h2>SECURE<span>LAB</span></h2>
            <small>SECURITY ASSESSMENT</small>
          </div>
        </div>

        <p className="nav-label">WORKSPACE</p>

        {[
          ["overview", "▦", "Overview"],
          ["findings", "◈", "Vulnerabilities"],
          ["tests", "⌘", "Test Results"],
          ["about", "ⓘ", "About Project"]
        ].map(([id, icon, label]) => (
          <button
            key={id}
            className={`nav-item ${activeTab === id ? "active" : ""}`}
            onClick={() => setActiveTab(id)}
          >
            <span>{icon}</span>{label}
          </button>
        ))}

        <div className="sidebar-bottom">
          <div className="status-dot"></div>
          <span>Assessment completed</span>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <p>SECURITY OPERATIONS / TASK 02</p>
            <h1>Web Application Security Testing</h1>
          </div>
          <div className="local-tag">● LOCAL TEST ASSESSMENT</div>
        </header>

        {activeTab === "overview" && (
          <>
            <section className="welcome">
              <div>
                <p className="eyebrow">CYBERSECURITY INTERNSHIP PROJECT</p>
                <h2>Application Security<br /><span>Assessment Dashboard</span></h2>
                <p>Security testing and vulnerability analysis using OWASP Juice Shop.</p>
              </div>
              <div className="shield">⬡</div>
            </section>

            <section className="stats">
              <div className="stat-card">
                <p>TOTAL TESTS</p><h2>16</h2><small>Security checks performed</small>
              </div>
              <div className="stat-card">
                <p>FINDINGS</p><h2>05</h2><small>Items requiring review</small>
              </div>
              <div className="stat-card">
                <p>MEDIUM RISK</p><h2>{medium}</h2><small>Potential findings</small>
              </div>
              <div className="stat-card">
                <p>OTHER RISKS</p><h2>{low + informational}</h2><small>Low / Informational</small>
              </div>
            </section>

            <section className="panel">
              <div className="panel-heading">
                <div><p className="eyebrow">ASSESSMENT SUMMARY</p><h3>Security Findings</h3></div>
                <button className="view-btn" onClick={() => setActiveTab("findings")}>View all →</button>
              </div>
              {findings.slice(0, 3).map(f => (
                <div className="finding-row" key={f.id}>
                  <div className="finding-symbol">◈</div>
                  <div className="finding-info"><strong>{f.title}</strong><small>{f.id} · {f.status}</small></div>
                  <span className={`risk ${f.risk.toLowerCase()}`}>{f.risk}</span>
                </div>
              ))}
            </section>

            <section className="panel">
              <p className="eyebrow">TEST ENVIRONMENT</p>
              <h3>OWASP Juice Shop</h3>
              <div className="environment">
                <span>Application</span><strong>OWASP Juice Shop</strong>
                <span>Environment</span><strong>Localhost testing</strong>
                <span>Test address</span><strong>http://localhost:3000</strong>
                <span>Testing status</span><strong className="green">Completed</strong>
              </div>
            </section>
          </>
        )}

        {activeTab === "findings" && (
          <section className="panel page-panel">
            <p className="eyebrow">VULNERABILITY ANALYSIS</p>
            <h2>Identified Security Findings</h2>
            <p className="muted">Five observations recorded during the local security assessment.</p>
            {findings.map(f => (
              <article className="detail-card" key={f.id}>
                <div className="detail-top">
                  <span>{f.id}</span>
                  <span className={`risk ${f.risk.toLowerCase()}`}>{f.risk}</span>
                </div>
                <h3>{f.title}</h3>
                <p><b>Observation:</b> {f.observation}</p>
                <p><b>Recommended Fix:</b> {f.fix}</p>
                <small>{f.status}</small>
              </article>
            ))}
          </section>
        )}

        {activeTab === "tests" && (
          <section className="panel page-panel">
            <p className="eyebrow">SECURITY VALIDATION</p>
            <h2>Test Execution Results</h2>
            <p className="muted">Recorded results from 16 manual security checks.</p>
            <div className="table-wrap">
              <table>
                <thead><tr><th>TEST / ENDPOINT</th><th>RESULT</th><th>OBSERVATION</th></tr></thead>
                <tbody>{tests.map((t, i) => (
                  <tr key={i}><td>{t[0]}</td><td><span className="result">{t[1]}</span></td><td>{t[2]}</td></tr>
                ))}</tbody>
              </table>
            </div>
          </section>
        )}

        {activeTab === "about" && (
          <section className="panel page-panel">
            <p className="eyebrow">PROJECT INFORMATION</p>
            <h2>About This Assessment</h2>
            <p>This project performs basic web application security testing using a locally hosted OWASP Juice Shop instance.</p>
            <h3>Objectives</h3>
            <ul>
              <li>Examine authentication and access-control responses.</li>
              <li>Check registration input validation.</li>
              <li>Inspect HTTP security headers and CORS behaviour.</li>
              <li>Record potential vulnerabilities and recommend fixes.</li>
            </ul>
            <h3>Tools Used</h3>
            <p>OWASP Juice Shop · Python · Requests · Node.js · PowerShell · Chrome DevTools · GitHub</p>
            <h3>Testing Scope</h3>
            <p>Only the project's own local test application was examined. This dashboard displays recorded results; it does not run live security scans.</p>
            <a className="github-link" href="https://github.com/pooja08-source/cybersecurity-web-security-assessment" target="_blank" rel="noreferrer">View GitHub Repository ↗</a>
          </section>
        )}

        <footer>SECURELAB · TASK 02 · WEB APPLICATION SECURITY TESTING</footer>
      </main>
    </div>
  );
}

export default App;
