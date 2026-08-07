import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/recent.css";
import { getMyResumes } from "../services/resumeServices";

import { getMyInterview } from "../services/interviewServices";

function RecentActivity() {
  const navigate = useNavigate()
  const [lastResume, setLastResume] = useState(null);
const [lastInterview, setLastInterview] = useState(null);
const [loading, setLoading] = useState(false);

useEffect(() => {
  async function fetchApi() {
    try {
      setLoading(true);

      const [data, data2] = await Promise.all([
        getMyResumes(),
        getMyInterview(),
      ]);

      // Resume
      if (data.resumes.length > 0) {
        setLastResume(data.resumes[data.resumes.length - 1]);
      } else {
        setLastResume(null);
      }

      // Interview
      if (data2.interview.length > 0) {
        setLastInterview(data2.interview[data2.interview.length - 1]);
      } else {
        setLastInterview(null);
      }

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  fetchApi();
}, []);

  return (
   <section className="recent-activity">
  <div className="recent-header">
  <div>
    <h1>📋 Recent  <span style={{ color: "#7c3aed" }}>Activity</span></h1>
    <h3>View your latest AI-generated resumes and interviews</h3>
  </div>
</div>

  <div className="recent-container">

    {/* Resume Card */}
    <div className="recent-card">
      <div className="recent-card-header">
        <h3>📝 Last Resume</h3>
      </div>

      <div className="recent-card-body">
        {lastResume ? (
          <p>
            Generated a resume for <strong>{lastResume.profession}</strong>
          </p>
        ) : (
          <p>No resumes created yet.</p>
        )}
      </div>

      <div className="recent-card-footer">
        <button onClick={() => navigate("/resume")}>
          Create New Resume
        </button>
      </div>
    </div>

    {/* Interview Card */}
    <div className="recent-card">
      <div className="recent-card-header">
        <h3>🎤 Last Interview</h3>
      </div>

      <div className="recent-card-body">
        {lastInterview ? (
          <p>
            Generated a{" "}
            <strong>
              {lastInterview.level} {lastInterview.role}
            </strong>{" "}
            interview
          </p>
        ) : (
          <p>No interviews created yet.</p>
        )}
      </div>

      <div className="recent-card-footer">
        <button onClick={() => navigate("/interview")}>
          Generate Interview
        </button>
      </div>
    </div>

  </div>
</section>
  );
}

export default RecentActivity;