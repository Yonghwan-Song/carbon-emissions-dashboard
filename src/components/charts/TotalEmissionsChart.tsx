"use client";

import React, { useMemo } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  TooltipProps,
} from "recharts";
import { Company, GhgEmission } from "@/lib/data"; // data.ts 파일 경로에 맞게 수정하세요.
import { calculateSimpleEstimatedTax } from "@/lib/api";

type ChartData = {
  yearMonth: string;
  [companyName: string]: number | string; // e.g., 'Acme Corp': 120
};

type TotalEmissionsChartProps = {
  companies: Company[];
};

// 각 회사에 할당할 색상 배열
const COLORS = [
  "#8884d8",
  "#82ca9d",
  "#ffc658",
  "#ff8042",
  "#0088FE",
  "#00C49F",
];

export function TotalEmissionsChart({ companies }: TotalEmissionsChartProps) {
  // useMemo를 사용해 companies 데이터가 변경될 때만 차트 데이터를 다시 계산합니다.
  const chartData: ChartData[] = useMemo(() => {
    const dataMap = new Map<string, ChartData>();

    companies.forEach((company) => {
      company.emissions.forEach((greenHouseGas: GhgEmission) => {
        const { yearMonth, emissions } = greenHouseGas;

        if (!dataMap.has(yearMonth)) {
          dataMap.set(yearMonth, { yearMonth });
        }

        const monthData = dataMap.get(yearMonth)!;

        // 1. 해당 월에 이 회사의 기존 배출량 합계가 있는지 확인합니다.
        //    (없으면 기본값으로 0을 사용합니다.)
        const currentTotal = (monthData[company.name] as number) || 0;

        // 2. 기존 합계에 현재 배출량을 더해서 누적합니다.
        monthData[company.name] = currentTotal + emissions;
      });
    });

    const chartDataArr = Array.from(dataMap.values()).sort((a, b) =>
      a.yearMonth.localeCompare(b.yearMonth)
    );

    console.log("chartDataArr", chartDataArr);

    // Map을 배열로 변환하고 월 순서대로 정렬합니다.
    return chartDataArr;
  }, [companies]);

  if (!companies || companies.length === 0) {
    return <div>No data to display.</div>;
  }

  return (
    <div style={{ width: "100%", height: 400 }}>
      <ResponsiveContainer>
        <AreaChart
          data={chartData}
          margin={{
            top: 10,
            right: 30,
            left: 20,
            bottom: 0,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="yearMonth" />
          <YAxis
            label={{
              value: "Emissions (tons)",
              angle: -90,
              position: "insideLeft",
            }}
          />
          <Tooltip content={<CustomTooltip />} />

          {/* companies 배열을 순회하며 각 회사에 대한 Area를 생성합니다. */}
          {companies.map((company, index) => (
            <Area
              key={company.id}
              type="monotone"
              dataKey={company.name} // dataKey를 회사 이름으로 설정
              stackId="1" // 모든 Area가 동일한 stackId를 가짐
              stroke={COLORS[index % COLORS.length]}
              fill={COLORS[index % COLORS.length]}
              fillOpacity={0.6}
              name={company.name}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

// 커스텀 툴팁 컴포넌트
function CustomTooltip({
  active,
  payload,
  label,
}: TooltipProps<number, string>) {
  if (active && payload && payload.length) {
    // payload를 역순으로 정렬하여 툴팁에 표시
    const reversedPayload = [...payload].reverse();
    const totalEmissions = payload.reduce(
      (sum, entry) => sum + (entry.value || 0),
      0
    );

    const estimatedTax = calculateSimpleEstimatedTax(totalEmissions);

    return (
      <div
        style={{
          backgroundColor: "#ffffff",
          border: "1px solid #cccccc",
          padding: "10px",
          borderRadius: "4px",
        }}
      >
        <p style={{ fontWeight: "bold" }}>{label}</p>
        <hr style={{ margin: "5px 0" }} />
        {reversedPayload.map((entry, index) => (
          <p key={`item-${index}`} style={{ color: entry.color }}>
            {`${entry.name}: ${entry.value?.toLocaleString()} tons`}
          </p>
        ))}
        <hr style={{ margin: "5px 0" }} />
        <p style={{ fontWeight: "bold" }}>
          {`Total Emissions: ${totalEmissions.toLocaleString()} tons`}
        </p>
        {/* 3. 계산된 예상 세금 값을 툴팁에 추가하여 보여줍니다. */}
        <p style={{ fontWeight: "bold", color: "#c0392b" }}>
          {`Estimated Tax: $${estimatedTax.toLocaleString()}`}
        </p>
      </div>
    );
  }
  return null;
}
//#endregion
