import React from 'react'
import LegalLayout from '../components/legal/LegalLayout'

const Refund = () => {
  return (
    <LegalLayout
      title="환불 정책"
      lastUpdated="2024년 12월 11일"
    >
      <div className="legal-section">
        <h2>1. 7일 무료 체험</h2>
        
        <div className="highlight-box">
          <p><strong>모든 유료 플랜에 7일 무료 체험이 제공됩니다</strong></p>
          <ul>
            <li>결제 정보 등록 필요 (체험 기간 중 요금 청구 없음)</li>
            <li>체험 기간 중 언제든 취소 가능</li>
            <li>체험 종료 1일 전 알림 발송</li>
            <li>취소하지 않으면 자동으로 유료 구독 전환</li>
          </ul>
        </div>

        <h3>1.1 무료 체험 이용 방법</h3>
        <p>앱에서 원하는 플랜 선택 시 자동으로 7일 무료 체험이 적용됩니다.</p>
        
        <h3>1.2 무료 체험 취소</h3>
        <p>체험 기간 중 취소하시면 비용이 청구되지 않습니다:</p>
        <ul>
          <li><strong>앱 내:</strong> 설정 → 구독 관리 → 취소</li>
          <li><strong>Google Play:</strong> 구독 관리에서 취소</li>
          <li><strong>App Store:</strong> 설정 → 구독에서 취소</li>
        </ul>
      </div>

      <div className="legal-section">
        <h2>2. 환불 정책</h2>

        <h3>2.1 구독 후 3일 이내 (즉시 환불)</h3>
        <div className="info-box">
          <p><strong>첫 구매 후 3일(72시간) 이내</strong></p>
          <ul>
            <li>100% 전액 환불</li>
            <li>Google Play / App Store 정책에 따라 자동 처리</li>
            <li>환불 방법: 스토어 구독 관리에서 직접 환불 요청</li>
            <li>처리 기간: 즉시 (영업일 기준 1-3일 내 환급)</li>
          </ul>
        </div>

        <h3>2.2 구독 후 4일~30일 이내 (신청 후 환불)</h3>
        <div className="info-box">
          <p><strong>구독 시작 후 4일~30일 이내</strong></p>
          <ul>
            <li>환불 신청 시 검토 후 승인</li>
            <li>이용 기간을 제외한 금액 환불</li>
            <li>환불 신청: 앱 내 또는 이메일 (airpassvpn@gmail.com)</li>
            <li>처리 기간: 신청 후 3-5 영업일</li>
          </ul>
        </div>

        <h3>2.3 부분 환불 계산 방식</h3>
        <div className="formula-box">
          <p>환불 금액 = 결제 금액 × (잔여 일수 ÷ 총 구독 일수)</p>
          <p className="example">예시: 6개월 플랜 (₩35,400) 구매 후 30일 사용<br/>
          환불 금액 = ₩35,400 × (150일 ÷ 180일) = ₩29,500</p>
        </div>
      </div>

      <div className="legal-section">
        <h2>3. 환불 신청 방법</h2>

        <h3>3.1 앱 내 환불 신청</h3>
        <p><strong>가장 빠른 방법 (권장)</strong></p>
        <ol>
          <li>AirPass VPN 앱 실행</li>
          <li>설정 → 구독 관리 → 환불 요청</li>
          <li>환불 사유 선택 및 입력</li>
          <li>제출 후 3-5 영업일 내 처리</li>
        </ol>

        <h3>3.2 스토어 환불 신청</h3>
        <div className="contact-box">
          <p><strong>Google Play 환불 신청</strong></p>
          <ul>
            <li>환불 페이지: <a href="https://support.google.com/googleplay/answer/2479637" target="_blank" rel="noopener noreferrer">Google Play 환불 요청</a></li>
            <li>또는 Play 스토어 앱 → 프로필 → 결제 및 구독 → 주문 내역 → 환불 요청</li>
          </ul>
          <p><strong>App Store 환불 신청</strong></p>
          <ul>
            <li>환불 페이지: <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener noreferrer">Apple 문제 리포트</a></li>
            <li>또는 설정 → Apple ID → 구독 → AirPass VPN → 환불 요청</li>
          </ul>
        </div>
        
        <div className="info-box">
          <p><strong>환불 관련 도움이 필요하시면:</strong></p>
          <p>📧 <a href="mailto:airpassvpn@gmail.com">airpassvpn@gmail.com</a>으로 문의해주세요.</p>
        </div>

        <h3>3.3 환불 처리 절차</h3>
        <ol>
          <li><strong>신청 접수:</strong> 앱 또는 이메일로 접수</li>
          <li><strong>검토:</strong> 1-2 영업일 내 검토</li>
          <li><strong>승인:</strong> 환불 승인 시 이메일 발송</li>
          <li><strong>환불:</strong> 원 결제 수단으로 환급 (3-5 영업일)</li>
          <li><strong>구독 종료:</strong> 환불 완료 시 구독 자동 종료</li>
        </ol>
      </div>

      <div className="legal-section">
        <h2>4. 환불 불가 사항</h2>

        <div className="warning-box">
          <p><strong>다음 경우 환불이 제한될 수 있습니다</strong></p>
          <ul>
            <li><strong>구독 후 30일 경과:</strong> 환불 보장 기간 초과</li>
            <li><strong>이용약관 위반:</strong> 불법 활동, 계정 공유, 시스템 악용 등</li>
            <li><strong>과도한 사용:</strong> 비정상적인 대용량 트래픽 (일 1TB 이상)</li>
            <li><strong>반복적 환불 요청:</strong> 동일 계정으로 2회 이상 환불 이력</li>
            <li><strong>제3자 거래:</strong> 타인에게 양도 또는 판매한 계정</li>
          </ul>
        </div>

        <div className="legal-note">
          <p><strong>참고:</strong> 무료 체험 기간 중 취소는 환불 제한 대상이 아닙니다.</p>
        </div>
      </div>

      <div className="legal-section">
        <h2>5. 자동 갱신 및 취소</h2>

        <h3>5.1 자동 갱신 안내</h3>
        <ul>
          <li>모든 구독은 자동으로 갱신됩니다</li>
          <li>갱신 7일 전 이메일 알림 발송</li>
          <li>갱신 방지: 갱신일 최소 24시간 전 취소 필요</li>
        </ul>

        <h3>5.2 구독 취소 방법</h3>
        <p><strong>언제든 구독을 취소할 수 있습니다</strong></p>
        <ul>
          <li><strong>앱 내:</strong> 설정 → 구독 관리 → 취소</li>
          <li><strong>Google Play:</strong> Play 스토어 → 구독 → 취소</li>
          <li><strong>App Store:</strong> 설정 → 구독 → 취소</li>
        </ul>

        <div className="info-box">
          <p><strong>취소 시 주의사항:</strong></p>
          <ul>
            <li>현재 구독 기간은 유지됩니다</li>
            <li>구독 만료일까지 서비스 이용 가능</li>
            <li>만료 후 자동으로 무료 플랜 전환</li>
          </ul>
        </div>
      </div>

      <div className="legal-section">
        <h2>6. 환불 관련 FAQ</h2>

        <div className="faq-item">
          <h4>Q1. 무료 체험 중 취소하면 요금이 청구되나요?</h4>
          <p>아니요. 7일 무료 체험 기간 중 언제든 취소하시면 비용이 청구되지 않습니다.</p>
        </div>

        <div className="faq-item">
          <h4>Q2. 환불 신청 후 얼마나 걸리나요?</h4>
          <p>신청 후 3-5 영업일 내 처리됩니다. 실제 환급은 카드사에 따라 추가 1-3일 소요될 수 있습니다.</p>
        </div>

        <div className="faq-item">
          <h4>Q3. 부분 사용 후 환불 시 얼마를 돌려받나요?</h4>
          <p>사용한 기간을 제외한 일할 계산 금액이 환불됩니다. 정확한 금액은 환불 신청 시 안내됩니다.</p>
        </div>

        <div className="faq-item">
          <h4>Q4. 1년 플랜 구매 후 1개월만 써도 환불 가능한가요?</h4>
          <p>네, 30일 이내 신청 시 가능합니다. 사용한 1개월 비용을 제외한 금액이 환불됩니다.</p>
        </div>

        <div className="faq-item">
          <h4>Q5. 구독 취소와 환불의 차이는?</h4>
          <p>• 구독 취소: 다음 갱신을 중단 (현재 기간은 유지)<br/>
          • 환불: 즉시 구독 종료 및 잔여 금액 반환</p>
        </div>

        <div className="faq-item">
          <h4>Q6. Google/Apple에서 직접 환불 요청해도 되나요?</h4>
          <p>3일 이내는 스토어에서 직접 가능합니다. 4일 이후는 저희에게 직접 신청해주세요.</p>
        </div>
      </div>

      <div className="legal-section">
        <h2>7. 연락처</h2>
        
        <div className="contact-box">
          <p><strong>환불 관련 문의</strong></p>
          <p>📧 이메일: <a href="mailto:airpassvpn@gmail.com">airpassvpn@gmail.com</a></p>
          <p>🏢 Guardian Net Co., Ltd. (주식회사 가디언넷)</p>
          <p>⏰ 응답 시간: 영업일 기준 24시간 내</p>
        </div>
      </div>

      <div className="legal-footer-note">
        <p>본 환불 정책은 전자상거래 등에서의 소비자보호에 관한 법률을 준수합니다.</p>
        <p>환불 정책은 사전 공지 후 변경될 수 있으며, 변경 시 웹사이트에 공지합니다.</p>
      </div>
    </LegalLayout>
  )
}

export default Refund
