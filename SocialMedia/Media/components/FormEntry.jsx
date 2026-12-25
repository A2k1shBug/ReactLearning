import { useContext, useRef } from "react";
import { PostContextProvider } from "../store/post-card-item";

function FormEntry() {
  const { addPostCardItem } = useContext(PostContextProvider);
  const userIdElement = useRef();
  const titleElement = useRef();
  const contentElement = useRef();
  const reactionsElement = useRef();
  const hashTagElement = useRef();

  let onHandleSubmit = (event) => {
    event.preventDefault();
    const userId = userIdElement.current.value;
    const title = titleElement.current.value;
    const content = contentElement.current.value;

    const reactions = reactionsElement.current.value;
    const tag = hashTagElement.current.value.split(" ");

    userIdElement.current.value = "";
    titleElement.current.value = "";
    contentElement.current.value = "";
    reactionsElement.current.value = "";
    hashTagElement.current.value = "";
    addPostCardItem(userId, title, content, reactions, tag);
  };
  return (
    <>
      <form classNameName="form-entry" onSubmit={onHandleSubmit}>
        <div classNameName="mb-3 ">
          <label htmlFor="exampleFormControlInput1" classNameName="form-label">
            Enter your UserId here
          </label>
          <input
            type="text"
            ref={userIdElement}
            classNameName="form-control"
            id="exampleFormControlInput1"
          />
        </div>
        <div classNameName="mb-3 ">
          <label htmlFor="post-title" classNameName="form-label">
            Post Title
          </label>
          <input
            type="text"
            ref={titleElement}
            classNameName="form-control"
            id="exampleFormControlInput1"
            placeholder="Enter the your title"
          />
        </div>
        <div classNameName="mb-3">
          <label htmlFor="post-content" classNameName="form-label">
            Post Content
          </label>
          <input
            classNameName="form-control"
            ref={contentElement}
            id="post-content"
            rows="3"
          ></input>
        </div>
        <div classNameName="mb-3 ">
          <label htmlFor="reactions" classNameName="form-label">
            Number of reactions
          </label>
          <input
            type="number"
            ref={reactionsElement}
            classNameName="form-control"
            id="reactions"
          />
        </div>
        <div classNameName="mb-3 ">
          <label htmlFor="tag" classNameName="form-label">
            Enter your hash tag
          </label>
          <input
            type="text"
            ref={hashTagElement}
            classNameName="form-control"
            id="tag"
            placeholder="Enter your hashtag here ....."
          />
        </div>
        <button type="submit" classNameName="btn btn-primary">
          Post
        </button>
      </form>
    </>
  );
}
export default FormEntry;
