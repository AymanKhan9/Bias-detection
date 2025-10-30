"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import {
  MessageSquarePlus,
  MessageSquare,
  User,
  Settings,
  LogOut,
  ChevronDown,
} from "lucide-react";

export default function AppSidebar() {
  const router = useRouter();
  const { data: session } = useSession();
  const [collapsed, setCollapsed] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const goNewChat = () => router.push("/dashboard/new");
  const goChats = () => router.push("/dashboard/chats");
  const goSettings = () => router.push("/settings");
  const doLogout = async () => {
    await signOut({ callbackUrl: "/" });
  };

  return (
    <aside
      className={`h-screen bg-white border-r border-gray-200 flex flex-col transition-all duration-200 ${
        collapsed ? "w-16" : "w-64"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-3 border-b border-gray-200">
        {!collapsed && (
          <div>
            <h1 className="text-lg font-semibold">BiasLLM</h1>
          </div>
        )}
        <button
          aria-label="Toggle sidebar"
          onClick={() => setCollapsed((v) => !v)}
          className="p-1 rounded hover:bg-gray-100"
          title={collapsed ? "Expand" : "Collapse"}
        >
          {/* Simple visual toggle */}
          <div className="w-4 h-4 border border-gray-400" />
        </button>
      </div>

      {/* Main actions */}
      <nav className="p-2 space-y-1">
        <SidebarButton
          label="New Chat"
          collapsed={collapsed}
          icon={<MessageSquarePlus className="h-4 w-4" />}
          onClick={goNewChat}
        />
        <SidebarButton
          label="Chats"
          collapsed={collapsed}
          icon={<MessageSquare className="h-4 w-4" />}
          onClick={goChats}
        />
      </nav>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Account group */}
      <div className="p-2">
        <button
          onClick={() => setAccountOpen((v) => !v)}
          className="w-full flex items-center gap-2 px-2 py-2 rounded hover:bg-gray-100"
          aria-expanded={accountOpen}
          aria-controls="account-section"
          title="Account"
        >
          <User className="h-4 w-4" />
          {!collapsed && (
            <>
              <span className="text-sm">Account</span>
              <ChevronDown
                className={`ml-auto h-4 w-4 transition-transform ${
                  accountOpen ? "rotate-180" : ""
                }`}
              />
            </>
          )}
        </button>

        {/* Collapsible content */}
        {!collapsed && accountOpen && (
          <div id="account-section" className="mt-1 ml-6 space-y-1">
            <SidebarButton
              label="Settings"
              collapsed={false}
              icon={<Settings className="h-4 w-4" />}
              onClick={goSettings}
            />
            <SidebarButton
              label="Logout"
              collapsed={false}
              icon={<LogOut className="h-4 w-4" />}
              onClick={doLogout}
            />
          </div>
        )}
      </div>
    </aside>
  );
}

function SidebarButton({
  label,
  icon,
  onClick,
  collapsed,
}: {
  label: string;
  icon: React.ReactNode;
  onClick?: () => void;
  collapsed: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-2 px-2 py-2 rounded hover:bg-gray-100"
      aria-label={label}
      title={label}
    >
      {icon}
      {!collapsed && <span className="text-sm">{label}</span>}
    </button>
  );
}
