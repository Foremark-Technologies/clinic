import { Doctor, Language, PageId, PatientRight, RateItem, TrilingualText } from '../types';

export const NAV_ITEMS: { id: PageId; label: TrilingualText }[] = [
  { id: 'home', label: { en: 'Home', mr: 'मुख्यपृष्ठ', hi: 'होम' } },
  { id: 'services', label: { en: 'Services', mr: 'सेवा', hi: 'सेवाएँ' } },
  { id: 'doctors', label: { en: 'Doctors', mr: 'डॉक्टर', hi: 'डॉक्टर' } },
  { id: 'rates', label: { en: 'Rates & Charges', mr: 'दर व शुल्क', hi: 'दरें और शुल्क' } },
  { id: 'rights', label: { en: "Patients' Rights", mr: 'रुग्णांचे हक्क', hi: 'रोगी के अधिकार' } },
  { id: 'about', label: { en: 'About', mr: 'आमच्याबद्दल', hi: 'हमारे बारे में' } },
];

export const LANGUAGE_LABELS: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'mr', label: 'मराठी' },
  { code: 'hi', label: 'हिंदी' },
];

export const CLINIC_REGISTRATION = {
  clinicName: 'Carely Health Clinic',
  registrationNumber: 'MH/NGP/2024/08412',
  registry: 'Maharashtra Clinical Establishments Registry',
  validUntil: 'Dec 2028',
  issuedDate: '14 Dec 2024',
  address: '24, Civil Lines, Wardha Road, Nagpur, Maharashtra 440001',
  medicalDirector: 'Dr. Ananya Deshmukh (MMC-2011/04/1842)',
};

export const DOCTORS: Doctor[] = [
  {
    slug: 'sara-khan',
    name: 'Dr. Sara Khan',
    qualification: 'MBBS, MD Cardiology',
    specialty: 'Cardiologist',
    mmcNumber: 'MMC-2014/05/4821',
    photo: '/images/dr-sara-khan.svg',
  },
  {
    slug: 'david-chen',
    name: 'Dr. David Chen',
    qualification: 'MBBS, MD Pediatrics',
    specialty: 'Pediatrician',
    mmcNumber: 'MMC-2016/08/3190',
    photo: '/images/dr-david-chen.svg',
  },
  {
    slug: 'priya-patel',
    name: 'Dr. Priya Patel',
    qualification: 'MBBS, MD Dermatology',
    specialty: 'Dermatologist',
    mmcNumber: 'MMC-2018/02/6104',
    photo: '/images/dr-priya-patel.svg',
  },
];

export const CLAUSE_11_RATES: RateItem[] = [
  {
    code: 'OPD-01',
    category: {
      en: 'Outpatient Consultation',
      mr: 'बाह्यरुग्ण तपासणी',
      hi: 'बाह्यरोगी परामर्श',
    },
    service: {
      en: 'General Consultation (OPD)',
      mr: 'सामान्य तपासणी (OPD)',
      hi: 'सामान्य परामर्श (OPD)',
    },
    feeInr: '₹500',
    notes: { en: '', mr: '', hi: '' },
  },
  {
    code: 'OPD-02',
    category: {
      en: 'Outpatient Consultation',
      mr: 'बाह्यरुग्ण तपासणी',
      hi: 'बाह्यरोगी परामर्श',
    },
    service: {
      en: 'Specialist Consultation',
      mr: 'तज्ज्ञ डॉक्टर तपासणी',
      hi: 'विशेषज्ञ परामर्श',
    },
    feeInr: '₹800',
    notes: { en: '', mr: '', hi: '' },
  },
  {
    code: 'OPD-03',
    category: {
      en: 'Outpatient Consultation',
      mr: 'बाह्यरुग्ण तपासणी',
      hi: 'बाह्यरोगी परामर्श',
    },
    service: {
      en: 'Follow-up Visit',
      mr: 'पुढील तपासणी भेट',
      hi: 'फॉलो-अप भेंट',
    },
    feeInr: '₹300',
    notes: { en: '', mr: '', hi: '' },
  },
  {
    code: 'LAB-01',
    category: {
      en: 'Laboratory Diagnostics',
      mr: 'प्रयोगशाळा निदान',
      hi: 'प्रयोगशाला निदान',
    },
    service: {
      en: 'Complete Blood Count (CBC)',
      mr: 'संपूर्ण रक्त तपासणी (CBC)',
      hi: 'कंप्लीट ब्लड काउंट (CBC)',
    },
    feeInr: '₹350',
    notes: { en: '', mr: '', hi: '' },
  },
  {
    code: 'CARD-01',
    category: {
      en: 'Cardiac Diagnostics',
      mr: 'हृदयरोग निदान',
      hi: 'हृदय निदान',
    },
    service: {
      en: 'ECG & Cardiac Screening',
      mr: 'ईसीजी व हृदय तपासणी',
      hi: 'ईसीजी और हृदय जांच',
    },
    feeInr: '₹600',
    notes: { en: '', mr: '', hi: '' },
  },
  {
    code: 'RAD-01',
    category: {
      en: 'Imaging & Radiology',
      mr: 'इमेजिंग व रेडिओलॉजी',
      hi: 'इमेजिंग और रेडियोलॉजी',
    },
    service: {
      en: 'Digital X-Ray',
      mr: 'डिजिटल एक्स-रे',
      hi: 'डिजिटल एक्स-रे',
    },
    feeInr: '₹450',
    notes: { en: '', mr: '', hi: '' },
  },
  {
    code: 'PREV-01',
    category: {
      en: 'Preventative Care',
      mr: 'प्रतिबंधात्मक काळजी',
      hi: 'निवारक देखभाल',
    },
    service: {
      en: 'Routine Health Checkup Package',
      mr: 'नियमित आरोग्य तपासणी पॅकेज',
      hi: 'नियमित स्वास्थ्य जांच पैकेज',
    },
    feeInr: '₹2,400',
    notes: { en: '', mr: '', hi: '' },
  },
];

