import React, { useState, useRef, useCallback } from 'react';
import {
  X, ArrowRight, ChevronDown, Calendar, Clock, User, Mail,
  Phone as PhoneIcon, Check, Info, Loader2
} from 'lucide-react';
import { sendAppointmentEmail } from '../lib/api';
import { services, bookingTestsList } from '../mock';
import {
  getTodayDateString,
  validateAppointmentDate,
  getAvailableTimeSlots,
  validateAppointmentTime,
  isTimeSlotPast,
} from '../lib/appointmentSchedule';

// Auto-timing per test
const testTimings = {
  // #1 THYROID SCAN
  'THYROID SCAN': '2 Hrs',
  'Thyroid Scan': '2 Hrs',

  // #2 RADIO-IODINE ABLATION 08 mCi
  'RADIO-IODINE ABLATION 08 mCi': '1 day',
  'RADIO-IODINE ABLATION 08 mci': '1 day',

  // #3 RADIO-IODINE ABLATION 10 mCi
  'RADIO-IODINE ABLATION 10 mCi': '1 day',
  'RADIO-IODINE ABLATION 10 mci': '1 day',

  // #4 RADIO-IODINE ABLATION 12 mCi
  'RADIO-IODINE ABLATION 12 mCi': '1 day',
  'RADIO-IODINE ABLATION 12 mci': '1 day',
  'RADIO-IODINE ABLATION 15 mci': '1 day',

  // #5 RADIO-IODINE ABLATION 100 mCi
  'RADIO-IODINE ABLATION 100 mCi': '2 days',
  'RADIO-IODINE ABLATION 100 mci': '2 days',

  // #6 THALLIUM SCAN
  'THALLIUM SCAN': '4–5 Hrs',
  'Thallium Scan': '4–5 Hrs',

  // #7 CAPTOPRIL RENAL SCAN
  'CAPTOPRIL RENAL SCAN': '3 Hrs',
  'Captopril Renal Scan': '3 Hrs',

  // #9 baseline
  'baseline': '2–3 Hrs',
  'BASELINE RENAL SCAN': '2–3 Hrs',
  'CAPTOPRIL RENAL SCAN and baseline': '3 Hrs',

  // #10 DTPA RENAL SCAN
  'DTPA RENAL SCAN': '3 Hrs',
  'DTPA Renal Scan': '3 Hrs',
  'DTPA / EC (MAG-3) RENOGRAM SCAN': '3 Hrs',

  // #11 EC RENAL SCAN
  'EC RENAL SCAN': '3 Hrs',
  'EC Renal Scan': '3 Hrs',

  // #12 DMSA RENAL
  'DMSA RENAL': '3 Hrs',
  'DMSA Renal Scan': '3 Hrs',
  'DMSA RENAL SCAN (CORTICAL FUNCTION)': '3 Hrs',

  // #13 VUR STUDY / MCU
  'VUR STUDY / MCU': '2 Hrs',

  // #14 BONE SCAN
  'BONE SCAN': '5–6 Hrs',
  'Bone Scan': '5–6 Hrs',

  // #15 LUNG PERFUSION SCAN
  'LUNG PERFUSION SCAN': '2 Hrs',

  // #16 LUNG VENTILATION SCAN
  'LUNG VENTILATION SCAN': '2 Hrs',

  // #17 LIVER COLLOID SCAN
  'LIVER COLLOID SCAN': '1 Hr',
  'Colloid Liver Scan': '1 Hr',
  'COLLOID LIVER SCAN': '1 Hr',

  // #18 HEPATOBILIARY SCAN (HIDA)
  'HEPATOBILIARY SCAN (HIDA)': '2 days',
  'HIDA Scan': '2 days',

  // #19 MECKEL'S SCAN
  "MECKEL'S SCAN": '2 Hrs',
  'Meckels Scan': '2 Hrs',

  // #20 GI BLEED SCAN / RBC SCAN
  'GI BLEED SCAN / RBC SCAN': '5–6 Hrs',
  'GI Bleed Scan': '5–6 Hrs',

  // #21 MIBG(conditions apply)
  'MIBG (conditions apply)': '5–6 days',
  'MIBG(conditions apply)': '5–6 days',
  'MIBG SCAN': '5–6 days',

  // #22 BRAIN SPECT
  'BRAIN SPECT': '5–6 days',
  'BRAIN SPECT (EPILEPSY / ALZEIMERS)': '5–6 days',

  // #23 GASTRIC EMPTYING
  'GASTRIC EMPTYING': '1–2 days',
  'Gastric Emptying Scan': '1–2 days',

  // #24 G.E. REFLUX / MILK SCAN
  'G.E. REFLUX / MILK SCAN': '4–5 Hrs',
  'MILK SCAN (GE REFLUX)': '4–5 Hrs',
  'Milk Scan (GE Reflux)': '4–5 Hrs',

  // #25 TESTICULAR SCAN FOR TORSION
  'TESTICULAR SCAN FOR TORSION': '3–4 Hrs',

  // #26 MUGA
  'MUGA': '3–4 Hrs',
  'MUGA SCAN': '3–4 Hrs',
  'MUGA Scan': '3–4 Hrs',

  // #27 PARATHYROID SCAN
  'PARATHYROID SCAN': '4–5 Hrs',
  'Parathyroid Scan': '4–5 Hrs',

  // #28 IODINE SCAN
  'IODINE SCAN': '2 days',
  'Iodine Scan': '2 days',

  // #29 PHARMACOLOGICAL STRESS THALLIUM
  'PHARMACOLOGICAL STRESS THALLIUM': '4–5 Hrs',

  // #30 LYMPHOSCINTIGRAPHY
  'LYMPHOSCINTIGRAPHY': '5 Hrs',
  'Lymphoscintigraphy': '5 Hrs',

  // #31 DACRYOSCINTIGRAPHY
  'DACRYOSCINTIGRAPHY': '4 Hrs',
  'Dacryoscintigraphy': '4 Hrs',

  // #32 Colonic Transit Time
  'Colonic Transit Time': '5–6 days',
  'COLONIC TRANSIT TIME': '5–6 days',

  // #33 FDG Whole Body Pet
  'FDG Whole Body Pet': '3–4 Hrs',
  'FDG Whole Body PET': '3–4 Hrs',
  'PET-CT IMAGING (FDG)': '3–4 Hrs',
  'PET-CT Imaging Procedure (FDG)': '3–4 Hrs',
  'F-18 FDG PET CT Scan': '3–4 Hrs',

  // #34 Cardiac Pet
  'Cardiac Pet': '6–7 Hrs',
  'Cardiac PET': '6–7 Hrs',
  'Cardiac PET Scan': '6–7 Hrs',

  // #35 Neurology Brain Pet
  'Neurology Brain Pet': '3–4 Hrs',
  'Neurology Brain PET': '3–4 Hrs',

  // #36 GA 68 Dota Scan (By Appointment)
  'GA 68 Dota Scan (By Appointment)': 'By Appointment (3 Hrs)',
  'Ga68 DOTA PET CT Scan': 'By Appointment (3 Hrs)',
  'Gallium-68 OCTREOTIDE /DOTA/SOMATOSTATIN Scan': 'By Appointment (3 Hrs)',

  // #37 GA 68 PSMA Scan
  'GA 68 PSMA Scan': 'By Appointment (3 Hrs)',
  'Ga68 PSMA PET CT Scan': 'By Appointment (3 Hrs)',
  'Gallium-68 PSMA Scan': 'By Appointment (3 Hrs)',

  // #38 Anesthesiologist
  'Anesthesiologist': 'By Appointment',

  // #39 fapi
  'fapi': '3 Hrs',
  'FAPI': '3 Hrs',
  'FAPI PET Scan': '3 Hrs',
  'FAPI PET CT Scan': '3 Hrs',

  // #40 FLUORODOPA
  'FLUORODOPA': '4–5 Hrs',
  'F-18 FDOPA PET CT Scan': '4–5 Hrs',

  // #41 PENTIXAFOR PET SCAN
  'PENTIXAFOR PET SCAN': '2–3 Hrs',
  'Pentixafor PET Scan': '2–3 Hrs',

  // #42 TRIVEHEXIN
  'TRIVEHEXIN': '2–3 Hrs',
  'Trivehexin': '2–3 Hrs',
  'Trivehexin PET CT Scan': '2–3 Hrs',

  // #43 EXENDIN
  'EXENDIN': '2–3 Hrs',
  'Exendin': '2–3 Hrs',
  'Exendine PET CT Scan': '2–3 Hrs',
  'Exendin PET CT Scan': '2–3 Hrs',
  'Fusion- PET MRI': '2–3 Hrs',
  'Fusion PET MRI': '2–3 Hrs',
};

