import { fetchCompanies } from "@/lib/api";
import { CompanySummary, DashboardData } from "@/lib/data";
import { TotalEmissionsChart } from "@/components/charts/TotalEmissionsChart";
import Link from "next/link";
import styles from "./page.module.css"; // 1. CSS Module import

async function processDashboardData(): Promise<DashboardData> {
  const companies = await fetchCompanies();
  if (!companies || companies.length === 0) {
    return {
      companies: [],
      latestMonthTotal: 0,
      changePercent: 0, // prevMonthTotal이 없으므로 changePercent도 0으로 반환
      topEmitter: { name: "N/A" },
      sortedCompanies: [],
    };
  }

  // emissions 배열이 비어있을 수 있는 엣지 케이스 처리
  if (!companies[0].emissions || companies[0].emissions.length === 0) {
    // 처리할 데이터가 없으므로 초기 상태 반환
    return {
      companies,
      latestMonthTotal: 0,
      changePercent: 0,
      topEmitter: { name: "N/A" },
      sortedCompanies: [],
    }
  }

  const sortedEmissions = [...companies[0].emissions].sort((a, b) =>
    b.yearMonth.localeCompare(a.yearMonth)
  );

  const latestMonth = sortedEmissions[0].yearMonth;
  const prevMonth = sortedEmissions[1]?.yearMonth;

  let latestMonthTotal = 0;
  let prevMonthTotal = 0;
  // 타입을 위에서 정의한 CompanySummary[]로 지정합니다.
  const companyLatestEmissions: CompanySummary[] = [];

  companies.forEach(company => {
    const latestEmissionEntry = company.emissions.find(e => e.yearMonth === latestMonth);
    const prevEmissionEntry = company.emissions.find(e => e.yearMonth === prevMonth);

    const latestEmissionValue = latestEmissionEntry ? latestEmissionEntry.emissions : 0;
    const prevEmissionValue = prevEmissionEntry ? prevEmissionEntry.emissions : 0;

    latestMonthTotal += latestEmissionValue;
    prevMonthTotal += prevEmissionValue;

    companyLatestEmissions.push({
      id: company.id,
      name: company.name,
      country: company.country,
      emissions: latestEmissionValue,
    });
  });

  const sortedCompanies = companyLatestEmissions.sort((a, b) => b.emissions - a.emissions);
  const topEmitter = sortedCompanies[0] || { name: "N/A" };
  const changePercent = prevMonthTotal === 0 ? 0 : ((latestMonthTotal - prevMonthTotal) / prevMonthTotal) * 100;

  return { companies, latestMonthTotal, changePercent, topEmitter, sortedCompanies };
}


type KpiCardProps = {
  title: string;
  value: string;
  change?: string;
  isNegative?: boolean;
};

const KpiCard = ({ title, value, change, isNegative }: KpiCardProps) => (
  <div className={styles.kpiCard}>
    <h4>{title}</h4>
    <p>{value}</p>
    {change && (
      <small className={isNegative ? styles.negative : ""}>{change}</small>
    )}
  </div>
);



export default async function DashboardPage() {
  const { companies, latestMonthTotal, changePercent, topEmitter, sortedCompanies } =
    await processDashboardData();

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1>Dashboard</h1>
        <p>This is the main dashboard where visualizations will be shown.</p>
      </header>

      {/* 4. KPI 카드 그리드 렌더링 */}
      <div className={styles.kpiGrid}>
        <KpiCard
          title="Latest Month Total Emissions"
          value={`${latestMonthTotal.toLocaleString()} tons`}
          change={`${changePercent > 0 ? '▲' : '▼'} ${Math.abs(changePercent).toFixed(1)}% vs last month`}
          isNegative={changePercent > 0}
        />
        <KpiCard
          title="Estimated Tax (Latest Month)"
          value={`$${(latestMonthTotal * 50).toLocaleString()}`}
        />
        <KpiCard
          title="Top Emitter"
          value={topEmitter.name}
        />
        <KpiCard
          title="Total Affiliates"
          value={companies.length.toString()}
        />
      </div>

      {/* 5. 차트와 테이블을 담는 그리드 레이아웃 */}
      <div className={styles.contentGrid}>
        <div className={styles.chartContainer}>
          <TotalEmissionsChart companies={companies} />
        </div>
        <div className={styles.tableContainer}>
          <h3>Company Breakdown (Latest Month)</h3>
          <table className={styles.companyTable}>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Company</th>
                <th>Emissions (tons)</th>
              </tr>
            </thead>
            <tbody>
              {sortedCompanies.map((company, index) => (
                // 1. tr에 className을 추가하여 행 전체에 호버 효과를 줍니다.
                <tr key={company.id} className={styles.tableRow}>
                  <td>{index + 1}</td>
                  <td>
                    <Link href={`/dashboard/${company.id}`} className={styles.companyLink}>
                      <b>{company.name} ({company.country})
                        <span>›</span> </b>                      {/* 2. 시각적 단서를 위한 아이콘을 추가합니다. */}

                    </Link>
                  </td>
                  <td>{company.emissions.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
