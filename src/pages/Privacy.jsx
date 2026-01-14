import React from 'react'
import LegalLayout from '../components/legal/LegalLayout'

const Privacy = () => {
  return (
    <LegalLayout 
      title="개인정보처리방침" 
      lastUpdated="2024년 12월 10일"
    >
      <section className="legal-section">
        <h2>1. 개인정보의 수집 및 이용 목적</h2>
        <p>
          Guardian Net Co., Ltd. (이하 "회사")는 다음의 목적을 위하여 개인정보를 처리합니다. 
          처리하고 있는 개인정보는 다음의 목적 이외의 용도로는 이용되지 않으며, 이용 목적이 
          변경되는 경우에는 개인정보 보호법 제18조에 따라 별도의 동의를 받는 등 필요한 조치를 
          이행할 예정입니다.
        </p>
        <ul>
          <li><strong>서비스 제공:</strong> AirPass VPN 서비스 이용을 위한 회원 관리, VPN 연결, 서버 제공</li>
          <li><strong>결제 처리:</strong> 유료 서비스 이용에 따른 요금 결제 및 정산</li>
          <li><strong>고객 지원:</strong> 문의사항 처리, 불만 처리, 공지사항 전달</li>
          <li><strong>서비스 개선:</strong> 서비스 이용 통계 분석 및 품질 개선</li>
          <li><strong>마케팅:</strong> 신규 서비스 개발, 이벤트 정보 제공 (사전 동의 시)</li>
        </ul>
      </section>

      <section className="legal-section">
        <h2>2. 수집하는 개인정보 항목</h2>
        <h3>2.1 회원가입 시</h3>
        <ul>
          <li><strong>필수항목:</strong> 이메일 주소, 비밀번호(암호화 저장)</li>
          <li><strong>소셜 로그인 시:</strong> Google/Naver 계정 정보(이메일, 프로필 사진, 이름)</li>
        </ul>

        <h3>2.2 서비스 이용 시</h3>
        <ul>
          <li>VPN 연결 시작/종료 시간</li>
          <li>데이터 사용량</li>
          <li>선택한 서버 위치</li>
          <li>기기 정보(OS 종류, 앱 버전)</li>
          <li>서비스 이용 기록, 접속 로그</li>
        </ul>

        <h3>2.3 결제 시</h3>
        <ul>
          <li>결제 정보(카드번호는 PG사에서 암호화 처리, 회사는 저장하지 않음)</li>
          <li>구매 내역, 결제 승인번호</li>
        </ul>

        <p className="legal-note">
          <strong>※ 로그 정책:</strong> 회사는 사용자의 프라이버시 보호를 위해 최소한의 로그만을 
          수집합니다. 방문한 웹사이트 주소, 다운로드한 파일, 실제 IP 주소는 수집하지 않습니다.
        </p>
      </section>

      <section className="legal-section">
        <h2>3. 개인정보의 처리 및 보유 기간</h2>
        <p>
          회사는 법령에 따른 개인정보 보유·이용기간 또는 정보주체로부터 개인정보를 수집 시에 
          동의받은 개인정보 보유·이용기간 내에서 개인정보를 처리·보유합니다.
        </p>
        <ul>
          <li><strong>회원 정보:</strong> 회원 탈퇴 시까지</li>
          <li><strong>VPN 연결 로그:</strong> 수집 후 30일 이내 자동 삭제</li>
          <li><strong>결제 정보:</strong> 전자상거래법에 따라 5년간 보관</li>
          <li><strong>고객 문의 기록:</strong> 처리 완료 후 3년간 보관</li>
        </ul>
        <p>
          단, 관계 법령 위반에 따른 수사·조사 등이 진행 중인 경우에는 해당 수사·조사 
          종료 시까지 보관합니다.
        </p>
      </section>

      <section className="legal-section">
        <h2>4. 개인정보의 제3자 제공</h2>
        <p>
          회사는 원칙적으로 이용자의 개인정보를 제3자에게 제공하지 않습니다. 
          다만, 아래의 경우에는 예외로 합니다.
        </p>
        <ul>
          <li>이용자가 사전에 동의한 경우</li>
          <li>법령의 규정에 의거하거나, 수사 목적으로 법령에 정해진 절차와 방법에 따라 수사기관의 요구가 있는 경우</li>
        </ul>

        <h3>4.1 서비스 제공을 위한 처리 위탁</h3>
        <table className="legal-table">
          <thead>
            <tr>
              <th>수탁업체</th>
              <th>위탁 업무 내용</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Firebase (Google)</td>
              <td>회원 인증, 데이터베이스 관리</td>
            </tr>
            <tr>
              <td>PG사 (결제대행사)</td>
              <td>유료 서비스 결제 처리</td>
            </tr>
            <tr>
              <td>AWS / 클라우드 서비스</td>
              <td>서버 호스팅, VPN 서비스 제공</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="legal-section">
        <h2>5. 정보주체의 권리·의무 및 행사방법</h2>
        <p>
          이용자는 개인정보주체로서 다음과 같은 권리를 행사할 수 있습니다.
        </p>
        <ul>
          <li>개인정보 열람 요구</li>
          <li>개인정보 정정 요구</li>
          <li>개인정보 삭제 요구</li>
          <li>개인정보 처리 정지 요구</li>
        </ul>
        <p>
          위 권리 행사는 서면, 이메일 등을 통하여 하실 수 있으며, 회사는 이에 대해 지체 없이 
          조치하겠습니다. 또한, 앱 내 '설정 → 계정 관리'에서 직접 정보를 수정하거나 
          계정을 삭제할 수 있습니다.
        </p>
      </section>

      <section className="legal-section">
        <h2>6. 개인정보의 파기</h2>
        <p>
          회사는 개인정보 보유기간의 경과, 처리목적 달성 등 개인정보가 불필요하게 되었을 때에는 
          지체없이 해당 개인정보를 파기합니다.
        </p>
        <ul>
          <li><strong>파기 절차:</strong> 이용자가 입력한 정보는 목적 달성 후 내부 방침 및 관련 법령에 따라 일정 기간 저장된 후 파기됩니다.</li>
          <li><strong>파기 방법:</strong> 전자적 파일은 복구 불가능한 방법으로 영구 삭제하며, 종이 문서는 분쇄기로 분쇄하거나 소각합니다.</li>
        </ul>
      </section>

      <section className="legal-section">
        <h2>7. 개인정보 보호책임자</h2>
        <p>
          회사는 개인정보 처리에 관한 업무를 총괄해서 책임지고, 개인정보 처리와 관련한 
          정보주체의 불만처리 및 피해구제 등을 위하여 아래와 같이 개인정보 보호책임자를 
          지정하고 있습니다.
        </p>
        <div className="legal-contact-box">
          <p><strong>개인정보 보호책임자</strong></p>
          <p>회사명: Guardian Net Co., Ltd. (주식회사 가디언넷)</p>
          <p>이메일: airpassvpn@gmail.com</p>
          <p>전화: 070-8766-1112</p>
        </div>
      </section>

      <section className="legal-section">
        <h2>8. 개인정보의 안전성 확보 조치</h2>
        <p>
          회사는 개인정보의 안전성 확보를 위해 다음과 같은 조치를 취하고 있습니다.
        </p>
        <ul>
          <li><strong>관리적 조치:</strong> 내부관리계획 수립·시행, 정기적 직원 교육 등</li>
          <li><strong>기술적 조치:</strong> 개인정보처리시스템 접근권한 관리, 접근통제시스템 설치, 고유식별정보 암호화, 보안프로그램 설치</li>
          <li><strong>물리적 조치:</strong> 전산실, 자료보관실 등의 접근통제</li>
          <li><strong>VPN 암호화:</strong> WireGuard 프로토콜 기반 군사급 암호화 적용</li>
        </ul>
      </section>

      <section className="legal-section">
        <h2>9. 개인정보 자동 수집 장치의 설치·운영 및 거부</h2>
        <p>
          회사는 서비스 이용 과정에서 다음과 같은 정보가 자동으로 생성되어 수집될 수 있습니다.
        </p>
        <ul>
          <li>접속 IP 주소 (VPN 연결 시 익명화 처리)</li>
          <li>서비스 이용 기록</li>
          <li>기기 정보 (OS, 앱 버전)</li>
        </ul>
      </section>

      <section className="legal-section">
        <h2>10. 개인정보처리방침의 변경</h2>
        <p>
          이 개인정보처리방침은 시행일로부터 적용되며, 법령 및 방침에 따른 변경내용의 추가, 
          삭제 및 정정이 있는 경우에는 변경사항의 시행 7일 전부터 공지사항을 통하여 
          고지할 것입니다.
        </p>
      </section>

      <section className="legal-section">
        <h2>11. 만 14세 미만 아동의 개인정보 처리</h2>
        <p>
          회사는 만 14세 미만 아동의 개인정보를 수집하지 않으며, 만 14세 미만 아동은 
          AirPass VPN 서비스를 이용할 수 없습니다.
        </p>
      </section>

      <div className="legal-footer-note">
        <p><strong>부칙</strong></p>
        <p>본 방침은 2024년 12월 10일부터 시행됩니다.</p>
      </div>
    </LegalLayout>
  )
}

export default Privacy
