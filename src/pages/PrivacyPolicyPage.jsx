import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { Mail, Phone } from 'lucide-react';

const policySections = [
  {
    number: '1',
    title: 'Introduction',
    content:
      'We value your privacy and are committed to protecting your personal and medical data. This Privacy Policy explains how SPECT LAB Nuclear Medicine Services collects, uses, discloses, and safeguards your information when you visit our website, book diagnostic appointments, or use our clinical services.',
  },
  {
    number: '2',
    title: 'Information We Collect',
    content:
      'We may collect personal and health-related information that you voluntarily provide to us when scheduling an appointment or contacting our team, including your full name, email address, phone number, preferred appointment date, selected diagnostic scan, and any clinical notes or referral details you share.',
  },
  {
    number: '3',
    title: 'How We Use Your Information',
    content:
      'We use the information we collect to schedule and confirm your diagnostic scans, coordinate pre-scan preparation instructions, deliver scan reports, communicate with you regarding your care, maintain clinical records, and improve our patient services and website security.',
  },
  {
    number: '4',
    title: 'Data Security & Confidentiality',
    content:
      'We implement appropriate technical, administrative, and organizational safeguards in line with healthcare best practices to protect your personal and medical information from unauthorized access, alteration, disclosure, or destruction.',
  },
  {
    number: '5',
    title: 'Your Rights',
    content:
      'You have the right to access, review, update, or request deletion of your personal information held by us, subject to applicable medical record-keeping regulations. You may also contact us to restrict or clarify how your information is processed.',
  },
  {
    number: '6',
    title: 'Changes to This Policy',
    content:
      'We may update this Privacy Policy from time to time to reflect changes in our clinical practices or legal requirements. Any updates will be posted on this page with an updated effective date.',
  },
  {
    number: '7',
    title: 'Consent to Be Contacted',
    content:
      'By booking an appointment or submitting an inquiry on our website, you consent to being contacted by our team via phone, email, SMS, or WhatsApp regarding your appointment confirmation, scan preparation instructions, test results, and essential health-related communications from SPECT LAB.',
  },
  {
    number: '8',
    title: 'Contact Us',
    content:
      'If you have any questions, concerns, or requests regarding this Privacy Policy or how we handle your data, please reach out to our privacy and patient support team using the contact details below.',
  },
];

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
            {policySections.map(({ number, title, content }) => (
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

          {/* ── Contact & Bottom Action Row (No Card) ── */}
          <div className="mt-4 pt-8 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-[#0e1a6b] text-base sm:text-lg mb-1.5">
                Questions About Your Data?
              </h3>
              <div className="flex flex-wrap items-center gap-5 text-sm text-[#0e1a6b]/80">
                <a
                  href="mailto:privacy@spectlab.in"
                  className="inline-flex items-center gap-2 hover:text-[#3b7a24] transition-colors font-medium"
                >
                  <Mail className="w-4 h-4 text-[#3b7a24]" />
                  privacy@spectlab.in
                </a>
                <a
                  href="tel:+919527070000"
                  className="inline-flex items-center gap-2 hover:text-[#3b7a24] transition-colors font-medium"
                >
                  <Phone className="w-4 h-4 text-[#3b7a24]" />
                  +91-9527070000
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/appointment"
                className="inline-flex items-center justify-center bg-[#3b7a24] hover:bg-[#2f631c] text-white font-display font-bold text-xs sm:text-sm uppercase tracking-wider px-6 py-3 rounded-full transition-colors"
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
