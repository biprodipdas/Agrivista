'use client'
import React from 'react';
import { Leaf } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom"; 

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-gray-900 text-gray-400 py-16 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Logo and Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Leaf className="text-green-600 w-8 h-8" />
              <span className="font-['Pacifico'] text-2xl text-green-500">Agrivista</span>
            </div>
            <p className="text-sm">
              {t("footer_description")}
            </p>
            
            {/* Social Icons */}
            <div className="flex space-x-4 mt-4">
              <a href="#" aria-label="Facebook" className="flex justify-center items-center w-10 h-10 rounded-full bg-gray-800 hover:bg-green-500 transition-colors duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-gray-400 hover:text-white">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.909c0-1.099.96-1.099 2-1.091h2v-4h-3c-3.692 0-4 3.272-4 4v2z"/>
                </svg>
              </a>
              <a href="#" aria-label="Twitter" className="flex justify-center items-center w-10 h-10 rounded-full bg-gray-700 hover:bg-green-500 transition-colors duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-gray-400 hover:text-white">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.162-2.72-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.342 0-6.054 2.71-6.054 6.052 0 .47.054.929.157 1.37-.253-.021-.506-.048-.76-.088-5.045-.251-9.522-2.665-12.518-6.347-.525.908-.823 1.968-.823 3.092 0 2.102 1.07 3.962 2.712 5.066-.991-.03-1.928-.306-2.744-.752v.077c0 2.937 2.083 5.38 4.848 5.94-.365.099-.751.15-1.147.15-.282 0-.555-.027-.824-.076.77 2.41 3.013 4.162 5.672 4.209-2.083 1.631-4.717 2.607-7.583 2.607-.493 0-.98-.029-1.46-.086 2.694 1.714 5.925 2.71 9.393 2.71 11.272 0 17.432-9.352 17.432-17.432 0-.265-.006-.528-.018-.792z"/>
                </svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="flex justify-center items-center w-10 h-10 rounded-full bg-gray-700 hover:bg-green-500 transition-colors duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-gray-400 hover:text-white">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.766s.784-1.767 1.75-1.767 1.75.79 1.75 1.767c0 .976-.784 1.766-1.75 1.766zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a href="#" aria-label="Instagram" className="flex justify-center items-center w-10 h-10 rounded-full bg-gray-700 hover:bg-green-500 transition-colors duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-gray-400 hover:text-white">
                  <path d="M12 2.163c3.204 0 3.584.016 4.85.07c3.252.148 4.779 1.624 4.981 4.956.103 1.611.103 2.05.103 4.919 0 3.844-.016 4.225-.103 5.342-.202 3.328-1.666 4.8-4.981 4.956-1.266.052-1.646.07-4.85.07s-3.585-.016-4.85-.07c-3.252-.148-4.779-1.624-4.981-4.956-.103-1.61-.103-2.05-.103-4.919 0-3.844.016-4.225.103-5.342.202-3.328 1.666-4.8 4.981-4.956 1.265-.052 1.645-.07 4.85-.07zm0-2.163c-3.266 0-3.679.016-4.946.072-4.341.2-6.522 2.317-6.79 6.79-.057 1.267-.072 1.68-.072 4.946s.015 3.679.072 4.946c.268 4.473 2.449 6.59 6.79 6.79 1.267.057 1.68.072 4.946.072s3.679-.015 4.946-.072c4.341-.2 6.522-2.317 6.79-6.79.057-1.267.072-1.68.072-4.946s-.015-3.679-.072-4.946c-.268-4.473-2.449-6.59-6.79-6.79-1.267-.057-1.68-.072-4.946-.072zm0 4.326a5.726 5.726 0 100 11.452 5.726 5.726 0 000-11.452zm0 2.326a3.4 3.4 0 110 6.8 3.4 3.4 0 010-6.8zm7.346-4.326a1.35 1.35 0 100 2.7 1.35 1.35 0 000-2.7z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Platform Links */}
          <div className="space-y-4">
            <h3 className="text-white text-lg font-semibold mb-2">{t("footer_platform")}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/marketplace" className="hover:text-white transition-colors duration-200">{t("footer_marketplace")}</Link></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">{t("footer_contracts")}</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">{t("footer_quality")}</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">{t("footer_pricing")}</a></li>
            </ul>
          </div>

          {/* Support Links */}
          <div className="space-y-4">
            <h3 className="text-white text-lg font-semibold mb-2">{t("footer_support")}</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors duration-200">{t("footer_help")}</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">{t("footer_guides")}</a></li>
              <li><Link to="/contact" className="hover:text-white transition-colors duration-200">{t("footer_contact")}</Link></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">{t("footer_community")}</a></li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="space-y-4">
            <h3 className="text-white text-lg font-semibold mb-2">{t("footer_company")}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-white transition-colors duration-200">{t("footer_about")}</Link></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">{t("footer_careers")}</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">{t("footer_partners")}</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">{t("footer_investors")}</a></li>
            </ul>
          </div>

        </div>

        {/* Copyright and Policy */}
        <div className="border-t border-gray-700 mt-12 pt-8 text-center text-sm md:flex md:justify-between md:items-center">
          <p className="mb-4 md:mb-0">&copy; 2026 AGRIVISTA. {t("footer_rights")}</p>
          <div className="flex justify-center space-x-6">
            <a href="#" className="hover:text-white transition-colors duration-200">{t("footer_privacy")}</a>
            <a href="#" className="hover:text-white transition-colors duration-200">{t("footer_terms")}</a>
            <a href="#" className="hover:text-white transition-colors duration-200">{t("footer_cookie")}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;