


import React from "react";
import { Route, Routes } from "react-router-dom";
import { routes } from "./routesDasta";

const AppRoutes = () => {
  return (
    <Routes>
      {routes.map((item, index) => {
        return <Route key={index} path={item.path} element={item.component} />;
      })}
    </Routes>
  );
};

export default AppRoutes;
