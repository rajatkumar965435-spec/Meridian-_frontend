"use client";
import Footer from "@/components/footer";
import Header from "@/components/header";

export default function ServicesPage() {
  return (
    <div>
      <Header />
        <title>Operational Capabilities | Meridian Data</title>
        <meta 
          name="description" 
          content="Meridian Data operational capabilities: Data Processing (NIC 63111), Market Analytics (NIC 73200), Management Consultancy (NIC 70200). RERA-exempt capital preservation audits." 
        />
        <meta name="robots" content="index, follow" />
      <main className="min-h-screen bg-[#121212] text-[#FFFFFF] font-mono">
     
        <header className="fixed top-0 left-0 right-0 z-50 bg-[#121212]/95 border-b border-[#2A2A2A] px-6 py-3">
          <div className="flex items-center gap-3 text-sm">
            <span className="text-[#00E676]">[TERMINAL STATUS: ACTIVE]</span>
            <span className="text-[#8E8E93]">•</span>
            <span className="text-[#8E8E93]">[DATA EXPEDITION ROUTE: NCR CORRIDORS]</span>
          </div>
        </header>

     
        <section className="pt-28 pb-16 px-6">
          <div className="max-w-5xl mx-auto">
            <p className="text-[#8E8E93] text-sm mb-3">`01 // PAGE IDENTIFIER`</p>
            <h1 className="text-4xl md:text-5xl font-bold text-[#FFFFFF] tracking-tight">
              OPERATIONAL CAPABILITIES
            </h1>
            <p className="text-[#8E8E93] mt-4 text-lg max-w-2xl">
              Three registered analytical operations. Legally insulated from transactional noise.
            </p>
          </div>
        </section>

  
        <section className="py-16 px-6 border-t border-[#2A2A2A]">
          <div className="max-w-5xl mx-auto">
            
            <div className="flex items-center gap-3 mb-6">
              <p className="text-[#8E8E93] text-sm">DATA PROCESSING ARRAYS</p>
              <span className="bg-[#00E676] text-[#121212] px-3 py-1 text-xs font-bold">
                NIC 63111
              </span>
            </div>
            
            <div className="bg-[#1A1A1A] border border-[#2A2A2A] p-8">
              <h2 className="text-2xl font-bold text-[#FFFFFF] mb-4">
                CONTINUOUS TELEMETRY PROCESSING
              </h2>
              
              <p className="text-[#8E8E93] text-base leading-relaxed mb-6">
                Continuous telemetry processing of local macro-corridors. We track spatial expansion, 
                localized density dilation, and core utility infrastructure mapping. We monitor the 
                physical parameters of real estate development long before architectural construction begins.
              </p>

              <div className="border-t border-[#2A2A2A] pt-6">
                <p className="text-[#FFFFFF] text-sm font-bold mb-4">TECHNICAL METHODOLOGY:</p>
                <ul className="space-y-3 text-[#8E8E93] text-sm">
                  <li className="flex items-start gap-3">
                    <span className="text-[#00E676] mt-0.5">▸</span>
                    <span>Spatial expansion tracking via satellite imagery analysis (monthly cadence)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#00E676] mt-0.5">▸</span>
                    <span>Density dilation metrics: population influx vs. infrastructure capacity ratio</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#00E676] mt-0.5">▸</span>
                    <span>Utility infrastructure mapping: water, electricity, sewage, road connectivity status</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#00E676] mt-0.5">▸</span>
                    <span>Pre-construction monitoring: land acquisition, zoning approvals, environmental clearances</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 bg-[#121212] border border-[#2A2A2A] p-4">
                <p className="text-[#FFFFFF] text-xs">
                  <span className="text-[#00E676] font-bold">NIC 63111 DEFINITION:</span> Data processing, hosting, and related activities. 
                  This registration classifies Meridian as a data processing entity, not a real estate intermediary.
                </p>
              </div>
            </div>
          </div>
        </section>

      
        <section className="py-16 px-6 border-t border-[#2A2A2A]">
          <div className="max-w-5xl mx-auto">
            
            <div className="flex items-center gap-3 mb-6">
              <p className="text-[#8E8E93] text-sm"> QUANTITATIVE MARKET ANALYTICS</p>
              <span className="bg-[#00E676] text-[#121212] px-3 py-1 text-xs font-bold">
                NIC 73200
              </span>
            </div>
            
            <div className="bg-[#1A1A1A] border border-[#2A2A2A] p-8">
              <h2 className="text-2xl font-bold text-[#FFFFFF] mb-4">
                GRANULAR CAPITAL STRUCTURE EXTRACTION
              </h2>
              
              <p className="text-[#8E8E93] text-base leading-relaxed mb-6">
                Granular extraction of developer capital structure, hidden debt leverages, and historical 
                project velocity metrics. We evaluate sample sizes against actual historic delivery cycles 
                to identify systemic timelines and execution anomalies.
              </p>

              <div className="border-t border-[#2A2A2A] pt-6">
                <p className="text-[#FFFFFF] text-sm font-bold mb-4">TECHNICAL METHODOLOGY:</p>
                <ul className="space-y-3 text-[#8E8E93] text-sm">
                  <li className="flex items-start gap-3">
                    <span className="text-[#00E676] mt-0.5">▸</span>
                    <span>Developer balance sheet forensic analysis: public filings, credit ratings, bond disclosures</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#00E676] mt-0.5">▸</span>
                    <span>Hidden debt leverage detection: off-balance sheet liabilities, joint venture obligations</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#00E676] mt-0.5">▸</span>
                    <span>Project velocity metrics: construction milestones vs. promised timelines (5-year historical avg)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#00E676] mt-0.5">▸</span>
                    <span>Delivery cycle anomaly detection: RERA delay filings, customer complaint patterns, litigation database</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 bg-[#121212] border border-[#2A2A2A] p-4">
                <p className="text-[#FFFFFF] text-xs">
                  <span className="text-[#00E676] font-bold">NIC 73200 DEFINITION:</span> Market research and opinion polling. 
                  This registration classifies Meridian as a research entity, independent of developer marketing budgets.
                </p>
              </div>
            </div>
          </div>
        </section>

       
        <section className="py-16 px-6 border-t border-[#2A2A2A]">
          <div className="max-w-5xl mx-auto">
            
            <div className="flex items-center gap-3 mb-6">
              <p className="text-[#8E8E93] text-sm"> STRATEGIC MANAGEMENT CONSULTATION</p>
              <span className="bg-[#00E676] text-[#121212] px-3 py-1 text-xs font-bold">
                NIC 70200
              </span>
            </div>
            
            <div className="bg-[#1A1A1A] border border-[#2A2A2A] p-8">
              <h2 className="text-2xl font-bold text-[#FFFFFF] mb-4">
                HIGH-TICKET ASSET RISK REPORTING
              </h2>
              
              <p className="text-[#8E8E93] text-base leading-relaxed mb-6">
                High-ticket asset risk reporting. We translate complex municipal, legal, and structural data arrays 
                into a single, unvarnished decision framework: capital preservation. We deliver independent risk 
                verification matrices directly to family offices, founders, and executive allocators.
              </p>

              <div className="border-t border-[#2A2A2A] pt-6">
                <p className="text-[#FFFFFF] text-sm font-bold mb-4">TECHNICAL METHODOLOGY:</p>
                <ul className="space-y-3 text-[#8E8E93] text-sm">
                  <li className="flex items-start gap-3">
                    <span className="text-[#00E676] mt-0.5">▸</span>
                    <span>Municipal data synthesis: DDA plans, HUDA approvals, zoning change trackers, infrastructure budgets</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#00E676] mt-0.5">▸</span>
                    <span>Legal risk matrix: title chain verification, encumbrance checks, litigation history, RERA penalty records</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#00E676] mt-0.5">▸</span>
                    <span>Structural data arrays: construction quality audits, contractor reputation indices, material spec compliance</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#00E676] mt-0.5">▸</span>
                    <span>Decision framework output: Go/No-Go recommendation with risk score (0-100 scale) and exit triggers</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 bg-[#121212] border border-[#2A2A2A] p-4">
                <p className="text-[#FFFFFF] text-xs">
                  <span className="text-[#00E676] font-bold">NIC 70200 DEFINITION:</span> Management consultancy activities. 
                  This registration classifies Meridian as an independent advisor, not bound by developer commission structures.
                </p>
              </div>
            </div>
          </div>
        </section>


        <section className="py-16 px-6 border-t border-[#2A2A2A] bg-[#1A1A1A]/30">
          <div className="max-w-5xl mx-auto">
            <div className="bg-[#1A1A1A] border border-[#00E676] p-6">
              <p className="text-[#00E676] text-sm leading-relaxed">
                ✓ Each capability is legally registered under Udyam NIC codes, ensuring complete regulatory 
                compliance and analytical independence. Meridian Data Syndicates accepts no success fees 
                or developer commissions, maintaining absolute client-side fiduciary alignment.
              </p>
            </div>
          </div>
        </section>

    
        <section className="py-16 px-6 border-t border-[#2A2A2A]">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-[#8E8E93] text-sm mb-4"> TERMINAL ACCESS</p>
            <h2 className="text-3xl font-bold text-[#FFFFFF] mb-6">
              REQUEST INDEPENDENT CAPITAL PRESERVATION AUDIT
            </h2>
          </div>
        </section>
      </main>
      <Footer/>
    </div>
  );
}