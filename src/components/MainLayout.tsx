'use client';

import { useState } from 'react';
import NavigationDrawer from './navigation/NavigationDrawer';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  // NavigationDrawer의 열림/닫힘 상태를 여기서 관리합니다.
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);

  return (
    <>
      {/* 이 버튼이 네비게이션을 여는 역할을 합니다. 헤더 등에 위치시키면 됩니다. */}
      <header style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>
        <button onClick={openDrawer} aria-label="메뉴 열기">
          ☰ 메뉴
        </button>
      </header>

      {/* NavigationDrawer 컴포넌트를 렌더링하고 상태와 핸들러를 넘겨줍니다. */}
      <NavigationDrawer isOpen={isDrawerOpen} onClose={closeDrawer} />

      {/* 실제 페이지 콘텐츠가 들어갈 부분 */}
      <main>

        {/* RootLayout으로부터 받은 page.tsx를 렌더링합니다. */}
        {children}
      </main>
    </>
  );
}
