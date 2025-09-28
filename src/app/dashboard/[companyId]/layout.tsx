import { fetchCompanies } from "@/lib/api";
import Link from "next/link";
import styles from "./layout.module.css";
import { Company } from "@/lib/data";

// 이 레이아웃은 특정 companyId 페이지에만 적용됩니다.
export default async function CompanyDetailLayout({
  children, // page.tsx가 이 children으로 들어옵니다.
  params,
}: {
  children: React.ReactNode;
  params: { companyId: string };
}) {
  // 1. 사이드바를 그리기 위해 '모든' 회사 목록을 불러옵니다.
  const allCompanies: Company[] = await fetchCompanies();
  const currentCompanyId = params.companyId;

  return (
    <div className={styles.container}>
      {/* 왼쪽 사이드바 */}
      <aside className={styles.sidebar}>
        <nav>
          <h3 className={styles.sidebarTitle}>Affiliates</h3>
          <ul>
            {allCompanies.map((company) => (
              <li key={company.id}>
                <Link
                  href={`/dashboard/${company.id}`}
                  // 현재 보고 있는 회사 링크에 하이라이트 스타일을 적용합니다.
                  className={
                    company.id === currentCompanyId ? styles.activeLink : ""
                  }
                >
                  {company.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* 오른쪽 메인 컨텐츠 영역 (page.tsx가 렌더링될 자리) */}
      <main className={styles.mainContent}>{children}</main>
    </div>
  );
}
