"use client"
import React from 'react'
import { Mail } from 'lucide-react'
export default function Myfooter() {
  return (
    <div>
      <div className="bg-black border-t border-gray-900 py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">

            <div className="space-y-4">
              <h3 className="text-white font-bold text-lg tracking-tight">Meridian Data Syndicates</h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                Independent Property Audit & Real Estate Risk Analytics for sophisticated private allocators.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-gray-400 font-bold text-sm uppercase tracking-wider">Secure Contact Portal</h3>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=meridiandatasyndicates@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#00E676]/10 text-[#00E676] border border-[#00E676]/20 px-5 py-3 rounded-lg font-bold hover:bg-[#00E676] hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(0,230,118,0.05)]"
                  >
                    <Mail className="w-4 h-4" />
                    meridiandatasyndicates@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-gray-400 font-bold text-sm uppercase tracking-wider">Consolidated Legal Index</h3>
              <div className="flex flex-col space-y-2 text-sm">
                <button
                  onClick={() => setShowPrivacy(true)}
                  className="text-left text-gray-400 hover:text-[#00E676] transition-colors w-fit"
                >
                  Privacy Policy
                </button>
                <button
                  onClick={() => setShowTerms(true)}
                  className="text-left text-gray-400 hover:text-[#00E676] transition-colors w-fit"
                >
                  Terms of Use
                </button>
              </div>
            </div>

          </div>


        </div>
    </div>
    </div>
  )
}
