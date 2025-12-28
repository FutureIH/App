import z from "zod";
import { fetchPostList, PostList } from "./Post";
import { useEffect, useState } from "react";

// export interface User {
//   id: string;
//   username: string;
// }

export const UserSchema = z.object({
  id: z.string(),
  username: z.string(),
});

export type User = z.infer<typeof UserSchema>;

export function fetchUser(id: string): Promise<User> {
  return fetch(`api/users/${id}`)
    .then((responce) => responce.json()) // преобразует ответ в формат json
    .then((data) => UserSchema.parse(data)); // проверяет ответ на соответствие описанной нами схеме;
}

interface IdleRequestState {
  status: "idle";
}

interface LoadingRequestState {
  status: "pending";
}

interface SuccessRequestState {
  status: "success";
  data: PostList;
}

interface ErrorRequestState {
  status: "error";
  error: unknown;
}

type RequestState =
  | IdleRequestState
  | LoadingRequestState
  | SuccessRequestState
  | ErrorRequestState;

export function usePostList() {
  const [state, setState] = useState<RequestState>({ status: "idle" });
  useEffect(() => {
    if (state.status === "pending") {
      fetchPostList()
        .then((data) => {
          setState({ status: "success", data: data.list });
        })
        .catch((error) => {
          setState({ status: "error", error });
        });
    }
  }, [state]);

  useEffect(() => {
    setState({ status: "pending" });
  }, []);

  const refetch = () => {
    setState({ status: "pending" });
  };

  return {
    state,
    refetch,
  };
}
