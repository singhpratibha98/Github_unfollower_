import React from "react";
import { useState } from "react"; 

import axios from "axios";

import { getfollowerCtx } from "../Context/FollowerContext";

const Form = () => {
  const [username, setusername] = useState("");

  // consumer part

  const followerctx = getfollowerCtx();
  console.log(followerctx);

  const onUsernameChange = (e) => {
    setusername(e.target.value);
  };


  const getfollowers = async()=>{
    const followerList = await axios.get(
      `https://api.github.com/users/${username}/followers?page=${pageNo}`
    );

    return followerList.data;
  };

  let hasMoreData = true;

  const onFormsubmit = async (e) => {
    e.preventDefault();

    let followerList = [];
    let pageNo = 1;

    // for pagination 

    while(hasMoreData){

      let list = await getfollowers(pageNo);
      followerList = followerList.concat(list);
      if(list.length <30){
        hasMoreData = false;
      }
      pageNo++;
    }

    console.log(followerList);

  // console.log(followerList.data);

    // here we send the data from form comp. to context in line 43 only...

    followerctx.setfollowerList(followerList.data);
  };

  return (
    <div>
      <form onSubmit={onFormsubmit}>
        <input
          onChange={onUsernameChange}
          type="text"
          placeholder="Enter your name"
        />

        <input type="submit" value="Get Unfollwers" />
      </form>
    </div>
  );
};

export default Form;
