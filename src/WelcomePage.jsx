import React, { useContext } from "react";
import { UserContext } from "./Context";

const WelcomePage = () => {
  const { user } = useContext(UserContext);
  return (
    <div>
      <h1>Welcome user: {user.name}</h1>
      <h1>User_id:{user.id}</h1>
    </div>
  );
};

export default WelcomePage;
