import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Clock3,
  FileCode,
  Landmark,
  Layers,
  LockKeyhole,
  PlusCircle,
  Rocket,
  Shield,
  Wallet,
} from 'lucide-react';
import ModranButton from '../src/components/ModranButton';
import { useWallet } from '../src/context/WalletContext';

const sampleProjects = [
  {
    id: 1,
    title: 'ZK-Patient ID Engine',
    desc: 'Secure healthcare passport validation systems using zero-knowledge off-chain proofs.',
    goal: 45000,
    raised: 21500,
    tokens: 1000000,
    stage: 'Series Seed',
    close: '18 days',
    compliance: 'KYC gated',
  },
  {
    id: 2,
    title: 'SortiFi Web3 Waste Tech',
    desc: 'Automated waste routing infrastructure backed by tokenized supply-chain settlement.',
    goal: 75000,
    raised: 68200,
    tokens: 5000000,
    stage: 'Strategic round',
    close: '6 days',
    compliance: 'DAO approved',
  },
  {
    id: 3,
    title: 'Aegis Compute Vault',
    desc: 'Private GPU marketplace for verified AI workloads with escrowed purchase commitments.',
    goal: 120000,
    raised: 78400,
    tokens: 2400000,
    stage: 'Private beta',
    close: '25 days',
    compliance: 'Accredited only',
  },
];

const formatUsd = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);

const formatNumber = (value) => new Intl.NumberFormat('en-US').format(value);

