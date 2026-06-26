"use client";
import React, { useEffect, useState } from 'react';
import { 
  Shield, 
  Database, 
  Lock, 
  Scale, 
  Server, 
  UserCheck, 
  ChevronRight,
  EyeOff
} from 'lucide-react';

const CustomBullet = () => (
  <div className="mt-2 w-1.5 h-1.5 rounded-full bg-[#00E676] shrink-0 shadow-[0_0_8px_#00E676]" />
);

const PolicySection = ({ title, icon: Icon, children, delay }) => (
  <div 
    className="opacity-0 animate-fade-in-up group relative overflow-hidden rounded-2xl border border-gray-900 bg-[#0a0a0a] p-6 md:p-8 hover:border-[#00E676]/30 transition-colors duration-500" 
    style={{ 
      animationDelay: `${delay}ms`, 
      animationFillMode: 'forwards' 
    }}
  >
    {/* Subtle gradient background on hover */}
    <div className="absolute inset-0 bg-gradient-to-br from-[#00E676]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    
    <div className="relative z-10 flex flex-col md:flex-row md:items-start gap-4 md:gap-6 mb-6">
      <div className="inline-flex p-3 rounded-xl bg-black border border-gray-800 group-hover:border-[#00E676]/50 transition-colors duration-500 shadow-sm">
        <Icon className="w-6 h-6 text-[#00E676]" />
      </div>
      <div className="flex-1 mt-1">
        <h2 className="text-xl md:text-2xl font-bold text-white tracking-wide">{title}</h2>
      </div>
    </div>
    <div className="relative z-10 text-gray-400 leading-relaxed text-sm md:text-base">
      {children}
    </div>
  </div>
);

