"use client";

// createPostAction을 import 합니다.
import { createPostAction } from "@/lib/actions";
import styles from "./PostCreator.module.css";
import { useRef } from "react";
import { Post } from "@/lib/data";

interface PostCreatorProps {
  companyId: string;
  onPostCreated: (newPost: Post) => void; // Post 생성 후 호출될 콜백 함수
}

export default function PostCreator({ companyId, onPostCreated }: PostCreatorProps) {
  // 폼 자체를 리셋하기 위해 ref를 사용합니다.
  const formRef = useRef<HTMLFormElement>(null);

  // Server Action을 form의 action에 직접 바인딩합니다.
  // companyId를 함께 넘기기 위해 .bind()를 사용합니다.
  const formAction = createPostAction.bind(null, companyId);

  return (
    // <form>의 action 속성에 Server Action을 연결합니다.
    // action이 끝나면 form을 리셋합니다.
    <form
      ref={formRef}
      action={async (formData) => {
        const result = await formAction(formData);

        // 👇 **핵심 변경점** 👇
        // action이 성공하고 새 Post 데이터를 반환하면
        if (result.success && result.data) {
          // 부모에게 받은 콜백 함수를 호출!
          onPostCreated(result.data);
          formRef.current?.reset();
        } else if (result.error) {
          alert(result.error);
        }
      }}
      className={styles.form}
    >
      <h3>이벤트 기록하기</h3>
      <div className={styles.formGroup}>
        <label htmlFor="title">제목</label>
        {/* name 속성이 formData의 key가 됩니다. */}
        <input id="title" type="text" name="title" required />
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="content">내용</label>
        <textarea id="content" name="content" required rows={5} />
      </div>

      <button type="submit" className={styles.button}>
        저장하기
      </button>
    </form>
  );
}
