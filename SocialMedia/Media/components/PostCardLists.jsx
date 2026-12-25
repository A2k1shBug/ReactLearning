import { useContext } from "react";
import PostCard from "./PostCard";
import { PostContextProvider } from "../store/post-card-item";

function PostCardLists() {
  const { postCard } = useContext(PostContextProvider);
  return (
     <>
      {postCard.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </>
  );
}
export default PostCardLists;
