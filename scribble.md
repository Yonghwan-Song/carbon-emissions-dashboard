# 탄소세 가정
## 접근 방법 2: 현실 반영 모델 (심화 🚀)
만약 시간적 여유가 있고, 과제에서 더 높은 점수를 받고 싶다면 현실 데이터를 간단하게 반영해볼 수 있습니다. 실제 탄소세는 '세율'보다는 **'탄소배출권 거래제(ETS)'**의 시장 가격에 따라 결정되는 경우가 많습니다.

아래는 제공해주신 데이터의 5개국에 대한 2024-2025년 기준 대략적인 톤당 탄소 가격입니다. (실제 가격은 계속 변동하므로, 과제를 위한 참고용 수치입니다.)

국가	통화	톤당 평균 가격	USD 환산 (참고용)	설명
미국 (US)	USD	$51	**$51**	연방 탄소세는 없으나, EPA의 '탄소의 사회적 비용' 기준
독일 (DE)	EUR	€70	$75	유럽연합 배출권거래제(EU-ETS) 시세
프랑스 (FR)	EUR	€70	$75	유럽연합 배출권거래제(EU-ETS) 시세
한국 (KR)	KRW	₩12,000	$9	한국 배출권거래제(K-ETS) 시세
일본 (JP)	JPY	¥10,000	$65	GX-ETS 시세 참고

Export to Sheets
환율 참고: 1 EUR ≈ 1.07 USD, 1 USD ≈ 1350 KRW, 1 USD ≈ 155 JPY

코드 구현 예시
이 모델을 적용하려면, 국가 코드를 기반으로 가격을 반환하는 함수를 만들 수 있습니다.

```TypeScript
// lib/tax.ts 와 같은 파일로 분리하면 좋습니다.

const CARBON_PRICE_PER_TON_USD: { [countryCode: string]: number } = {
  US: 51,
  DE: 75,
  FR: 75,
  KR: 9,
  JP: 65,
  DEFAULT: 50, // 목록에 없는 국가는 기본값 사용
};

export function calculateEstimatedTax(emissions: number, country: string): number {
  const price = CARBON_PRICE_PER_TON_USD[country] || CARBON_PRICE_PER_TON_USD.DEFAULT;
  return emissions * price;
}

// 사용 예시
// import { calculateEstimatedTax } from './lib/tax';
// const acmeCorpTotalEmissions = 300; // 예시 배출량
// const acmeCorpCountry = 'US';
// const estimatedTaxForAcme = calculateEstimatedTax(acmeCorpTotalEmissions, acmeCorpCountry);
// console.log(`Acme Corp's estimated tax: $${estimatedTaxForAcme.toLocaleString()}`);
```
최종 결론 및 추천
우선 접근 방법 1을 사용해서 핵심 기능을 빠르게 완성하세요.

모든 기능이 정상적으로 동작하고 시간이 남는다면, 접근 방법 2를 적용하여 "나는 이 문제의 복잡성을 이해하고 현실적인 데이터까지 적용할 줄 안다"는 것을 보여주세요.

어떤 방법을 선택하든, 왜 그렇게 선택했는지 README.md에 작성하는 것이 가장 중요합니다.

---


# 시각화
## 왜 둘 다 필요한가
대시보드를 사용하는 경영진과 실무자는 서로 다른 관점의 정보가 필요합니다.



