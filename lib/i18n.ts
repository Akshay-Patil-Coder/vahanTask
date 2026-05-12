import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      header: {
        title: 'VAHAN CITIZEN SERVICES',
        subtitle: 'Government of India',
        ministry: 'MINISTRY OF ROAD TRANSPORT AND HIGHWAYS',
      },
      nav: {
        payment: 'Know Your Payment Transaction Status',
        verify: 'Verify Receipt',
        feedback: 'Click here for Feedback/Complaint',
        apply: 'Apply For New Registration',
        admin: 'Administrative Users',
      },
      form: {
        chooseOption: 'Choose option to avail Services',
        vehicleReg: 'Vehicle Registration No.',
        authority: 'Registering Authority',
        enterRegNo: 'Enter Registration Number',
        selectState: 'SELECT STATE',
        selectRto: 'SELECT RTO',
        privacy: 'I accept to have read the',
        privacyPolicy: 'Privacy Policy',
        termsOfService: 'Terms of Service',
        forProcessing: 'for processing of my personal data into the system',
        proceed: 'Proceed',
      },
      warning: {
        beware: 'Beware of Fraudulent Websites and Apps',
        vehicleServices: 'Vehicle, Driving License, and eChallan related services can only be availed through the official platforms www.parivahan.gov.in and Nexgen mParivahan mobile App of the Ministry of Road Transport and Highways.',
        do: 'Do',
        always: 'Always use only the official website and mobile apps of the Ministry',
        dont: "Don't",
        suspicious: 'Do not click on suspicious links or use unknown apps.',
      },
      accessibility: {
        fontSize: 'Font Size',
        language: 'Language',
      },
    },
  },
  hi: {
    translation: {
      header: {
        title: 'वाहन नागरिक सेवाएं',
        subtitle: 'भारत सरकार',
        ministry: 'सड़क परिवहन और राजमार्ग मंत्रालय',
      },
      nav: {
        payment: 'अपने भुगतान लेनदेन की स्थिति जानें',
        verify: 'रसीद सत्यापित करें',
        feedback: 'प्रतिक्रिया/शिकायत के लिए यहाँ क्लिक करें',
        apply: 'नए पंजीकरण के लिए आवेदन करें',
        admin: 'प्रशासनिक उपयोगकर्ता',
      },
      form: {
        chooseOption: 'सेवाएं प्राप्त करने के लिए विकल्प चुनें',
        vehicleReg: 'वाहन पंजीकरण संख्या',
        authority: 'पंजीकरण प्राधिकरण',
        enterRegNo: 'पंजीकरण संख्या दर्ज करें',
        selectState: 'राज्य चुनें',
        selectRto: 'आरटीओ चुनें',
        privacy: 'मैं स्वीकार करता हूं कि मैंने पढ़ा है',
        privacyPolicy: 'गोपनीयता नीति',
        termsOfService: 'सेवा की शर्तें',
        forProcessing: 'सिस्टम में मेरे व्यक्तिगत डेटा को संसाधित करने के लिए',
        proceed: 'आगे बढ़ें',
      },
      warning: {
        beware: 'धोखाधड़ी वाली वेबसाइटों और ऐप्स से सावधान रहें',
        vehicleServices: 'वाहन, ड्राइविंग लाइसेंस और ई-चालान संबंधित सेवाएं केवल सड़क परिवहन और राजमार्ग मंत्रालय की आधिकारिक प्लेटफॉर्म www.parivahan.gov.in और Nexgen mParivahan मोबाइल ऐप के माध्यम से उपलब्ध हैं।',
        do: 'करें',
        always: 'हमेशा केवल मंत्रालय की आधिकारिक वेबसाइट और मोबाइल ऐप्स का उपयोग करें',
        dont: 'न करें',
        suspicious: 'संदिग्ध लिंक पर क्लिक न करें या अज्ञात ऐप्स का उपयोग न करें।',
      },
      accessibility: {
        fontSize: 'फ़ॉन्ट आकार',
        language: 'भाषा',
      },
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  });

export default i18n;