// Robust timing lookup helper
const getTestTiming = (testName) => {
  if (!testName) return '';
  if (testTimings[testName]) return testTimings[testName];
  
  const upper = testName.toUpperCase().trim();
  for (const [key, val] of Object.entries(testTimings)) {
    if (key.toUpperCase().trim() === upper) return val;
  }

  if (upper.includes('THYROID')) return '2 Hrs';
  if (upper.includes('ABLATION 100')) return '2 days';
  if (upper.includes('ABLATION')) return '1 day';
  if (upper.includes('THALLIUM')) return '4–5 Hrs';
  if (upper.includes('BONE')) return '5–6 Hrs';
  if (upper.includes('CAPTOPRIL')) return '3 Hrs';
  if (upper.includes('DTPA') || upper.includes('DMSA') || upper.includes('EC RENAL') || upper.includes('RENOGRAM')) return '3 Hrs';
  if (upper.includes('CARDIAC PET')) return '6–7 Hrs';
  if (upper.includes('BRAIN PET') || upper.includes('FDG') || upper.includes('WHOLE BODY PET')) return '3–4 Hrs';
  if (upper.includes('DOTA') || upper.includes('PSMA')) return 'By Appointment (3 Hrs)';
  if (upper.includes('ANESTHESIOLOGIST')) return 'By Appointment';
  if (upper.includes('SPECT') || upper.includes('COLONIC') || upper.includes('MIBG')) return '5–6 days';
  if (upper.includes('GASTRIC') || upper.includes('HIDA') || upper.includes('IODINE')) return '1–2 days';
  if (upper.includes('MUGA') || upper.includes('TORSION')) return '3–4 Hrs';
  if (upper.includes('LUNG') || upper.includes('MECKEL') || upper.includes('MCU') || upper.includes('VUR')) return '2 Hrs';
  if (upper.includes('LIVER')) return '1 Hr';
  if (upper.includes('PARATHYROID') || upper.includes('MILK') || upper.includes('REFLUX') || upper.includes('FLUORODOPA')) return '4–5 Hrs';
  if (upper.includes('PET') || upper.includes('FAPI') || upper.includes('EXENDIN') || upper.includes('TRIVEH')) return '2–3 Hrs';

  return '2–3 Hrs';
};

