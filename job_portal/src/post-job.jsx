// src/PostJob.jsx
import { useState } from "react";
import { API_BASE } from "./config";

export default function PostJob() {
  const [f, setF] = useState({
    title:"", company:"", location:"",
    employmentType:"Full-time", workMode:"On-site",
    description:"", tags:""
  });
  const onChange = e => setF({ ...f, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    const payload = { ...f, tags: f.tags.split(",").map(s=>s.trim()).filter(Boolean) };
    const res = await fetch(`${API_BASE}/api/jobs`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (res.ok) { alert("Job created"); setF({ ...f, title:"", company:"", location:"", description:"", tags:"" }); }
    else alert("Failed to create job");
  };

  return (
    <div className="container py-4">
      <h3 className="mb-3">Post a Job</h3>
      <form className="row g-3" onSubmit={submit}>
        <div className="col-md-6"><input className="form-control" name="title" value={f.title} onChange={onChange} placeholder="Title" required/></div>
        <div className="col-md-6"><input className="form-control" name="company" value={f.company} onChange={onChange} placeholder="Company" required/></div>
        <div className="col-md-6"><input className="form-control" name="location" value={f.location} onChange={onChange} placeholder="Location" required/></div>
        <div className="col-md-3">
          <select className="form-select" name="employmentType" value={f.employmentType} onChange={onChange}>
            <option>Full-time</option><option>Part-time</option><option>Internship</option><option>Contract</option>
          </select>
        </div>
        <div className="col-md-3">
          <select className="form-select" name="workMode" value={f.workMode} onChange={onChange}>
            <option>On-site</option><option>Hybrid</option><option>Remote</option>
          </select>
        </div>
        <div className="col-12"><textarea className="form-control" name="description" value={f.description} onChange={onChange} rows="4" placeholder="Description"/></div>
        <div className="col-12"><input className="form-control" name="tags" value={f.tags} onChange={onChange} placeholder="Tags (comma separated)"/></div>
        <div className="col-12"><button className="btn btn-primary">Create Job</button></div>
      </form>
    </div>
  );
}
