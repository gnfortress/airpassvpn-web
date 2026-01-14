import React from 'react'

const Modal = ({ show, onClose }) => {
  if (!show) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <div className="modal-body">
          <div className="modal-icon">🚀</div>
          <h2>출시 예정</h2>
          <p>AirPass VPN 앱은 2025년 1월 출시 예정입니다.</p>
          <p className="modal-subtitle">조금만 기다려주세요!</p>
          <button className="btn btn-primary" onClick={onClose}>
            확인
          </button>
        </div>
      </div>
    </div>
  )
}

export default Modal
