import React from 'react'
import LegalLayout from '../components/legal/LegalLayout'

const DeleteAccount = () => {
  return (
    <LegalLayout 
      title="계정 삭제 안내" 
      lastUpdated="2024년 12월 10일"
    >
      <section className="legal-section">
        <h2>1. 계정 삭제 개요</h2>
        <p>
          AirPass VPN 서비스를 더 이상 이용하지 않으시거나 개인정보 삭제를 원하시는 경우, 
          언제든지 계정을 삭제하실 수 있습니다.
        </p>
        <div className="warning-box">
          <p><strong>⚠️ 중요 안내</strong></p>
          <p>계정 삭제 시 모든 개인정보와 서비스 이용 기록이 영구적으로 삭제되며, 
          <strong>삭제된 정보는 복구할 수 없습니다.</strong></p>
        </div>
      </section>

      <section className="legal-section">
        <h2>2. 계정 삭제 전 확인사항</h2>
        <p>계정 삭제를 진행하기 전에 다음 사항을 반드시 확인해주세요:</p>
        
        <h3>2.1 삭제되는 정보</h3>
        <ul>
          <li>✅ 회원 정보 (이메일, 이름, 프로필 등)</li>
          <li>✅ VPN 연결 기록 및 사용 로그</li>
          <li>✅ 서비스 이용 설정 및 선호도</li>
          <li>✅ 문의 내역 및 고객 지원 기록</li>
          <li>✅ 저장된 서버 즐겨찾기</li>
        </ul>

        <h3>2.2 유료 구독 관련</h3>
        <div className="info-box">
          <p><strong>💡 유료 구독 중인 경우:</strong></p>
          <ul>
            <li>계정 삭제 시 <strong>자동으로 구독이 취소</strong>됩니다</li>
            <li>남은 구독 기간에 대한 환불을 원하시면 <strong>먼저 환불 신청</strong>을 하신 후 계정을 삭제하시기 바랍니다</li>
            <li>계정 삭제만 진행하시면 환불 없이 구독이 즉시 종료됩니다</li>
            <li>환불 정책은 <a href="/refund">환불규정</a>을 참조하세요</li>
          </ul>
        </div>

        <h3>2.3 복구 불가능</h3>
        <p>
          계정 삭제 후에는 <strong>어떠한 경우에도 계정 및 데이터를 복구할 수 없습니다.</strong> 
          신중하게 결정해주시기 바랍니다.
        </p>
      </section>

      <section className="legal-section">
        <h2>3. 계정 삭제 방법</h2>
        <p>계정 삭제는 다음 두 가지 방법으로 신청하실 수 있습니다:</p>

        <h3>방법 1: 앱 내에서 직접 삭제 (추천)</h3>
        <ol>
          <li>AirPass VPN 앱 실행 후 로그인</li>
          <li>'설정' 메뉴 선택</li>
          <li>'계정 관리' 선택</li>
          <li>하단의 <strong>'계정 삭제'</strong> 버튼 클릭</li>
          <li>삭제 사유 선택 (선택사항)</li>
          <li>비밀번호 입력하여 본인 확인</li>
          <li>'삭제 확인' 버튼을 눌러 최종 확인</li>
          <li>계정 삭제 완료</li>
        </ol>

        <h3>방법 2: 이메일로 삭제 요청</h3>
        <p>앱에 접근할 수 없는 경우, 이메일로 계정 삭제를 요청하실 수 있습니다.</p>
        <div className="info-box">
          <p><strong>📧 계정 삭제 요청 이메일:</strong> airpassvpn@gmail.com</p>
          <p><strong>제목:</strong> [계정 삭제 요청] 회원 이메일 주소</p>
          <p><strong>내용 포함 사항:</strong></p>
          <ul>
            <li>가입 시 사용한 이메일 주소</li>
            <li>계정 삭제를 원하시는 사유 (선택사항)</li>
            <li>본인 확인을 위한 추가 정보 (가입일, 마지막 로그인 날짜 등)</li>
          </ul>
        </div>
        <p className="note">
          ※ 보안을 위해 이메일로 요청 시 신원 확인 절차가 진행되며, 
          확인 후 1-3 영업일 이내 처리됩니다.
        </p>
      </section>

      <section className="legal-section">
        <h2>4. 계정 삭제 처리 절차</h2>
        
        <h3>4.1 즉시 삭제 (앱 내)</h3>
        <ol>
          <li><strong>삭제 신청:</strong> 앱에서 계정 삭제 버튼 클릭</li>
          <li><strong>본인 확인:</strong> 비밀번호 입력</li>
          <li><strong>최종 확인:</strong> 경고 메시지 확인 및 동의</li>
          <li><strong>즉시 처리:</strong> 계정 및 개인정보 즉시 삭제</li>
          <li><strong>로그아웃:</strong> 자동으로 로그아웃 처리</li>
        </ol>

        <h3>4.2 이메일 신청 시</h3>
        <ol>
          <li><strong>접수:</strong> 이메일 접수 후 24시간 이내 확인 메일 발송</li>
          <li><strong>본인 확인:</strong> 추가 인증 절차 진행 (필요 시)</li>
          <li><strong>처리:</strong> 본인 확인 완료 후 1-3 영업일 이내 계정 삭제</li>
          <li><strong>완료 통보:</strong> 계정 삭제 완료 메일 발송</li>
        </ol>
      </section>

      <section className="legal-section">
        <h2>5. 계정 삭제 유예 기간</h2>
        <p>
          실수로 계정을 삭제하는 것을 방지하기 위해, 회사는 선택적으로 
          <strong>7일 유예 기간</strong>을 제공할 수 있습니다.
        </p>
        <ul>
          <li><strong>유예 기간 중:</strong> 계정은 비활성화되지만 데이터는 보존됩니다</li>
          <li><strong>철회 가능:</strong> 유예 기간 내 로그인 시 삭제 요청을 철회할 수 있습니다</li>
          <li><strong>자동 삭제:</strong> 유예 기간 경과 후 자동으로 완전 삭제됩니다</li>
          <li><strong>즉시 삭제 선택:</strong> 원하시는 경우 유예 기간 없이 즉시 삭제도 가능합니다</li>
        </ul>
      </section>

      <section className="legal-section">
        <h2>6. 법적 보관 의무 데이터</h2>
        <p>
          계정 삭제 시 대부분의 개인정보는 즉시 삭제되나, 
          관련 법령에 따라 일부 정보는 일정 기간 보관됩니다.
        </p>
        
        <h3>6.1 법령에 따른 보관</h3>
        <table className="legal-table">
          <thead>
            <tr>
              <th>보관 항목</th>
              <th>보관 기간</th>
              <th>근거 법령</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>계약 또는 청약철회 등에 관한 기록</td>
              <td>5년</td>
              <td>전자상거래법</td>
            </tr>
            <tr>
              <td>대금결제 및 재화 등의 공급에 관한 기록</td>
              <td>5년</td>
              <td>전자상거래법</td>
            </tr>
            <tr>
              <td>소비자 불만 또는 분쟁처리에 관한 기록</td>
              <td>3년</td>
              <td>전자상거래법</td>
            </tr>
            <tr>
              <td>통신비밀보호법에 따른 로그 기록</td>
              <td>3개월</td>
              <td>통신비밀보호법</td>
            </tr>
          </tbody>
        </table>

        <h3>6.2 보관 방식</h3>
        <p>법령에 따라 보관되는 정보는:</p>
        <ul>
          <li>다른 정보와 분리되어 별도 저장됩니다</li>
          <li>법령이 정한 목적 외에는 사용되지 않습니다</li>
          <li>보관 기간 만료 시 자동으로 완전 삭제됩니다</li>
          <li>암호화되어 안전하게 보관됩니다</li>
        </ul>
      </section>

      <section className="legal-section">
        <h2>7. 계정 삭제 후 서비스 이용</h2>
        
        <h3>7.1 재가입</h3>
        <p>
          계정 삭제 후에도 동일한 이메일 주소로 언제든지 재가입할 수 있습니다. 
          단, 이전 계정의 데이터는 복구되지 않으며 새로운 계정으로 시작됩니다.
        </p>

        <h3>7.2 소셜 로그인 계정</h3>
        <p>
          Google, Naver 등 소셜 계정으로 가입한 경우, 
          AirPass VPN 계정 삭제 후에도 해당 소셜 계정은 영향을 받지 않습니다.
        </p>
      </section>

      <section className="legal-section">
        <h2>8. 계정 삭제 대안</h2>
        <p>
          계정을 완전히 삭제하기 전에 다음과 같은 대안을 고려해보실 수 있습니다:
        </p>

        <h3>8.1 일시 정지</h3>
        <p>
          일정 기간 서비스를 이용하지 않으실 예정이라면, 
          계정 삭제 대신 <strong>구독 취소</strong>를 통해 무료 플랜으로 전환하실 수 있습니다.
        </p>
        <ul>
          <li>계정 정보는 유지됩니다</li>
          <li>무료 플랜으로 기본 서비스 이용 가능</li>
          <li>언제든지 유료 플랜으로 재전환 가능</li>
        </ul>

        <h3>8.2 개인정보 수정</h3>
        <p>
          개인정보 변경이 필요한 경우, 
          계정 삭제 없이 '설정 → 계정 관리'에서 정보를 수정하실 수 있습니다.
        </p>
      </section>

      <section className="legal-section">
        <h2>9. 자주 묻는 질문 (FAQ)</h2>
        
        <div className="faq-item">
          <h4>Q: 계정 삭제 후 환불이 가능한가요?</h4>
          <p><strong>A:</strong> 계정 삭제와 환불은 별개의 절차입니다. 
          유료 구독 기간이 남아있는 경우, 계정 삭제 전에 먼저 환불 신청을 해주시기 바랍니다. 
          환불 정책은 <a href="/refund">환불규정</a>을 참조하세요.</p>
        </div>

        <div className="faq-item">
          <h4>Q: 삭제된 계정을 복구할 수 있나요?</h4>
          <p><strong>A:</strong> 아니요, 계정이 완전히 삭제되면 복구가 불가능합니다. 
          유예 기간(7일)을 선택하신 경우에만 해당 기간 내 복구 가능합니다.</p>
        </div>

        <div className="faq-item">
          <h4>Q: 계정 삭제 시 결제 정보도 삭제되나요?</h4>
          <p><strong>A:</strong> 네, 회사가 보유한 모든 결제 정보는 즉시 삭제됩니다. 
          단, 전자상거래법에 따라 거래 기록은 5년간 보관됩니다.</p>
        </div>

        <div className="faq-item">
          <h4>Q: 삭제한 이메일로 다시 가입할 수 있나요?</h4>
          <p><strong>A:</strong> 네, 가능합니다. 
          계정 삭제 후 동일한 이메일 주소로 언제든지 재가입하실 수 있습니다.</p>
        </div>

        <div className="faq-item">
          <h4>Q: 계정 삭제 후에도 이메일을 받을 수 있나요?</h4>
          <p><strong>A:</strong> 아니요, 계정 삭제 시 모든 마케팅 및 서비스 관련 이메일 수신이 
          자동으로 중단됩니다.</p>
        </div>
      </section>

      <section className="legal-section">
        <h2>10. 문의 및 지원</h2>
        <p>
          계정 삭제와 관련하여 문의사항이 있거나 도움이 필요하신 경우 
          언제든지 연락주시기 바랍니다.
        </p>
        <div className="contact-box">
          <p><strong>고객센터:</strong></p>
          <p>📧 이메일: airpassvpn@gmail.com</p>
          <p>📞 전화: 070-8766-1112</p>
          <p>⏰ 운영시간: 평일 09:00 - 18:00 (주말 및 공휴일 제외)</p>
          <p>💬 앱 내 채팅 상담: 24시간 이용 가능</p>
        </div>
        <p className="note">
          ※ 계정 삭제는 신중한 결정이 필요합니다. 
          삭제하기 전에 고객센터를 통해 상담받으시는 것을 권장드립니다.
        </p>
      </section>

      <div className="legal-footer-note">
        <p><strong>부칙</strong></p>
        <p>본 계정 삭제 안내는 2024년 12월 10일부터 시행됩니다.</p>
      </div>
    </LegalLayout>
  )
}

export default DeleteAccount