// Preparation instructions
const testInstructions = {
  'PET-CT Imaging Procedure (FDG)': [
    'Compulsory 6 hrs fasting (No tea, coffee). No IV fluid after midnight for hospital patients — only plain water allowed.',
    'Bring all previous reports: Previous PET Report & CD, MRI, CT, USG, Blood, Biopsy, Chemo, Radiation card, Operation details etc.',
    'Sugar level should be below 200 mg/dL.',
    'Please come between 7:00 AM to 9:00 AM.',
    'Referring doctor’s note is compulsory.',
    'Se. Creatinine Blood Test is compulsory.',
    'Patient should be accompanied by one relative only.',
    'Patient should not wear any Jewellery or Ornaments.',
  ],
  'Thallium Scan': [
    'Fast for 4–6 hours before the test.',
    'Avoid caffeine, tobacco, and alcohol for 24 hours prior.',
    'Inform us of any heart medications you are currently taking.',
    'Wear comfortable clothing suitable for a treadmill stress test.',
    'Bring your referral letter and previous cardiac reports.',
  ],
  'Bone Scan': [
    'No special fasting required unless instructed otherwise.',
    'Drink plenty of water before and after the scan to flush the tracer.',
    'Remove all jewelry and metal accessories before the scan.',
    'The scan takes approximately 3–4 hours — plan your day accordingly.',
    'Inform us if you are pregnant or breastfeeding.',
  ],
  'DTPA Renal Scan': [
    'Drink 2–3 glasses of water 30 minutes before the scan.',
    'Empty your bladder just before the test begins.',
    'Continue taking your regular medications unless advised otherwise.',
    'Bring your referral letter and previous kidney function reports.',
    'Inform us about any known allergies.',
  ],
  'Thyroid Scan': [
    'Stop thyroid medications 4–6 weeks before the scan if instructed.',
    'Avoid iodine-rich foods (seafood, iodized salt) for 2 weeks prior.',
    'Fasting is not required for this scan.',
    'Bring all previous thyroid reports and blood test results.',
    'Inform us if you have had any contrast CT scans recently.',
  ],
  'Captopril Renal Scan': [
    'Take the Captopril tablet as directed 1 hour before the scan.',
    'Drink 2–3 glasses of water before arriving.',
    'Stop ACE inhibitor medications 5 days before if instructed.',
    'Bring a list of all current blood pressure medications.',
    'Monitor your blood pressure on the day of the scan.',
  ],
  'Colloid Liver Scan': [
    'No fasting required for this scan.',
    'Inform us of any recent abdominal surgeries or procedures.',
    'Bring all previous liver ultrasound or CT reports.',
    'Remove metal objects and jewelry before the scan.',
    'The scan typically takes 30–60 minutes.',
  ],
  'Milk Scan (GE Reflux)': [
    'The patient (usually a child) should fast for 4 hours before.',
    'A parent or guardian must accompany the patient.',
    'Bring the feeding bottle with formula or breast milk.',
    'Wear comfortable and loose-fitting clothing.',
    'Inform us about any gastrointestinal symptoms or medications.',
  ],
  'MUGA Scan': [
    'No special fasting required unless advised by your doctor.',
    'Inform us of all current heart medications.',
    'Bring previous ECG and echocardiography reports.',
    'The scan involves two phases and may take 2–3 hours.',
    'Avoid strenuous activity on the day of the scan.',
  ],
};

