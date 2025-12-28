import { z } from "zod";
export const PostSchema = z.object({
  id: z.string(),
  text: z.string(),
  autorId: z.string(),
  createdAt: z.number(),
});

export type Post = z.infer<typeof PostSchema>;

export const PostList = z.array(PostSchema);

export type PostList = z.infer<typeof PostList>;

export const FetchPostListSchema = z.object({
  list: PostList,
});

type FetchPostListRespons = z.infer<typeof FetchPostListSchema>;

export function fetchPostList(): Promise<FetchPostListRespons> {
  return fetch("/api/posts") // функция делает запрос к серверу
    .then(
      (responce) =>
        responce
          .json() // преобразует ответ в формат json
          .then((data) => FetchPostListSchema.parse(data)) // проверяет ответ на соответствие описанной нами схеме
    );
}
