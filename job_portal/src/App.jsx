// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import RegisterFormBootstrap from "./registerform";
import JobList from "./job_list";
import Home from "./home";
import Navbar from "./navbar";
import PostJob from "./post-job";
import JobDetail from "./JobDetail";
import ErrorBoundary from "./ErrorBoundary";

export default function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/job_list" element={<JobList />} />
          <Route path="/job/:id" element={<JobDetail />} />
          <Route path="/registerform" element={<RegisterFormBootstrap />} />
          <Route path="/post-job" element={<PostJob />} />
          <Route path="*" element={<div style={{padding:16}}>Page not found</div>} />
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  );
}
