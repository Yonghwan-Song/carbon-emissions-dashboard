import { create } from 'zustand';
import { Post } from '@/lib/data';

// 관리할 상태의 타입 정의
interface PostStoreState {
  // Key: companyId, Value: 해당 회사의 Post 배열
  postsByCompany: Record<string, Post[]>;
  // 특정 회사의 초기 데이터를 설정하는 함수
  setInitialPosts: (companyId: string, posts: Post[]) => void;
  // 특정 회사에 새 Post를 추가하는 함수
  addPost: (companyId: string, newPost: Post) => void;
}

export const usePostStore = create<PostStoreState>((set) => ({
  postsByCompany: {},
  setInitialPosts: (companyId, posts) =>
    set((state) => {
      // 이미 데이터가 있으면 덮어쓰지 않음 (다른 페이지 갔다 와도 유지되도록)
      if (state.postsByCompany[companyId]) {
        return {};
      }
      return {
        postsByCompany: {
          ...state.postsByCompany,
          [companyId]: posts,
        },
      };
    }),
  addPost: (companyId, newPost) =>
    set((state) => ({
      postsByCompany: {
        ...state.postsByCompany,
        [companyId]: [newPost, ...state.postsByCompany[companyId]],
      },
    })),
}));
