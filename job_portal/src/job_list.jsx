import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_BASE ?? "http://localhost:8080";
const PAGE_SIZE = 20;

export default function JobList() {
  const { state } = useLocation();
  const [jobs, setJobs] = useState([]);     // safe default
  const [page, setPage] = useState(0);
  const [q, setQ] = useState(state?.role ?? "");
  const [location, setLocation] = useState("");
  const [domain, setDomain] = useState(state?.domain ?? null);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState("");

  // reset pagination on filter change
  useEffect(() => {
    setJobs([]); setPage(0); setHasMore(true); setError("");
  }, [q, location, domain]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        if (!hasMore && page > 0) return;
        setLoading(true);

        const params = new URLSearchParams({
          q: q || "",
          location: location || "",
          page: String(page),
          size: String(PAGE_SIZE),
          sort: "postedAt,DESC",
        });
        if (domain) params.set("domain", domain);

        const res = await fetch(`${API_BASE}/api/jobs?${params.toString()}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();

        // Guard: Spring Page object expected
        const pageContent = Array.isArray(data?.content) ? data.content : [];
        const totalElements = Number.isFinite(data?.totalElements) ? data.totalElements : pageContent.length;
        const totalPages = Number.isFinite(data?.totalPages) ? data.totalPages : 1;
        const number = Number.isFinite(data?.number) ? data.number : page;

        if (cancelled) return;
        setJobs(prev => (page === 0 ? pageContent : [...prev, ...pageContent]));
        setTotal(totalElements);
        setHasMore(!(number >= totalPages - 1) && pageContent.length > 0);
      } catch (e) {
        console.error("JobList fetch error:", e);
        if (!cancelled) setError("Failed to load jobs.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [page, q, location, domain, hasMore]);

  const submitSearch = (e) => { e.preventDefault(); setPage(0); };

  return (
    <div className="container py-4">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
        <h2 className="mb-0">Available Jobs</h2>
        <div className="text-muted small">Total: {total}</div>
      </div>

      <form className="row g-2 mb-3" onSubmit={submitSearch}>
        <div className="col-md-5">
          <input className="form-control" value={q} onChange={e=>setQ(e.target.value)}
                 placeholder="Search role (e.g., React Developer, Embedded)"/>
        </div>
        <div className="col-md-4">
          <input className="form-control" value={location} onChange={e=>setLocation(e.target.value)}
                 placeholder="Location"/>
        </div>
        <div className="col-md-3 d-grid">
          <button className="btn btn-primary">Search</button>
        </div>
      </form>

      {domain && (
        <div className="mb-3">
          <span className="badge text-bg-primary me-2">Domain: {domain}</span>
          <button className="btn btn-sm btn-outline-secondary" onClick={()=>setDomain(null)}>Clear domain</button>
        </div>
      )}

      {/* Results */}
      <div className="row g-3">
        {jobs.map(j => (
          <div className="col-12 col-md-6 col-lg-4" key={j.id ?? `${j.title}-${Math.random()}`}>
            <div className="card h-100 shadow-sm position-relative">
              <div className="card-body">
                <h5 className="card-title mb-1">{j.title ?? "Untitled role"}</h5>
                <div className="text-muted small mb-2">
                  {(j.company || "Company")} • {(j.location || "Location")}
                </div>
                <div className="d-flex flex-wrap gap-1 mb-2">
                  {j.employmentType && <span className="badge text-bg-light border">{j.employmentType}</span>}
                  {j.workMode && <span className="badge text-bg-light border">{j.workMode}</span>}
                </div>
                {j.description && (
                  <p className="text-muted mb-0">
                    {j.description.slice(0,110)}{j.description.length>110?"…":""}
                  </p>
                )}
                <div className="mt-2">
                  <Link to={`/job/${j.id}`} className="btn btn-outline-primary btn-sm">
                    View details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {!loading && !jobs.length && !error && <div className="mt-3 text-muted">No jobs found.</div>}
      {loading && <div className="mt-3">Loading…</div>}
      {error && <div className="mt-3 text-danger">{error}</div>}

      {!loading && jobs.length>0 && hasMore && (
        <div className="text-center mt-4">
          <button className="btn btn-outline-secondary" onClick={()=>setPage(p=>p+1)}>
            Load more (20)
          </button>
        </div>
      )}
    </div>
  );
}
