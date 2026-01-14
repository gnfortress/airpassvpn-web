import React from 'react'
import { useTranslation } from 'react-i18next'

const Security = () => {
  const { t } = useTranslation()

  const features = [
    {
      title: t('security.noLog.title'),
      description: t('security.noLog.desc'),
      icon: '🔒'
    },
    {
      title: t('security.encryption.title'),
      description: t('security.encryption.desc'),
      icon: '🛡️'
    },
    {
      title: t('security.audit.title'),
      description: t('security.audit.desc'),
      icon: '✅'
    }
  ]

  return (
    <section className="security">
      <div className="container">
        <h2 className="section-title">{t('security.title')}</h2>
        <p className="section-subtitle">
          {t('security.subtitle')}
        </p>
        <div className="security-content">
          <div className="security-image">
            <div className="shield-graphic">
              <div className="shield-icon"></div>
            </div>
          </div>
          <div className="security-features">
            {features.map((feature, index) => (
              <div key={index} className="security-feature-item">
                <div className="security-feature-header">
                  <h3 className="security-feature-title">
                    <span className="security-icon">{feature.icon}</span>
                    {feature.title}
                  </h3>
                </div>
                <p className="security-feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Security