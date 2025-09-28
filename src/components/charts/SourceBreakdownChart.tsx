"use client";

import { useMemo, useState } from "react";
import {
  ComposedChart, // ⬅️ BarChart 대신 ComposedChart를 import
  Bar,
  Line, // ⬅️ Line을 추가로 import
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Company, GhgEmission } from "@/lib/data";
import styles from "./SourceBreakdownChart.module.css";

// 1. Props 타입 수정: 선택된 회사 ID와 전체 회사 목록을 받도록 변경
interface SourceBreakdownChartProps {
  selectedCompanyId: string;
  allCompanies: Company[];
}

const SOURCES = [
  { name: "gasoline", color: "#8884d8" },
  { name: "lpg", color: "#82ca9d" },
  { name: "diesel", color: "#ffc658" },
];

export function SourceBreakdownChart({ selectedCompanyId, allCompanies }: SourceBreakdownChartProps) {
  const [activeSources, setActiveSources] = useState({
    gasoline: true,
    lpg: true,
    diesel: true,
  });

  const handleFilterChange = (sourceName: string) => {
    setActiveSources((prev) => ({
      ...prev,
      [sourceName]: !prev[sourceName],
    }));
  };

  // 2. useMemo 로직 전체 수정: 평균 계산 로직 추가
  const chartDataWithAverage = useMemo(() => {
    const selectedCompany = allCompanies.find(c => c.id === selectedCompanyId);
    if (!selectedCompany) return [];

    // --- 평균 계산 로직 ---
    const monthlyTotals: { [yearMonth: string]: { sum: number, count: number } } = {};
    const otherCompanies = allCompanies.filter(c => c.id !== selectedCompanyId);

    otherCompanies.forEach(company => {
      const companyMonthlySum: { [yearMonth: string]: number } = {};
      company.emissions.forEach(e => {
        companyMonthlySum[e.yearMonth] = (companyMonthlySum[e.yearMonth] || 0) + e.emissions;
      });

      Object.entries(companyMonthlySum).forEach(([yearMonth, sum]) => {
        if (!monthlyTotals[yearMonth]) monthlyTotals[yearMonth] = { sum: 0, count: 0 };
        monthlyTotals[yearMonth].sum += sum;
        monthlyTotals[yearMonth].count += 1;
      });
    });

    const monthlyAverages: { [yearMonth: string]: number } = {};
    Object.entries(monthlyTotals).forEach(([yearMonth, data]) => {
      monthlyAverages[yearMonth] = data.sum / data.count;
    });
    // --- 평균 계산 끝 ---

    // --- 선택된 회사 데이터 가공 ---
    const dataMap = new Map<string, { yearMonth: string;[key: string]: any }>();
    selectedCompany.emissions.forEach((emission) => {
      const { yearMonth, source, emissions } = emission;
      if (!dataMap.has(yearMonth)) {
        dataMap.set(yearMonth, { yearMonth });
      }
      const monthData = dataMap.get(yearMonth)!;
      monthData[source] = (monthData[source] || 0) + emissions;
    });

    // --- 평균 데이터와 회사 데이터 병합 ---
    const finalData = Array.from(dataMap.values()).sort((a, b) => a.yearMonth.localeCompare(b.yearMonth));

    return finalData.map(data => ({
      ...data,
      average: monthlyAverages[data.yearMonth] || 0,
    }));

  }, [selectedCompanyId, allCompanies]);

  return (
    <div className={styles.container}>
      {/* (필터 UI는 이전과 동일) */}
      <div className={styles.filterContainer}>{/* ... */}</div>

      <ResponsiveContainer width="100%" height={300}>
        {/* 3. BarChart를 ComposedChart로 변경 */}
        <ComposedChart data={chartDataWithAverage}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="yearMonth" />
          <YAxis />
          <Tooltip />
          <Legend />

          {/* Bar 렌더링 부분 (이전과 동일) */}
          {SOURCES.map((source) =>
            activeSources[source.name] ? (
              <Bar key={source.name} dataKey={source.name} stackId="a" fill={source.color} name={source.name} />
            ) : null
          )}

          {/* 4. 평균값을 보여줄 Line 추가 */}
          <Line
            type="monotone"
            dataKey="average"
            stroke="#ff7300"
            strokeDasharray="5 5"
            dot={false}
            name="Peer Average"
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
