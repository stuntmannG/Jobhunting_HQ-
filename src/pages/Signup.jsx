import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Signup(){
  const [email,setEmail] = useState('');
  const [pass,setPass] = useState('');
  const [err,setErr] = useState('');
  const { signup } = useAuth();
  const nav = useNavigate();
  const [confirmPass, setConfirmPass] = useState("");

  


  async function onSubmit(e){
  e.preventDefault();
  setErr("");

 
  if (!email || !pass || !confirmPass) {
    setErr("Please fill in all fields.");
    return;
  }

  
  if (pass !== confirmPass) {
    setErr("Passwords do not match.");
    return;
  }

  try {
    await signup(email, pass);
    nav('/');
  } catch (e) {
    setErr(e.message);
  }
}

  return (
    <div className="container">
      <div className="card" style={{maxWidth:480, margin:'40px auto'}}>
        <h2>Create account</h2>
        <form onSubmit={onSubmit}>
          <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <div style={{height:8}}/>
          <input className="input" placeholder="Password" type="password" value={pass} onChange={e=>setPass(e.target.value)} />
          <div style={{ height: 8 }} />
          <input
            className="input"
            placeholder="Confirm password"
            type="password"
            value={confirmPass}
            onChange={(e) => setConfirmPass(e.target.value)}
          />


          <div style={{height:12}}/>
          <button className="btn" type="submit">Sign up</button>
        </form>
        {err && <p style={{color:'crimson'}}>{err}</p>}
        <p>Have an account? <Link to="/login">Log in</Link></p>
      </div>
    </div>
  );
}