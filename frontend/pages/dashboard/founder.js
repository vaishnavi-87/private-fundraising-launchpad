import React, { useState, useEffect } from 'react';
import { fetchAllProjects } from '../../utils/api';
import { Briefcase, Plus } from 'lucide-react';
import Link from 'next/link';

export default function FounderDashboard() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetchAllProjects().then(res => setProjects(res.data)).catch(err => console.log(err));
  }, []);

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', borderBottom: '1px solid #1e293b', paddingBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: '800', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Briefcase style={{ color: '#3b82f6' }} /> Founder Center</h1>
          <p style={{ color: '#64748b', fontSize: '0.8rem' }}>Manage venture campaign matrices and on-chain funding goals.</p>
        </div>
        <Link href="/create" style={{ textDecoration: 'none', backgroundColor: '#ffffff', color: '#030712', fontWeight: '700', fontSize: '0.85rem', padding: '0.6rem 1.2rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <Plus style={{ width: '1rem', height: '1rem' }} /> Create Campaign
        </Link>
      </div>

      {/* Top Stats Row (3 cards) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
        <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', padding: '1.5rem', borderRadius: '0.5rem' }}>
          <span style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '700' }}>Total Campaigns Created</span>
          <span style={{ display: 'block', fontSize: '1.75rem', fontWeight: '800', color: '#ffffff', marginTop: '0.25rem' }}>{projects.length} Built</span>
        </div>
        <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', padding: '1.5rem', borderRadius: '0.5rem' }}>
          <span style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '700' }}>Total Funds Raised</span>
          <span style={{ display: 'block', fontSize: '1.75rem', fontWeight: '800', color: '#10b981', marginTop: '0.25rem' }}>0.01 ETH</span>
        </div>
        <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', padding: '1.5rem', borderRadius: '0.5rem' }}>
          <span style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '700' }}>Campaigns Active</span>
          <span style={{ display: 'block', fontSize: '1.75rem', fontWeight: '800', color: '#6366f1', marginTop: '0.25rem' }}>1 Active</span>
        </div>
      </div>

      {/* My Campaigns Table */}
      <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1rem', color: '#ffffff' }}>My Managed Infrastructure Pools</h3>
      <div style={{ overflowX: 'auto', border: '1px solid #1e293b', borderRadius: '0.5rem', backgroundColor: '#090d16' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #1e293b', backgroundColor: '#0f172a', color: '#64748b' }}>
              <th style={{ padding: '1rem' }}>Campaign Name</th>
              <th style={{ padding: '1rem' }}>Goal</th>
              <th style={{ padding: '1rem' }}>Raised</th>
              <th style={{ padding: '1rem' }}>% Funded</th>
              <th style={{ padding: '1rem' }}>Status</th>
              <th style={{ padding: '1rem' }}>End Date</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p, i) => (
              <tr key={i} style={{ borderBottom: '1px solid #1e293b', color: '#f8fafc' }}>
                <td style={{ padding: '1rem', fontWeight: '600' }}>{p.projectName || p.name}</td>
                <td style={{ padding: '1rem' }}>${(p.fundingGoal || 40000).toLocaleString()} USD</td>
                <td style={{ padding: '1rem', color: '#10b981' }}>{p.totalRaised || 0} ETH</td>
                <td style={{ padding: '1rem' }}>{p.totalRaised > 0 ? "40%" : "0%"}</td>
                <td style={{ padding: '1rem' }}>
                  <span style={{ color: '#f59e0b', backgroundColor: 'rgba(245,158,11,0.05)', padding: '0.15rem 0.5rem', borderRadius: '0.25rem', fontSize: '0.75rem', fontWeight: '600' }}>{p.status}</span>
                </td>
                <td style={{ padding: '1rem', color: '#64748b' }}>30 Days left</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}