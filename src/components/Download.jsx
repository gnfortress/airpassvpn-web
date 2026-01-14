import React from 'react'
import { useTranslation } from 'react-i18next'

const Download = ({ onDownloadClick }) => {
  const { t } = useTranslation()
  return (
    <section id="download" className="download">
      <div className="container">
        <h2 className="section-title">{t('download.title')}</h2>
        <p className="section-subtitle">{t('download.subtitle')}</p>
        <div className="download-buttons">
          <button className="download-btn" onClick={onDownloadClick}>
            <span className="download-icon">📱</span>
            <div>
              <div className="download-store">{t('download.appStore')}</div>
              <div className="download-text">{t('download.downloadText')}</div>
            </div>
          </button>
          <button className="download-btn" onClick={onDownloadClick}>
            <span className="download-icon">🤖</span>
            <div>
              <div className="download-store">{t('download.googlePlay')}</div>
              <div className="download-text">{t('download.downloadText')}</div>
            </div>
          </button>
        </div>
        <p className="download-note">{t('download.note')}</p>
      </div>
    </section>
  )
}

export default Download
