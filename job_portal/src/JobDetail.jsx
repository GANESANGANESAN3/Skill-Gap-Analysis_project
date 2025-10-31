// src/JobDetail.jsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_BASE ?? "http://localhost:8080";

export default function JobDetail() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [prep, setPrep] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const [jr, pr] = await Promise.all([
          fetch(`${API_BASE}/api/jobs/${id}`),
          fetch(`${API_BASE}/api/jobs/${id}/prep`)
        ]);
        if (!jr.ok || !pr.ok) throw new Error("Failed to load");
        const [j, p] = await Promise.all([jr.json(), pr.json()]);
        setJob(j);
        setPrep(p);
      } catch (e) {
        setErr("Could not load job details.");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <div className="container py-4">Loading…</div>;
  if (err) return <div className="container py-4 text-danger">{err}</div>;
  if (!job) return <div className="container py-4">Job not found.</div>;

  return (
    <div className="container py-4">
      <Link to="/job_list" className="btn btn-link px-0 mb-3">← Back to jobs</Link>

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h3 className="mb-1">{job.title}</h3>
          <div className="text-muted mb-2">{job.company} • {job.location}</div>
          <div className="d-flex flex-wrap gap-2 mb-2">
            <span className="badge text-bg-light border">{job.employmentType}</span>
            <span className="badge text-bg-light border">{job.workMode}</span>
            {job.tags?.map(t => <span key={t} className="badge text-bg-secondary">{t}</span>)}
          </div>
          {job.description && <p className="mb-0">{job.description}</p>}
        </div>
      </div>

      {prep && (
        <>
          <div className="row g-3">
            <div className="col-md-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="mb-2">How to prepare</h5>
                  <ol className="mb-0">
                    {prep.roadmap?.map((step, i) => <li key={i} className="mb-1">{step}</li>)}
                  </ol>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="mb-2">Skills</h5>
                  <div className="mb-2 fw-semibold">Core</div>
                  <div className="d-flex flex-wrap gap-2 mb-3">
                    {prep.coreSkills?.map(s => <span key={s} className="badge text-bg-light border">{s}</span>)}
                  </div>
                  <div className="mb-2 fw-semibold">Nice to have</div>
                  <div className="d-flex flex-wrap gap-2">
                    {prep.niceToHave?.map(s => <span key={s} className="badge text-bg-light border">{s}</span>)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="card shadow-sm mt-3">
            <div className="card-body">
              <h5 className="mb-3">Online courses</h5>
              <div className="d-flex flex-wrap gap-3 mb-3">
                <span className="badge text-bg-primary">Coursera: {prep.courses?.coursera}</span>
                <span className="badge text-bg-primary">Udemy: {prep.courses?.udemy}</span>
                <span className="badge text-bg-primary">NPTEL: {prep.courses?.nptel}</span>
                <span className="badge text-bg-dark">Total: {prep.courses?.total}</span>
              </div>

              <div className="row g-3">
                {prep.resources?.map(r => (
                  <div className="col-md-6" key={r.url}>
                    <div className="border rounded p-3 h-100">
                      <div className="small text-muted">{r.provider} • {r.level}</div>
                      <a href={r.url} target="_blank" rel="noreferrer" className="fw-semibold">{r.title}</a>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </>
      )}
    </div>
  );
}
