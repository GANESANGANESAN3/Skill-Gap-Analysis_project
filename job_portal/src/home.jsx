import { Link, useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const handleQuickSearch = (e) => {
    e.preventDefault();
    // You can read values and pass as state/query if needed
    const form = new FormData(e.currentTarget);
    const q = Object.fromEntries(form.entries());
    navigate("/job_list", { state: { quick: q } });
  };

  return (
    <>
      {/* Hero */}
      <header className="bg-light">
        <div className="container py-5">
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <h1 className="display-6 fw-bold mb-3">
                Find domain-matched jobs from trusted companies
              </h1>
              <p className="text-muted lead mb-4">
                Register once, get role recommendations aligned with your degree, branch, and interest areas
                like Embedded, IoT, AI/ML, Web, and more.
              </p>

              {/* Quick Search */}
              <form className="row g-2 bg-white p-3 rounded-3 shadow-sm" onSubmit={handleQuickSearch}>
                <div className="col-md-5">
                  <input name="role" className="form-control" placeholder="Search role (e.g., React Developer)" />
                </div>
                <div className="col-md-4">
                  <input name="location" className="form-control" placeholder="Location (e.g., Coimbatore)" />
                </div>
                <div className="col-md-3 d-grid">
                  <button type="submit" className="btn btn-primary">Search Jobs</button>
                </div>
              </form>

              <div className="mt-3 small text-muted">
                Popular searches: Embedded Engineer, IoT Developer, Data Analyst, React JS
              </div>

              <div className="d-flex gap-2 mt-4">
                <Link to="/registerform" className="btn btn-primary">Create Profile</Link>
                <Link to="/job_list" className="btn btn-outline-secondary">Browse Jobs</Link>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="card border-0 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title mb-2">Why Fresher Jobs Port?</h5>
                  <ul className="list-unstyled mb-0">
                    <li className="mb-2">✅ Skill-gap aware recommendations</li>
                    <li className="mb-2">✅ Fresher & experienced roles</li>
                    <li className="mb-2">✅ Internship, Part-time, Full-time</li>
                    <li className="mb-0">✅ Curated companies & domains</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Domains */}
      <section className="container py-5">
        <h2 className="h4 mb-3">Explore by Domain</h2>
        <div className="row g-3">
          {[
            { title: "Embedded Systems", desc: "Firmware, PCB, microcontrollers", slug: "embedded" },
            { title: "IoT", desc: "Edge devices, MQTT, cloud IoT", slug: "iot" },
            { title: "AI / ML", desc: "Vision, NLP, predictive models", slug: "ai-ml" },
            { title: "Web Development", desc: "React, Node, APIs", slug: "web" },
            { title: "Mobile Development", desc: "React Native, Android", slug: "mobile" },
            { title: "Cloud / DevOps", desc: "Docker, CI/CD, Kubernetes", slug: "cloud" },
          ].map((d) => (
            <div className="col-12 col-sm-6 col-lg-4" key={d.slug}>
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">{d.title}</h5>
                  <p className="text-muted mb-3">{d.desc}</p>
                  <Link className="btn btn-sm btn-outline-primary" to="/job_list" state={{ domain: d.slug }}// onClick for a domain card/button in Home.jsx
onClick={() => navigate("/job_list", { state: { domain: "web" } })}
>
                    View Jobs
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Jobs (sample) */}
      <section className="bg-light py-5">
        <div className="container">
          <h2 className="h4 mb-3">Featured Jobs</h2>
          <div className="row g-3">
            {[
              {
                role: "Embedded Engineer",
                company: "Maxine Automation",
                loc: "Coimbatore",
                tags: ["C", "STM32", "CAN"],
              },
              {
                role: "React JS Developer",
                company: "Innovate Engineering Products",
                loc: "Hosur",
                tags: ["React", "Bootstrap", "REST"],
              },
              {
                role: "IoT Developer",
                company: "IEP Solutions",
                loc: "Coimbatore",
                tags: ["ESP32", "MQTT", "AWS IoT"],
              },
            ].map((j, idx) => (
              <div className="col-12 col-md-6 col-lg-4" key={idx}>
                <div className="card h-100 shadow-sm">
                  <div className="card-body">
                    <h5 className="card-title mb-1">{j.role}</h5>
                    <div className="text-muted small mb-2">{j.company} • {j.loc}</div>
                    <div className="d-flex flex-wrap gap-1 mb-3">
                      {j.tags.map(t => <span className="badge text-bg-light border" key={t}>{t}</span>)}
                    </div>
                    <Link to="/job_list" className="btn btn-sm btn-primary">Apply / View</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-3">
            <Link to="/job_list" className="btn btn-outline-secondary btn-sm">See all jobs</Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="container py-5">
        <h2 className="h4 mb-4">How it works</h2>
        <div className="row g-3">
          {[
            { step: "1", title: "Create Profile", text: "Fill your degree, branch, university and interests." },
            { step: "2", title: "Get Matches", text: "We recommend jobs by domain and preferred role." },
            { step: "3", title: "Apply & Track", text: "Apply directly and track progress from Job List." },
          ].map((s) => (
            <div className="col-12 col-md-4" key={s.step}>
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <div className="display-6 fw-bold text-primary">{s.step}</div>
                  <h5 className="mt-2">{s.title}</h5>
                  <p className="text-muted mb-0">{s.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-white">
        <div className="container py-5 text-center">
          <h3 className="mb-2">Ready to get your domain-specific job?</h3>
          <p className="text-white-50 mb-4">Register now and unlock curated roles that match your skills.</p>
          <Link to="/registerform" className="btn btn-light">Register Now</Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white-50">
        <div className="container py-4">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
            <div>© {new Date().getFullYear()} IEP Jobs. All rights reserved.</div>
            <div className="small">
              <Link className="text-white-50 me-3" to="/">Home</Link>
              <Link className="text-white-50 me-3" to="/registerform">Register</Link>
              <Link className="text-white-50" to="/job_list">Job List</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
