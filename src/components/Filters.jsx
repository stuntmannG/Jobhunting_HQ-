import React from 'react';

export default function Filters({remote,setRemote,level,setLevel,location,setLocation,engine,setEngine}){
  return (
    <div className="card">
      <h3>Filters</h3>
      <label style={{display:'block', marginBottom:8}}>
        <input type="checkbox" checked={remote} onChange={e=>setRemote(e.target.checked)} /> Remote only
      </label>
      <label>Level</label>
      <select className="select" value={level} onChange={e=>setLevel(e.target.value)}>
        <option value="">Any</option>
        <option value="entry level">Entry level</option>
        <option value="junior">Junior</option>
        <option value="mid">Mid</option>
        <option value="senior">Senior</option>
      </select>
      <div style={{height:10}}/>
      <div style={{height:10}}/>
      <label>Search</label>
      <select className="select" value={engine} onChange={e=>setEngine(e.target.value)}>
        <option value="primary">US & UK</option>
        <option value="secondary">RSA</option>
      </select>
    </div>
  );
}