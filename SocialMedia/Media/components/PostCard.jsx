import { useContext } from "react";
import { AiFillDelete } from "react-icons/ai";
import { PostContextProvider } from "../store/post-card-item";
function PostCard({ post }) {
  const { deletePostCardItem } = useContext(PostContextProvider);
  return (
    <div>
      <div classNameName="card post-card" style={{ width: "50rem" }}>
        {/* <img src="..." classNameName="card-img-top" alt="..." /> */}
        <div classNameName="card-body">
          <h5 classNameName="card-title">
            {post.title}
            <span
              classNameName="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              onClick={() => deletePostCardItem(post.id)}
            >
              <AiFillDelete></AiFillDelete>
            </span>
          </h5>
          <p classNameName="card-text">{post.body}</p>
          {Array.isArray(post.tags) &&
            post.tags.map((tag) => (
              <span
                key={tag}
                classNameName="badge rounded-pill text-bg-primary hashtag"
              >
                #{tag}
              </span>
            ))}
          <div>
            <a href="#" classNameName="btn btn-primary">
              {`This post is reacted by ${post.reactions} persons`}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
export default PostCard;
