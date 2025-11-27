import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email,setEmail] = useState('');
  const [pass,setPass] = useState('');
  const [err,setErr] = useState('');
  const { login } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  async function onSubmit(e){
    e.preventDefault();
    try { await login(email,pass); nav(loc.state?.from?.pathname || '/'); }
    catch (e) { setErr(e.message); }
  }
  return (
    <div className="container">
      <div className="card" style={{maxWidth:480, margin:'40px auto'}}>
        <h2>Welcome back</h2>
        <form onSubmit={onSubmit}>
          <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <div style={{height:8}}/>
          <input className="input" placeholder="Password" type="password" value={pass} onChange={e=>setPass(e.target.value)} />
          <div style={{height:12}}/>
          <button className="btn" type="submit">Log in</button>
        </form>
        {err && <p style={{color:'crimson'}}>{err}</p>}
        <p>New here? <Link to="/signup">Create an account</Link></p>
      </div>
    </div>
  );
}