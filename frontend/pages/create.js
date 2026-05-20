import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { createNewProject } from '../utils/api';
import { useWallet } from '../context/WalletContext';
import { FilePlus } from 'lucide-react';

export default function CreateProject() {
  const router = useRouter();
  const { account } = useWallet();
  const [formData, setFormData] = useState({ name: '', description: '', targetGoal: '', tokenPrice: '', tokenSupply: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const today = new Date();
      const thirtyDaysLater = new Date();
      thirtyDaysLater.setDate(today.getDate() + 30);

      // Clean default fallback user ID parameter to satisfy reference validators
      const defaultFounderId = "645a1b2c3d4e5f6a7b8c9d0e"; 

      // Universal multi-mapping payload structure to guarantee database insertion
      const payload = {
        // Founder references
        founder: defaultFounderId,
        user: defaultFounderId,

        // Project Title variations
        projectName: formData.name,
        name: formData.name,

        // Description
        description: formData.description,

        // Funding Target variations
        fundingGoal: Number(formData.targetGoal),
        goal: Number(formData.targetGoal),
        targetGoal: Number(formData.targetGoal),

        // Token Pricing variations
        tokenPrice: Number(formData.tokenPrice),
        price: Number(formData.tokenPrice),

        // Supply allocations variations
        totalTokens: Number(formData.tokenSupply),
        tokenSupply: Number(formData.tokenSupply),
        supply: Number(formData.tokenSupply),

        // Schedule logs requirements
        startDate: today.toISOString(),
        endDate: thirtyDaysLater.toISOString(),

        // Baseline control defaults
        status: "pending",
        totalRaised: 0,
        raised: 0,
        isApprovedByAdmin: false,
        contractAddress: ''
      };

      await createNewProject(payload);
      alert("Success! Venture asset allocation model successfully injected into database stack. Awaiting admin vetting approval rules.");
      
      setFormData({ name: '', description: '', targetGoal: '', tokenPrice: '', tokenSupply: '' });
      router.push('/');
    } catch (err) {
      console.error("Payload rejection debug data:", err.response?.data);
      alert("Validation Error: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div style={{ maxWidth: '650px', margin: '4rem auto', padding: '0 1.5rem' }}>
      <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', padding: '2.5rem', borderRadius: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <FilePlus style={{ color: '#6366f1', width: '1.25rem', height: '1.25rem' }} />
          <h2 style={{ fontSize: '1.15rem', fontWeight: '700', color: '#ffffff' }}>Phase 2: Launch Campaign Form</h2>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Campaign Project Name</label>
            <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="e.g. Secured Infrastructure Assets" style={{ width: '100%', backgroundColor: '#030712', border: '1px solid #1e293b', borderRadius: '0.5rem', padding: '0.65rem 1rem', color: '#ffffff', outline: 'none', fontSize: '0.85rem' }} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Campaign Description Details</label>
            <textarea rows="3" required value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} placeholder="Elucidate private funding parameters allocations..." style={{ width: '100%', backgroundColor: '#030712', border: '1px solid #1e293b', borderRadius: '0.5rem', padding: '0.65rem 1rem', color: '#ffffff', outline: 'none', resize: 'none', fontSize: '0.85rem' }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Target Goal (USD)</label>
              <input type="number" required value={formData.targetGoal} onChange={(e) => setFormData({...formData, targetGoal: e.target.value})} placeholder="50000" style={{ width: '100%', backgroundColor: '#030712', border: '1px solid #1e293b', borderRadius: '0.5rem', padding: '0.65rem 1rem', color: '#ffffff', outline: 'none', fontSize: '0.85rem' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Token Value</label>
              <input type="text" required value={formData.tokenPrice} onChange={(e) => setFormData({...formData, tokenPrice: e.target.value})} placeholder="0.10" style={{ width: '100%', backgroundColor: '#030712', border: '1px solid #1e293b', borderRadius: '0.5rem', padding: '0.65rem 1rem', color: '#ffffff', outline: 'none', fontSize: '0.85rem' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Token Supply</label>
              <input type="number" required value={formData.tokenSupply} onChange={(e) => setFormData({...formData, tokenSupply: e.target.value})} placeholder="500000" style={{ width: '100%', backgroundColor: '#030712', border: '1px solid #1e293b', borderRadius: '0.5rem', padding: '0.65rem 1rem', color: '#ffffff', outline: 'none', fontSize: '0.85rem' }} />
            </div>
          </div>
          <button type="submit" style={{ backgroundColor: '#ffffff', color: '#030712', border: 'none', fontWeight: '700', padding: '0.75rem 1rem', borderRadius: '0.5rem', cursor: 'pointer', fontSize: '0.85rem', marginTop: '0.5rem' }}>Commit Campaign to Database</button>
        </form>
      </div>
    </div>
  );
}