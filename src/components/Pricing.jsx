import React from 'react'
import { useTranslation } from 'react-i18next'

const Pricing = () => {
  const { t } = useTranslation()

  const plans = [
    {
      key: 'monthly',
      features: ['servers', 'unlimited', 'devices', 'trial', 'streaming', 'cancel'],
      highlight: false,
      hasOriginalPrice: false
    },
    {
      key: 'sixMonths',
      features: ['servers', 'unlimited', 'devices', 'trial', 'streaming'],
      highlight: false,
      hasOriginalPrice: true,
      lastFeatureKey: 'pricing.sixMonths.perMonth'
    },
    {
      key: 'yearly',
      features: ['servers', 'unlimited', 'devices', 'trial', 'streaming'],
      highlight: true,
      hasOriginalPrice: true,
      lastFeatureKey: 'pricing.yearly.perDay'
    }
  ]

  return (
    <section id="pricing" className="pricing">
      <div className="container">
        <h2 className="section-title">{t('pricing.title')}</h2>
        <p className="section-subtitle">{t('pricing.subtitle')}</p>
        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <div key={index} className={`pricing-card ${plan.highlight ? 'highlight' : ''}`}>
              {t(`pricing.${plan.key}.badge`, { defaultValue: '' }) && (
                <div className={`badge ${plan.highlight ? 'badge-highlight' : ''}`}>
                  {t(`pricing.${plan.key}.badge`)}
                </div>
              )}
              
              <h3 className="plan-name">{t(`pricing.${plan.key}.name`)}</h3>
              
              <div className="plan-price">
                <span className="price">{t(`pricing.${plan.key}.price`)}</span>
                <span className="period">{t(`pricing.${plan.key}.period`)}</span>
              </div>

              {t(`pricing.${plan.key}.extra`, { defaultValue: '' }) && (
                <p className="plan-extra">{t(`pricing.${plan.key}.extra`)}</p>
              )}

              {plan.hasOriginalPrice && (
                <div className="plan-total">
                  <p className="original-price">
                    <del>{t(`pricing.${plan.key}.originalPrice`)}</del>
                  </p>
                  <p className="discounted-price">
                    <strong>{t('pricing.total')} {t(`pricing.${plan.key}.totalPrice`)}</strong>
                  </p>
                  <p className="savings">💰 {t(`pricing.${plan.key}.savings`)}</p>
                </div>
              )}

              {!plan.hasOriginalPrice && (
                <div className="plan-total">
                  <p className="total-price-simple">
                    {t('pricing.total')} {t(`pricing.${plan.key}.price`)}
                  </p>
                </div>
              )}

              <p className="plan-billing">{t(`pricing.${plan.key}.billing`)}</p>

              <button className={`btn ${plan.highlight ? 'btn-primary' : 'btn-outline'}`}>
                {t(`pricing.${plan.key}.button`)}
              </button>

              <div className="plan-features">
                {plan.features.map((featureKey, i) => (
                  <div key={i} className="feature-item">
                    <span className="check-icon">✓</span>
                    <span>{t(`pricing.features.${featureKey}`)}</span>
                  </div>
                ))}
                {plan.lastFeatureKey && (
                  <div className="feature-item">
                    <span className="check-icon">✓</span>
                    <span>{t(plan.lastFeatureKey)}</span>
                  </div>
                )}
              </div>

              <div className="plan-footer">
                <p className="vat-notice">{t('pricing.vat')}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="pricing-note">
          <p>{t('pricing.note1')}</p>
          <p>{t('pricing.note2')}</p>
        </div>
      </div>
    </section>
  )
}

export default Pricing
