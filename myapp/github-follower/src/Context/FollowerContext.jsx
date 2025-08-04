import { createContext, useContext, useState } from "react";

export const FollowercontextComponents = createContext({});

const FollowerContext = (props) => {
  const [followerList, setfollowerList] = useState([]);

  return (
    <>
      {/* for provider */}

      <FollowercontextComponents.Provider
        value={{ followerList, setfollowerList }}
      >
        {props.children}
      </FollowercontextComponents.Provider>
    </>
  );
};

//  for consumer

export const getfollowerCtx = () => {
  const ctx = useContext(FollowercontextComponents);
  return ctx;
};

export default FollowerContext;
