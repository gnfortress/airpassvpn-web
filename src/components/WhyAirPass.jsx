import React from 'react'
import { useTranslation } from 'react-i18next'

const WhyAirPass = () => {
  const { t } = useTranslation()

  const reasons = [
    {
      image: '/why-kcontent.png',
      title: t('whyAirPass.kcontent.title'),
      description: t('whyAirPass.kcontent.desc')
    },
    {
      image: '/why-security.png',
      title: t('whyAirPass.security.title'),
      description: t('whyAirPass.security.desc')
    },
    {
      image: '/why-speed.png',
      title: t('whyAirPass.speed.title'),
      description: t('whyAirPass.speed.desc')
    }
  ]

  return (
    <section className="why-airpass">
      <div className="container">
        <h2 className="section-title">{t('whyAirPass.title')}</h2>
        <p className="section-subtitle" dangerouslySetInnerHTML={{ __html: t('whyAirPass.subtitle') }} />
        <div className="why-grid">
          {reasons.map((reason, index) => (
            <div key={index} className="why-card">
              <div className="why-image-wrapper">
                <img 
                  src={reason.image} 
                  alt={reason.title}
                  className="why-image"
                />
              </div>
              <h3 className="why-title">{reason.title}</h3>
              <p className="why-description">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyAirPass