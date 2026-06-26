"use client";
import React, { useState, useEffect } from 'react';
import {
  ChevronRight,
  Shield,
  FileText,
  Mail,
  Lock,
  CheckCircle,
  AlertCircle,
  X,
  Database,
  ArrowRight,
  ShieldAlert,
  Briefcase,
  AlertOctagon,
  Landmark,
  EyeOff,
  Server,
  UserCheck
} from 'lucide-react';



const TermsModalContent = () => (
  <div className="space-y-8 text-gray-300">
    <div className="border-b border-gray-800 pb-6">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#00E676]/30 bg-[#00E676]/10 text-[#00E676] text-xs font-semibold uppercase mb-4">
        Effective Date: May 2026
      </div>
      <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">Terms of Use</h1>
      <p className="text-gray-400 mt-2 text-sm leading-relaxed">
        Meridian Data Syndicates Platform & Telemetry Stream usage requirements.
      </p>
    </div>

    {/* Section 1 */}
    <div className="space-y-3">
      <div className="flex items-center gap-3 text-white font-semibold">
        <div className="p-1.5 rounded bg-black border border-gray-800 text-[#00E676]">
          <ShieldAlert className="w-4 h-4" />
        </div>
        <h4>1. Independent Non-Advisory & Anti-Broker Disclaimer</h4>
      </div>
      <div className="pl-10 space-y-2 text-xs text-gray-400">
        <p><strong className="text-white">1.1 No Investment Advice:</strong> Meridian is an independent data aggregation and risk-modeling platform. Streams, reports, and scores are for auditing purposes only and do not constitute licensed financial, investment, legal, or tax advice.</p>
        <p><strong className="text-white">1.2 No Brokerage Services:</strong> We do not act as agents, brokers, or transaction intermediaries, nor do we operate under RERA provisions.</p>
        <p><strong className="text-white">1.3 Independent Evaluation:</strong> Users hold absolute liability for capital deployment and asset allocations.</p>
      </div>
    </div>

    {/* Section 2 */}
    <div className="space-y-3">
      <div className="flex items-center gap-3 text-white font-semibold">
        <div className="p-1.5 rounded bg-black border border-gray-800 text-[#00E676]">
          <Briefcase className="w-4 h-4" />
        </div>
        <h4>2. Sophisticated User & Allocator Warranty</h4>
      </div>
      <div className="pl-10 space-y-2 text-xs text-gray-400">
        <p><strong className="text-white">2.1 Institutional Capacity:</strong> Access warrants that you are an institutional investor, corporate entity, or private allocator equipped to independently judge high-ticket commercial risk.</p>
        <p><strong className="text-white">2.2 Due Diligence:</strong> You agree not to deploy capital based solely on automated telemetry data without executing independent legal audits.</p>
      </div>
    </div>

    {/* Section 3 */}
    <div className="space-y-3">
      <div className="flex items-center gap-3 text-white font-semibold">
        <div className="p-1.5 rounded bg-black border border-gray-800 text-[#00E676]">
          <Database className="w-4 h-4" />
        </div>
        <h4>3. Data Integrity and "As-Is" Provision</h4>
      </div>
      <div className="pl-10 space-y-2 text-xs text-gray-400">
        <p><strong className="text-white">3.1 Sourcing:</strong> Data is parsed programmatically from public registries, MCA21, e-courts, and IGR records.</p>
        <p><strong className="text-white">3.2 No Warranty:</strong> Information is supplied "as-is." Meridian makes no express or implied warranty regarding completeness or database synchronization.</p>
      </div>
    </div>

    {/* Section 4 */}
    <div className="space-y-3">
      <div className="flex items-center gap-3 text-white font-semibold">
        <div className="p-1.5 rounded bg-black border border-gray-800 text-[#00E676]">
          <Lock className="w-4 h-4" />
        </div>
        <h4>4. Intellectual Property & Anti-Scraping</h4>
      </div>
      <div className="pl-10 space-y-2 text-xs text-gray-400">
        <p><strong className="text-white">4.1 Proprietary:</strong> Custom risk formulas and pipeline structures belong solely to Meridian.</p>
        <p><strong className="text-white">4.2 Anti-Scraping:</strong> Automated scraping, bot parsing, or reverse engineering of risk feeds is strictly prohibited and subject to legal prosecution under governing IT laws.</p>
      </div>
    </div>

    {/* Section 5 */}
    <div className="space-y-3">
      <div className="flex items-center gap-3 text-white font-semibold">
        <div className="p-1.5 rounded bg-black border border-gray-800 text-[#00E676]">
          <AlertOctagon className="w-4 h-4" />
        </div>
        <h4>5. Limitation of Liability</h4>
      </div>
      <div className="pl-10 text-xs text-gray-400">
        <p>In no event shall Meridian or its developers be liable for direct investment losses or consequential damages. Total cumulative liability is strictly limited to transaction fees paid in the past 12 months.</p>
      </div>
    </div>

    {/* Section 6 */}
    <div className="space-y-3">
      <div className="flex items-center gap-3 text-white font-semibold">
        <div className="p-1.5 rounded bg-black border border-gray-800 text-[#00E676]">
          <Landmark className="w-4 h-4" />
        </div>
        <h4>6. Governing Law & Jurisdiction</h4>
      </div>
      <div className="pl-10 text-xs text-gray-400">
        <p>Governed in accordance with Indian Statutory laws. Disputes fall exclusively under the judicial chambers of Gurugram / New Delhi, India.</p>
      </div>
    </div>
  </div>
);


