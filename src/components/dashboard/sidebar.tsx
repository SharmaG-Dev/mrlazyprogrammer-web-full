"use client";

import React, { useState, useEffect, ComponentType } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronRight, LogOut, LucideProps } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "../global";
import { signOut } from "next-auth/react";
import { MenuItem, SidebarProps } from "@/types/sidebar";


const RecursiveMenuItem: React.FC<{
  item: MenuItem;
  openMenus: Record<string, boolean>;
  toggleMenu: (key: string) => void;
  level?: number;
  onItemClick?: () => void;
}> = ({ item, openMenus, toggleMenu, level = 0, onItemClick }) => {
  const pathname = usePathname();
  const hasChildren = item.children && item.children.length > 0;
  const isOpen = openMenus[item.key];

  const isActive = !hasChildren && item.href === pathname;
  const isChildActive =
    hasChildren &&
    item.children?.some(
      (child) =>
        child.href === pathname ||
        (child.children && child.children.some((grandchild) => grandchild.href === pathname)),
    );

  const isTopLevel = level === 0;

  const getContainerClasses = () => {
    const baseClasses = `w-full flex items-center justify-between rounded-lg transition-all ${isTopLevel ? "px-3 py-2" : "px-3 py-1"
      }`;

    if (isActive) {
      return `${baseClasses} bg-primary text-white dark:bg-primary dark:text-light`;
    } else if (isChildActive) {
      return `${baseClasses} bg-primary-light/20 dark:bg-light-dark/50 text-primary dark:text-light`;
    } else {
      return `${baseClasses} hover:bg-primary-light dark:hover:bg-light-dark`;
    }
  };

  const handleLinkClick = () => {
    if (onItemClick) {
      onItemClick();
    }
  };

  return (
    <div className="space-y-1">
      {hasChildren ? (
        <>
          <button onClick={() => toggleMenu(item.key)} className={getContainerClasses()}>
            <span className="flex items-center justify-start gap-2 font-medium">
              {item.icon && <item.icon size={18} />}
              {item.label}
            </span>
            {isOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
          </button>

          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className={`ml-6 ${isTopLevel ? "mt-2" : "mt-1"} space-y-1`}>
                  {item.children!.map((child) => (
                    <RecursiveMenuItem
                      key={child.key}
                      item={child}
                      openMenus={openMenus}
                      toggleMenu={toggleMenu}
                      level={level + 1}
                      onItemClick={onItemClick}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      ) : (
        <Link href={item.href!} className={getContainerClasses()} onClick={handleLinkClick}>
          <div className="flex items-center gap-2">
            {isTopLevel && item.icon && <item.icon size={18} />}
            <span className={isActive ? "font-semibold" : ""}>{item.label}</span>
          </div>
        </Link>
      )}
    </div>
  );
};

export default function Sidebar({ menuItems, onItemClick }: SidebarProps) {
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});
  const pathname = usePathname();

  useEffect(() => {
    const expandActiveMenus = (items: MenuItem[]) => {
      items.forEach((item) => {
        if (item.children) {
          const hasActiveChild = item.children.some(
            (child) =>
              child.href === pathname ||
              (child.children && child.children.some((grandchild) => grandchild.href === pathname)),
          );

          if (hasActiveChild) {
            setOpenMenus((prev) => ({
              ...prev,
              [item.key]: true,
            }));
          }
          expandActiveMenus(item.children);
        }
      });
    };

    expandActiveMenus(menuItems);
  }, [pathname, menuItems]);

  async function logout() {
    if (onItemClick) onItemClick();
    await signOut({ callbackUrl: "/login" });
  }

  const toggleMenu = (key: string) => {
    setOpenMenus((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <aside className="w-full bg-white dark:bg-deep-dark text-dark dark:text-light-gray h-full shadow-xl flex flex-col border-light-gray dark:border-light-dark transition-colors duration-300">
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {menuItems.map((item) => (
          <RecursiveMenuItem
            key={item.key}
            item={item}
            openMenus={openMenus}
            toggleMenu={toggleMenu}
            onItemClick={onItemClick}
          />
        ))}
        <Button className="w-full flex justify-start gap-2 px-3 py-4" onClick={logout}>
          <LogOut size={18} />
          <span className="text-sm">Logout</span>
        </Button>
      </nav>
    </aside>
  );
}
