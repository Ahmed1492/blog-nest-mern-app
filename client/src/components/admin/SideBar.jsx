import React from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";

const links = [
  { name: "Dashboard", path: "/admin", icon: "M3 11l9-8 9 8v10h-6v-6H9v6H3z" },
  { name: "Add blog", path: "/admin/add-blog", icon: "M12 5v14M5 12h14" },
  { name: "Blogs list", path: "/admin/list-blog", icon: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" },
  { name: "Comments", path: "/admin/comments", icon: "M4 4h16v12H9l-5 4z" },
];

const Icon = ({ path }) => (
  <svg aria-hidden="true" className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={path} />
  </svg>
);

const SideBar = ({ waitingCount }) => {
  const { setToken } = useAppContext();
  const { pathname } = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("blog-nest-token");
    setToken(null);
  };

  const itemClass = "flex items-center gap-3.5 min-h-12 px-3 hover:text-marquee transition-colors";

  return (
    <aside className="night bg-night-panel text-mist shrink-0 flex flex-col gap-4 lg:gap-7 px-4 py-5 lg:py-7 lg:w-60 lg:h-screen lg:sticky lg:top-0 lg:overflow-y-auto">
      <div className="px-3">
        <Link to="/" className="night-display text-[2.375rem] leading-none font-black">
          BlogNest
        </Link>
        <p className="mt-1 text-base">Admin</p>
      </div>

      <nav aria-label="Admin" className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-1 text-base lg:text-[1.0625rem] font-semibold">
        {links.map(({ name, path, icon }) => (
          <NavLink
            key={path}
            to={path}
            end
            className={({ isActive }) => 
              `${itemClass} ${
                isActive || (path === "/admin/list-blog" && pathname.startsWith("/admin/blog/")) ? "text-marquee" : ""
              }`
            }
          >
            <Icon path={icon} />
            <span className="lg:flex-1">{name}</span>
            {path === "/admin/comments" && waitingCount > 0 && (
              <span className="min-w-6 px-1.5 text-center bg-marquee text-night">
                {waitingCount}
                <span className="sr-only"> waiting for review</span>
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-1 lg:mt-auto text-base">
        <Link to="/" className={itemClass}>
          <Icon path="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6" />
          View site
        </Link>
        <button type="button" onClick={handleLogout} className={`${itemClass} cursor-pointer text-left`}>
          <Icon path="M9 4H4v16h5M15 8l4 4-4 4M19 12H9" />
          Log out
        </button>
      </div>
    </aside>
  );
};

export default SideBar;
