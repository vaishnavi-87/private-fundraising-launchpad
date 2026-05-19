import React, { useState } from 'react';
import { Wallet, Shield, Rocket, ArrowRight } from 'lucide-react';

export default function Home() {
  const [walletConnected, setWalletConnected] = useState(false);
  const [account, setAccount] = useState('');

  const connectWallet = async () => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        setAccount(accounts[0]);
        setWalletConnected(true);
      } catch (error) {
        console.error("Wallet connection rejected", error);
      }
    } else {
      alert("MetaMask is not installed. Please install it to interact with the launchpad!");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-indigo-400">
          <Rocket className="w-6 h-6" />
          <span>NexuraLaunch</span>
        </div>
        <button 
          onClick={connectWallet}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 font-semibold px-4 py-2 rounded-xl transition duration-200 shadow-lg shadow-indigo-600/20"
        >
          <Wallet className="w-4 h-4" />
          {walletConnected ? `${account.substring(0,6)}...${account.substring(account.length - 4)}` : "Connect Wallet"}
        </button>
      </nav>

      <header className="max-w-5xl mx-auto text-center px-6 py-20">
        <span className="bg-indigo-500/10 text-indigo-400 font-semibold px-3 py-1 rounded-full text-sm border border-indigo-500/20">
          Next-Gen Private Venture Capital Funding Engine
        </span>
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mt-6 max-w-3xl mx-auto leading-tight">
          Raise Capital Privately with Secure <span className="text-indigo-400">On-Chain Proofs</span>
       </h1>
        <p className="text-slate-400 text-lg mt-6 max-w-2xl mx-auto leading-relaxed">
          The ultimate decentralized launchpad allowing startups to pool capital while protecting user identities using off-chain hashing engines combined with robust smart contracts.
        </p>
        <div className="flex justify-center gap-4 mt-10">
          <button className="bg-slate-800 hover:bg-slate-700 font-semibold px-6 py-3 rounded-xl border border-slate-700 transition flex items-center gap-2">
            Explore Projects
          </button>
          <button className="bg-indigo-600 hover:bg-indigo-500 font-semibold px-6 py-3 rounded-xl transition flex items-center gap-2 shadow-lg shadow-indigo-600/10">
            Launch Campaign <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </header>
    </div>
  );
}