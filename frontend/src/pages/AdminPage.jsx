import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const AdminPage = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!user) {
      navigate("/");
    } else if (user.admin) {
      navigate("/admin/signin");
    }
  }, [user]);
  return <div>AdminPage</div>;
};

export default AdminPage;
