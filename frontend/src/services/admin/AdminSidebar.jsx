import React from "react";
import { useAuth } from "../../context/AuthContext";
import { UserCircle } from "lucide-react";
import { Link } from "react-router-dom";

const sidebarLinks = [
  { name: "Dashboard", Link: "/admin/dashboard", icon: "🏠" },
  { name: "Users", Link: "/admin/dashboard/users", icon: "👥" },
  { name: "Settings", Link: "/admin/dashboard/settings", icon: "⚙️" },
  { name: "Create Post", Link: "/admin/dashboard/create-post", icon: "📝" },
];

export default function AdminSidebar() {
  const { auth } = useAuth();
  return (
    <aside className="w-64 left-fixed h-[90vh] bg-white text-black flex flex-col border-r border-gray-200 shadow-sm">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-center gap-2">
          <UserCircle className="h-6 w-6 text-black" />
          <h3 className="text-lg uppercase font-semibold">
            {auth?.username || "Account"}
          </h3>
        </div>
      </div>
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {sidebarLinks.map((link) => (
            <li key={link.name}>
              <Link
                to={link.Link}
                className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors text-black">
                <span className="text-xl">{link.icon}</span>
                <span className="font-medium">{link.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