const testInstructionsMr = {
  'PET-CT Imaging Procedure (FDG)': [
    '६ तास उपवास अनिवार्य (चहा-कॉफी घ्यायचा नाही), रुग्णालयातील रुग्णांसाठी मध्यरात्री नंतर IV fluid बंद असावा, फक्त साधे पाणी पिण्याची परवानगी आहे.',
    'आपले सर्व मागील रिपोर्ट (मागील पेटसिटी रिपोर्ट आणि सीडी, एमआरआय स्कॅन, सीटी स्कॅन, सोनोग्राफी, रक्त तपासण्या, बायोप्सी (हिस्टोपॅथोलॉजी), केमो व रेडिएशन कार्ड, ऑपरेशन डिस्चार्ज कार्ड, इत्यादी) सोबत आणा.',
    'शुगर लेवल २०० च्या खाली असावी.',
    'कृपया सकाळी ७ ते ९ च्या दरम्यान या.',
    'डॉक्टरांची प्रिस्क्रिप्शन (चिठ्ठी) अनिवार्य आहे.',
    'पेशंट सोबत फक्त एक नातेवाईक असावा.',
  ],
  'Thallium Scan': [
    'चाचणीच्या ४–६ तास आधी उपवास करा.',
    'आधी २४ तास कॅफीन, तंबाखू आणि दारू टाळा.',
    'तुम्ही सध्या घेत असलेल्या हृदय औषधांबद्दल आम्हाला सांगा.',
    'ट्रेडमिल स्ट्रेस टेस्टसाठी योग्य आरामदायक कपडे घाला.',
    'रेफरल पत्र आणि मागील हृदय अहवाल आणा.',
  ],
  'Bone Scan': [
    'विशेष उपवासाची आवश्यकता नाही जोपर्यंत सांगितले जात नाही.',
    'स्कॅनपूर्वी आणि नंतर भरपूर पाणी प्या.',
    'स्कॅनपूर्वी सर्व दागिने आणि धातूचे सामान काढा.',
    'स्कॅनला साधारण ३–४ तास लागतात — त्यानुसार नियोजन करा.',
    'गर्भवती किंवा स्तनपान करणाऱ्या असल्यास आम्हाला सांगा.',
  ],
  'DTPA Renal Scan': [
    'स्कॅनच्या ३० मिनिटे आधी २–३ ग्लास पाणी प्या.',
    'चाचणी सुरू होण्यापूर्वी लघवी करा.',
    'अन्यथा सल्ला दिला नसल्यास नियमित औषधे घेत राहा.',
    'रेफरल पत्र आणि मागील मूत्रपिंड कार्य अहवाल आणा.',
    'कोणत्याही ज्ञात ऍलर्जींबद्दल आम्हाला सांगा.',
  ],
  'Thyroid Scan': [
    'सांगितले असल्यास स्कॅनच्या ४–६ आठवडे आधी थायरॉइड औषधे थांबवा.',
    '२ आठवडे आधी आयोडीनयुक्त अन्न (सीफूड, आयोडीनयुक्त मीठ) टाळा.',
    'या स्कॅनसाठी उपवासाची आवश्यकता नाही.',
    'सर्व मागील थायरॉइड अहवाल आणि रक्त तपासणी निकाल आणा.',
    'अलीकडे कॉन्ट्रास्ट CT स्कॅन केला असल्यास आम्हाला सांगा.',
  ],
  'Captopril Renal Scan': [
    'सांगितल्याप्रमाणे स्कॅनच्या १ तास आधी Captopril गोळी घ्या.',
    'येण्यापूर्वी २–३ ग्लास पाणी प्या.',
    'सांगितले असल्यास ५ दिवस आधी ACE इनहिबिटर औषधे थांबवा.',
    'सर्व सध्याच्या रक्तदाब औषधांची यादी आणा.',
    'स्कॅनच्या दिवशी रक्तदाब तपासा.',
  ],
  'Colloid Liver Scan': [
    'या स्कॅनसाठी उपवासाची आवश्यकता नाही.',
    'कोणत्याही अलीकडील ओटीपोटाच्या शस्त्रक्रियांबद्दल आम्हाला सांगा.',
    'सर्व मागील यकृत अल्ट्रासाऊंड किंवा CT अहवाल आणा.',
    'स्कॅनपूर्वी धातूचे सामान आणि दागिने काढा.',
    'स्कॅन साधारण ३०–६० मिनिटे चालतो.',
  ],
  'Milk Scan (GE Reflux)': [
    'रुग्ण (सहसा मूल) स्कॅनच्या ४ तास आधी उपवास करावा.',
    'पालक किंवा पालकाने रुग्णासोबत असणे आवश्यक आहे.',
    'फॉर्म्युला किंवा आईचे दूध असलेली फीडिंग बाटली आणा.',
    'आरामदायक आणि सैल कपडे घाला.',
    'कोणत्याही पोटाच्या लक्षणांबद्दल किंवा औषधांबद्दल आम्हाला सांगा.',
  ],
  'MUGA Scan': [
    'डॉक्टरांनी सांगितल्याशिवाय विशेष उपवासाची आवश्यकता नाही.',
    'सर्व सध्याच्या हृदय औषधांबद्दल आम्हाला सांगा.',
    'मागील ECG आणि इकोकार्डियोग्राफी अहवाल आणा.',
    'स्कॅनचे दोन टप्पे असतात आणि त्याला २–३ तास लागू शकतात.',
    'स्कॅनच्या दिवशी कठोर व्यायाम टाळा.',
  ],
};

