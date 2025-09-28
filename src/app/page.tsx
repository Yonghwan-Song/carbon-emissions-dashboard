import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <div>
        <h1>탄소 배출량 대시보드</h1>
        <p>메인 페이지입니다. 네비게이션을 통해 대시보드로 이동하세요.</p>
      </div>
    </main>
  );
}
