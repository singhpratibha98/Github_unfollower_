import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Form from "./Components/Form";
import Followercontext from "./Context/FollowerContext";
import FollowerList from "./Components/FollowerList";

function App() {
  return (
    <>
      <Followercontext>
        <>
          <h1>Github Unfollower Checker</h1>

          <Form />

          <FollowerList />
        </>
      </Followercontext>
    </>
  );
}

export default App;