export const PATIENTS_RIGHTS_CHARTER: PatientRight[] = [
  {
    number: '01',
    title: {
      en: 'Right to Information',
      mr: 'माहितीचा अधिकार',
      hi: 'सूचना का अधिकार',
    },
    description: {
      en: 'Clear, understandable information about your diagnosis, proposed treatment options, and expected outcomes in your preferred language.',
      mr: 'तुमच्या आजाराचे निदान, उपचार पर्याय आणि अपेक्षित परिणामांची तुमच्या पसंतीच्या भाषेत स्पष्ट माहिती मिळण्याचा अधिकार.',
      hi: 'आपकी पसंदीदा भाषा में निदान, प्रस्तावित उपचार विकल्पों और संभावित परिणामों की स्पष्ट जानकारी पाने का अधिकार।',
    },
  },
  {
    number: '02',
    title: {
      en: 'Right to Records & Reports',
      mr: 'वैद्यकीय नोंदी व अहवालांचा अधिकार',
      hi: 'मेडिकल रिकॉर्ड और रिपोर्ट का अधिकार',
    },
    description: {
      en: 'Prompt access to copies of your clinical case papers, diagnostic reports, and itemized bills within 24 hours of request.',
      mr: 'मागणी केल्यापासून २४ तासांत तुमच्या वैद्यकीय नोंदी, तपासणी अहवाल आणि तपशीलवार बिलाच्या प्रती मिळण्याचा अधिकार.',
      hi: 'अनुरोध के 24 घंटे के भीतर क्लिनिकल केस पेपर, जांच रिपोर्ट और विस्तृत बिल की प्रतियां प्राप्त करने का अधिकार।',
    },
  },
  {
    number: '03',
    title: {
      en: 'Right to Emergency Care',
      mr: 'आपत्कालीन उपचाराचा अधिकार',
      hi: 'आपातकालीन देखभाल का अधिकार',
    },
    description: {
      en: 'Immediate stabilization and first-aid care in life-threatening emergencies without delay for advance payment.',
      mr: 'जीवघेण्या आपत्कालीन परिस्थितीत आगाऊ पैशांची वाट न पाहता तात्काळ प्राथमिक व जीवनरक्षक उपचार मिळण्याचा अधिकार.',
      hi: 'जीवन-संकट की स्थिति में अग्रिम भुगतान की प्रतीक्षा किए बिना तत्काल स्थिरीकरण और प्राथमिक उपचार का अधिकार।',
    },
  },
  {
    number: '04',
    title: {
      en: 'Right to Informed Consent',
      mr: 'सूचित संमतीचा अधिकार',
      hi: 'सूचित सहमति का अधिकार',
    },
    description: {
      en: 'No procedure, diagnostic test, or fee-bearing intervention is carried out without your prior written or verbal informed consent.',
      mr: 'तुमच्या पूर्व लेखी किंवा तोंडी सूचित संमतीशिवाय कोणतीही प्रक्रिया, चाचणी किंवा शुल्क आकारले जाणारे उपचार केले जाणार नाहीत.',
      hi: 'आपकी पूर्व लिखित या मौखिक सूचित सहमति के बिना कोई भी प्रक्रिया, जांच या शुल्क-आधारित उपचार नहीं किया जाएगा।',
    },
  },
  {
    number: '05',
    title: {
      en: 'Right to Confidentiality & Privacy',
      mr: 'गोपनीयता व खाजगीपणाचा अधिकार',
      hi: 'गोपनीयता और निजता का अधिकार',
    },
    description: {
      en: 'Strict privacy during physical examinations and complete confidentiality of your medical history and digital health records.',
      mr: 'शारीरिक तपासणीदरम्यान पूर्ण खाजगीपणा आणि तुमच्या वैद्यकीय इतिहासाची व डिजिटल नोंदींची संपूर्ण गोपनीयता.',
      hi: 'शारीरिक जांच के दौरान पूर्ण निजता तथा आपके मेडिकल इतिहास और डिजिटल रिकॉर्ड की पूर्ण गोपनीयता।',
    },
  },
  {
    number: '06',
    title: {
      en: 'Right to Second Opinion',
      mr: 'दुसऱ्या वैद्यकीय सल्ल्याचा अधिकार',
      hi: 'दूसरी चिकित्सा राय का अधिकार',
    },
    description: {
      en: 'Full freedom to seek an independent second opinion from another qualified practitioner with complete access to your records.',
      mr: 'तुमच्या सर्व वैद्यकीय अहवालांसह इतर पात्र डॉक्टरांकडून स्वतंत्र दुसरा सल्ला घेण्याचे पूर्ण स्वातंत्र्य.',
      hi: 'अपने सभी रिकॉर्ड के साथ किसी अन्य योग्य चिकित्सक से स्वतंत्र दूसरी राय लेने की पूरी स्वतंत्रता।',
    },
  },
  {
    number: '07',
    title: {
      en: 'Right to Transparency in Rates',
      mr: 'दरांमधील पारदर्शकतेचा अधिकार',
      hi: 'दरों में पारदर्शिता का अधिकार',
    },
    description: {
      en: 'Upfront visibility of standardized INR charges under Clause 11(1) before consultation or procedure, with zero hidden fees.',
      mr: 'कलम ११(१) अंतर्गत तपासणी किंवा उपचारापूर्वीच प्रमाणित भारतीय रुपयातील दरांची स्पष्ट माहिती, कोणतेही छुपे शुल्क नाही.',
      hi: 'क्लॉज 11(1) के तहत परामर्श या प्रक्रिया से पहले मानकीकृत INR शुल्कों की स्पष्ट जानकारी, कोई छिपा शुल्क नहीं।',
    },
  },
  {
    number: '08',
    title: {
      en: 'Right to Non-Discrimination',
      mr: 'भेदभावरहित उपचाराचा अधिकार',
      hi: 'गैर-भेदभाव का अधिकार',
    },
    description: {
      en: 'Dignified, respectful healthcare regardless of age, gender, religion, caste, language, disability, or socio-economic status.',
      mr: 'वय, लिंग, धर्म, जात, भाषा, अपंगत्व किंवा आर्थिक स्थितीचा भेदभाव न करता सन्मानजनक आरोग्यसेवा मिळण्याचा अधिकार.',
      hi: 'आयु, लिंग, धर्म, जाति, भाषा, दिव्यांगता या आर्थिक स्थिति के भेदभाव के बिना सम्मानजनक स्वास्थ्य सेवा का अधिकार।',
    },
  },
  {
    number: '09',
    title: {
      en: 'Right to Safety & Quality Care',
      mr: 'सुरक्षित व दर्जेदार उपचाराचा अधिकार',
      hi: 'सुरक्षा और गुणवत्तापूर्ण देखभाल का अधिकार',
    },
    description: {
      en: 'Clinical care delivered in a hygienic, infection-controlled facility adhering to Maharashtra Clinical Establishments standards.',
      mr: 'महाराष्ट्र क्लिनिकल एस्टॅब्लिशमेंट्स मानकांनुसार स्वच्छ, संसर्गमुक्त वातावरणात सुरक्षित व दर्जेदार उपचार मिळण्याचा अधिकार.',
      hi: 'महाराष्ट्र क्लिनिकल एस्टैब्लिशमेंट मानकों के अनुरूप स्वच्छ, संक्रमण-नियंत्रित वातावरण में सुरक्षित देखभाल का अधिकार।',
    },
  },
  {
    number: '10',
    title: {
      en: 'Right to Choose Alternatives',
      mr: 'पर्यायी उपचार निवडण्याचा अधिकार',
      hi: 'विकल्प चुनने का अधिकार',
    },
    description: {
      en: 'Freedom to choose generic medicines, diagnostic centres, or decline recommended non-emergency interventions after understanding risks.',
      mr: 'धोके समजून घेतल्यानंतर जेनेरिक औषधे, निदान केंद्र निवडण्याचे किंवा अत्यावश्यक नसलेले उपचार नाकारण्याचे स्वातंत्र्य.',
      hi: 'जोखिम समझने के बाद जेनेरिक दवाएं, जांच केंद्र चुनने या गैर-आपातकालीन उपचार अस्वीकार करने की स्वतंत्रता।',
    },
  },
  {
    number: '11',
    title: {
      en: 'Right to Grievance Redressal',
      mr: 'तक्रार निवारणाचा अधिकार',
      hi: 'शिकायत निवारण का अधिकार',
    },
    description: {
      en: 'Accessible, time-bound mechanism to voice feedback or grievances to the Clinic Grievance Officer with written resolution.',
      mr: 'क्लिनिक तक्रार निवारण अधिकाऱ्यांकडे अभिप्राय किंवा तक्रार नोंदवण्याची आणि वेळेत लेखी उत्तर मिळण्याची सोय.',
      hi: 'क्लिनिक शिकायत निवारण अधिकारी के समक्ष शिकायत दर्ज करने और समयबद्ध लिखित समाधान पाने का अधिकार।',
    },
  },
];
