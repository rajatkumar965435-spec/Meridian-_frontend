"use client"
import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Terminal as TerminalIcon, 
  Layers, 
  Cpu, 
  CheckCircle2, 
  TrendingUp, 
  HelpCircle, 
  ArrowRight,
  Briefcase,
  FileText,
  Mail,
  Database,
  Lock,
  UserCheck,
  AlertTriangle,
  ChevronRight,
  X,
  Activity,
  Award
} from 'lucide-react';

export default function Aboutpage() {
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  
  // Interactive Simulation state
  const [sampleValuation, setSampleValuation] = useState('5.0'); // in Crores
  const [developerAligned, setDeveloperAligned] = useState(false);
  const [conflictOutput, setConflictOutput] = useState({
    commissionRisk: '0.00',
    brokerIncentive: '0.00',
    savingOpportunity: '15.00'
  });

  // Calculate simulated transactional leakages based on inputs
  useEffect(() => {
    const val = parseFloat(sampleValuation) || 0;
    const commRate = developerAligned ? 0.045 : 0.02; // Aligned agents take larger cut-backs
    const commission = val * commRate;
    const processingRiskMultiplier = developerAligned ? 0.25 : 0.05;
    const potentialValueSlashed = val * processingRiskMultiplier;

    setConflictOutput({
      commissionRisk: (commission * 100).toFixed(2), // Lakhs
      brokerIncentive: (commission * 0.7 * 100).toFixed(2), // Kickbacks/Incentives Lakhs
      savingOpportunity: (potentialValueSlashed * 100).toFixed(2) // Saved risk exposure
    });
  }, [sampleValuation, developerAligned]);

  return (
    <div className="min-h-screen bg-black text-gray-300 font-sans selection:bg-[#00E676] selection:text-black pb-0">
      
      {/* Premium glowing background overlay and animations */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scanline {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .bg-grid-pattern {
          background-image: linear-gradient(to right, #111111 1px, transparent 1px),
                            linear-gradient(to bottom, #111111 1px, transparent 1px);
          background-size: 50px 50px;
        }
        .glow-sphere-about {
          animation: pulseGlow 10s ease-in-out infinite alternate;
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.1; transform: scale(1) translate(-50%, -50%); }
          50% { opacity: 0.2; transform: scale(1.1) translate(-50%, -50%); }
        }
        .terminal-scanline {
          animation: scanline 6s linear infinite;
        }
      `}} />

      {}
      <section className="relative overflow-hidden border-b border-gray-900 bg-black pt-32 pb-20 md:pt-40 md:pb-24">

        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
        <div className="absolute top-1/4 left-1/2 w-[850px] h-[400px] bg-[#00E676]/10 blur-[140px] rounded-full pointer-events-none glow-sphere-about" />
        
        <div className="relative max-w-5xl mx-auto px-6 z-10 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#00E676]/30 bg-[#00E676]/10 text-[#00E676] text-xs font-semibold tracking-widest uppercase mb-8 animate-fade-in-up">
            <Activity className="w-3.5 h-3.5" />
            OPERATIONAL MANIFESTO
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight mb-6 animate-fade-in-up [animation-delay:150ms]">
            THE SYNDICATE
          </h1>
          <p className="text-[#8E8E93] mt-4 text-xl md:text-2xl max-w-2xl leading-relaxed animate-fade-in-up [animation-delay:300ms] font-light">
            An independent analytical desk operating with <span className="text-white font-medium text-glow">zero transactional noise</span>. Built solely to defend allocator capital.
          </p>
        </div>
      </section>

      {}
      <section className="py-20 bg-[#030303] border-b border-gray-900 relative">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-xs font-semibold tracking-[0.25em] text-gray-500 uppercase mb-4">MANDATE STATEMENT</p>
          
          <div className="relative overflow-hidden rounded-2xl border-l-4 border-[#00E676] bg-black p-8 md:p-10 shadow-[0_4px_30px_rgba(0,0,0,0.8)]">
            <div className="absolute inset-0 bg-gradient-to-r from-[#00E676]/5 to-transparent pointer-events-none" />
            <div className="relative z-10 space-y-6">
              <p className="text-white text-xl md:text-2xl leading-relaxed font-light">
                Meridian Data Syndicates operates as an independent, uncompromised real estate intelligence and advisory service. 
              </p>
              
              <div className="grid sm:grid-cols-3 gap-6 pt-4 text-sm md:text-base border-t border-gray-900">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#00E676] shadow-[0_0_8px_#00E676]" />
                  <span>We carry <strong className="text-white">zero</strong> property inventory</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#00E676] shadow-[0_0_8px_#00E676]" />
                  <span>We employ <strong className="text-white">zero</strong> sales brokers</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#00E676] shadow-[0_0_8px_#00E676]" />
                  <span>We accept <strong className="text-white">zero</strong> commissions</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {}
      <section className="py-24 bg-black border-b border-gray-900">
        <div className="max-w-5xl mx-auto px-6">
          <div className="mb-16">
            <p className="text-xs font-semibold tracking-[0.25em] text-gray-500 uppercase mb-4">STRUCTURAL DIVERGENCE</p>
            <h2 className="text-3xl font-bold text-white tracking-tight">OPERATIONAL ALGEBRA</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="group relative bg-[#060606] border border-gray-900 rounded-2xl p-6 hover:border-[#00E676]/30 transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-[#00E676]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />
              <div className="flex items-center justify-between mb-6">
                <div className="w-10 h-10 bg-black border border-gray-800 rounded-xl flex items-center justify-center group-hover:border-[#00E676]/30 transition-colors">
                  <TrendingUp className="w-5 h-5 text-[#00E676]" />
                </div>
                <span className="text-[10px] font-mono tracking-widest text-gray-600">MOD-01</span>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">REVENUE MODEL</h3>
              <p className="text-sm text-gray-400 leading-relaxed mb-4">
                Structured as a flat upfront advisory fee. We derive no benefit from pushing transaction completions.
              </p>
              <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-[#00E676]/5 text-[#00E676] border border-[#00E676]/10 text-[11px] font-mono">
                100% UNALIGNED FEES
              </div>
            </div>

            {/* CARD 2: Loyalty */}
            <div className="group relative bg-[#060606] border border-gray-900 rounded-2xl p-6 hover:border-[#00E676]/30 transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-[#00E676]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />
              <div className="flex items-center justify-between mb-6">
                <div className="w-10 h-10 bg-black border border-gray-800 rounded-xl flex items-center justify-center group-hover:border-[#00E676]/30 transition-colors">
                  <Shield className="w-5 h-5 text-[#00E676]" />
                </div>
                <span className="text-[10px] font-mono tracking-widest text-gray-600">MOD-02</span>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">LOYALTY METRICS</h3>
              <p className="text-sm text-gray-400 leading-relaxed mb-4">
                Completely client-insulated data pipeline. No back-channel realignments with local builders or brokers.
              </p>
              <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-[#00E676]/5 text-[#00E676] border border-[#00E676]/10 text-[11px] font-mono">
                ZERO BACK-CHANNELS
              </div>
            </div>

            {/* CARD 3: Objective */}
            <div className="group relative bg-[#060606] border border-gray-900 rounded-2xl p-6 hover:border-[#00E676]/30 transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-[#00E676]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />
              <div className="flex items-center justify-between mb-6">
                <div className="w-10 h-10 bg-black border border-gray-800 rounded-xl flex items-center justify-center group-hover:border-[#00E676]/30 transition-colors">
                  <Cpu className="w-5 h-5 text-[#00E676]" />
                </div>
                <span className="text-[10px] font-mono tracking-widest text-gray-600">MOD-03</span>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">OBJECTIVE</h3>
              <p className="text-sm text-gray-400 leading-relaxed mb-4">
                Engineered for maximum capital safety. Your decision to pull out carries the exact same weight as a buy.
              </p>
              <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-[#00E676]/5 text-[#00E676] border border-[#00E676]/10 text-[11px] font-mono">
                CAPITAL SURVIVAL FIRST
              </div>
            </div>
          </div>

          <div className="mt-12 bg-black border border-gray-900 rounded-2xl p-6 md:p-8 relative">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-[#00E676]/10 rounded-xl text-[#00E676] border border-[#00E676]/20 shrink-0">
                <HelpCircle className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[#8E8E93] text-sm md:text-base leading-relaxed">
                  When an advisory firm's livelihood depends entirely on a transaction closing, independent risk evaluation is structurally impossible. Our compensation remains identical whether the telemetry validates the deployment or triggers an immediate exit mandate.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {}
      <section className="py-24 bg-[#030303] border-b border-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            
            <div className="md:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-800 bg-black text-gray-400 text-[11px] font-semibold tracking-wider uppercase">
                <TerminalIcon className="w-3.5 h-3.5 text-[#00E676]" />
                Interactive Telemetry Model
              </div>
              <h2 className="text-3xl font-bold text-white tracking-tight">
                Simulate Transactional <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E676] to-[#05c46b]">Leakage</span>
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed">
                Traditional transaction brokers take up to 2-3% of property valuation while claiming alignment. See how much of your wealth is diverted into the transactional ecosystem on hypothetical deals.
              </p>
              
              <div className="space-y-4">
                <div className="p-4 bg-black border border-gray-900 rounded-xl space-y-3">
                  <label className="block text-xs font-mono uppercase text-gray-500">Asset Valuation (₹ Crores)</label>
                  <div className="flex items-center gap-4">
                    <input 
                      type="range" 
                      min="1" 
                      max="50" 
                      step="0.5"
                      value={sampleValuation} 
                      onChange={(e) => setSampleValuation(e.target.value)}
                      className="w-full h-1.5 bg-gray-900 rounded-lg appearance-none cursor-pointer accent-[#00E676]"
                    />
                    <span className="text-[#00E676] font-mono font-bold text-sm bg-[#00E676]/10 px-3 py-1 rounded border border-[#00E676]/20 shrink-0">
                      ₹{sampleValuation} Cr
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-black border border-gray-900 rounded-xl">
                  <span className="text-xs font-mono uppercase text-gray-400">Exclusive Developer Alignment?</span>
                  <button 
                    onClick={() => setDeveloperAligned(!developerAligned)}
                    className={`px-4 py-1.5 rounded text-xs font-mono font-semibold transition-all duration-300 border ${
                      developerAligned 
                        ? 'bg-[#00E676]/10 text-[#00E676] border-[#00E676]' 
                        : 'bg-black text-gray-600 border-gray-800 hover:border-gray-700'
                    }`}
                  >
                    {developerAligned ? 'ACTIVE LINKAGE' : 'INDEPENDENT'}
                  </button>
                </div>
              </div>
            </div>

            <div className="md:col-span-7">
              <div className="relative rounded-2xl bg-black border border-gray-800 p-6 shadow-2xl overflow-hidden font-mono text-xs">
                {/* Glowing terminal overlay */}
                <div className="absolute inset-x-0 top-0 h-[2px] bg-[#00E676] opacity-30 terminal-scanline pointer-events-none" />
                
                {/* Terminal Header */}
                <div className="flex justify-between items-center pb-4 border-b border-gray-900 mb-6 text-gray-500">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#00E676]/50" />
                  </div>
                  <span className="text-[10px]">MERIDIAN_SIM_V1.12_ACTIVE</span>
                </div>

                <div className="space-y-6">
                  <div>
                    <div className="text-gray-500 mb-2">// ESTIMATED BROKER TRANSACTION FEE</div>
                    <div className="flex justify-between items-end">
                      <span className="text-white text-sm">TOTAL COMMISSION PAID BY SIDES:</span>
                      <span className="text-[#00E676] text-lg font-bold">₹{parseFloat(conflictOutput.commissionRisk).toLocaleString('en-IN')} Lakhs</span>
                    </div>
                  </div>

                  <div>
                    <div className="text-gray-500 mb-2">// INDIRECT INCENTIVES & KICKBACKS</div>
                    <div className="flex justify-between items-end">
                      <span className="text-white text-sm">DEVELOPER RETENTION SLUSH:</span>
                      <span className="text-yellow-500 text-lg font-bold">₹{parseFloat(conflictOutput.brokerIncentive).toLocaleString('en-IN')} Lakhs</span>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-gray-900">
                    <div className="text-gray-500 mb-2">// MERIDIAN RE-ALLOCATION ADVANTAGE</div>
                    <div className="flex justify-between items-end">
                      <span className="text-white text-sm">CAPITAL AT SAVINGS (RISK MITIGATED):</span>
                      <span className="text-[#00E676] text-xl font-bold tracking-tight glow-text">
                        ₹{parseFloat(conflictOutput.savingOpportunity).toLocaleString('en-IN')} Lakhs
                      </span>
                    </div>
                  </div>

                  <div className="p-3 bg-[#00E676]/5 border border-[#00E676]/20 rounded-lg text-[#00E676] leading-relaxed">
                    [STATEMENT] Meridian eliminates commission structures. For a transparent flat retainer, your capital risks are diagnosed prior to commitment, saving significant wealth buffers.
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {}
      <section className="py-24 bg-black border-b border-gray-900">
        <div className="max-w-5xl mx-auto px-6">
          <div className="mb-16">
            <p className="text-xs font-semibold tracking-[0.25em] text-gray-500 uppercase mb-4">REGULATORY CLASSIFICATION</p>
            <h2 className="text-3xl font-bold text-white tracking-tight">LEGAL FOUNDATION</h2>
          </div>

          <div className="grid md:grid-cols-12 gap-8 items-stretch">
            
            <div className="md:col-span-7 bg-[#060606] border border-gray-900 rounded-2xl p-8 flex flex-col justify-between">
              <div>
                <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6">
                  Meridian is formally established under key industry classifications. Our operating charter strictly avoids transactional brokerage, making us entirely RERA-exempt and legally isolated from transactional alignment conflict.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-3 bg-black border border-gray-900 rounded-xl">
                    <div className="text-[#00E676] font-mono font-bold text-sm bg-[#00E676]/10 px-3 py-1.5 rounded shrink-0">
                      NIC 63111
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-xs uppercase tracking-wider">Data Processing Services</h4>
                      <p className="text-gray-500 text-xs">Parsing, modeling, and aggregation of complex registry records.</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-3 bg-black border border-gray-900 rounded-xl">
                    <div className="text-[#00E676] font-mono font-bold text-sm bg-[#00E676]/10 px-3 py-1.5 rounded shrink-0">
                      NIC 73200
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-xs uppercase tracking-wider">Market Research & Polling</h4>
                      <p className="text-gray-500 text-xs">Gathering opinions, verifying local developer integrity trackrecords.</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-3 bg-black border border-gray-900 rounded-xl">
                    <div className="text-[#00E676] font-mono font-bold text-sm bg-[#00E676]/10 px-3 py-1.5 rounded shrink-0">
                      NIC 70200
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-xs uppercase tracking-wider">Management Consultancy</h4>
                      <p className="text-gray-500 text-xs">Exclusively independent advice & advisory processes for private firms.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 bg-gradient-to-br from-[#060606] to-black border border-gray-900 rounded-2xl p-8 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#00E676]/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-xl bg-black border border-gray-800 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-[#00E676]" />
                </div>
                <h3 className="text-xl font-bold text-white">Full RERA Exemption</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Because Meridian does not market projects, facilitate property bookings, or process real estate transaction volumes, we do not fall under the purview of brokerage compliance. We are 100% focused on risk auditing.
                </p>
              </div>

              <div className="pt-6 border-t border-gray-900 mt-8">
                <div className="text-[#00E676] text-xs font-mono tracking-wider flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#00E676] animate-pulse" />
                  STATUS: COMPLIANT & INDEPENDENT
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
      <section className="py-24 bg-[#030303] border-b border-gray-900">
        <div className="max-w-5xl mx-auto px-6">
          <div className="mb-16">
            <p className="text-xs font-semibold tracking-[0.25em] text-gray-500 uppercase mb-4">LEADERSHIP</p>
            <h2 className="text-3xl font-bold text-white tracking-tight">LEAD ARCHITECT</h2>
          </div>

          <div className="relative overflow-hidden bg-black border border-gray-900 rounded-2xl p-8 md:p-12 shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#00E676]/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#00E676]/10 rounded-lg text-[#00E676] border border-[#00E676]/20">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <span className="text-gray-500 font-mono text-xs uppercase tracking-wider">FOUNDER & CHIEF SYSTEM DESIGNER</span>
                </div>
                <h3 className="text-3xl font-black text-white tracking-tight">RAJAT KUMAR</h3>
                <p className="text-gray-400 text-sm leading-relaxed max-w-xl">
                  Pioneering secure property metadata compilation and sovereign data syndication models. Focused on constructing conflict-free frameworks that allow private families and allocators to query risk metrics safely, without brokerage noise.
                </p>
              </div>

              {/* Minimal metrics panel representing competence */}
              <div className="w-full md:w-auto bg-[#060606] border border-gray-900 rounded-xl p-6 space-y-4 font-mono text-xs shrink-0 md:min-w-[250px]">
                <div className="flex justify-between border-b border-gray-900 pb-2">
                  <span className="text-gray-500">EXPERTISE:</span>
                  <span className="text-white">RISK AUDITING</span>
                </div>
                <div className="flex justify-between border-b border-gray-900 pb-2">
                  <span className="text-gray-500">OPERATING MODEL:</span>
                  <span className="text-[#00E676]">CONFLICT-FREE</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">INTEGRITY RATIO:</span>
                  <span className="text-white">100% AUDITED</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section className="py-24 bg-black relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#00E676]/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-6 z-10 text-center">
          <div className="bg-[#060606] border border-gray-900 rounded-3xl p-10 md:p-16 shadow-[0_0_50px_rgba(0,0,0,0.9)] space-y-8">
            <div className="inline-flex p-4 rounded-2xl bg-black border border-gray-800 text-[#00E676] shadow-sm">
              <Lock className="w-8 h-8" />
            </div>
            
            <div className="space-y-4">
              <p className="text-xs font-mono uppercase text-gray-500 tracking-widest">TERMINAL ACCESS</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Request Independent Capital Preservation Audit
              </h2>
              <p className="text-gray-400 text-sm max-w-lg mx-auto leading-relaxed">
                Connect directly with our analytical syndicate pipelines. Zero pressure, pure metrics, absolute strategic autonomy.
              </p>
            </div>

            <div className="pt-4">
              <a 
                href="/#request-secure-audit"
                className="group relative inline-flex items-center justify-center bg-[#00E676] text-black hover:bg-[#00c853] font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:-translate-y-1 shadow-[0_0_20px_rgba(0,230,118,0.3)] hover:shadow-[0_0_35px_rgba(0,230,118,0.5)]"
              >
                Request Terminal Access
                <ArrowRight className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {showTerms && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#050505] border border-gray-800 rounded-2xl max-w-3xl w-full max-h-[85vh] flex flex-col shadow-[0_0_50px_rgba(0,230,118,0.15)] animate-fade-in-up">
            <div className="flex justify-between items-center px-6 py-4 border-b border-gray-900">
              <div className="flex items-center gap-2 text-[#00E676] text-sm font-bold tracking-wider uppercase">
                <FileText className="w-4 h-4" />
                Terms of Use Document
              </div>
              <button
                onClick={() => setShowTerms(false)}
                className="p-1.5 rounded-lg border border-gray-900 bg-black text-gray-500 hover:text-white transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-y-auto p-6 space-y-4 text-xs text-gray-400 leading-relaxed">
              <h3 className="text-white text-sm font-bold">1. Independent Non-Advisory and Anti-Broker Disclaimer</h3>
              <p>Syndicates is an independent  data aggregation, analysis, and risk-modeling consultancy platform. Content generated is for risk-auditing purposes only and does not constitute financial, investment, or legal advice.</p>
              <h3 className="text-white text-sm font-bold">2. Sophisticated User & Allocator Warranty</h3>
              <p>By using the platform, you warrant that you represent an institutional allocator or sophisticated private investor and assume complete liability for asset allocation decisions.</p>
            </div>
          </div>
        </div>
      )}

      {showPrivacy && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#050505] border border-gray-800 rounded-2xl max-w-3xl w-full max-h-[85vh] flex flex-col shadow-[0_0_50px_rgba(0,230,118,0.15)] animate-fade-in-up">
            <div className="flex justify-between items-center px-6 py-4 border-b border-gray-900">
              <div className="flex items-center gap-2 text-[#00E676] text-sm font-bold tracking-wider uppercase">
                <Shield className="w-4 h-4" />
                Privacy Policy Document
              </div>
              <button
                onClick={() => setShowPrivacy(false)}
                className="p-1.5 rounded-lg border border-gray-900 bg-black text-gray-500 hover:text-white transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-y-auto p-6 space-y-4 text-xs text-gray-400 leading-relaxed">
              <h3 className="text-white text-sm font-bold">1. Scope of Data Collection</h3>
              <p>To deliver modern risk telemetry metrics, we record Account Coordinates, search metrics, dynamic queries, and standard secure session firewall logs.</p>
              <h3 className="text-white text-sm font-bold">2. Zero-Leak Audit Confidentiality</h3>
              <p>Specific project queries are treated as high-tier institutional intelligence and are encrypted at-rest. We enforce strict zero-leak storage rules.</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}