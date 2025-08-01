import React from "react";

const sidebarLinks = [
  { name: "Overview", href: "#overview", icon: "🏠" },
  { name: "Settings", href: "#settings", icon: "⚙️" },
  { name: "Orders", href: "#orders", icon: "🛒" },
  { name: "Wishlist", href: "#wishlist", icon: "💖" },
  { name: "Logout", href: "#logout", icon: "🚪" },
];

export default function UserSidebar() {
  return (
    <aside className="w-72 bg-white h-full p-6 shadow-lg rounded-xl">
      <div className="flex flex-col items-center mb-8">
        <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center text-4xl mb-2">
          <span role="img" aria-label="User">
            👤
          </span>
        </div>
        <h2 className="text-lg font-semibold text-gray-800">User Name</h2>
        <span className="text-sm text-gray-500">user@email.com</span>
      </div>
      <nav>
        <ul className="space-y-2">
          {sidebarLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition group">
                <span className="text-xl group-hover:scale-110 transition">
                  {link.icon}
                </span>
                <span>{link.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
