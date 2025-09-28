# Carbon Emissions Dashboard

This is a corporate carbon emissions data visualization dashboard built with the Next.js 14 App Router. This project demonstrates the use of modern web development features—including Server Components, Client Components, and Server Actions—to effectively display complex data and handle user interactions.

## Key Features

  - 📈 **Comprehensive Dashboard:** An overview of total emissions trends, Key Performance Indicators (KPIs), and a company ranking table for at-a-glance insights.
  - 📄 **Dynamic Detail Pages:** In-depth analysis for each company, featuring charts that break down emissions by source.
  - ✍️ **Real-time Event Logging:** Create and log events (Posts) with immediate UI updates, using a hybrid approach of Server Actions and client-side state management.
  - 🌐 **Persistent Client State:** Ensures user-generated data persists across client-side navigations within a single session.

## Getting Started

```bash
# 1. Clone the repository
git clone [your-repository-url]
cd [project-folder]

# 2. Install dependencies
npm install

# 3. Run the development server
npm run dev

# 4. Open your browser
# http://localhost:3000
```

## Key Design Decisions

This project was built with the following design decisions to create an optimal solution within the given constraints.

### 1\. Strategy for the Stateless Mock API

  - **Analysis:** The provided mock backend (`lib/api.ts`) was identified as a **stateless, in-memory API** that resets with every server process restart.
  - **Decision:** This meant that server-only mutations using Next.js's `revalidatePath` would not correctly reflect data changes on the UI. To overcome this, a **hybrid pattern was adopted**. Data mutations are handled securely by **Server Actions**, but the UI is updated immediately on the **client side** using the data returned from the action. This provides a modern, secure mutation pattern while ensuring an instantaneous and responsive user experience.

### 2\. Ensuring Client-State Persistence

  - **Problem:** The initial hybrid approach revealed a limitation where client-side state (managed with `useState`) was lost when a user navigated away from a page and then returned.
  - **Decision:** To solve this, the lightweight global state management library **Zustand** was introduced. By creating a global store, the application's state is decoupled from individual component lifecycles. This ensures that all user-generated data persists throughout a browser session, leading to a more robust and intuitive user experience.

## Tech Stack

  - **Framework:** Next.js 15 (App Router)
  - **State Management:** Zustand
  - **Styling:** CSS Modules
  - **Data Visualization:** Recharts

## Time Tracking

-   **Total Estimated Time:** Approximately 12.5 hours
-   **Breakdown:**
    -   Sat, Sep 27: ~4.5 hours
    -   Sun, Sep 28: ~6.5 hours
    -   Mon, Sep 29: ~1.5 hours (final implementation and documentation)

*This is an estimate tracked in a local development environment.*

---





# 탄소 배출량 대시보드 (Carbon Emissions Dashboard)

Next.js 14 (App Router)를 사용하여 구현한 기업별 탄소 배출량 데이터 시각화 대시보드입니다. 이 프로젝트는 모던 웹 개발 프레임워크의 주요 기능(서버 컴포넌트, 클라이언트 컴포넌트, Server Action 등)을 활용하여 복잡한 데이터를 효과적으로 표현하고, 사용자 상호작용을 처리하는 방법을 보여줍니다.

## 주요 기능

  - **📈 종합 대시보드:** 전체 기업의 총배출량 추이, 핵심 성과 지표(KPI), 기업별 순위 테이블을 통해 데이터를 한눈에 파악할 수 있습니다.
  - **📄 동적 상세 페이지:** 각 기업의 상세 데이터와 배출원(Source)별 분석 차트를 제공하여 깊이 있는 분석을 지원합니다.
  - **✍️ 실시간 이벤트 기록:** Server Action과 클라이언트 상태 관리를 결합하여, 특정 월에 발생한 이벤트(Post)를 기록하고 UI에 즉시 반영합니다.
  - **🌐 상태 유지:** 클라이언트 사이드 네비게이션 시에도 사용자가 생성한 데이터가 초기화되지 않도록 전역 상태 관리를 구현했습니다.

## 실행 방법

```bash
# 1. 프로젝트 클론
git clone [저장소 URL]
cd [프로젝트 폴더]

# 2. 의존성 설치
npm install

# 3. 개발 서버 실행
npm run dev

# 4. 브라우저에서 확인
# http://localhost:3000
```

## 주요 설계 결정

이 프로젝트는 주어진 제약사항 내에서 최적의 솔루션을 도출하기 위해 다음과 같은 주요 설계 결정을 내렸습니다.

1.  **Stateless Mock API 대응 전략**

      - **분석:** `lib/api.ts`로 제공된 Mock API가 서버 재시작 시 초기화되는 **상태 비저장(Stateless) 인메모리 방식**임을 파악했습니다.
      - **결정:** 이로 인해 Next.js의 `revalidatePath`만으로는 데이터 변경 사항이 UI에 영구적으로 반영될 수 없다고 판단, **Server Action과 클라이언트 상태 관리를 결합한 하이브리드 패턴**을 채택했습니다. Server Action으로는 데이터의 '쓰기' 작업을 안전하게 처리하고, UI 업데이트는 클라이언트에서 즉각적으로 처리하여 최상의 사용자 경험을 제공하고자 했습니다.

2.  **클라이언트 상태 영속성 확보**

      - **문제:** 하이브리드 패턴 적용 시, 페이지를 이동하면 클라이언트의 `useState`가 초기화되어 새로 생성한 데이터가 사라지는 문제가 발생했습니다.
      - **결정:** 이 문제를 해결하기 위해 경량 상태 관리 라이브러리인 **Zustand를 도입하여 전역 상태 저장소(Global Store)를 구축**했습니다. 이를 통해 사용자가 생성한 데이터가 브라우저 세션 동안 일관되게 유지되도록 하여 애플리케이션의 완성도를 높였습니다.

## 기술 스택

  - **Framework:** Next.js 15 (App Router)
  - **State Management:** Zustand
  - **Styling:** CSS Modules
  - **Data Visualization:** Recharts

## 소요 시간 (Time Tracking)

-   **총 소요 시간:** 약 12시간 20분
-   **세부 내역:**
    -   2025-09-27 (토): 약 4시간 40분
    -   2025-09-28 (일): 약 6시간 40분
    -   2025-09-29 (월): 약 1시간 (기능 구현 및 문서화 마무리)

*위 시간은 개인적인 개발 환경에서 측정한 대략적인 추정치입니다.*
