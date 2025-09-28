import type { Post } from "./data";
import { companies, countries, posts } from "./data";

//! Create a module (e.g., lib/api.ts) that simulates
//! network I/O,
//! latency (200–800ms), and,
//! occasional failure (10–20%) for write operations.
//! This lets you test loading, error, partial failure, and* **rollback** *behavior realistically.

//? What is wrong with these...
let _countries = [...countries];
let _companies = [...companies];
let _posts = [...posts];

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms)); // ? <==> setTimeout(() => res(), ms)
const jitter = () => 200 + Math.random() * 600; // to make the latency that ranges from 200ms to 800ms as the requirement above.
const maybeFail = () => Math.random() < 0.15;

export async function fetchCountries() {
  await delay(jitter());
  return _countries;
}

export async function fetchCompanies() {
  await delay(jitter());
  return _companies;
}

export async function fetchPosts() {
  await delay(jitter());
  return _posts;
}

//* Let me handle this later if there is remaining time for me...
export async function createOrUpdatePost(
  p: Omit<Post, "id"> & { id?: string }
) {
  await delay(jitter());
  // an error is thrown under a certain chance determined probably by the variable "maybeFail".
  if (maybeFail()) throw new Error("Save failed");

  if (p.id) {
    _posts = _posts.map((x) => (x.id === p.id ? (p as Post) : x));
    return p as Post;
  }

  const created = { ...p, id: crypto.randomUUID() };

  _posts = [..._posts, created];

  return created;
}

// lib/tax.ts

/**
 * 모든 국가에 동일하게 적용할 탄소 1톤당 고정 가격 (단위: USD)
 * 이 가격은 가상의 수치이며, README.md 파일에 가정 사항으로 명시해야 합니다.
 */
const FIXED_CARBON_PRICE_PER_TON = 50;

/**
 * 총 배출량을 기반으로 단순화된 예상 탄소세를 계산합니다.
 * @param totalEmissions - 회사의 총 탄소 배출량 (단위: 톤)
 * @returns 계산된 예상 탄소세 (단위: USD)
 */
export function calculateSimpleEstimatedTax(totalEmissions: number): number {
  if (totalEmissions < 0) {
    return 0;
  }
  return totalEmissions * FIXED_CARBON_PRICE_PER_TON;
}

// --- 함수 사용 예시 ---
/*
  import { calculateSimpleEstimatedTax } from './lib/tax';

  const acmeCorpTotalEmissions = 300; // Acme Corp의 총 배출량이 300톤이라고 가정
  const estimatedTax = calculateSimpleEstimatedTax(acmeCorpTotalEmissions);

  console.log(`Acme Corp's estimated tax: $${estimatedTax.toLocaleString()}`);
  // 출력: Acme Corp's estimated tax: $15,000
*/
