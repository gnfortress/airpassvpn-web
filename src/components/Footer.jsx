import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const Footer = () => {
  const { t } = useTranslation()
  return (
    <footer id="footer" className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-info">
            <h3>{t('footer.company')}</h3>
            <div className="company-info">
              <p><strong>{t('footer.companyName')}</strong></p>
              <p>{t('footer.address')}</p>
            </div>
            <div className="contact-info">
              <p><strong>{t('footer.customerSupport')}</strong></p>
              <p>📧 {t('footer.email')}</p>
            </div>
          </div>
          <div className="footer-links">
            <Link to="/privacy">{t('footer.privacy')}</Link>
            <Link to="/terms">{t('footer.terms')}</Link>
            <Link to="/refund">{t('footer.refund')}</Link>
            <Link to="/faq">{t('footer.faq')}</Link>
            <Link to="/delete-account">{t('footer.deleteAccount')}</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <p>{t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
