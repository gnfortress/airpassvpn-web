import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './FAQ.css'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null)

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  const faqCategories = [
    {
      title: '일반',
      items: [
        {
          question: 'AirPass VPN이란 무엇인가요?',
          answer: 'AirPass VPN은 사이버보안 전문기업이 직접 운영하는 VPN 서비스입니다. 해외에서 한국 Netflix, 웨이브, 티빙, 쿠팡플레이 등 K-콘텐츠를 제한 없이 시청할 수 있습니다. WireGuard 프로토콜 기반 850Mbps급 초고속 연결과 금융권 수준 보안점검으로 안전하게 이용할 수 있으며, 서울, 도쿄, 싱가포르, LA, 런던 5개국에 최적화 서버를 운영하고 있습니다.'
        },
        {
          question: 'VPN을 사용하면 어떤 이점이 있나요?',
          answer: 'AirPass VPN을 사용하면 다음과 같은 이점이 있습니다:\n\n• 해외에서 K-콘텐츠 시청: 미국, 동남아 등 어디서든 Netflix 한국, 웨이브, 티빙, 쿠팡플레이 이용\n• 버퍼링 없는 HD 스트리밍: 850Mbps급 초고속 연결\n• 공용 Wi-Fi 보안: 공항, 카페 등에서 안전한 인터넷 사용\n• 개인정보 보호: No-Log 정책으로 온라인 활동 추적 방지\n• 엔터프라이즈급 보안: 금융권 수준 보안점검 적용'
        },
        {
          question: 'AirPass VPN은 어떤 기기에서 사용할 수 있나요?',
          answer: '현재 AirPass VPN은 Android와 iOS 기기에서 사용할 수 있습니다. Google Play Store와 Apple App Store에서 앱을 다운로드할 수 있으며, 향후 Windows, Mac, 브라우저 확장 프로그램 등 더 많은 플랫폼을 지원할 예정입니다.'
        },
        {
          question: '동시에 몇 대의 기기에서 사용할 수 있나요?',
          answer: '하나의 계정으로 최대 5대의 기기에서 동시에 AirPass VPN을 사용할 수 있습니다. 스마트폰, 태블릿 등 다양한 기기에서 자유롭게 이용하세요.'
        }
      ]
    },
    {
      title: '연결 및 서버',
      items: [
        {
          question: '어떤 국가의 서버를 사용할 수 있나요?',
          answer: 'AirPass VPN은 현재 5개국에 서버를 운영하고 있습니다:\n\n🇰🇷 한국 (서울)\n🇯🇵 일본 (도쿄)\n🇺🇸 미국 (로스앤젤레스)\n🇬🇧 영국 (런던)\n🇸🇬 싱가포르\n\n모든 서버는 무제한 대역폭을 제공하며, 사용자와 가장 가까운 서버에 연결하면 최상의 속도를 경험할 수 있습니다.'
        },
        {
          question: 'VPN 연결이 안 될 때는 어떻게 하나요?',
          answer: 'VPN 연결에 문제가 있는 경우 다음을 시도해 보세요:\n\n1. 인터넷 연결 상태 확인\n2. 앱을 완전히 종료 후 다시 실행\n3. 다른 서버로 변경하여 연결 시도\n4. 기기를 재부팅\n5. 앱을 최신 버전으로 업데이트\n\n문제가 계속되면 airpassvpn@gmail.com으로 문의해 주세요.'
        },
        {
          question: 'VPN 연결 속도가 느린 이유는 무엇인가요?',
          answer: '연결 속도가 느릴 수 있는 원인:\n\n• 물리적으로 먼 서버에 연결된 경우 → 가까운 서버로 변경\n• 인터넷 연결 자체가 느린 경우 → 기본 인터넷 속도 확인\n• 서버 혼잡 시간대 → 다른 서버로 변경\n• 기기 성능 문제 → 다른 앱 종료 후 시도\n\nAirPass VPN은 WireGuard 프로토콜을 사용하여 업계 최고 수준의 속도를 제공합니다.'
        },
        {
          question: 'WireGuard 프로토콜이란 무엇인가요?',
          answer: 'WireGuard는 최신 VPN 프로토콜로, 기존 프로토콜(OpenVPN, IPSec 등)에 비해 다음과 같은 장점이 있습니다:\n\n• 더 빠른 연결 속도\n• 더 낮은 배터리 소모\n• 더 간결하고 안전한 코드베이스\n• 빠른 서버 전환\n\nAirPass VPN은 WireGuard를 기본 프로토콜로 사용하여 최상의 성능과 보안을 제공합니다.'
        }
      ]
    },
    {
      title: '구독 및 결제',
      items: [
        {
          question: '어떤 요금제가 있나요?',
          answer: 'AirPass VPN은 다음 요금제를 제공합니다:\n\n• 1개월: ₩7,900/월\n• 6개월: ₩5,900/월 (25% 할인, +1개월 무료)\n• 1년: ₩4,900/월 (38% 할인, +3개월 무료)\n\n모든 플랜은 서울 포함 5개국 서버, 무제한 데이터, 5대 기기 동시 접속, 7일 무료 체험을 제공합니다.'
        },
        {
          question: '무료 체험은 어떻게 이용하나요?',
          answer: '유료 플랜을 선택하시면 결제 전 7일 동안 무료로 모든 기능을 체험할 수 있습니다. 무료 체험 기간 중 언제든 취소하면 요금이 청구되지 않습니다. 무료 체험이 끝나면 자동으로 선택한 플랜으로 결제가 진행됩니다.'
        },
        {
          question: '결제는 어떻게 하나요?',
          answer: 'AirPass VPN은 Google Play Store(Android)와 Apple App Store(iOS)의 인앱 결제를 통해 안전하게 결제할 수 있습니다. 신용카드, 체크카드, 모바일 결제 등 각 스토어에서 지원하는 모든 결제 수단을 사용할 수 있습니다.'
        },
        {
          question: '구독을 취소하려면 어떻게 하나요?',
          answer: '구독 취소 방법:\n\n[Android]\n1. Google Play Store 앱 열기\n2. 프로필 아이콘 → 결제 및 구독 → 구독\n3. AirPass VPN 선택 → 구독 취소\n\n[iOS]\n1. 설정 앱 열기\n2. Apple ID → 구독\n3. AirPass VPN 선택 → 구독 취소\n\n구독을 취소해도 현재 결제 기간이 끝날 때까지 서비스를 이용할 수 있습니다.'
        },
        {
          question: '환불은 어떻게 받나요?',
          answer: 'AirPass VPN은 Google Play와 App Store의 인앱 결제를 통해 구독이 진행되므로, 환불도 각 스토어에서 직접 요청해야 합니다.\n\n[Android - Google Play]\n1. play.google.com/store/account/subscriptions 접속\n2. AirPass VPN 구독 선택\n3. "환불 요청" 클릭\n\n[iOS - App Store]\n1. reportaproblem.apple.com 접속\n2. Apple ID로 로그인\n3. AirPass VPN 결제 내역 선택 후 환불 요청\n\n• 환불은 각 스토어의 정책에 따라 처리되며, 일반적으로 구독 후 48시간 이내 요청 시 승인율이 높습니다.\n• 자세한 내용은 환불 규정 페이지를 참고해 주세요.'
        }
      ]
    },
    {
      title: '보안 및 프라이버시',
      items: [
        {
          question: 'AirPass VPN은 사용자 데이터를 수집하나요?',
          answer: 'AirPass VPN은 사용자의 프라이버시를 최우선으로 합니다.\n\n수집하지 않는 정보:\n• 브라우징 기록\n• 트래픽 내용\n• DNS 쿼리\n• IP 주소 로그\n\n최소한으로 수집하는 정보:\n• 계정 정보 (이메일)\n• 결제 정보 (앱 스토어를 통해 처리)\n\n자세한 내용은 개인정보처리방침을 참고해 주세요.'
        },
        {
          question: 'VPN을 사용하면 완전히 익명이 되나요?',
          answer: 'VPN은 온라인 프라이버시를 크게 향상시키지만, 완전한 익명성을 보장하지는 않습니다. VPN은 IP 주소를 숨기고 트래픽을 암호화하지만, 웹사이트 로그인, 쿠키, 브라우저 핑거프린팅 등을 통해 식별될 수 있습니다. 최대한의 프라이버시를 위해 VPN과 함께 프라이빗 브라우징 모드를 사용하는 것을 권장합니다.'
        },
        {
          question: '공용 Wi-Fi에서 VPN을 사용해야 하나요?',
          answer: '네, 강력히 권장합니다! 공용 Wi-Fi (카페, 공항, 호텔 등)는 보안에 취약하여 해커가 데이터를 가로챌 수 있습니다. VPN을 사용하면 모든 인터넷 트래픽이 암호화되어 공용 네트워크에서도 안전하게 인터넷을 사용할 수 있습니다.'
        },
        {
          question: 'AirPass VPN은 어떤 암호화를 사용하나요?',
          answer: 'AirPass VPN은 WireGuard 프로토콜을 기반으로 다음과 같은 최신 암호화 기술을 사용합니다:\n\n• ChaCha20 대칭 암호화\n• Poly1305 메시지 인증\n• Curve25519 키 교환\n• BLAKE2s 해시 함수\n\n이는 현재 사용 가능한 가장 안전하고 효율적인 암호화 조합입니다.'
        }
      ]
    },
    {
      title: '계정',
      items: [
        {
          question: '비밀번호를 잊어버렸어요. 어떻게 하나요?',
          answer: '로그인 화면에서 "비밀번호 찾기"를 선택하고 가입 시 사용한 이메일 주소를 입력하세요. 비밀번호 재설정 링크가 이메일로 발송됩니다. 이메일이 도착하지 않으면 스팸 폴더를 확인하거나 airpassvpn@gmail.com으로 문의해 주세요.'
        },
        {
          question: '계정을 삭제하려면 어떻게 하나요?',
          answer: '계정 삭제를 원하시면 다음 방법으로 요청할 수 있습니다:\n\n1. 앱 내 설정 → 계정 삭제\n2. 웹사이트: airpassvpn.com/delete-account\n3. 이메일: airpassvpn@gmail.com\n\n계정 삭제 시 모든 개인정보가 영구적으로 삭제되며, 활성 구독이 있는 경우 먼저 구독을 취소해야 합니다.'
        },
        {
          question: '이메일 주소를 변경할 수 있나요?',
          answer: '계정 이메일 주소 변경은 현재 앱에서 직접 지원하지 않습니다. 이메일 변경이 필요하신 경우 airpassvpn@gmail.com으로 현재 이메일과 변경할 이메일을 함께 보내주시면 도와드리겠습니다.'
        }
      ]
    },
    {
      title: '문의 및 지원',
      items: [
        {
          question: '고객 지원은 어떻게 받을 수 있나요?',
          answer: '고객 지원 문의 방법:\n\n📧 이메일: airpassvpn@gmail.com\n📞 전화: 070-8766-1112\n\n이메일 문의는 24시간 내에 답변 드리며, 전화 상담은 평일 오전 10시 ~ 오후 6시에 가능합니다.'
        },
        {
          question: '버그나 문제를 신고하려면 어떻게 하나요?',
          answer: '앱 사용 중 버그나 문제를 발견하시면 airpassvpn@gmail.com으로 다음 정보와 함께 신고해 주세요:\n\n• 사용 기기 및 OS 버전\n• 앱 버전\n• 문제 상황 설명\n• 가능하면 스크린샷\n\n소중한 피드백으로 더 나은 서비스를 만들어 가겠습니다.'
        }
      ]
    }
  ]

  return (
    <div className="faq-page">
      <header className="faq-header">
        <div className="container">
          <Link to="/" className="back-link">← 홈으로</Link>
          <h1>자주 묻는 질문</h1>
          <p>AirPass VPN에 대해 궁금한 점을 확인하세요</p>
        </div>
      </header>

      <main className="faq-content">
        <div className="container">
          {faqCategories.map((category, categoryIndex) => (
            <section key={categoryIndex} className="faq-category">
              <h2 className="category-title">{category.title}</h2>
              <div className="faq-list">
                {category.items.map((item, itemIndex) => {
                  const globalIndex = `${categoryIndex}-${itemIndex}`
                  const isOpen = openIndex === globalIndex
                  
                  return (
                    <div 
                      key={itemIndex} 
                      className={`faq-item ${isOpen ? 'open' : ''}`}
                    >
                      <button 
                        className="faq-question"
                        onClick={() => toggleFAQ(globalIndex)}
                      >
                        <span>{item.question}</span>
                        <span className="faq-icon">{isOpen ? '−' : '+'}</span>
                      </button>
                      <div className="faq-answer">
                        <p style={{ whiteSpace: 'pre-line' }}>{item.answer}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>
          ))}

          <section className="faq-contact">
            <h2>질문이 더 있으신가요?</h2>
            <p>원하는 답변을 찾지 못하셨다면 언제든 문의해 주세요.</p>
            <div className="contact-buttons">
              <a href="mailto:airpassvpn@gmail.com" className="btn btn-primary">
                📧 이메일 문의
              </a>
              <a href="tel:070-8766-1112" className="btn btn-outline">
                📞 전화 문의
              </a>
            </div>
          </section>
        </div>
      </main>

      <footer className="faq-footer">
        <div className="container">
          <p>© 2024 AirPass VPN. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default FAQ
