"use client";

import { useEffect } from "react";
import { Post } from "@/lib/data";
import PostCreator from "./PostCreator";
import { usePostStore } from '@/store/postStore'; // Zustand 스토어 import

// Post 목록을 표시할 간단한 컴포넌트
function PostList({ posts }: { posts: Post[] }) {
  return (
    <div>
      {posts.length > 0 ? (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              <strong>{post.title}</strong> ({post.dateTime})
              <p>{post.content}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p>No related posts found for this company.</p>
      )}
    </div>
  );
}

// Post 목록의 "초기 데이터"를 props로 받는 컨테이너
export default function PostSection({ initialPosts, companyId }: { initialPosts: Post[], companyId: string }) {
  // 1. Zustand 스토어에서 상태와 함수를 가져옴
  const { postsByCompany, setInitialPosts, addPost } = usePostStore();
  const posts = postsByCompany[companyId] || [];

  // 2. 컴포넌트가 처음 렌더링될 때, 서버 데이터를 스토어에 한 번만 저장
  useEffect(() => {
    setInitialPosts(companyId, initialPosts);
  }, [companyId, initialPosts, setInitialPosts]);

  // 3. Post 생성 시, 스토어의 addPost 함수를 사용
  const handlePostCreated = (newPost: Post) => {
    addPost(companyId, newPost);
  };

  return (
    <section style={{ marginTop: "2rem" }}>
      <h2>관련 게시물 / 보고서</h2>
      {/* 자식 컴포넌트에 상태 업데이트 함수를 props로 전달 */}
      <PostCreator companyId={companyId} onPostCreated={handlePostCreated} />
      <PostList posts={posts} />
    </section>
  );
}
