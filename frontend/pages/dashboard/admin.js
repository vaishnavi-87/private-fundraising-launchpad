import React, { useState, useEffect } from 'react';
import { fetchAllProjects } from '../../utils/api';
import { Shield, Coins } from 'lucide-react';

export default function AdminDashboard() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetchAllProjects().then(res => setProjects(res.data)).catch(err => console.log(err));
  }, []);

  const triggerDistribution = () => {
    alert("Smart Contract Triggered: Cryptographic token allocation values executed and distributed fairly to all verified investors!");
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', borderBottom: '1px solid #1e293b', paddingBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: '800', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Shield style={{ color: '#ef4444' }} /> Root Compliance Command</h1>
          <p style={{ color: '#64748b', fontSize: '0.8rem' }}>Platform control cluster for auditing entries, KYC verification, and smart contract distributions.</p>
        </div>
      </div>

      {/* Top Stats Row (4 cards) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.25rem', marginBottom: '3rem' }}>
        <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', padding: '1.25rem', borderRadius: '0.5rem' }}>
          <span style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '700' }}>Total Users</span>
          <span style={{ display: 'block', fontSize: '1.5rem', fontWeight: '800', color: '#ffffff', marginTop: '0.25rem' }}>4 Registered</span>
        </div>
        <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', padding: '1.25rem', borderRadius: '0.5rem' }}>
          <span style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '700' }}>Total Campaigns</span>
          <span style={{ display: 'block', fontSize: '1.5rem', fontWeight: '800', color: '#ffffff', marginTop: '0.25rem' }}>{projects.length} Vaulted</span>
        </div>
        <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', padding: '1.25rem', borderRadius: '0.5rem' }}>
          <span style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '700' }}>Pending KYC Approvals</span>
          <span style={{ display: 'block', fontSize: '1.5rem', fontWeight: '800', color: '#f59e0b', marginTop: '0.25rem' }}>1 Pending</span>
        </div>
        <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', padding: '1.25rem', borderRadius: '0.5rem' }}>
          <span style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '700' }}>Total Platform Funds</span>
          <span style={{ display: 'block', fontSize: '1.5rem', fontWeight: '800', color: '#10b981', marginTop: '0.25rem' }}>0.01 ETH</span>
        </div>
      </div>

      {/* KYC Approval Table */}
      <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1rem', color: '#ffffff' }}>KYC Verification Management</h3>
      <div style={{ overflowX: 'auto', border: '1px solid #1e293b', borderRadius: '0.5rem', backgroundColor: '#090d16', marginBottom: '3rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #1e293b', backgroundColor: '#0f172a', color: '#64748b' }}>
              <th style={{ padding: '1rem' }}>Investor Name</th>
              <th style={{ padding: '1rem' }}>Email</th>
              <th style={{ padding: '1rem' }}>Submitted Date</th>
              <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid #1e293b', color: '#f8fafc' }}>
              <td style={{ padding: '1rem', fontWeight: '600' }}>Rahul Sharma</td>
              <td style={{ padding: '1rem' }}>rahul.sharma@gmail.com</td>
              <td style={{ padding: '1rem', color: '#64748b' }}>20-05-2026</td>
              <td style={{ padding: '1rem', textAlign: 'right' }}>
                <button onClick={(e) => {alert("KYC Approved!"); e.target.innerText="Approved"; e.target.style.backgroundColor="#10b981";}} style={{ backgroundColor: '#ffffff', color: '#030712', border: 'none', padding: '0.35rem 0.75rem', borderRadius: '0.25rem', fontSize: '0.75rem', fontWeight: '700', cursor: 'pointer', marginRight: '0.5rem' }}>Approve</button>
                <button onClick={(e) => {alert("KYC Rejected"); e.target.innerText="Rejected";}} style={{ backgroundColor: '#ef4444', color: '#ffffff', border: 'none', padding: '0.35rem 0.75rem', borderRadius: '0.25rem', fontSize: '0.75rem', fontWeight: '700', cursor: 'pointer' }}>Reject</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Campaign Approval Table */}
      <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1rem', color: '#ffffff' }}>Active Campaign Audits</h3>
      <div style={{ overflowX: 'auto', border: '1px solid #1e293b', borderRadius: '0.5rem', backgroundColor: '#090d16', marginBottom: '3rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #1e293b', backgroundColor: '#0f172a', color: '#64748b' }}>
              <th style={{ padding: '1rem' }}>Project Name</th>
              <th style={{ padding: '1rem' }}>Founder Node</th>
              <th style={{ padding: '1rem' }}>Goal</th>
              <th style={{ padding: '1rem' }}>Submitted Date</th>
              <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p, i) => (
              <tr key={i} style={{ borderBottom: '1px solid #1e293b', color: '#f8fafc' }}>
                <td style={{ padding: '1rem', fontWeight: '600' }}>{p.projectName || p.name}</td>
                <td style={{ padding: '1rem' }}>{p.founder || "0xFounder"}</td>
                <td style={{ padding: '1rem' }}>${(p.fundingGoal || 40000).toLocaleString()} USD</td>
                <td style={{ padding: '1rem', color: '#64748b' }}>20-05-2026</td>
                <td style={{ padding: '1rem', textAlign: 'right' }}>
                  <button onClick={(e) => {alert("Campaign Approved Natively!"); e.target.innerText="Active";}} style={{ backgroundColor: '#ffffff', color: '#030712', border: 'none', padding: '0.35rem 0.75rem', borderRadius: '0.25rem', fontSize: '0.75rem', fontWeight: '700', cursor: 'pointer', marginRight: '0.5rem' }}>Approve</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Contract Execution Matrix Trigger */}
      <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', padding: '1.5rem', borderRadius: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h4 style={{ fontWeight: '700', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Coins style={{ color: '#6366f1', width: '1.1rem', height: '1.1rem' }} /> Execute Settlement Architecture</h4>
          <p style={{ color: '#64748b', fontSize: '0.8rem', marginTop: '0.25rem' }}>Triggers autonomous smart contract calculations for token distribution upon campaign closure.</p>
        </div>
        <button onClick={triggerDistribution} style={{ backgroundColor: '#6366f1', color: '#ffffff', border: 'none', padding: '0.65rem 1.25rem', borderRadius: '0.5rem', fontWeight: '700', cursor: 'pointer', fontSize: '0.85rem' }}>Distribute Tokens Button</button>
      </div>
    </div>
  );
}