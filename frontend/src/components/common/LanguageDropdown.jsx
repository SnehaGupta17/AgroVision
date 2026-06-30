import React, { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import GoogleTranslate from './GoogleTranslate';

const LanguageDropdown = () => {
  const [currentLang, setCurrentLang] = useState('en');

  useEffect(() => {
    const getCookie = (name) => {
      const value = `; ${document.cookie}`;
      const parts = value.split(`; ${name}=`);
      if (parts.length === 2) return parts.pop().split(';').shift();
      return '';
    };

    const googleTransCookie = getCookie('googtrans');
    if (googleTransCookie) {
      const lang = googleTransCookie.split('/').pop();
      setCurrentLang(lang === 'mr' ? 'mr' : 'en');
    }
  }, []);

  const changeLanguage = (langCode) => {
    const cookieValue = langCode === 'en' ? '/en/en' : '/en/mr';
    const host = window.location.hostname;
    const domains = [host, 'localhost', '127.0.0.1'];

    const clearCookie = (domain) => {
      const cookieOptions = '; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
      if (domain) {
        document.cookie = `googtrans=;${cookieOptions}; domain=${domain}`;
      }
      document.cookie = `googtrans=;${cookieOptions}`;
    };

    domains.forEach(clearCookie);

    const setCookie = (domain) => {
      const cookieOptions = 'path=/; max-age=31536000; SameSite=Lax';
      if (domain && domain !== 'localhost' && domain !== '127.0.0.1') {
        document.cookie = `googtrans=${cookieValue}; ${cookieOptions}; domain=${domain}`;
      }
      document.cookie = `googtrans=${cookieValue}; ${cookieOptions}`;
      document.cookie = `googtrans=${cookieValue}; ${cookieOptions}; domain=.localhost`;
    };

    domains.forEach(setCookie);

    document.documentElement.lang = langCode;
    setCurrentLang(langCode);
    window.setTimeout(() => window.location.reload(), 100);
  };

  return (
    <div className="relative">
      <GoogleTranslate />
      <select
        value={currentLang}
        onChange={(event) => changeLanguage(event.target.value)}
        className="appearance-none rounded-lg border border-gray-200 bg-white py-2 pl-3 pr-8 text-sm font-medium text-gray-700 shadow-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
      >
        <option value="en">English</option>
        <option value="mr">मराठी</option>
      </select>
      <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
    </div>
  );
};

export default LanguageDropdown;