const getInstructionsForTest = (testName, language = 'en') => {
  if (!testName) return null;
  const dict = language === 'mr' ? testInstructionsMr : testInstructions;
  if (dict[testName]) return dict[testName];
  
  const upper = testName.toUpperCase().trim();
  for (const [k, v] of Object.entries(dict)) {
    if (k.toUpperCase().trim() === upper) return v;
  }
  
  for (const [k, v] of Object.entries(dict)) {
    const kUpper = k.toUpperCase();
    if (upper.includes('THYROID') && kUpper.includes('THYROID')) return v;
    if (upper.includes('THALLIUM') && kUpper.includes('THALLIUM')) return v;
    if (upper.includes('BONE') && kUpper.includes('BONE')) return v;
    if (upper.includes('DTPA') && kUpper.includes('DTPA')) return v;
    if (upper.includes('CAPTOPRIL') && kUpper.includes('CAPTOPRIL')) return v;
    if (upper.includes('COLLOID') && kUpper.includes('COLLOID')) return v;
    if ((upper.includes('MILK') || upper.includes('REFLUX')) && (kUpper.includes('MILK') || kUpper.includes('REFLUX'))) return v;
    if (upper.includes('MUGA') && kUpper.includes('MUGA')) return v;
    if ((upper.includes('FDG') || upper.includes('PET')) && kUpper.includes('FDG')) return v;
  }
  return null;
};

