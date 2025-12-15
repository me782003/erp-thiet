import React from "react";
import { Navigate } from "react-router-dom";
import { useUser } from "../context/UserContext";


const Redirect = () => {
  const { currentUser } = useUser();

  return (
    <div>
      <Navigate
        to={
          currentUser?.role === "superadmin"
            ? "/super-admin-dashboard"
            : currentUser?.role === "factory"
            ? "/factory"
            : currentUser?.role === "driver"
            ? "/driver-dashboard"
            : currentUser?.role === "branch"
            ? "/branch-dashboard"
            : "/"
        }
      />
    </div>
  );
};

export default Redirect;
