function Sidebar({ sidebar,onSideButtonClick}) {
 
  return (
    <div
      classNameName="d-flex flex-column flex-shrink-0 p-3 bg-body-tertiary"
      style={{ width: "280px" }}
    >
      <a
        href="/"
        classNameName="d-flex align-items-center mb-3 mb-md-0 me-md-auto link-body-emphasis text-decoration-none"
      >
        <svg
          classNameName="bi pe-none me-2"
          width="40"
          height="32"
          aria-hidden="true"
        >
          <use xlinkHref="#bootstrap"></use>
        </svg>
        <span classNameName="fs-4">Sidebar</span>{" "}
      </a>
      <hr />{" "}
      <ul classNameName="nav nav-pills flex-column mb-auto">
        <li
          classNameName="nav-item"
          onClick={()=>{onSideButtonClick("Home") }}
        >
          {" "}
          <a
            href="#"
            classNameName={`nav-link ${sidebar === "Home" ? "active" : ""}`}
            aria-current="page"
          >
            <svg
              classNameName="bi pe-none me-2"
              width="16"
              height="16"
              aria-hidden="true"
            >
              <use xlinkHref="#home"></use>
            </svg>
            Home
          </a>{" "}
        </li>{" "}
        <li
          onClick={()=>{onSideButtonClick("Post") }}
        >
          {" "}
          <a
            href="#"
            classNameName={`nav-link link-body-emphasis ${sidebar === "Post" ? "active" : ""}`}
          >
            <svg
              classNameName="bi pe-none me-2"
              width="16"
              height="16"
              aria-hidden="true"
            >
              <use xlinkHref="#speedometer2"></use>
            </svg>
            Post
          </a>{" "}
        </li>{" "}
      </ul>{" "}
      <hr />{" "}
      <div classNameName="dropdown">
        {" "}
        <a
          classNameName="d-flex align-items-center link-body-emphasis text-decoration-none dropdown-toggle"
          href="#"
          role="button"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <img
            src="https://github.com/mdo.png"
            alt=""
            width="32"
            height="32"
            classNameName="rounded-circle me-2"
          />
          <strong>mdo</strong>{" "}
        </a>{" "}
        <ul classNameName="dropdown-menu shadow">
          {" "}
          <li>
            <a classNameName="dropdown-item" href="#">
              New project...
            </a>
          </li>
          <li>
            <a classNameName="dropdown-item" href="#">
              Settings
            </a>
          </li>{" "}
          <li>
            <a classNameName="dropdown-item" href="#">
              Profile
            </a>
          </li>{" "}
          <li>
            <hr classNameName="dropdown-divider" />
          </li>{" "}
          <li>
            <a classNameName="dropdown-item" href="#">
              Sign out
            </a>
          </li>{" "}
        </ul>
      </div>
    </div>
  );
}
export default Sidebar;
