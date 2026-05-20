import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { fetchAllProjects } from '../utils/api';
import { ArrowUpRight, ShieldCheck, Database, Layers } from 'lucide-react';

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [stats, setStats] = useState({ totalRaised: 0, activeCount: 0 });

  useEffect(() => {
    fetchAllProjects()
      .then((res) => {
        const approved = res.data.filter(p => p.status === 'active' || p.isApprovedByAdmin === true);
        setProjects(approved);
        const total = res.data.reduce((sum, item) => sum + (Number(item.totalRaised) || 0), 0);
        setStats({ totalRaised: total, activeCount: approved.length });
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '4rem 2rem' }}>
      
      {/* 1. PROJECT TITLE BANNER */}
      <header style={{ marginBottom: '3.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-0.04em', color: '#ffffff', marginBottom: '0.5rem' }}>
          Private Fundraising Launchpad
        </h1>
        <p style={{ color: '#64748b', fontSize: '0.95rem' }}>
          A secure multi-tier framework pairing decentralized Web3 ledger proofs with strict database access compliance.
        </p>
      </header>

      {/* 2. LIVE METRICS COMPONENT */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '4rem' }}>
        <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', padding: '1.5rem', borderRadius: '0.75rem' }}>
          <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Layers style={{ width: '0.9rem', height: '0.9rem', color: '#6366f1' }} /> Blockchain Investment Metrics
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: '700', color: '#10b981', marginTop: '0.5rem' }}>{stats.totalRaised} ETH</div>
        </div>
        <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', padding: '1.5rem', borderRadius: '0.75rem' }}>
          <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Database style={{ width: '0.9rem', height: '0.9rem', color: '#6366f1' }} /> Verified MongoDB Pool Registries
          </div>
          <div style={{ fontSize: '1.75rem', fontWeight: '700', color: '#ffffff', marginTop: '0.5rem' }}>{stats.activeCount} Active Campaigns</div>
        </div>
      </div>

      {/* 3. CAMPAIGNS CONTAINER */}
      <main>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1.5rem', color: '#ffffff' }}>Available Investment Proposals</h2>
        
        {projects.length === 0 ? (
          <div style={{ padding: '3rem', border: '1px dashed #1e293b', borderRadius: '0.75rem', textAlign: 'center', color: '#64748b', fontSize: '0.9rem' }}>
            No live funding rounds available. Click 'Create Project' above to execute Phase 2.
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {projects.map((item) => (
              <div key={item._id} style={{ backgroundColor: '#090d16', border: '1px solid #1e293b', padding: '1.5rem', borderRadius: '0.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#ffffff' }}>{item.projectName}</h3>
                    <span style={{ fontSize: '0.7rem', fontWeight: '600', color: '#10b981', backgroundColor: 'rgba(16,185,129,0.1)', padding: '0.2rem 0.5rem', borderRadius: '0.25rem' }}>{item.status}</span>
                  </div>
                  <p style={{ color: '#64748b', fontSize: '0.85rem', lineHeight: '1.5', marginBottom: '1.5rem', height: '3rem', overflow: 'hidden' }}>{item.description}</p>
                </div>
                <Link href={`/project/${item._id}`} style={{ textDecoration: 'none', backgroundColor: '#1e293b', color: '#ffffff', textAlign: 'center', padding: '0.6rem', borderRadius: '0.5rem', fontWeight: '600', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
                  Open Project Details <ArrowUpRight style={{ width: '1rem', height: '1rem' }} />
                </Link>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}