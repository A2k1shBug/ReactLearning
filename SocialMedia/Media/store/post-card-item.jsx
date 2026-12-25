import { createContext, useReducer } from "react";

export const PostContextProvider = createContext({
  postCard: [],
  addPostCardItem: () => {},
  deletePostCardItem: () => {},
});
const DEFAULT_POST_LIST = [
  {
    id: "1",
    title: "Going to Mumbai",
    body: "Hi Friends, I am going to Mumbai for my vacations. Hope to enjoy a lot. Peace out.",
    reactions: 2,
    userId: "user-9",
    tags: ["vacation", "Mumbai", "Enjoying"],
  },
  {
    id: "2",
    title: "Paas ho bhai",
    body: "4 saal ki masti k baad bhi ho gaye hain paas. Hard to believe.",
    reactions: 15,
    userId: "user-12",
    tags: ["Graduating", "Unbelievable"],
  },
];

let postCardReducer = (currPostCard, action) => {
  let newPostCard = currPostCard;
  if (action.type === "ADD_POST") {
    newPostCard = [action.payload, ...currPostCard];
  } else if (action.type === "DELETE_POST") {
    newPostCard = currPostCard.filter(
      (post) => post.id !== action.payload.postId,
    );
  }
  return newPostCard;
};
function PostCardContextProvider({ children }) {
  const [postCard, setDispatchPostCard] = useReducer(
    postCardReducer,
    DEFAULT_POST_LIST,
  );

  let addPostCardItem = (
    userId,
    postTitle,
    postContent,
    postReactions,
    tags,
  ) => {
    setDispatchPostCard({
      type: "ADD_POST",
      payload: {
        id: Date.now().toString(),
        title: postTitle,
        body: postContent,
        reactions: postReactions,
        tags,
        userId,
      },
    });
  };

  let deletePostCardItem = (postId) => {
    setDispatchPostCard({
      type: "DELETE_POST",
      payload: {
        postId,
      },
    });
  };

  return (
    <>
      ;
      <PostContextProvider.Provider
        value={{ postCard, addPostCardItem, deletePostCardItem }}
      >
        {children}
      </PostContextProvider.Provider>
      ;
    </>
  );
}

export default PostCardContextProvider;
