import { usePostList } from "../../api/User"
import { Loader } from "../Loader"
import { PostListView } from "./PostListView"

export  const FetchPostLIstView =()=> {
  const {state, refetch} = usePostList()

  switch (state.status) {
    case"idle":
    case"pending":
    return <Loader/>
    case"success": return <PostListView postList={state.data}/>
    case"error": 
    
    return (
      <div>
        <span>Произошла ошибка</span>
        <button onClick={refetch}>Повторить запрос</button>
      </div>
    )
  }
}

