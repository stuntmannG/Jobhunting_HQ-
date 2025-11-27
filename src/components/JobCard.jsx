import React from 'react';

export default function JobCard({ job }){
  return (
    <div className="job">
      <h4>{job.title}</h4>
      <small>{job.source}</small>
      <p style={{margin:0}}>{job.snippet}</p>
      <div style={{display:'flex', gap:8}}>
        <a className="btn" href={job.link} target="_blank" rel="noreferrer">Visit website</a>
      </div>
    </div>
  );
}