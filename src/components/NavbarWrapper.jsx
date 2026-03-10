import React from "react";
import AdminNavbar from "./AdminNavbar";

import { useSelector } from "react-redux";
import UserNavbar from "./UserNavbar";




function NavbarWrapper  ()  {
  const user = useSelector(state => state.user?.userInfo);

  if (user?.role === "user") {
    return <UserNavbar/>;
  } }

export default NavbarWrapper;