export default function PrivacyPolicy() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-black text-gray-300 font-sans selection:bg-[#00E676] selection:text-black pb-24">
      
      {/* Inline styles for custom animations to keep it single-file and self-contained */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .bg-grid-pattern {
          background-image: linear-gradient(to right, #111 1px, transparent 1px),
                            linear-gradient(to bottom, #111 1px, transparent 1px);
          background-size: 40px 40px;
        }
      `}} />

      {/* Hero Section */}
      <div className="relative border-b border-gray-900 bg-black pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#00E676]/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div 
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#00E676]/30 bg-[#00E676]/10 text-[#00E676] text-xs font-semibold tracking-widest uppercase mb-6 opacity-0 animate-fade-in-up"
            style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}
          >
            <Shield className="w-3.5 h-3.5" />
            Effective Date: May 2026
          </div>
          
          <h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6 opacity-0 animate-fade-in-up"
            style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}
          >
            Meridian Data Syndicates
            <span className="block mt-2 text-gray-500 text-3xl md:text-4xl">Privacy Policy</span>
          </h1>
          
          <p 
            className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto opacity-0 animate-fade-in-up"
            style={{ animationDelay: '300ms', animationFillMode: 'forwards' }}
          >
            Meridian ("we", "us", or "our") is committed to protecting the corporate privacy and operational security of institutional allocators and users. This Privacy Policy outlines how we collect, process, encrypt, and secure your information in compliance with the Digital Personal Data Protection Act (DPDPA), 2023, and other applicable data protection regulations in India.
          </p>
        </div>
      </div>

      {}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        
        <PolicySection title="1. Scope of Data Collection" icon={Database} delay={400}>
          <p className="mb-4">To maintain platform security and deliver customized risk dashboards, we collect the following categories of data:</p>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <CustomBullet />
              <span className="text-gray-300">
                <strong className="text-white">Account & Corporate Onboarding Identity:</strong> Full name, corporate email address, authorized company name, designation, operational phone number, and secure communication handles.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CustomBullet />
              <span className="text-gray-300">
                <strong className="text-white">Audit Telemetry & Usage Logs:</strong> Search queries, target developer entities, specific project survey numbers, geographical asset corridors, and telemetry reports generated or interacted with by your account.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CustomBullet />
              <span className="text-gray-300">
                <strong className="text-white">Technical Infrastructure Logs:</strong> IP addresses, device identifiers, browser types, and security access logs required to maintain firewall integrity.
              </span>
            </li>
          </ul>
        </PolicySection>

        <PolicySection title="2. Purpose of Data Processing" icon={Server} delay={500}>
          <p className="mb-4">We process your data strictly for the following operational requirements:</p>
          <ul className="grid sm:grid-cols-2 gap-4">
            <li className="bg-black border border-gray-800 p-4 rounded-xl flex items-start gap-3">
              <ChevronRight className="w-5 h-5 text-[#00E676] shrink-0 mt-0.5" />
              <span>Authenticating authorized platform access and preventing illicit credentials-sharing.</span>
            </li>
            <li className="bg-black border border-gray-800 p-4 rounded-xl flex items-start gap-3">
              <ChevronRight className="w-5 h-5 text-[#00E676] shrink-0 mt-0.5" />
              <span>Processing and delivering customized real estate asset risk profiles and data feeds.</span>
            </li>
            <li className="bg-black border border-gray-800 p-4 rounded-xl flex items-start gap-3">
              <ChevronRight className="w-5 h-5 text-[#00E676] shrink-0 mt-0.5" />
              <span>Monitoring and protecting the Platform’s digital perimeter against brute-force attacks or automated data scraping.</span>
            </li>
            <li className="bg-black border border-gray-800 p-4 rounded-xl flex items-start gap-3">
              <ChevronRight className="w-5 h-5 text-[#00E676] shrink-0 mt-0.5" />
              <span>Complying with statutory legal and regulatory obligations.</span>
            </li>
          </ul>
        </PolicySection>

        {}
        <PolicySection title='3. Confidentiality of the "Audit Trace"' icon={EyeOff} delay={600}>
          <div className="space-y-6">
            <div className="pl-4 border-l-2 border-[#00E676]">
              <h3 className="text-white font-semibold mb-2">3.1 Zero-Leak Commitment</h3>
              <p>We recognize that the specific assets, corridors, and developers you audit represent sensitive, highly confidential investment strategies. Meridian enforces a strict zero-leak protocol.</p>
            </div>
            <div className="pl-4 border-l-2 border-gray-800">
              <h3 className="text-white font-semibold mb-2">3.2 No Commercialization</h3>
              <p>Your search history, project audit parameters, and portfolio risk queries are encrypted at rest and in transit. This operational data is never sold, shared, rented, or distributed to third-party brokers, real estate developers, property marketing networks, or external analytics firms.</p>
            </div>
          </div>
        </PolicySection>

        <PolicySection title="4. Statutory User Rights under DPDPA 2023" icon={Scale} delay={700}>
          <p className="mb-4">As a user in India, you are entitled to the following statutory data rights, which can be exercised by contacting our Data Grievance Officer:</p>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <CustomBullet />
              <div>
                <strong className="text-white block mb-1">Right to Access & Summary:</strong>
                <span className="text-gray-400">You have the right to request a summary of the personal/corporate data currently being processed by the Platform.</span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <CustomBullet />
              <div>
                <strong className="text-white block mb-1">Right to Correction & Erasure:</strong>
                <span className="text-gray-400">You have the right to correct inaccurate profile data or request the permanent deletion (purging) of your historical search and profile logs upon the closure of your account.</span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <CustomBullet />
              <div>
                <strong className="text-white block mb-1">Right to Withdraw Consent:</strong>
                <span className="text-gray-400">You may withdraw your consent for data processing at any time. A withdrawal of consent will result in the immediate termination of active platform access where processing is mandatory to serve the data streams.</span>
              </div>
            </li>
          </ul>
        </PolicySection>

        {}
        <PolicySection title="5. Security Architecture" icon={Lock} delay={800}>
          <p>
            We implement enterprise-grade security measures to safeguard your account data, including <strong className="text-white">TLS/SSL encryption</strong> for data in transit, <strong className="text-white">AES-256 encryption</strong> for data at rest, role-based access controls for internal systems, and active security firewalls.
          </p>
        </PolicySection>

        <PolicySection title="6. Grievance Redressal Mechanism" icon={UserCheck} delay={900}>
          <p className="mb-6">
            In compliance with the Digital Personal Data Protection Act (DPDPA), 2023, any grievances, complaints, or requests regarding data processing must be directed to our designated Grievance Officer:
          </p>
          
          <div className="bg-[#121212] border border-gray-800 rounded-xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#00E676]/5 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none" />
            
            <ul className="space-y-4 relative z-10">
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-black border border-gray-800 flex items-center justify-center shrink-0">
                  <UserCheck className="w-5 h-5 text-gray-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Name</p>
                  <p className="text-white font-medium text-lg">SAHIL KAUSHIK</p>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-black border border-gray-800 flex items-center justify-center shrink-0">
                  <Shield className="w-5 h-5 text-gray-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Designation</p>
                  <p className="text-gray-300">Data Grievance Officer, Meridian Data Syndicates</p>
                </div>
              </li>
            </ul>
          </div>
        </PolicySection>
        
      </div>
    </div>
  );
}