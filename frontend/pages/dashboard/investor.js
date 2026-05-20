import React, { useState, useEffect } from 'react';
import { useWallet } from '../../context/WalletContext';
import { Shield, User, CheckCircle } from 'lucide-react';

export default function InvestorDashboard() {
  const { account, isConnected, connectWallet, disconnectWallet } = useWallet();

  if (!isConnected) {
    return (
      <div style={{ maxWidth: '600px', margin: '6rem auto', padding: '2.5rem', backgroundColor: '#0f172a', border: '1px solid #ef4444', borderRadius: '0.75rem', textAlign: 'center' }}>
        <Shield style={{ color: '#ef4444', width: '2.5rem', height: '2.5rem', marginBottom: '1rem' }} />
        <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#ffffff' }}>Hardware Authentication Gateway Closed</h3>
        <p style={{ color: '#94a3b8', fontSize: '0.85rem', margin: '0.5rem 0 1.5rem 0' }}>Please connect your signature engine wallet mapping node to unlock asset entries.</p>
        <button onClick={connectWallet} style={{ backgroundColor: '#ffffff', color: '#030712', fontWeight: '700', border: 'none', padding: '0.6rem 1.5rem', borderRadius: '0.5rem', cursor: 'pointer' }}>Connect MetaMask</button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 2rem' }}>
      {/* Header & Wallet Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', borderBottom: '1px solid #1e293b', paddingBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: '800', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><User style={{ color: '#10b981' }} /> Investor Terminal Portal</h1>
          <p style={{ color: '#64748b', fontSize: '0.8rem' }}>Connected Anchor: <span style={{ color: '#94a3b8', fontFamily: 'monospace' }}>{account}</span></p>
        </div>
        <button onClick={disconnectWallet} style={{ backgroundColor: '#ef4444', color: '#ffffff', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.375rem', fontWeight: '600', fontSize: '0.8rem', cursor: 'pointer' }}>Disconnect Wallet</button>
      </div>

      {/* Top Stats Row (4 cards) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.25rem', marginBottom: '3rem' }}>
        <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', padding: '1.25rem', borderRadius: '0.5rem' }}>
          <span style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '700' }}>Total Invested</span>
          <span style={{ display: 'block', fontSize: '1.5rem', fontWeight: '800', color: '#10b981', marginTop: '0.25rem' }}>0.01 ETH</span>
        </div>
        <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', padding: '1.25rem', borderRadius: '0.5rem' }}>
          <span style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '700' }}>Total Tokens Received</span>
          <span style={{ display: 'block', fontSize: '1.5rem', fontWeight: '800', color: '#ffffff', marginTop: '0.25rem' }}>200.00 PTK</span>
        </div>
        <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', padding: '1.25rem', borderRadius: '0.5rem' }}>
          <span style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '700' }}>Active Campaigns</span>
          <span style={{ display: 'block', fontSize: '1.5rem', fontWeight: '800', color: '#ffffff', marginTop: '0.25rem' }}>3 Live Pools</span>
        </div>
        <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', padding: '1.25rem', borderRadius: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '700' }}>KYC Status</span>
            <span style={{ display: 'block', fontSize: '1.1rem', fontWeight: '800', color: '#10b981', marginTop: '0.25rem' }}>Verified Node</span>
          </div>
          <CheckCircle style={{ color: '#10b981', width: '1.5rem', height: '1.5rem' }} />
        </div>
      </div>

      {/* My Investments Table */}
      <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1rem', color: '#ffffff' }}>My Allocation Registries</h3>
      <div style={{ overflowX: 'auto', border: '1px solid #1e293b', borderRadius: '0.5rem', backgroundColor: '#090d16' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #1e293b', backgroundColor: '#0f172a', color: '#64748b' }}>
              <th style={{ padding: '1rem' }}>Project Name</th>
              <th style={{ padding: '1rem' }}>Amount Invested</th>
              <th style={{ padding: '1rem' }}>Tokens Allocated</th>
              <th style={{ padding: '1rem' }}>Date</th>
              <th style={{ padding: '1rem' }}>TX Hash</th>
              <th style={{ padding: '1rem' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid #1e293b', color: '#f8fafc' }}>
              <td style={{ padding: '1rem', fontWeight: '600' }}>Stationary shop</td>
              <td style={{ padding: '1rem', color: '#10b981' }}>0.01 ETH</td>
              <td style={{ padding: '1rem' }}>200 PTK</td>
              <td style={{ padding: '1rem', color: '#64748b' }}>20-05-2026</td>
              <td style={{ padding: '1rem', fontFamily: 'monospace', color: '#6366f1' }}>0x3aef...4f1d</td>
              <td style={{ padding: '1rem' }}><span style={{ color: '#10b981', backgroundColor: 'rgba(16,185,129,0.1)', padding: '0.15rem 0.4rem', borderRadius: '0.25rem', fontSize: '0.75rem' }}>Confirmed</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}