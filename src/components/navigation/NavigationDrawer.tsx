'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './NavigationDrawer.module.css';

interface NavigationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children?: React.ReactNode;
}

export default function NavigationDrawer({ isOpen, onClose, children }: NavigationDrawerProps) {
  // ESC 키로 드로어 닫기
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      // 스크롤 방지
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  return (
    <>
      {/* 백드롭 */}
      <div
        className={`${styles.backdrop} ${isOpen ? styles.backdropOpen : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* 드로어 */}
      <nav
        className={`${styles.drawer} ${isOpen ? styles.drawerOpen : ''}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className={styles.drawerHeader}>
          <h2>탄소 배출 대시보드</h2>
          <button
            className={styles.closeButton}
            onClick={onClose}
            aria-label="메뉴 닫기"
          >
            ✕
          </button>
        </div>

        <div className={styles.drawerContent}>
          {children || (
            <ul className={styles.navList}>
              <li><Link href="/dashboard" onClick={onClose}>대시보드</Link></li>
              <li><Link href="/emissions" onClick={onClose}>배출량 분석</Link></li>
              <li><Link href="/reports" onClick={onClose}>보고서</Link></li>
              <li><Link href="/settings" onClick={onClose}>설정</Link></li>
            </ul>
          )}
        </div >
      </nav >
    </>
  );
}
