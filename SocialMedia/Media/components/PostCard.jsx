import { useContext } from "react";
import { AiFillDelete } from "react-icons/ai";
import { PostContextProvider } from "../store/post-card-item";
function PostCard({ post }) {
  const { deletePostCardItem } = useContext(PostContextProvider);
  return (
    <div>
      <div className="card post-card" style={{ width: "50rem" }}>
        {/* <img src="..." className="card-img-top" alt="..." /> */}
        <div className="card-body">
          <h5 className="card-title">
            {post.title}
            <span
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              onClick={() => deletePostCardItem(post.id)}
            >
              <AiFillDelete></AiFillDelete>
            </span>
          </h5>
          <p className="card-text">{post.body}</p>
          {Array.isArray(post.tags) &&
            post.tags.map((tag) => (
              <span
                key={tag}
                className="badge rounded-pill text-bg-primary hashtag"
              >
                #{tag}
              </span>
            ))}
          <div>
            <a href="#" className="btn btn-primary">
              {`This post is reacted by ${post.reactions} persons`}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
export default PostCard;
