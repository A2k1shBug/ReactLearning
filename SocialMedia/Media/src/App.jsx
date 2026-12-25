import { useState } from "react";
import Footer from "../components/Footer";
import FormEntry from "../components/FormEntry";
import Header from "../components/Header";
import PostCardLists from "../components/PostCardLists";

import Sidebar from "../components/Sidebar";
import "./App.css";
import PostCardContextProvider from "../store/post-card-item";

function App() {
  const [sidebar, setSidebar] = useState("Home");
  let onHandleClickSidebar = (page) => {
    setSidebar(page);
  };
  return (
    <PostCardContextProvider>
      <div classNameName="app-container">
        <Sidebar
          sidebar={sidebar}
          onSideButtonClick={onHandleClickSidebar}
        ></Sidebar>
        <div classNameName="search-bar">
          <Header></Header>
          {sidebar === "Home" ? (
            <FormEntry></FormEntry>
          ) : (
            <PostCardLists></PostCardLists>
          )}

          <Footer />
        </div>
      </div>
    </PostCardContextProvider>
  );
}

export default App;