export default function BookingModal({ isOpen, onClose }) {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', date: '', time: '', preferredTime: '', Tests: '', message: '', agree: false,
  });
  const [dateError, setDateError] = useState('');
  const [timeError, setTimeError] = useState('');
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });
  const [done, setDone] = useState(false);
  const [showPolicy, setShowPolicy] = useState(false);
  const [scrolledToBottom, setScrolledToBottom] = useState(false);
  const [innerAgree, setInnerAgree] = useState(false);
  const [lang, setLang] = useState('en');
  const scrollRef = useRef(null);

  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 10) {
      setScrolledToBottom(true);
    }
  }, []);

  const handleCheckboxClick = (e) => {
    e.preventDefault();
    if (form.agree) {
      setForm((f) => ({ ...f, agree: false }));
      setShowPolicy(false);
      setScrolledToBottom(false);
      setInnerAgree(false);
    } else {
      setShowPolicy(true);
    }
  };

  const handlePolicySubmit = () => {
    if (!innerAgree) return;
    setForm((f) => ({ ...f, agree: true }));
    setShowPolicy(false);
  };

  const morningOnlyTests = ['PET-CT IMAGING (FDG)', 'PET-CT Imaging Procedure (FDG)'];
  const isMorningOnlyTest = morningOnlyTests.includes(form.Tests);
  const availableTimeSlots = getAvailableTimeSlots(form.date, isMorningOnlyTest);

  const submit = async (e) => {
    e.preventDefault();
    const dErr = validateAppointmentDate(form.date);
    const tErr = validateAppointmentTime(form.date, form.preferredTime, isMorningOnlyTest);
    setDateError(dErr);
    setTimeError(tErr);
    if (dErr || tErr) {
      return;
    }

    setLoading(true);
    setStatusMsg({ type: '', text: '' });

    try {
      const result = await sendAppointmentEmail({
        name: form.name,
        email: form.email,
        phone: form.phone,
        date: form.date,
        time: form.preferredTime || form.time,
        preferredTime: form.preferredTime,
        scanDuration: form.time,
        tests: form.Tests,
        message: form.message,
      });

      if (result.success) {
        setDone(true);
        setStatusMsg({ type: 'success', text: 'Appointment booked! Confirmation email sent.' });
        setTimeout(() => {
          setDone(false);
          onClose();
        }, 2500);
      } else {
        setStatusMsg({ type: 'error', text: result.error || 'Failed to submit appointment.' });
      }
    } catch (err) {
      console.error('Booking error:', err);
      setStatusMsg({ type: 'error', text: 'Server connection error. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center p-4 pt-20 sm:pt-24 md:pt-28 pb-6 bg-navy/60 backdrop-blur-sm overflow-y-auto">
      {/* Click outside to close */}
      <div className="fixed inset-0" onClick={onClose}></div>
      
      <div className="relative w-full max-w-[520px] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[calc(100vh-6.5rem)] sm:max-h-[calc(100vh-8rem)] z-10">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white z-10 shrink-0">
          <div>
            <h2 className="font-display font-extrabold text-navy text-lg sm:text-xl">
              Book Appointment
            </h2>
            <p className="text-navy/60 text-[11px] sm:text-xs mt-0.5">
              Fill out the form and we'll confirm your visit soon.
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-100 transition-colors text-slate-400 hover:text-navy"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Content */}
        <div className="overflow-y-auto">
          <div className="p-5">
            <form onSubmit={submit} className="flex flex-col">
              {/* Row 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                <div className="relative">
                  <User className="w-3.5 h-3.5 absolute left-4 top-1/2 -translate-y-1/2 text-navy/40" />
                  <input
                    required value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Full Name *"
                    className="w-full bg-[#f3f1fb] rounded-full pl-9 pr-3 py-2.5 outline-none text-xs focus:ring-2 focus:ring-[#3b7a24]/40"
                  />
                </div>
                <div className="relative">
                  <Mail className="w-3.5 h-3.5 absolute left-4 top-1/2 -translate-y-1/2 text-navy/40" />
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Email Address *"
                    className="w-full bg-[#f3f1fb] rounded-full pl-9 pr-3 py-2.5 outline-none text-xs focus:ring-2 focus:ring-[#3b7a24]/40"
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                <div className="relative">
                  <PhoneIcon className="w-3.5 h-3.5 absolute left-4 top-1/2 -translate-y-1/2 text-navy/40" />
                  <input
                    required value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="Phone *"
                    className="w-full bg-[#f3f1fb] rounded-full pl-9 pr-3 py-2.5 outline-none text-xs focus:ring-2 focus:ring-[#3b7a24]/40"
                  />
                </div>
                <div className="relative">
                  <select
                    required value={form.Tests}
                    onChange={(e) => {
                      const selectedTest = e.target.value;
                      const resetMorningTime =
                        morningOnlyTests.includes(selectedTest) &&
                        form.preferredTime &&
                        !['07:00 AM', '07:30 AM', '08:00 AM', '08:30 AM', '09:00 AM', '09:30 AM', '10:00 AM'].includes(form.preferredTime);
                      setForm({
                        ...form,
                        Tests: selectedTest,
                        time: getTestTiming(selectedTest),
                        preferredTime: resetMorningTime ? '' : form.preferredTime,
                      });
                    }}
                    className="appearance-none w-full bg-[#f3f1fb] rounded-full px-4 py-2.5 outline-none text-xs focus:ring-2 focus:ring-[#3b7a24]/40"
                  >
                    <option value="">Tests *</option>
                    {bookingTestsList.map((testName) => (
                      <option key={testName} value={testName}>
                        {testName}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 absolute right-4 top-1/2 -translate-y-1/2 text-navy/40 pointer-events-none" />
                </div>
              </div>

              {/* Row 3 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                <div>
                  <div className="relative">
                    <Calendar className="w-3.5 h-3.5 absolute left-4 top-1/2 -translate-y-1/2 text-navy/40 pointer-events-none" />
                    <input
                      required
                      type="date"
                      min={getTodayDateString()}
                      value={form.date}
                      onChange={(e) => {
                        const val = e.target.value;
                        const err = validateAppointmentDate(val);
                        if (err) {
                          setDateError(err);
                          setForm({ ...form, date: '' });
                          return;
                        }
                        setDateError('');
                        const pastTime = form.preferredTime && isTimeSlotPast(val, form.preferredTime);
                        if (pastTime) {
                          setTimeError('Selected time has already passed today. Please pick an upcoming slot.');
                        } else {
                          setTimeError('');
                        }
                        setForm({
                          ...form,
                          date: val,
                          preferredTime: pastTime ? '' : form.preferredTime,
                        });
                      }}
                      className={`w-full bg-[#f3f1fb] rounded-full pl-9 pr-3 py-2.5 outline-none text-xs ${
                        dateError ? 'border border-red-500 ring-1 ring-red-500/30' : 'focus:ring-2 focus:ring-[#3b7a24]/40'
                      }`}
                    />
                  </div>
                  {dateError && <span className="text-red-500 text-[10.5px] ml-3 mt-1 block font-medium">{dateError}</span>}
                </div>
                <div className="relative">
                  <Clock className="w-3.5 h-3.5 absolute left-4 top-1/2 -translate-y-1/2 text-navy/40" />
                  <input
                    readOnly
                    value={form.time}
                    placeholder={form.Tests ? 'Timing auto-filled' : 'Select a Test first'}
                    className={`w-full bg-[#f3f1fb] rounded-full pl-9 pr-3 py-2.5 outline-none text-xs cursor-default ${
                      form.time ? 'text-navy font-medium' : 'text-navy/40'
                    }`}
                  />
                </div>
              </div>

              {/* Row 4: Preferred Time */}
              <div className="mb-3">
                <div className="relative">
                  <Clock className="w-3.5 h-3.5 absolute left-4 top-1/2 -translate-y-1/2 text-navy/40 pointer-events-none" />
                  <select
                    required
                    value={form.preferredTime}
                    onChange={(e) => {
                      const val = e.target.value;
                      setForm({ ...form, preferredTime: val });
                      setTimeError(validateAppointmentTime(form.date, val, isMorningOnlyTest));
                    }}
                    className={`appearance-none w-full bg-[#f3f1fb] rounded-full pl-9 pr-9 py-2.5 outline-none text-xs ${
                      form.preferredTime ? 'text-navy font-medium' : 'text-navy/50'
                    } ${
                      timeError ? 'border border-red-500 ring-1 ring-red-500/30' : 'focus:ring-2 focus:ring-[#3b7a24]/40'
                    }`}
                  >
                    <option value="">
                      {availableTimeSlots.length === 0
                        ? 'No slots remaining today — choose another date'
                        : isMorningOnlyTest
                          ? 'Preferred Time (7:00 AM – 10:00 AM) *'
                          : 'Preferred Time (7:00 AM – 7:00 PM) *'}
                    </option>
                    {availableTimeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 absolute right-4 top-1/2 -translate-y-1/2 text-navy/40 pointer-events-none" />
                </div>
                {timeError && <span className="text-red-500 text-[10.5px] ml-3 mt-1 block font-medium">{timeError}</span>}
              </div>

              {/* ── Per-test Instructions Panel ── */}
              {form.Tests && getInstructionsForTest(form.Tests, lang) && (
                <div className="mb-3 rounded-lg border border-slate-200 bg-white overflow-hidden">
                  <div className="flex items-center gap-1.5 px-3 py-2 bg-slate-50 border-b border-slate-200">
                    <Info className="w-3 h-3 text-slate-400 shrink-0" />
                    <span className="font-display font-semibold text-slate-500 text-[10px] tracking-wide uppercase">
                      {lang === 'en' ? 'Preparation' : 'तयारी'}
                    </span>
                    <div className="ml-auto flex items-center gap-1 bg-slate-200 rounded-full p-0.5">
                      <button
                        type="button"
                        onClick={() => setLang('en')}
                        className={`px-2 py-0.5 rounded-full text-[9px] font-semibold transition-all ${
                          lang === 'en' ? 'bg-white text-slate-700 shadow-sm' : 'text-slate-400 hover:text-slate-600'
                        }`}
                      >EN</button>
                      <button
                        type="button"
                        onClick={() => setLang('mr')}
                        className={`px-2 py-0.5 rounded-full text-[9px] font-semibold transition-all ${
                          lang === 'mr' ? 'bg-white text-slate-700 shadow-sm' : 'text-slate-400 hover:text-slate-600'
                        }`}
                      >मराठी</button>
                    </div>
                  </div>
                  <ul className="px-3 py-2 space-y-1.5">
                    {getInstructionsForTest(form.Tests, lang).map((step, i) => (
                      <li key={i} className="flex items-start gap-2 text-slate-600 text-[11px] leading-snug">
                        <span className="mt-0.5 w-3.5 h-3.5 rounded-full border border-slate-300 bg-slate-100 text-slate-500 flex items-center justify-center text-[8px] font-semibold shrink-0">
                          {i + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Describe your concern (optional)"
                rows={2}
                className="w-full bg-[#f3f1fb] rounded-xl px-4 py-2.5 outline-none text-xs focus:ring-2 focus:ring-[#3b7a24]/40 mb-4 resize-none"
              />

              {statusMsg.text && (
                <div className={`p-2.5 rounded-xl text-[11px] mb-3 font-medium text-center ${
                  statusMsg.type === 'success' ? 'bg-[#3b7a24]/10 text-[#3b7a24] border border-[#3b7a24]/20' : 'bg-red-50 text-red-600 border border-red-100'
                }`}>
                  {statusMsg.text}
                </div>
              )}

              <div className="flex justify-start">
                <button
                  type="submit"
                  disabled={loading}
                  className="group inline-flex items-center gap-1.5 bg-[#3b7a24] hover:bg-[#2d661b] text-white font-display font-bold pl-3.5 pr-1 py-1.5 rounded-full transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  <span className="text-[11.5px]">
                    {loading ? 'Sending...' : done ? 'Request Sent!' : 'Book Appointment'}
                  </span>
                  <span className="w-6 h-6 rounded-full bg-white text-[#3b7a24] flex items-center justify-center group-hover:rotate-45 transition-transform shrink-0">
                    {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : done ? <Check className="w-3 h-3" /> : <ArrowRight className="w-3 h-3" />}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
