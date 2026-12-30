import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { Mail, Phone, ShieldCheck } from 'lucide-react';
import {
  DATA_PROTECTION_OFFICER,
  PRIVACY_POLICY_SECTIONS,
} from '../data/privacyPolicyData';

export default function PrivacyPolicyPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO
        title="Privacy Policy | Spect lab Nuclear Medicine Services"
        description="Read the Privacy Policy of Dr. Solav's SPECT LAB Nuclear Medicine Services, detailing how we collect, protect, and use patient and website visitor information."
        keywords="SPECT LAB privacy policy, patient data protection, nuclear medicine privacy Pune"
        canonical="/privacy-policy"
      />

      <main className="bg-white pt-24 sm:pt-26 lg:pt-28 pb-16 sm:pb-20">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* ── Page Heading & Paragraph ── */}
          <div className="pb-8 sm:pb-10 border-b border-slate-200">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[#3b7a24] font-display font-bold text-xs uppercase tracking-wider mb-3">
                <span className="w-6 h-px bg-[#3b7a24]" />
                Patient Trust &amp; Data Protection
              </div>
              <h1 className="font-display font-extrabold text-[#0e1a6b] text-2xl sm:text-3xl lg:text-4xl leading-tight mb-3">
                Privacy Policy
              </h1>
              <p className="text-[#0e1a6b]/70 text-sm sm:text-base leading-relaxed">
                How Dr. Solav&apos;s SPECT LAB Nuclear Medicine Services collects, protects, and respects your personal and clinical information.
              </p>
            </div>
          </div>

          {/* ── Policy Content (Clean Document Flow, No Cards) ── */}
          <div className="divide-y divide-slate-100">
            {PRIVACY_POLICY_SECTIONS.map(({ number, title, content }) => (
              <section key={number} className="py-6 sm:py-7">
                <h2 className="font-display font-bold text-[#0e1a6b] text-lg sm:text-xl mb-2.5 flex items-baseline gap-2.5">
                  <span className="text-[#3b7a24] font-extrabold">{number}.</span>
                  <span>{title}</span>
                </h2>
                <p className="text-[#0e1a6b]/75 text-sm sm:text-[15.5px] leading-relaxed pl-0 sm:pl-6">
                  {content}
                </p>
              </section>
            ))}
          </div>

          {/* ── Data Protection Officer & Bottom Action Row ── */}
          <div className="mt-4 pt-8 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-[#0e1a6b] text-base sm:text-lg mb-1 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#3b7a24]" />
                {DATA_PROTECTION_OFFICER.role}: {DATA_PROTECTION_OFFICER.name}
              </h3>
              <div className="flex flex-wrap items-center gap-5 text-sm text-[#0e1a6b]/80 mt-2">
                <a
                  href={`mailto:${DATA_PROTECTION_OFFICER.email}`}
                  className="inline-flex items-center gap-2 hover:text-[#3b7a24] transition-colors font-medium"
                >
                  <Mail className="w-4 h-4 text-[#3b7a24]" />
                  {DATA_PROTECTION_OFFICER.email}
                </a>
                <a
                  href={`mailto:${DATA_PROTECTION_OFFICER.privacyEmail}`}
                  className="inline-flex items-center gap-2 hover:text-[#3b7a24] transition-colors font-medium"
                >
                  <Mail className="w-4 h-4 text-[#3b7a24]" />
                  {DATA_PROTECTION_OFFICER.privacyEmail}
                </a>
                <a
                  href={`tel:${DATA_PROTECTION_OFFICER.phone.replace(/-/g, '')}`}
                  className="inline-flex items-center gap-2 hover:text-[#3b7a24] transition-colors font-medium"
                >
                  <Phone className="w-4 h-4 text-[#3b7a24]" />
                  {DATA_PROTECTION_OFFICER.phone}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/appointment"
                className="inline-flex items-center justify-center bg-[#3b7a24] hover:bg-[#2f631c] text-white font-display font-bold text-xs sm:text-sm uppercase tracking-wider px-6 py-3 rounded-full transition-colors shrink-0"
              >
                Book Appointment
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
