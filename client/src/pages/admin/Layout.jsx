import React, { useCallback, useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import axios from "axios";
import SideBar from "../../components/admin/SideBar";
import { useAppContext } from "../../context/AppContext";

const Layout = () => {
  const { backEndUrl, token } = useAppContext();
  const { pathname } = useLocation();
  const [waitingCount, setWaitingCount] = useState(0);

  const refreshWaiting = useCallback(async () => {
    try {
      const res = await axios.get(`${backEndUrl}/api/comment/comments-admin`, {
        headers: { Authorization: token, "ngrok-skip-browser-warning": "true" },
      });
      if (res.data.success) {
        setWaitingCount(res.data.comments.filter((comment) => !comment.isApproved).length);
      }
    } catch {
      // The count is only a hint; the Comments page reports its own errors.
    }
  }, [backEndUrl, token]);

  useEffect(() => {
    refreshWaiting();
  }, [refreshWaiting, pathname]);

  return (
    <div className="flex flex-col lg:flex-row min-h-screen w-full bg-night-panel">
      <SideBar waitingCount={waitingCount} />
      <main className="night flex-1 min-w-0 px-5 py-8 lg:px-10 lg:py-10 bg-night text-mist">
        <Outlet context={{ waitingCount, refreshWaiting }} />
      </main>
    </div>
  );
};

export default Layout;
