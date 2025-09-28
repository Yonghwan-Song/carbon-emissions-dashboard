"use client";

import { useState } from "react";
import { Post } from "@/lib/data";
import PostCreator from "./PostCreator";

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
  // 1. 서버에서 받은 초기 데이터를 클라이언트 state로 관리
  const [posts, setPosts] = useState<Post[]>(initialPosts);

  // 2. Post가 성공적으로 생성되었을 때 호출될 함수
  const handlePostCreated = (newPost: Post) => {
    // 기존 목록의 맨 위에 새 Post를 추가하여 UI 즉시 업데이트
    setPosts([newPost, ...posts]);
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
