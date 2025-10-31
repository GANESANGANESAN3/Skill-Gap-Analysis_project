import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_BASE ?? "http://localhost:8080";

export default function RegisterFormBootstrap() {
  const [validated, setValidated] = useState(false);
  const [degree, setDegree] = useState("");
  const [interests, setInterests] = useState([]);
  const navigate = useNavigate();

  const toggleInterest = (val) => {
    setInterests((prev) => prev.includes(val) ? prev.filter((i) => i !== val) : [...prev, val]);
  };

  // map interests -> domain slug for JobList filter
  const interestToDomain = (ints = []) => {
    const map = {
      "Embedded Systems": "embedded",
      "IoT": "iot",
      "AI / ML": "ai-ml",
      "Data Science": "ai-ml",
      "Web Development": "web",
      "Mobile Development": "mobile",
      "Cloud / DevOps": "cloud",
      "Robotics": "embedded",
      "Cybersecurity": null,
    };
    for (const i of ints) if (map[i]) return map[i];
    return null;
  };

  const handleSubmit = async (e) => {
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      e.preventDefault();
      e.stopPropagation();
      setValidated(true);
      return;
    }

    e.preventDefault();

    const data = Object.fromEntries(new FormData(form).entries());
    data.interests = interests;

    // If Degree = Other, ensure degreeOther is present (backend allows null, but good to include)
    if (degree !== "Other") data.degreeOther = data.degreeOther || null;

    try {
      const res = await fetch(`${API_BASE}/api/candidates`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const err = await res.text().catch(() => "");
        alert("Failed to save profile. " + err);
        return;
      }

      const domain = interestToDomain(interests);
      const role = data.preferredRole || ""; 
      
  navigate("/job_list", { state: { profile: data, domain, role } });} catch (err) {
      alert("Network error while saving profile.");
      console.error(err);
    }
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <h2 className="h3 mb-1 text-center">Register</h2>
              <p className="text-muted mb-4 text-center">Please fill your details below.</p>

              <h3 className="h5 mt-3">Personal Information</h3>
              <form
                className={`row g-3 needs-validation text-start ${
                  validated ? "was-validated" : ""
                }`}
                noValidate
                onSubmit={handleSubmit}
              >
                {/* ---------- Personal ---------- */}
                <div className="col-md-6">
                  <label htmlFor="name" className="form-label d-block">Name</label>
                  <input id="name" name="name" type="text" className="form-control" placeholder="Full name" required />
                  <div className="invalid-feedback">Please enter your name.</div>
                </div>

                <div className="col-md-6">
                  <label htmlFor="email" className="form-label d-block">Email</label>
                  <input id="email" name="email" type="email" className="form-control" placeholder="name@gmail.com" required />
                  <div className="invalid-feedback">Provide a valid email.</div>
                </div>

                <div className="col-md-6">
                  <label htmlFor="phone" className="form-label d-block">Phone No.</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    className="form-control"
                    placeholder="10-digit number"
                    pattern="[0-9]{10}"
                    inputMode="numeric"
                    required
                  />
                  <div className="invalid-feedback">Enter a 10-digit phone number.</div>
                </div>

                <div className="col-md-3">
                  <label htmlFor="state" className="form-label d-block">State</label>
                  <input id="state" name="state" type="text" className="form-control" />
                </div>

                <div className="col-md-3">
                  <label htmlFor="city" className="form-label d-block">City</label>
                  <input id="city" name="city" type="text" className="form-control" />
                </div>

                <div className="col-12"><hr className="my-2" /></div>

                {/* ---------- Education / Experience ---------- */}
                <h3 className="h5 mt-2">Education / Experience</h3>

                <div className="col-md-4">
                  <label htmlFor="degree" className="form-label d-block">Degree</label>
                  <select
                    id="degree"
                    name="degree"
                    className="form-select"
                    required
                    value={degree}
                    onChange={(e) => setDegree(e.target.value)}
                  >
                    <option value="">Choose...</option>
                    <option>B.E / B.Tech</option>
                    <option>M.E / M.Tech</option>
                    <option>B.Sc</option>
                    <option>M.Sc</option>
                    <option>BCA</option>
                    <option>MCA</option>
                    <option>BBA</option>
                    <option>MBA</option>
                    <option>Diploma</option>
                    <option>Other</option>
                  </select>
                  <div className="invalid-feedback">Please select your degree.</div>
                </div>

                {degree === "Other" && (
                  <div className="col-md-4">
                    <label htmlFor="degreeOther" className="form-label d-block">Specify Degree</label>
                    <input id="degreeOther" name="degreeOther" type="text" className="form-control" placeholder="e.g., MS, PhD" required />
                    <div className="invalid-feedback">Please type your degree.</div>
                  </div>
                )}

                <div className="col-md-4">
                  <label htmlFor="branch" className="form-label d-block">Branch / Department</label>
                  <input
                    id="branch"
                    name="branch"
                    type="text"
                    className="form-control"
                    placeholder="e.g., EEE, ECE, CSE, AI&DS"
                    required
                  />
                  <div className="invalid-feedback">Please enter your branch.</div>
                </div>

                <div className="col-md-4">
                  <label htmlFor="university" className="form-label d-block">University</label>
                  <input
                    id="university"
                    name="university"
                    type="text"
                    className="form-control"
                    placeholder="e.g., Anna University"
                    required
                  />
                  <div className="invalid-feedback">Please enter your university.</div>
                </div>

                <div className="col-md-4">
                  <label htmlFor="gradYear" className="form-label d-block">Graduated Year</label>
                  <input id="gradYear" name="gradYear" type="number" min="1980" max="2099" className="form-control" placeholder="YYYY" />
                </div>

                <div className="col-md-4">
                  <label htmlFor="experience" className="form-label d-block">Experience (Years)</label>
                  <input id="experience" name="experience" type="number" min="0" step="0.5" className="form-control" placeholder="e.g., 2" />
                </div>

                <div className="col-12">
                  <label htmlFor="notes" className="form-label d-block">Notes (optional)</label>
                  <textarea id="notes" name="notes" rows="3" className="form-control" placeholder="Anything else to share…" />
                </div>

                <div className="col-12"><hr className="my-2" /></div>

                {/* ---------- Role Preferences ---------- */}
                <h3 className="h5 mt-2">Role Preferences</h3>

                <div className="col-md-6">
                  <label htmlFor="preferredRole" className="form-label d-block">Preferred Role</label>
                  <input
                    id="preferredRole"
                    name="preferredRole"
                    type="text"
                    className="form-control"
                    placeholder="e.g., Embedded Engineer, React Developer, Data Analyst"
                    required
                  />
                  <div className="invalid-feedback">Please enter your preferred role.</div>
                </div>

                <div className="col-md-6">
                  <label htmlFor="secondaryRole" className="form-label d-block">Secondary Role (optional)</label>
                  <input
                    id="secondaryRole"
                    name="secondaryRole"
                    type="text"
                    className="form-control"
                    placeholder="e.g., IoT Developer, QA Engineer"
                  />
                </div>

                <div className="col-md-4">
                  <label htmlFor="employmentType" className="form-label d-block">Employment Type</label>
                  <select id="employmentType" name="employmentType" className="form-select" required>
                    <option value="">Choose...</option>
                    <option>Full-time</option>
                    <option>Part-time</option>
                    <option>Internship</option>
                    <option>Contract</option>
                  </select>
                  <div className="invalid-feedback">Please select employment type.</div>
                </div>

                <div className="col-md-4">
                  <label htmlFor="workMode" className="form-label d-block">Work Mode</label>
                  <select id="workMode" name="workMode" className="form-select" required>
                    <option value="">Choose...</option>
                    <option>On-site</option>
                    <option>Hybrid</option>
                    <option>Remote</option>
                  </select>
                  <div className="invalid-feedback">Please select work mode.</div>
                </div>

                <div className="col-md-12">
                  <label className="form-label d-block mb-1">Areas of Interest (pick any)</label>
                  <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-2">
                    {[
                      "Embedded Systems",
                      "IoT",
                      "Robotics",
                      "AI / ML",
                      "Data Science",
                      "Web Development",
                      "Mobile Development",
                      "Cybersecurity",
                      "Cloud / DevOps",
                    ].map((label) => (
                      <div className="col" key={label}>
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id={`int-${label}`}
                            checked={interests.includes(label)}
                            onChange={() => toggleInterest(label)}
                          />
                          <label className="form-check-label" htmlFor={`int-${label}`}>
                            {label}
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* ---------- Actions ---------- */}
                <div className="col-12 d-flex gap-2 pt-2">
                  <button type="submit" className="btn btn-primary">Submit</button>
                  <button
                    type="reset"
                    className="btn btn-outline-secondary"
                    onClick={() => {
                      setValidated(false);
                      setDegree("");
                      setInterests([]);
                    }}
                  >
                    Reset
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