export default function Home() {
  const { account, isConnected, connectWallet } = useWallet();
  const [activeTab, setActiveTab] = useState('explore');
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    goal: '',
    tokenPrice: '',
    totalTokens: '',
  });

  const totalRaised = useMemo(
    () => sampleProjects.reduce((sum, project) => sum + project.raised, 0),
    []
  );

  const handleInputChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();
    alert(`Campaign proposal for "${formData.name}" was prepared for verification.`);
    setActiveTab('explore');
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#07100f] text-slate-100 antialiased">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_18%_8%,rgba(20,184,166,0.24),transparent_28%),radial-gradient(circle_at_82%_12%,rgba(244,114,182,0.14),transparent_24%),linear-gradient(180deg,#07100f_0%,#0a1218_48%,#070a0f_100%)]" />

      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#07100f]/78 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <button className="flex items-center gap-3 text-left" type="button">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-teal-400 text-slate-950 shadow-lg shadow-teal-950/30">
              <Rocket className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-base font-black tracking-tight text-white sm:text-lg">
                NexuraLaunch
              </span>
              <span className="hidden text-xs text-slate-400 sm:block">Private capital protocol</span>
            </span>
          </button>

          <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] p-1 md:flex">
            <button
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                activeTab === 'explore' ? 'bg-white text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
              onClick={() => setActiveTab('explore')}
              type="button"
            >
              Explore
            </button>
            <button
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                activeTab === 'launch' ? 'bg-white text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
              onClick={() => setActiveTab('launch')}
              type="button"
            >
              Launch
            </button>
          </div>

          <ModranButton onClick={connectWallet} className="min-w-[152px]">
            <Wallet className="h-4 w-4" />
            {isConnected ? `${account.slice(0, 6)}...${account.slice(-4)}` : 'Connect Wallet'}
          </ModranButton>
        </div>
      </nav>

      <main className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24">
        <section className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/10 px-3 py-1.5 text-sm font-semibold text-teal-100">
              <Shield className="h-4 w-4" />
              Verified private fundraising
            </div>

            <div className="max-w-3xl">
              <h1 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
                Raise capital privately with secure on-chain proofs.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                Launch compliant token rounds, protect sensitive allocations, and give investors a
                clean path from wallet verification to private deal access.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <ModranButton onClick={() => setActiveTab('explore')} className="px-6 py-3.5">
                Explore Offerings <ArrowRight className="h-4 w-4" />
              </ModranButton>
              <button
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/12 bg-white/[0.04] px-6 py-3.5 text-sm font-bold text-white transition hover:border-teal-300/40 hover:bg-white/[0.08]"
                onClick={() => setActiveTab('launch')}
                type="button"
              >
                <PlusCircle className="h-4 w-4" />
                Launch Campaign
              </button>
            </div>

            <div className="grid max-w-3xl grid-cols-3 gap-3">
              {[
                ['Committed', formatUsd(totalRaised)],
                ['Live rounds', sampleProjects.length],
                ['Proof status', 'Audited'],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-white/10 bg-white/[0.045] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                    {label}
                  </p>
                  <p className="mt-2 text-xl font-black text-white">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.055] p-4 shadow-2xl shadow-black/30 backdrop-blur">
            <div className="rounded-[1.5rem] border border-white/10 bg-[#0b1415] p-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-200">Deal room</p>
                  <h2 className="mt-1 text-2xl font-black text-white">Founder dashboard</h2>
                </div>
                <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-bold text-emerald-200">
                  Live
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {[
                  ['Investor allowlist', '148 wallets verified', BadgeCheck],
                  ['Allocation proofs', 'Hash commitments ready', LockKeyhole],
                  ['Round analytics', '64% average completion', BarChart3],
                ].map(([title, subtitle, Icon]) => (
                  <div
                    key={title}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] p-4"
                  >
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-lg bg-white/10 text-teal-200">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-bold text-white">{title}</p>
                        <p className="text-sm text-slate-400">{subtitle}</p>
                      </div>
                    </div>
                    <ChevronRight className="h-5 w-5 text-slate-500" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-12">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-200">
                {activeTab === 'explore' ? 'Active offerings' : 'Campaign builder'}
              </p>
              <h2 className="mt-2 text-3xl font-black text-white">
                {activeTab === 'explore' ? 'Private rounds accepting capital' : 'Propose a private offering'}
              </h2>
            </div>

            <div className="flex rounded-lg border border-white/10 bg-white/[0.04] p-1 md:hidden">
              <button
                className={`flex-1 rounded-md px-4 py-2 text-sm font-bold ${
                  activeTab === 'explore' ? 'bg-white text-slate-950' : 'text-slate-300'
                }`}
                onClick={() => setActiveTab('explore')}
                type="button"
              >
                Explore
              </button>
              <button
                className={`flex-1 rounded-md px-4 py-2 text-sm font-bold ${
                  activeTab === 'launch' ? 'bg-white text-slate-950' : 'text-slate-300'
                }`}
                onClick={() => setActiveTab('launch')}
                type="button"
              >
                Launch
              </button>
            </div>
          </div>

          {activeTab === 'explore' ? (
            <div className="grid gap-5 lg:grid-cols-3">
              {sampleProjects.map((project) => {
                const progress = Math.round((project.raised / project.goal) * 100);

                return (
                  <article
                    key={project.id}
                    className="rounded-2xl border border-white/10 bg-white/[0.055] p-5 transition hover:-translate-y-1 hover:border-teal-300/35 hover:bg-white/[0.075]"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="rounded-full bg-rose-300/12 px-3 py-1 text-xs font-bold text-rose-100">
                          {project.stage}
                        </span>
                        <h3 className="mt-4 text-xl font-black text-white">{project.title}</h3>
                      </div>
                      <span className="grid h-11 w-11 place-items-center rounded-lg bg-teal-300/15 text-teal-100">
                        <Layers className="h-5 w-5" />
                      </span>
                    </div>
                    <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-300">{project.desc}</p>

                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <Metric label="Target" value={formatUsd(project.goal)} />
                      <Metric label="Supply" value={formatNumber(project.tokens)} />
                    </div>

                    <div className="mt-5">
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span className="font-semibold text-slate-300">{formatUsd(project.raised)} raised</span>
                        <span className="font-black text-teal-200">{progress}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-black/40">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-teal-300 via-lime-200 to-rose-300"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-sm text-slate-400">
                      <span className="flex items-center gap-2">
                        <Clock3 className="h-4 w-4" /> {project.close}
                      </span>
                      <span className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-300" /> {project.compliance}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <form
              onSubmit={handleFormSubmit}
              className="grid gap-6 rounded-2xl border border-white/10 bg-white/[0.055] p-5 sm:p-6 lg:grid-cols-[0.9fr_1.1fr]"
            >
              <div className="rounded-xl border border-white/10 bg-black/20 p-5">
                <span className="grid h-12 w-12 place-items-center rounded-lg bg-teal-300/15 text-teal-100">
                  <FileCode className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-2xl font-black text-white">Round parameters</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  Define the founder-facing details investors will review before verification and
                  allocation access.
                </p>
              </div>

              <div className="space-y-4">
                <Field label="Project Venture Name">
                  <input
                    className="input"
                    name="name"
                    onChange={handleInputChange}
                    placeholder="e.g. Nexura Protocol"
                    required
                    type="text"
                    value={formData.name}
                  />
                </Field>
                <Field label="Campaign Description">
                  <textarea
                    className="input min-h-[118px] resize-none"
                    name="description"
                    onChange={handleInputChange}
                    placeholder="Summarize the core utility and verification model..."
                    required
                    value={formData.description}
                  />
                </Field>
                <div className="grid gap-4 sm:grid-cols-3">
                  <Field label="Goal (USD)">
                    <input className="input" name="goal" onChange={handleInputChange} placeholder="50000" required type="number" value={formData.goal} />
                  </Field>
                  <Field label="Price (USD)">
                    <input className="input" name="tokenPrice" onChange={handleInputChange} placeholder="0.10" required type="number" step="0.01" value={formData.tokenPrice} />
                  </Field>
                  <Field label="Token Supply">
                    <input className="input" name="totalTokens" onChange={handleInputChange} placeholder="500000" required type="number" value={formData.totalTokens} />
                  </Field>
                </div>
                <ModranButton className="w-full py-3.5" type="submit">
                  Deploy Fundraising Campaign <Landmark className="h-4 w-4" />
                </ModranButton>
              </div>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <div className="rounded-lg border border-white/10 bg-black/20 p-3">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">{label}</p>
      <p className="mt-1 font-black text-white">{value}</p>
    </div>
  );
}

function Field({ children, label }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-black uppercase tracking-[0.16em] text-slate-400">
        {label}
      </span>
      {children}
    </label>
  );
}
