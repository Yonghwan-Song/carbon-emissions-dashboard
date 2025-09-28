import Link from "next/link"; // Link 컴포넌트 import
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      {/* 새로 만든 클래스 적용 */}
      <div className={styles.welcomeBox}>
        <h1>탄소 배출량 대시보드</h1>
        <p>
          이 프로젝트는 기업별 탄소 배출량 데이터를 시각화하고 분석합니다.
          <br />
          아래 버튼을 눌러 대시보드를 확인하세요.
        </p>
        {/* 행동 유도 버튼 추가 */}
        <Link href="/dashboard" className={styles.ctaButton}>
          대시보드 보러가기
        </Link>
      </div>
    </main>
  );
}
