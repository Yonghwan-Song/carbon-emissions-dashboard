"use server";

import { createOrUpdatePost } from "./api";
import { Post } from "./data";
// revalidatePath는 여기서 사용하지 않으므로 import 제거

export async function createPostAction(
  companyId: string,
  formData: FormData
) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;

  if (!title || !content) {
    return { error: "제목과 내용을 모두 입력해주세요." };
  }

  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const currentDateTime = `${year}-${month}`;

  try {
    const postData: Omit<Post, "id"> = {
      resourceUid: companyId,
      dateTime: currentDateTime,
      title,
      content,
    };

    // 👇 **핵심 변경점** 👇
    // 생성된 Post 데이터를 반환받습니다.
    const newPost = await createOrUpdatePost(postData);

    // 성공 시, 생성된 Post 객체를 클라이언트로 넘겨줍니다.
    return { success: true, data: newPost };

  } catch (error) {
    return { error: "게시물 생성에 실패했습니다." };
  }
}
