import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Filters from '../components/Filters';
import JobCard from '../components/JobCard';
import { searchJobs } from '../lib/cse';

export default function Search(){
  const { user, logout } = useAuth();
  const [q,setQ] = useState('frontend developer react');
  const [remote,setRemote] = useState(true);
  const [level,setLevel] = useState('junior');
  const [location,setLocation] = useState('');
  const [jobs,setJobs] = useState([]);
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState('');
  const [engine,setEngine] = useState('primary');

  async function onSearch(){
    setLoading(true); setError('');
    try {
      const results = await searchJobs({ q, remote, level, location, engine });
      setJobs(results);
    } catch(e){ setError(e.message); }
    finally { setLoading(false); }
  }

  return (
    <div className="container">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h1>                                 </h1>
        <div style={{display:'flex', gap:8, alignItems:'center'}}>
          <span className="badge">{user?.email}</span>
          <button className="btn" onClick={logout}>Log out</button>
        </div>
      </div>

      <div className="row">
        <div className="card">
          <div style={{display:'flex', gap:8, alignItems:'center'}}>
            <input className="input" value={q} onChange={e=>setQ(e.target.value)} placeholder="e.g. frontend developer react" />
            <button className="btn" onClick={onSearch} disabled={loading}>{loading? 'Searching…' : 'Search'}</button>
          </div>

          {error && <p style={{color:'crimson'}}>{error}</p>}
          <div style={{marginTop:10}}>
            {jobs.map(j => <JobCard key={j.id} job={j} />)}
          </div>
        </div>

        <Filters
          remote={remote} setRemote={setRemote}
          level={level} setLevel={setLevel}
          location={location} setLocation={setLocation}
          engine={engine} setEngine={setEngine}
        />
      </div>
    </div>
  );
}