const PrivacyModalContent = () => (
  <div className="space-y-8 text-gray-300">
    <div className="border-b border-gray-800 pb-6">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#00E676]/30 bg-[#00E676]/10 text-[#00E676] text-xs font-semibold uppercase mb-4">
        Effective Date: May 2026
      </div>
      <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">Privacy Policy</h1>
      <p className="text-gray-400 mt-2 text-sm leading-relaxed">
        Corporate privacy architecture in strict compliance with the Digital Personal Data Protection Act (DPDPA), 2023.
      </p>
    </div>

    {/* Section 1 */}
    <div className="space-y-3">
      <div className="flex items-center gap-3 text-white font-semibold">
        <div className="p-1.5 rounded bg-black border border-gray-800 text-[#00E676]">
          <Database className="w-4 h-4" />
        </div>
        <h4>1. Scope of Data Collection</h4>
      </div>
      <div className="pl-10 space-y-2 text-xs text-gray-400">
        <p><strong className="text-white">Account Information:</strong> Identity details, corporate email, designation, and telephone coordinates.</p>
        <p><strong className="text-white">Telemetry Logs:</strong> Active query histories, targeted project survey numbers, and localized real estate risk profiles compiled.</p>
      </div>
    </div>

    {/* Section 2 */}
    <div className="space-y-3">
      <div className="flex items-center gap-3 text-white font-semibold">
        <div className="p-1.5 rounded bg-black border border-gray-800 text-[#00E676]">
          <Server className="w-4 h-4" />
        </div>
        <h4>2. Purpose of Processing</h4>
      </div>
      <div className="pl-10 text-xs text-gray-400">
        <p>Telemetry processing is conducted strictly to secure administrative platform perimeters, prevent unauthorized credentials sharing, verify user logins, and generate client-specified risk dashboards.</p>
      </div>
    </div>

    {/* Section 3 */}
    <div className="space-y-3">
      <div className="flex items-center gap-3 text-white font-semibold">
        <div className="p-1.5 rounded bg-black border border-gray-800 text-[#00E676]">
          <EyeOff className="w-4 h-4" />
        </div>
        <h4>3. Confidentiality of the "Audit Trace"</h4>
      </div>
      <div className="pl-10 text-xs text-gray-400 space-y-2">
        <p><strong className="text-white">Zero Leak Policy:</strong> Query variables remain isolated in securely salted datastores. We never commercialize, exchange, or deliver search metrics to third-party developers, agents, or property aggregators.</p>
      </div>
    </div>

    {/* Section 4 */}
    <div className="space-y-3">
      <div className="flex items-center gap-3 text-white font-semibold">
        <div className="p-1.5 rounded bg-black border border-gray-800 text-[#00E676]">
          <Lock className="w-4 h-4" />
        </div>
        <h4>4. Security Architecture</h4>
      </div>
      <div className="pl-10 text-xs text-gray-400">
        <p>Enterprise architecture utilizing TLS/SSL data tunnels in transit alongside local AES-256 state encryption blocks inside safe regional cloud segments.</p>
      </div>
    </div>

    {/* Section 5 */}
    <div className="space-y-3">
      <div className="flex items-center gap-3 text-white font-semibold">
        <div className="p-1.5 rounded bg-black border border-gray-800 text-[#00E676]">
          <UserCheck className="w-4 h-4" />
        </div>
        <h4>5. Statutory Grievance Redressal</h4>
      </div>
      <div className="pl-10 text-xs text-gray-400 space-y-2">
        <p>Grievances, erasure requests, or statutory DPDPA access questions must be routed to our Officer:</p>
        <div className="bg-black border border-gray-900 rounded p-3 mt-2">
          <p className="text-white font-medium">SAHIL KAUSHIK</p>
          <p className="text-[#00E676] text-[10px]">Data Grievance Officer, Meridian Data Syndicates</p>
        </div>
      </div>
    </div>
  </div>
);


