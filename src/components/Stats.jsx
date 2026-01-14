import React from 'react'

const Stats = () => {
  const stats = [
    {
      number: '850Mbps',
      label: '초고속 연결'
    },
    {
      number: '5개국',
      label: '글로벌 서버'
    },
    {
      number: '5대',
      label: '동시 접속'
    },
    {
      number: '24/7',
      label: '안정적 운영'
    }
  ]

  return (
    <section className="stats">
      <div className="container">
        <h2 className="section-title">AirPass VPN 한눈에 보기</h2>
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats
