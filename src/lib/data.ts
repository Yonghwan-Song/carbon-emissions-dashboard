// lib/data.ts

// Type Definitions
export type GhgEmission = {
  yearMonth: string; // "2025-01"
  source: "gasoline" | "lpg" | "diesel";
  emissions: number; // tons of CO2 equivalent
};

export type Company = {
  id: string;
  name: string;
  country: string; // Country code
  emissions: GhgEmission[];
};

// 주제나 category가 정해져있지는 않고, 그냥 회사자체와만 약하게 연결되어 있음.
export type Post = {
  id: string;
  title: string;
  resourceUid: string; // Company.id  <---
  dateTime: string; // e.g., "2024-02"
  content: string;
};

// 테이블에 사용될, 가공된 회사 정보 타입을 정의합니다.
export type CompanySummary = {
  id: string;
  name: string;
  country: string;
  emissions: number; // 최신 월의 배출량만 포함
};

// processDashboardData 함수의 최종 반환 값 타입을 정의합니다.
export type DashboardData = {
  companies: Company[];
  latestMonthTotal: number;
  changePercent: number;
  topEmitter: CompanySummary | { name: string }; // 데이터가 없을 경우를 대비
  sortedCompanies: CompanySummary[];
};

// Available Countries
export const countries = ["US", "DE", "FR", "KR", "JP"];

// Companies (Dummy Data)
// export const companies: Company[] = [
//   {
//     id: "c1",
//     name: "Acme Corp",
//     country: "US",
//     emissions: [
//       { yearMonth: "2024-01", source: "gasoline", emissions: 120 },
//       { yearMonth: "2024-02", source: "gasoline", emissions: 110 },
//       { yearMonth: "2024-03", source: "gasoline", emissions: 95 },
//       { yearMonth: "2024-04", source: "gasoline", emissions: 130 },
//       { yearMonth: "2024-05", source: "gasoline", emissions: 140 },
//       { yearMonth: "2024-06", source: "gasoline", emissions: 125 },
//     ],
//   },
//   {
//     id: "c2",
//     name: "Globex",
//     country: "DE",
//     emissions: [
//       { yearMonth: "2024-01", source: "gasoline", emissions: 80 },
//       { yearMonth: "2024-02", source: "gasoline", emissions: 105 },
//       { yearMonth: "2024-03", source: "gasoline", emissions: 120 },
//       { yearMonth: "2024-04", source: "gasoline", emissions: 115 },
//       { yearMonth: "2024-05", source: "gasoline", emissions: 90 },
//       { yearMonth: "2024-06", source: "gasoline", emissions: 95 },
//     ],
//   },
//   {
//     id: "c3",
//     name: "Stark Industries",
//     country: "KR",
//     emissions: [
//       { yearMonth: "2024-01", source: "gasoline", emissions: 250 },
//       { yearMonth: "2024-02", source: "gasoline", emissions: 230 },
//       { yearMonth: "2024-03", source: "gasoline", emissions: 270 },
//       { yearMonth: "2024-04", source: "gasoline", emissions: 280 },
//       { yearMonth: "2024-05", source: "gasoline", emissions: 260 },
//       { yearMonth: "2024-06", source: "gasoline", emissions: 240 },
//     ],
//   },
//   {
//     id: "c4",
//     name: "Wayne Enterprises",
//     country: "JP",
//     emissions: [
//       { yearMonth: "2024-01", source: "gasoline", emissions: 180 },
//       { yearMonth: "2024-02", source: "gasoline", emissions: 190 },
//       { yearMonth: "2024-03", source: "gasoline", emissions: 170 },
//       { yearMonth: "2024-04", source: "gasoline", emissions: 200 },
//       { yearMonth: "2024-05", source: "gasoline", emissions: 210 },
//       { yearMonth: "2024-06", source: "gasoline", emissions: 205 },
//     ],
//   },
//   {
//     id: "c5",
//     name: "Cyberdyne Systems",
//     country: "FR",
//     emissions: [
//       { yearMonth: "2024-01", source: "gasoline", emissions: 90 },
//       { yearMonth: "2024-02", source: "gasoline", emissions: 85 },
//       { yearMonth: "2024-03", source: "gasoline", emissions: 100 },
//       { yearMonth: "2024-04", source: "gasoline", emissions: 110 },
//       { yearMonth: "2024-05", source: "gasoline", emissions: 105 },
//       { yearMonth: "2024-06", source: "gasoline", emissions: 115 },
//     ],
//   },
// ];


// 2. Companies 더미 데이터를 source에 맞게 수정

export const companies: Company[] = [
  {
    id: "c1",
    name: "Acme Corp",
    country: "US",
    emissions: [
      { yearMonth: "2024-01", source: "gasoline", emissions: 80 },
      { yearMonth: "2024-01", source: "diesel", emissions: 40 },
      { yearMonth: "2024-02", source: "gasoline", emissions: 70 },
      { yearMonth: "2024-02", source: "lpg", emissions: 40 },
      { yearMonth: "2024-03", source: "diesel", emissions: 95 },
      { yearMonth: "2024-04", source: "gasoline", emissions: 130 },
      { yearMonth: "2024-05", source: "gasoline", emissions: 90 },
      { yearMonth: "2024-05", source: "lpg", emissions: 50 },
      { yearMonth: "2024-06", source: "diesel", emissions: 125 },
    ],
  },
  {
    id: "c2",
    name: "Globex",
    country: "DE",
    emissions: [
      { yearMonth: "2024-01", source: "diesel", emissions: 80 },
      { yearMonth: "2024-02", source: "gasoline", emissions: 65 },
      { yearMonth: "2024-02", source: "lpg", emissions: 40 },
      { yearMonth: "2024-03", source: "gasoline", emissions: 120 },
      { yearMonth: "2024-04", source: "diesel", emissions: 115 },
      { yearMonth: "2024-05", source: "gasoline", emissions: 90 },
      { yearMonth: "2024-06", source: "lpg", emissions: 50 },
      { yearMonth: "2024-06", source: "diesel", emissions: 45 },
    ],
  },
  {
    id: "c3",
    name: "Stark Industries",
    country: "KR",
    emissions: [
      { yearMonth: "2024-01", source: "gasoline", emissions: 150 },
      { yearMonth: "2024-01", source: "diesel", emissions: 100 },
      { yearMonth: "2024-02", source: "gasoline", emissions: 230 },
      { yearMonth: "2024-03", source: "diesel", emissions: 270 },
      { yearMonth: "2024-04", source: "gasoline", emissions: 180 },
      { yearMonth: "2024-04", source: "lpg", emissions: 100 },
      { yearMonth: "2024-05", source: "gasoline", emissions: 260 },
      { yearMonth: "2024-06", source: "diesel", emissions: 240 },
    ],
  },
  {
    id: "c4",
    name: "Wayne Enterprises",
    country: "JP",
    emissions: [
      { yearMonth: "2024-01", source: "lpg", emissions: 180 },
      { yearMonth: "2024-02", source: "gasoline", emissions: 190 },
      { yearMonth: "2024-03", source: "diesel", emissions: 170 },
      { yearMonth: "2024-04", source: "gasoline", emissions: 100 },
      { yearMonth: "2024-04", source: "diesel", emissions: 100 },
      { yearMonth: "2024-05", source: "gasoline", emissions: 210 },
      { yearMonth: "2024-06", source: "lpg", emissions: 205 },
    ],
  },
  {
    id: "c5",
    name: "Cyberdyne Systems",
    country: "FR",
    emissions: [
      { yearMonth: "2024-01", source: "gasoline", emissions: 90 },
      { yearMonth: "2024-02", source: "lpg", emissions: 85 },
      { yearMonth: "2024-03", source: "diesel", emissions: 100 },
      { yearMonth: "2024-04", source: "gasoline", emissions: 110 },
      { yearMonth: "2024-05", source: "diesel", emissions: 105 },
      { yearMonth: "2024-06", source: "gasoline", emissions: 65 },
      { yearMonth: "2024-06", source: "lpg", emissions: 50 },
    ],
  },
];

// Posts (Dummy Data)
export const posts: Post[] = [
  {
    id: "p1",
    title: "Sustainability Report",
    resourceUid: "c1",
    dateTime: "2024-02",
    content: "Quarterly CO2 update",
  },
  {
    id: "p2",
    title: "New Factory Opening",
    resourceUid: "c3",
    dateTime: "2024-04",
    content:
      "Opened a new factory, which led to a temporary increase in emissions.",
  },
  {
    id: "p3",
    title: "Energy Efficiency Initiative",
    resourceUid: "c2",
    dateTime: "2024-05",
    content:
      "Successfully reduced emissions by 15% through a new energy saving program.",
  },
];
