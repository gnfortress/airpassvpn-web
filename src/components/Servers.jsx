import React from 'react'
import { useTranslation } from 'react-i18next'

const Servers = () => {
  const { t } = useTranslation()
  const servers = [
    { 
      code: 'kr',
      nameKey: 'servers.seoul.name',
      countryKey: 'servers.seoul.country',
      flag: 'https://flagcdn.com/w160/kr.png',
      highlight: true,
      descKey: 'servers.seoul.desc'
    },
    { 
      code: 'jp',
      nameKey: 'servers.tokyo.name',
      countryKey: 'servers.tokyo.country',
      flag: 'https://flagcdn.com/w160/jp.png',
      highlight: false,
      descKey: 'servers.tokyo.desc'
    },
    { 
      code: 'sg',
      nameKey: 'servers.singapore.name',
      countryKey: 'servers.singapore.country',
      flag: 'https://flagcdn.com/w160/sg.png',
      highlight: false,
      descKey: 'servers.singapore.desc'
    },
    { 
      code: 'us',
      nameKey: 'servers.la.name',
      countryKey: 'servers.la.country',
      flag: 'https://flagcdn.com/w160/us.png',
      highlight: false,
      descKey: 'servers.la.desc'
    },
    { 
      code: 'gb',
      nameKey: 'servers.london.name',
      countryKey: 'servers.london.country',
      flag: 'https://flagcdn.com/w160/gb.png',
      highlight: false,
      descKey: 'servers.london.desc'
    }
  ]

  return (
    <section id="servers" className="servers">
      <div className="container">
        <h2 className="section-title">{t('servers.title')}</h2>
        <p className="section-subtitle">
          {t('servers.subtitle')}
        </p>
        <div className="servers-grid">
          {servers.map((server, index) => (
            <div key={index} className={`server-card ${server.highlight ? 'server-highlight' : ''}`}>
              {server.highlight && <span className="server-badge">{t('servers.recommended')}</span>}
              <div className="server-flag-circle">
                <img 
                  src={server.flag} 
                  alt={t(server.countryKey)}
                  className="flag-image"
                />
              </div>
              <p className="server-name">{t(server.nameKey)}</p>
              <p className="server-country">{t(server.countryKey)}</p>
              <p className="server-desc">{t(server.descKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Servers
