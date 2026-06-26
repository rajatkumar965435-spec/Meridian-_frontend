"use client";
import React from "react";

import { useState } from "react";

export default function Contact() {
  
  const [email, setEmail] = useState('');
  const [consentChecked, setConsentChecked] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  
  return (
    <div>
     
      <section className="py-24 bg-black">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-900/30 border border-gray-800 rounded-lg p-8 md:p-12">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-light text-white mb-4">Request a Confidential Audit</h2>
              <p className="text-gray-400">Fill in the details below and we'll get back to you within 24-48 hours.</p>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                <input
                  type="text"
                  className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Corporate Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Company Name</label>
                <input
                  type="text"
                  className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors"
                  placeholder="Your organization"
                />
              </div>

              <div className="flex items-start gap-3 pt-4">
                <input
                  type="checkbox"
                  checked={consentChecked}
                  onChange={(e) => setConsentChecked(e.target.checked)}
                  className="mt-1 w-4 h-4 bg-black border-gray-600 rounded accent-gold-500"
                />
                <label className="text-sm text-gray-400">
                  I certify that I am an institutional or sophisticated allocator, and I explicitly agree to the{' '}
                  <button
                    type="button"
                    onClick={() => setShowTerms(true)}
                    className="text-gold-500 hover:text-gold-400 underline"
                  >
                    Terms of Use
                  </button>{' '}
                  and{' '}
                  <button
                    type="button"
                    onClick={() => setShowPrivacy(true)}
                    className="text-gold-500 hover:text-gold-400 underline"
                  >
                    Privacy Policy
                  </button>
                  .
                </label>
              </div>

              <button
                type="submit"
                disabled={!consentChecked || !email}
                className="w-full bg-gold-500 hover:bg-gold-600 disabled:bg-gray-700 disabled:text-gray-500 text-black font-medium py-4 rounded-lg transition-all duration-300"
              >
                Submit Audit Request
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Privacy Policy Modal */}
      {showPrivacy && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 border border-gray-800 rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto p-8">
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-2xl font-light text-white">Privacy Policy</h2>
              <button
                onClick={() => setShowPrivacy(false)}
                className="text-gray-500 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="text-gray-300 text-sm space-y-4">
              <p className="text-gold-500 font-medium">Effective Date: MAY 2026</p>
              <p>Meridian ("we", "us", or "our") is committed to protecting the corporate privacy and operational security of institutional allocators and users.</p>
              <h3 className="text-white font-medium mt-4">1. Scope of Data Collection</h3>
              <p>To maintain platform security, we collect: Account & Corporate Onboarding Identity, Audit Telemetry & Usage Logs, and Technical Infrastructure Logs.</p>
              <h3 className="text-white font-medium mt-4">2. Confidentiality of the "Audit Trace"</h3>
              <p><strong>Zero-Leak Commitment:</strong> Your search history and project audit parameters are never sold, shared, or distributed to third parties.</p>
              <h3 className="text-white font-medium mt-4">3. Contact</h3>
              <p>Data Grievance Officer: SAHIL KAUSHIK</p>
            </div>
          </div>
        </div>
      )}

      {/* Terms of Use Modal */}
      {showTerms && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 border border-gray-800 rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto p-8">
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-2xl font-light text-white">Terms of Use</h2>
              <button
                onClick={() => setShowTerms(false)}
                className="text-gray-500 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="text-gray-300 text-sm space-y-4">
              <p className="text-gold-500 font-medium">Effective Date: MAY 2026</p>
              <h3 className="text-white font-medium mt-4">1. Independent Non-Advisory Disclaimer</h3>
              <p>Meridian is not a real estate brokerage, property agent, or transaction intermediary.</p>
              <h3 className="text-white font-medium mt-4">2. Sophisticated User Warranty</h3>
              <p>By accessing the Platform, you warrant that you are an institutional investor or sophisticated allocator.</p>
              <h3 className="text-white font-medium mt-4">3. Limitation of Liability</h3>
              <p>Liability is capped at fees paid during the preceding 12-month period.</p>
              <h3 className="text-white font-medium mt-4">4. Governing Law</h3>
              <p>Governed by laws of India. Jurisdiction: Gurugram / New Delhi.</p>
            </div>
          </div>
        </div>
      )}
      
    </div>
  );
}

 