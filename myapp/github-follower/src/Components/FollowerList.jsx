import React from "react";

import { getfollowerCtx } from "../Context/FollowerContext";

const FollowerList = () => {
  const followerctx = getfollowerCtx();

  console.log(followerctx.FollowerList);

  return (
    <>
      <ul>
        {/* {
            followerctx.FollowerList.map((follower)=>{
                
         return <li>{follower.login} </li>
                
            })
            
            } */}
      </ul>
    </>
  );
};

export default FollowerList;