export default function Homepage() {
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [consentChecked, setConsentChecked] = useState(false);
  const [email, setEmail] = useState('');

  // Custom states for form feedback
  const [formStatus, setFormStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('');

 
  useEffect(() => {
    if (showPrivacy || showTerms) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showPrivacy, showTerms]);


  const handleSubmitAudit = (e) => {
    e.preventDefault();
    if (!email) {
      setErrorMessage('Please enter a valid corporate email coordinate.');
      setFormStatus('error');
      return;
    }
    if (!consentChecked) {
      setErrorMessage('Verification of Legal Terms and Privacy Consent is required.');
      setFormStatus('error');
      return;
    }

    setErrorMessage('');
    setFormStatus('submitting');

    // Simulate cyber-secure link and transmission delay
    setTimeout(() => {
      setFormStatus('success');
    }, 1500);
  };

  const handleScrollToRequest = () => {
    const section = document.getElementById('request-secure-audit');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-black text-gray-300 font-sans selection:bg-[#00E676] selection:text-black pb-0">

      {/* Dynamic inline styles for smooth page actions and premium grid overlays */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.15; transform: scale(1) translate(-50%, -50%); }
          50% { opacity: 0.25; transform: scale(1.08) translate(-50%, -50%); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .bg-grid-pattern {
          background-image: linear-gradient(to right, #111111 1px, transparent 1px),
                            linear-gradient(to bottom, #111111 1px, transparent 1px);
          background-size: 50px 50px;
        }
        .glow-sphere {
          animation: pulseGlow 8s ease-in-out infinite alternate;
        }
      `}} />

      
      <section className="relative overflow-hidden border-b border-gray-900 bg-black pt-32 pb-24 md:pt-40 md:pb-36">
        {/* Spatial background styling */}
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
        <div className="absolute top-1/4 left-1/2 w-[900px] h-[450px] bg-[#00E676]/10 blur-[130px] rounded-full pointer-events-none glow-sphere" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#00E676]/30 bg-[#00E676]/10 text-[#00E676] text-xs font-semibold tracking-widest uppercase mb-8 animate-fade-in-up">
            <Shield className="w-3.5 h-3.5" />
            Independent Real Estate Risk Advisory
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-8 max-w-5xl mx-auto leading-[1.1] animate-fade-in-up [animation-delay:150ms]">
            You've Built Your Wealth Carefully.
            <span className="block mt-3 text-transparent bg-clip-text bg-gradient-to-r from-white via-[#00E676] to-[#00b050]">
              Buy Property The Same Way.
            </span>
          </h1>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-gray-400 mb-12 animate-fade-in-up [animation-delay:300ms] text-base md:text-lg">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#00E676]" />
              <span>Independent Property Audit Reports</span>
            </div>
            <span className="hidden sm:inline text-gray-800">•</span>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#00E676]" />
              <span>Flat Advisory Fee</span>
            </div>
            <span className="hidden sm:inline text-gray-800">•</span>
            <div className="flex items-center gap-2">
              <span className="text-[#00E676] font-bold">0%</span>
              <span>Transactional Commissions</span>
            </div>
          </div>

          <div className="animate-fade-in-up [animation-delay:450ms]">
            <button
              onClick={handleScrollToRequest}
              className="group relative inline-flex items-center justify-center bg-[#00E676] text-black hover:bg-[#00c853] font-bold px-8 py-4 rounded-lg transition-all duration-300 transform hover:-translate-y-1 shadow-[0_0_20px_rgba(0,230,118,0.3)] hover:shadow-[0_0_35px_rgba(0,230,118,0.5)]"
            >
              Request a Confidential Audit
              <ChevronRight className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      
      <section className="py-24 bg-black border-b border-gray-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <p className="text-[#00E676] text-xs font-semibold tracking-[0.25em] uppercase mb-4">The Conflict Nobody Talks About</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
              "Every person in that room profits when you sign. <br className="hidden md:block" />
              <span className="text-gray-600 font-light">Nobody profits when you walk away."</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {/* Broker */}
            <div className="group relative bg-[#060606] border border-gray-900 rounded-2xl p-8 hover:border-[#00E676]/30 transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-[#00E676]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />
              <div className="w-12 h-12 bg-black border border-gray-800 rounded-xl flex items-center justify-center mb-6 group-hover:border-[#00E676]/30 transition-colors">
                <span className="text-[#00E676] text-lg font-mono">01</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">The Broker</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Earns a 1-2% transactional commission only when the deal successfully closes. Their guidance and your capital depletion are structurally co-dependent.
              </p>
            </div>

            {/* Developer */}
            <div className="group relative bg-[#060606] border border-gray-900 rounded-2xl p-8 hover:border-[#00E676]/30 transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-[#00E676]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />
              <div className="w-12 h-12 bg-black border border-gray-800 rounded-xl flex items-center justify-center mb-6 group-hover:border-[#00E676]/30 transition-colors">
                <span className="text-[#00E676] text-lg font-mono">02</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">The Developer</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Urgently requires project pipeline liquidation. Every statutory explanation or financial projection they offer is filtered through an immediate conversion agenda.
              </p>
            </div>

            {/* Your Bank */}
            <div className="group relative bg-[#060606] border border-gray-900 rounded-2xl p-8 hover:border-[#00E676]/30 transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-[#00E676]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />
              <div className="w-12 h-12 bg-black border border-gray-800 rounded-xl flex items-center justify-center mb-6 group-hover:border-[#00E676]/30 transition-colors">
                <span className="text-[#00E676] text-lg font-mono">03</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Your Lending Bank</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Processes your corporate debt, calculates interest, and collects administrative fees. No entity inside the financing house is compensated to verify if the asset value is inflated.
              </p>
            </div>
          </div>

          <div className="text-center mt-16 max-w-2xl mx-auto">
            <div className="inline-block p-6 rounded-2xl border border-[#00E676]/20 bg-[#00E676]/5 backdrop-blur-sm">
              <p className="text-white text-lg md:text-xl font-semibold italic">
                "Meridian is the only party in this transaction with no financial stake in your final decision."
              </p>
            </div>
          </div>
        </div>
      </section>

      
      <section className="py-24 bg-gradient-to-b from-[#030303] to-black border-b border-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <p className="text-[#00E676] text-xs font-semibold tracking-[0.25em] uppercase mb-4">Operational Architecture</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
              Four steps. Seven days. <br />
              <span className="text-gray-500 font-light text-2xl md:text-4xl">One master report revealing everything.</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {/* Step 1 */}
            <div className="group bg-[#060606] border border-gray-900 hover:border-[#00E676]/30 transition-all duration-300 rounded-2xl p-6 transition-all duration-300">
              <div className="w-10 h-10 bg-[#00E676] text-black rounded-xl flex items-center justify-center font-extrabold mb-6 shadow-[0_0_15px_rgba(0,230,118,0.2)]">
                1
              </div>
              <h3 className="text-lg font-bold text-white mb-3">You Share The Project</h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                Specify the asset, commercial location, developer entity, and targeted allocation range. This transmission remains completely anonymous.
              </p>
            </div>

            {/* Step 2 */}
            <div className="group bg-[#060606] border border-gray-900 hover:border-[#00E676]/30 transition-all duration-300 rounded-2xl p-6 ">
              <div className="w-10 h-10 bg-[#00E676] text-black rounded-xl flex items-center justify-center font-extrabold mb-6 shadow-[0_0_15px_rgba(0,230,118,0.2)]">
                2
              </div>
              <h3 className="text-lg font-bold text-white mb-3">We Deep-Audit</h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                Our analytical syndicates evaluate MCA filing structures, litigation indices, e-court status, title clearings, physical construction progress, and historical asset integrity.
              </p>
            </div>

            {/* Step 3 */}
            <div className="group bg-[#060606] border border-gray-900 hover:border-[#00E676]/30 transition-all duration-300 rounded-2xl p-6 ">
              <div className="w-10 h-10 bg-[#00E676] text-black rounded-xl flex items-center justify-center font-extrabold mb-6 shadow-[0_0_15px_rgba(0,230,118,0.2)]">
                3
              </div>
              <h3 className="text-lg font-bold text-white mb-3">You Receive The Feed</h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                A custom compiled security dashboard is dispatched inside 7 working days. No fillers, no promotional agent data — only absolute structural raw data.
              </p>
            </div>

            {/* Step 4 */}
            <div className="group bg-[#060606] border border-gray-900 hover:border-[#00E676]/30 transition-all duration-500 rounded-2xl p-6 ">
              <div className="w-10 h-10 bg-[#00E676] text-black rounded-xl flex items-center justify-center font-extrabold mb-6 shadow-[0_0_15px_rgba(0,230,118,0.2)]">
                4
              </div>
              <h3 className="text-lg font-bold text-white mb-3">You Secure The Capital</h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                We make no commission-based purchase recommendation. Your advisory pipeline terminates cleanly when your intelligence package is dispatched.
              </p>
            </div>
          </div>
        </div>
      </section>

      { }
      <section id="request-secure-audit" className="py-24 bg-black relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#00E676]/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="bg-[#060606] border border-gray-900 rounded-3xl p-8 md:p-12 shadow-[0_0_50px_rgba(0,0,0,0.8)]">
            <div className="text-center mb-8">
              <div className="inline-flex p-3 rounded-2xl bg-black border border-gray-800 text-[#00E676] mb-4">
                <Lock className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-bold text-white">Initialize Allocation Advisory</h2>
              <p className="text-gray-400 text-sm mt-2 max-w-md mx-auto">
                Secure a zero-commission real estate risk modeling analysis. All communications are strictly confidential.
              </p>
            </div>

            {formStatus === 'success' ? (
              <div className="text-center py-8 space-y-4 animate-fade-in-up">
                <div className="inline-flex p-3 rounded-full bg-[#00E676]/10 text-[#00E676] border border-[#00E676]/20 mb-2">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold text-white">Secure Transmission Established</h3>
                <p className="text-gray-400 text-sm max-w-sm mx-auto">
                  An encrypted confirmation stream has been dispatched to <strong className="text-white">{email}</strong>. Our telemetry officers will initiate your audit sequence.
                </p>
                <button
                  onClick={() => { setFormStatus('idle'); setEmail(''); setConsentChecked(false); }}
                  className="mt-6 text-xs text-[#00E676] hover:underline"
                >
                  Submit another advisory request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitAudit} className="space-y-6">

                {formStatus === 'error' && (
                  <div className="flex items-center gap-3 p-4 bg-red-950/20 border border-red-900/30 rounded-xl text-red-400 text-xs animate-fade-in-up">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="space-y-2">
                  <label htmlFor="user-email" className="block text-xs uppercase tracking-wider text-gray-500 font-semibold">
                    Corporate Email Coordinates
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-600">
                      <Mail className="w-5 h-5" />
                    </div>
                    <input
                      id="user-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="corporate@allocator.com"
                      className="w-full bg-black border border-gray-800 focus:border-[#00E676] rounded-xl pl-12 pr-4 py-4 text-white placeholder-gray-700 text-sm transition-all duration-300 outline-none focus:ring-1 focus:ring-[#00E676]"
                    />
                  </div>
                </div>

                <div className="relative flex items-start gap-3 bg-black border border-gray-900 p-4 rounded-xl hover:border-gray-800 transition-colors">
                  <div className="flex items-center h-5 mt-0.5">
                    <input
                      id="legal-consent"
                      type="checkbox"
                      checked={consentChecked}
                      onChange={(e) => setConsentChecked(e.target.checked)}
                      className="w-4 h-4 rounded border-gray-800 bg-black text-[#00E676] focus:ring-0 focus:ring-offset-0 cursor-pointer accent-[#00E676]"
                    />
                  </div>
                  <label htmlFor="legal-consent" className="text-xs text-gray-500 leading-relaxed cursor-pointer select-none">
                    I represent that I am an institutional user and agree to the{' '}
                    <button
                      type="button"
                      onClick={() => setShowTerms(true)}
                      className="text-[#00E676] hover:underline font-semibold"
                      >
                      Terms of Use
                    </button>{' '}
                    and the{' '}
                    <button
                      type="button"
                      onClick={() => setShowPrivacy(true)}
                      className="text-[#00E676] hover:underline font-semibold"
                    >
                      Privacy Policy
                    </button>
                    .
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={formStatus === 'submitting'}
                  className="w-full bg-[#00E676] disabled:bg-gray-800 text-black hover:bg-[#00c853] font-bold py-4 rounded-xl transition-all duration-300 shadow-[0_0_15px_rgba(0,230,118,0.2)] disabled:shadow-none flex items-center justify-center gap-2"
                >
                  {formStatus === 'submitting' ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-black" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Establishing Secure Connection...
                    </>
                  ) : (
                    <>
                      Submit Secure Advisory Request
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      
      {showTerms && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 md:p-6 transition-all duration-300">
          <div className="bg-[#050505] border border-gray-800 rounded-2xl max-w-3xl w-full max-h-[85vh] flex flex-col shadow-[0_0_50px_rgba(0,230,118,0.15)] animate-fade-in-up">
            <div className="flex justify-between items-center px-6 py-4 border-b border-gray-900">
              <div className="flex items-center gap-2 text-[#00E676] text-sm font-bold tracking-wider uppercase">
                <FileText className="w-4 h-4" />
                Legal Document
              </div>
              <button
                onClick={() => setShowTerms(false)}
                className="p-1.5 rounded-lg border border-gray-900 bg-black text-gray-500 hover:text-white hover:border-[#00E676]/50 transition-all duration-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 md:p-8 space-y-4">
              <TermsModalContent />
            </div>

            <div className="px-6 py-4 border-t border-gray-900 flex justify-end">
              <button
                onClick={() => setShowTerms(false)}
                className="bg-[#00E676] text-black font-semibold px-6 py-2.5 rounded-lg hover:bg-[#00c853] transition-colors text-sm"
              >
                Close Terms Interface
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Privacy Policy Modal */}
      {showPrivacy && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 md:p-6 transition-all duration-300">
          <div className="bg-[#050505] border border-gray-800 rounded-2xl max-w-3xl w-full max-h-[85vh] flex flex-col shadow-[0_0_50px_rgba(0,230,118,0.15)] animate-fade-in-up">
            <div className="flex justify-between items-center px-6 py-4 border-b border-gray-900">
              <div className="flex items-center gap-2 text-[#00E676] text-sm font-bold tracking-wider uppercase">
                <Shield className="w-4 h-4" />
                Legal Document
              </div>
              <button
                onClick={() => setShowPrivacy(false)}
                className="p-1.5 rounded-lg border border-gray-900 bg-black text-gray-500 hover:text-white hover:border-[#00E676]/50 transition-all duration-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 md:p-8 space-y-4">
              <PrivacyModalContent />
            </div>

            <div className="px-6 py-4 border-t border-gray-900 flex justify-end">
              <button
                onClick={() => setShowPrivacy(false)}
                className="bg-[#00E676] text-black font-semibold px-6 py-2.5 rounded-lg hover:bg-[#00c853] transition-colors text-sm"
              >
                Close Privacy Interface
              </button>
            </div>
          </div>
        </div>
      )}


</div>
  );
}