import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

function ProtectedRoute ({ children, adminOnly = false })  {

  const user = useSelector((state) => state.user.userInfo)

  // If user not logged in → go to auth page
  if (!user) {
    return <Navigate to="/auth" replace />
  }

  // If admin route but user is not admin
  if (adminOnly && user.role !== "admin") {
    return <Navigate to="/home" replace />
  }

  // Otherwise allow access
  return children
}

export default ProtectedRoute
