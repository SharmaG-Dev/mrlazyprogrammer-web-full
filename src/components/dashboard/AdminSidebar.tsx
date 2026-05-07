"use client";

import React, { useState, ComponentType } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ChevronRight,
  LayoutDashboard,
  FileText,
  FileStack,
  Settings2,
  MessageSquare,
  ClipboardList,
  PanelLeftClose,
  PanelLeftOpen,
  User as UserIcon,
  Shield,
  Briefcase,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { config } from "@/config/config";
import clsx from "clsx";
import { AdminSidebarProps, MenuItem } from "@/types/sidebar";



const sidebarItems: MenuItem[] = [
  {
    key: "dashboard",
    label: "Overview",
    icon: LayoutDashboard,
    href: "/admin",
  },
  {
    key: "content",
    label: "Management",
    icon: FileStack,
    children: [
      {
        key: "blogs",
        label: "Blog Posts",
        icon: FileText,
        href: "/admin/blogs",
      },
      {
        key: "works",
        label: "Portfolio Projects",
        icon: FileStack,
        href: "/admin/work",
      },
      {
        key: "clients",
        label: "Clients Management",
        icon: UserIcon,
        href: "/admin/clients",
      },
      {
        key: "skills",
        label: "Skills Management",
        icon: Settings2,
        href: "/admin/skills",
      },
      {
        key: "services",
        label: "Services Management",
        icon: Briefcase,
        href: "/admin/services",
      },
    ],
  },
  {
    key: "feedback",
    label: "Feedback",
    icon: MessageSquare,
    children: [
      {
        key: "testimonials",
        label: "Testimonials",
        icon: MessageSquare,
        href: "/admin/testimonials",
      },
      {
        key: "contact",
        label: "Contact Messages",
        icon: ClipboardList,
        href: "/admin/contact",
      },
    ],
  },
  {
    key: "access",
    label: "Access Control",
    icon: Settings2,
    children: [
      {
        key: "users",
        label: "Users",
        icon: UserIcon,
        href: "/admin/users",
      },
      {
        key: "roles",
        label: "Roles & Permissions",
        icon: Shield,
        href: "/admin/roles",
      },
    ],
  },
];

export default function AdminSidebar({
  onItemClick,
  isCollapsed,
  setIsCollapsed,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});

  const toggleMenu = (key: string) => {
    if (isCollapsed) {
      setIsCollapsed?.(false);
      setOpenMenus({ [key]: true });
    } else {
      setOpenMenus((prev) => ({ ...prev, [key]: !prev[key] }));
    }
  };

  const isItemActive = (item: MenuItem) => {
    if (item.href === pathname) return true;
    if (item.children) {
      return item.children.some((child) => child.href === pathname);
    }
    return false;
  };

  return (
    <div
      className={clsx(
        "flex h-full flex-col bg-white dark:bg-deep-dark border-r border-gray-200 dark:border-gray-800 transition-all duration-300 ease-in-out",
        isCollapsed ? "w-20" : "w-full",
      )}
    >
      <div
        className={clsx(
          "flex h-16 items-center px-4 border-b border-gray-200 dark:border-gray-800 transition-all",
          isCollapsed ? "justify-center" : "justify-between",
        )}
      >
        {!isCollapsed && (
          <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent truncate ml-2">
            {config.projectName}
          </span>
        )}
        <button
          onClick={() => setIsCollapsed?.(!isCollapsed)}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors hidden lg:block"
        >
          {isCollapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-4 custom-scrollbar overflow-x-hidden">
        {sidebarItems.map((item) => (
          <div key={item.key}>
            {item.children ? (
              <>
                <button
                  onClick={() => toggleMenu(item.key)}
                  title={isCollapsed ? item.label : ""}
                  className={clsx(
                    "flex w-full items-center rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200",
                    isCollapsed ? "justify-center" : "justify-between",
                    isItemActive(item)
                      ? "bg-primary/10 text-primary"
                      : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/50",
                  )}
                >
                  <div
                    className={clsx(
                      "flex items-center gap-3",
                      isCollapsed ? "justify-center" : "w-full",
                    )}
                  >
                    {item.icon && <item.icon size={22} className="min-w-[22px]" />}
                    {!isCollapsed && <span className="truncate">{item.label}</span>}
                  </div>
                  {!isCollapsed &&
                    (openMenus[item.key] ? <ChevronDown size={16} /> : <ChevronRight size={16} />)}
                </button>
                <AnimatePresence>
                  {openMenus[item.key] && !isCollapsed && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="ml-7 mt-1 space-y-1 border-l border-gray-200 dark:border-gray-800 pl-4">
                        {item.children.map((child) => (
                          <Link
                            key={child.key}
                            href={child.href!}
                            onClick={onItemClick}
                            className={clsx(
                              "block rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200",
                              pathname === child.href
                                ? "text-primary"
                                : "text-gray-500 dark:text-gray-500 hover:text-primary dark:hover:text-primary-light",
                            )}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            ) : (
              <Link
                href={item.href!}
                onClick={onItemClick}
                title={isCollapsed ? item.label : ""}
                className={clsx(
                  "flex items-center rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200",
                  isCollapsed ? "justify-center" : "gap-3",
                  pathname === item.href
                    ? "bg-primary text-white shadow-lg shadow-primary/30"
                    : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/50",
                )}
              >
                {item.icon && <item.icon size={22} className="min-w-[22px]" />}
                {!isCollapsed && <span className="truncate">{item.label}</span>}
              </Link>
            )}
          </div>
        ))}
      </nav>
    </div>
  );
}
