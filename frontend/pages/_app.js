import React from 'react';
import { WalletProvider, useWallet } from '../context/WalletContext';
import Link from 'next/link'; 
import { Shield, Wallet } from 'lucide-react';

function HeaderNavigation() {
  const { account, isConnected, connectWallet } = useWallet();

  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 3rem', borderBottom: '1px solid #1e293b', backgroundColor: '#090d16' }}>
      <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem', fontWeight: '700', color: '#ffffff', letterSpacing: '-0.02em' }}>
        <Shield style={{ width: '1.25rem', height: '1.25rem', color: '#6366f1' }} />
        <span>Private Fundraising Launchpad</span>
      </Link>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <Link href="/" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '0.85rem', fontWeight: '500' }}>Home</Link>
        <Link href="/login" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '0.85rem', fontWeight: '500' }}>Login/Register</Link>
        <Link href="/create" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '0.85rem', fontWeight: '500' }}>Create Project</Link>
        
        {/* Dropdown individual dashboard mappings */}
        <Link href="/dashboard/investor" style={{ color: '#10b981', textDecoration: 'none', fontSize: '0.85rem', fontWeight: '700' }}>👤 Investor Dashboard</Link>
        <Link href="/dashboard/founder" style={{ color: '#3b82f6', textDecoration: 'none', fontSize: '0.85rem', fontWeight: '700' }}>🚀 Founder Dashboard</Link>
        <Link href="/dashboard/admin" style={{ color: '#ef4444', textDecoration: 'none', fontSize: '0.85rem', fontWeight: '700' }}>🛡️ Admin Dashboard</Link>

        {/* 🎯 RESTORED WALLET CONNECTION TRACKING MODULE */}
        <button onClick={connectWallet} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#ffffff', color: '#090d16', fontWeight: '600', padding: '0.5rem 1rem', borderRadius: '0.5rem', border: 'none', cursor: 'pointer', fontSize: '0.85rem' }}>
          <Wallet style={{ width: '0.9rem', height: '0.9rem' }} />
          {isConnected ? `${account.substring(0, 6)}...${account.substring(account.length - 4)}` : "Connect Wallet"}
        </button>
      </div>
    </nav>
  );
}

export default function App({ Component, pageProps }) {
  return (
    <WalletProvider>
      <div style={{ minHeight: '100vh', backgroundColor: '#030712', color: '#f8fafc' }}>
        <HeaderNavigation />
        <Component {...pageProps} />
      </div>
    </WalletProvider>
  );
}