import "./App.css";

function App() {
  return (
    <div className="portfolio">
      <nav className="navbar">
        <h2>
          Anuj<span>.</span>
        </h2>
        <div>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-left">
          <p className="badge">Available for Fiverr Projects</p>
          <h1>Helping Businesses Build Modern Websites & Dashboards</h1>
          <p>
            I’m Anuj Giri, a MERN Stack Developer and Data Analyst. I build
            responsive websites, full-stack web applications, and Power BI
            dashboards using React.js, Node.js, MongoDB, Power BI, and Azure.
          </p>

          <div className="hero-buttons">
            <a href="#projects">View Projects</a>
            <a href="#contact" className="outline">
              Hire Me
            </a>
            <a href="/resume.pdf" download className="resume-btn">
              Download Resume
            </a>
          </div>
        </div>

        <div className="hero-card">
          <img src="/profile.jpeg" alt="Anuj Giri" className="profile-photo" />

          <h3>Anuj Giri</h3>
          <p>MERN Stack Developer & Data Analyst</p>

          <div className="stats">
            <div>
              <b>3+</b>
              <span>Full Stack Projects</span>
            </div>
            <div>
              <b>100+</b>
              <span>DSA Problems</span>
            </div>
            <div>
              <b>8.2</b>
              <span>CGPA</span>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section">
        <h2>Services I Offer</h2>
        <div className="grid">
          <div className="card">
            <h3>🌐 Website Development</h3>
            <p>
              Modern responsive websites, landing pages, and business websites
              using React.js.
            </p>
          </div>

          <div className="card">
            <h3>⚙️ MERN Web Apps</h3>
            <p>
              Full-stack apps with authentication, dashboard, REST APIs, and
              MongoDB database.
            </p>
          </div>

          <div className="card">
            <h3>📊 Power BI Dashboards</h3>
            <p>
              Interactive dashboards for revenue, appointments, performance, and
              business insights.
            </p>
          </div>
        </div>
      </section>

      <section id="projects" className="section projects">
        <h2>Featured Projects</h2>

        <div className="project-card">
          <img
            src="/images/healthcare-home.png"
            alt="Healthcare Management System"
            className="project-image"
          />

          <div>
            <h3>Healthcare Management System</h3>
            <p>
              Full-stack healthcare platform with patient, doctor, and admin
              modules, appointment booking, authentication, email notifications,
              payments, and reports.
            </p>

            <ul className="features">
              <li>✓ Patient & Doctor Authentication</li>
              <li>✓ Appointment Booking System</li>
              <li>✓ Admin Dashboard</li>
              <li>✓ Email Notifications</li>
              <li>✓ Online Payment Integration</li>
            </ul>

            <span>React.js • Node.js • Express.js • MongoDB</span>

            <div className="links">
              <a
                href="https://healthcare-management-system-1-r0lk.onrender.com"
                target="_blank"
                rel="noreferrer"
              >
                Live Demo
              </a>
              <a
                href="https://github.com/Anuj00449/Healthcare-Management-System.git"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>

        <div className="project-card">
          <img
            src="/images/zerodha-home.png"
            alt="Zerodha Clone"
            className="project-image"
          />

          <div>
            <h3>Zerodha Clone</h3>
            <p>
              Stock trading platform inspired by Zerodha with authentication,
              portfolio management, dashboard UI, and optimized APIs.
            </p>

            <ul className="features">
              <li>✓ User Authentication</li>
              <li>✓ Portfolio Tracking</li>
              <li>✓ Trading Dashboard</li>
              <li>✓ Responsive UI</li>
              <li>✓ REST API Integration</li>
            </ul>

            <span>React.js • Node.js • Express.js • MongoDB</span>

            <div className="links">
              <a
                href="https://zerodha-clone-2-frontend.onrender.com/"
                target="_blank"
                rel="noreferrer"
              >
                Live Demo
              </a>
              <a
                href="https://github.com/Anuj00449/Zerodha-Clone.git"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>

        <div className="project-card">
          <img
            src="/images/powerbi-dashboard.png"
            alt="Healthcare Analytics Dashboard"
            className="project-image"
          />

          <div>
            <h3>Healthcare Analytics Dashboard</h3>
            <p>
              End-to-end Power BI dashboard for healthcare insights including
              revenue, doctor performance, appointments, and patient analytics.
            </p>

            <ul className="features">
              <li>✓ Revenue Analysis</li>
              <li>✓ Appointment Insights</li>
              <li>✓ Doctor Performance Tracking</li>
              <li>✓ Power BI Visualization</li>
              <li>✓ Azure Data Pipeline</li>
            </ul>

            <span>Power BI • Azure SQL • Azure Data Factory</span>

            <div className="links">
              <a
                href="https://drive.google.com/file/d/1M-i9P-I3kCDzzXKJnV9vMeYWDNwTpyZr/view?usp=drive_link"
                target="_blank"
                rel="noreferrer"
              >
                View Dashboard
              </a>
              <a
                href="https://github.com/Anuj00449/Healthcare-Analytics-Dashboard.git"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section why">
        <h2>Why Clients Choose Me</h2>
        <div className="why-grid">
          <div>✅ Clean Code</div>
          <div>✅ Responsive Design</div>
          <div>✅ Fast Delivery</div>
          <div>✅ Modern UI</div>
          <div>✅ Affordable Pricing</div>
          <div>✅ Support After Delivery</div>
        </div>
      </section>

      <section id="skills" className="section">
        <h2>Technologies I Use</h2>
        <div className="skills">
          <span>React.js</span>
          <span>Node.js</span>
          <span>Express.js</span>
          <span>MongoDB</span>
          <span>JavaScript</span>
          <span>Java</span>
          <span>Python</span>
          <span>Power BI</span>
          <span>Azure SQL</span>
          <span>GitHub</span>
        </div>
      </section>

      <section id="contact" className="contact">
        <h2>Let’s Build Something Great Together</h2>
        <p>
          Need a website, dashboard, or full-stack project? I’m ready to help.
        </p>
        <div>
          <a href="mailto:girianuj140@gmail.com">Email Me</a>
          <a
            href="https://github.com/Anuj00449"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/anuj-giri-284738267/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </section>
    </div>
  );
}

export default App;