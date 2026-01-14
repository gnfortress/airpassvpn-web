import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../Header'
import Footer from '../Footer'

const LegalLayout = ({ title, lastUpdated, children }) => {
  return (
    <div className="legal-page">
      <Header />
      <div className="legal-container">
        <div className="legal-content">
          {/* 홈으로 돌아가기 버튼 */}
          <Link to="/" className="back-to-home">
            <span className="back-arrow">←</span> 홈으로 돌아가기
          </Link>
          
          <h1 className="legal-title">{title}</h1>
          <p className="legal-updated">최종 수정일: {lastUpdated}</p>
          <div className="legal-body">
            {children}
          </div>
          <div className="legal-contact">
            <h3>문의</h3>
            <p>본 정책에 대한 문의사항이 있으시면 아래로 연락주시기 바랍니다.</p>
            <p><strong>Guardian Net Co., Ltd. (주식회사 가디언넷)</strong></p>
            <p>📧 이메일: airpassvpn@gmail.com</p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default LegalLayout
