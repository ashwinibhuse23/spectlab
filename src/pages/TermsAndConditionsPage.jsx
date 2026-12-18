import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { Mail, Phone } from 'lucide-react';

const termsSections = [
  {
    number: '1',
    title: 'Acceptance of Terms',
    content:
      'By accessing or using the SPECT LAB Nuclear Medicine Services website, booking an appointment, or availing our diagnostic and therapeutic services, you agree to comply with and be bound by these Terms & Conditions.',
  },
  {
    number: '2',
    title: 'Medical Disclaimer',
    content:
      'All information provided on this website, including scan descriptions, preparation guidelines, and educational materials, is for informational purposes only and does not replace professional medical advice, diagnosis, or treatment from a qualified physician.',
  },
  {
    number: '3',
    title: 'Appointments & Preparation Requirements',
    content:
      'Diagnostic scans such as PET-CT and Nuclear Medicine studies require strict adherence to pre-scan preparation instructions (such as fasting, hydration, blood sugar levels, and medication adjustments). Failure to follow preparation guidelines or arrive on time may require rescheduling your scan.',
  },
  {
    number: '4',
    title: 'Referral & Clinical Documentation',
    content:
      'A valid referring physician’s prescription/note and relevant prior medical records (such as previous PET/CT, MRI, CT, ultrasound, pathology, or blood test reports like Serum Creatinine) may be mandatory prior to performing certain diagnostic procedures.',
  },
  {
    number: '5',
    title: 'Fees, Billing & Cancellations',
    content:
      'Standard test fees displayed on our website are subject to revision and clinical requirements. Certain radiopharmaceuticals are prepared specifically for scheduled appointments; therefore, any cancellation or rescheduling request should be communicated to our center as early as possible.',
  },
  {
    number: '6',
    title: 'Report Delivery & Confidentiality',
    content:
      'Diagnostic scan reports are reviewed by our nuclear medicine physicians and delivered within the communicated timeframe. Reports and patient records are handled confidentially and shared only with the patient, authorized representatives, or the referring clinician.',
  },
  {
    number: '7',
    title: 'Intellectual Property',
    content:
      'All website content, including logos, text, educational publications, newsletters, and visual materials, is the property of Dr. Solav’s SPECT LAB Nuclear Medicine Services and may not be reproduced or distributed without prior written permission.',
  },
  {
    number: '8',
    title: 'Updates & Contact Information',
    content:
      'SPECT LAB reserves the right to modify these Terms & Conditions at any time without prior notice. Continued use of our website constitutes acceptance of the updated terms. For any queries, please contact our team using the details below.',
  },
];

export default function TermsAndConditionsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO
        title="Terms & Conditions | Spect lab Nuclear Medicine Services"
        description="Read the Terms & Conditions for using Dr. Solav's SPECT LAB Nuclear Medicine Services website and booking diagnostic appointments."
        keywords="SPECT LAB terms and conditions, nuclear medicine terms Pune, diagnostic appointment terms"
        canonical="/terms-and-conditions"
      />

      <main className="bg-white pt-24 sm:pt-26 lg:pt-28 pb-16 sm:pb-20">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* ── Page Heading & Paragraph ── */}
          <div className="pb-8 sm:pb-10 border-b border-slate-200">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[#3b7a24] font-display font-bold text-xs uppercase tracking-wider mb-3">
                <span className="w-6 h-px bg-[#3b7a24]" />
                Service Guidelines &amp; Policies
              </div>
              <h1 className="font-display font-extrabold text-[#0e1a6b] text-2xl sm:text-3xl lg:text-4xl leading-tight mb-3">
                Terms &amp; Conditions
              </h1>
              <p className="text-[#0e1a6b]/70 text-sm sm:text-base leading-relaxed">
                Guidelines governing website usage, appointment scheduling, scan preparation, and clinical services at Dr. Solav&apos;s SPECT LAB Nuclear Medicine Services.
              </p>
            </div>
          </div>

          {/* ── Terms Content (Clean Document Flow, No Cards) ── */}
          <div className="divide-y divide-slate-100">
            {termsSections.map(({ number, title, content }) => (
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

          {/* ── Contact & Bottom Action Row ── */}
          <div className="mt-4 pt-8 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-[#0e1a6b] text-base sm:text-lg mb-1.5">
                Need Clarification?
              </h3>
              <div className="flex flex-wrap items-center gap-5 text-sm text-[#0e1a6b]/80">
                <a
                  href="mailto:drsolav1@gmail.com"
                  className="inline-flex items-center gap-2 hover:text-[#3b7a24] transition-colors font-medium"
                >
                  <Mail className="w-4 h-4 text-[#3b7a24]" />
                  drsolav1@gmail.com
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
