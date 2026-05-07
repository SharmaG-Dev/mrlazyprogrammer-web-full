"use client";

import React, { useState, useEffect, FormEvent } from "react";
import { trpc } from "@/trpc/client";
import { Permission } from "@prisma/client";
import { Trash2, Shield, Plus, Loader2, Edit3, Eye, X, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/global";
import { toast } from "sonner";
import Drawer from "react-modern-drawer";
import "react-modern-drawer/dist/index.css";
import clsx from "clsx";

interface Role {
  id: string;
  name: string;
  description: string | null;
  permissions: Permission[];
  _count: {
    users: number;
  };
}

const AVAILABLE_PERMISSIONS: { value: Permission; label: string; description: string }[] = [
  {
    value: "MANAGE_USERS",
    label: "Manage Users",
    description: "Can view, edit, and delete user accounts and assign roles.",
  },
  {
    value: "MANAGE_ROLES",
    label: "Manage Roles",
    description: "Full control over system roles and permission mapping.",
  },
  {
    value: "VIEW_DASHBOARD",
    label: "View Dashboard",
    description: "Access to the main admin overview and statistics.",
  },
  {
    value: "MANAGE_CONTENT",
    label: "Manage Content",
    description: "Can create and edit blogs, projects, and other site content.",
  },
];

export default function RolesPageContent() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [mode, setMode] = useState<"create" | "edit" | "view">("create");

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    permissions: [] as Permission[],
  });

  const utils = trpc.useUtils();
  const { data: roles, isLoading } = trpc.roles.getAll.useQuery();

  const createMutation = trpc.roles.create.useMutation({
    onSuccess: () => {
      toast.success("Role created successfully");
      utils.roles.getAll.invalidate();
      closeDrawer();
    },
    onError: (err) => toast.error(err.message),
  });

  const updateMutation = trpc.roles.update.useMutation({
    onSuccess: () => {
      toast.success("Role updated successfully");
      utils.roles.getAll.invalidate();
      closeDrawer();
    },
    onError: (err) => toast.error(err.message),
  });

  const deleteMutation = trpc.roles.delete.useMutation({
    onSuccess: () => {
      toast.success("Role deleted successfully");
      utils.roles.getAll.invalidate();
    },
    onError: (err) => toast.error(err.message),
  });

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  const openDrawer = (role?: Role, drawerMode: "create" | "edit" | "view" = "create") => {
    setMode(drawerMode);
    if (role) {
      setSelectedRole(role);
      setFormData({
        name: role.name,
        description: role.description || "",
        permissions: role.permissions,
      });
    } else {
      setSelectedRole(null);
      setFormData({ name: "", description: "", permissions: [] });
    }
    setIsOpen(true);
  };

  const closeDrawer = () => {
    setIsOpen(false);
    setSelectedRole(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mode === "view") return;

    if (mode === "create") {
      createMutation.mutate(formData);
    } else if (selectedRole) {
      updateMutation.mutate({ id: selectedRole.id, ...formData });
    }
  };

  const togglePermission = (perm: Permission) => {
    if (mode === "view") return;
    setFormData((prev) => ({
      ...prev,
      permissions: prev.permissions.includes(perm)
        ? prev.permissions.filter((p) => p !== perm)
        : [...prev.permissions, perm],
    }));
  };

  if (!mounted) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
            <Shield className="text-primary h-8 w-8" />
            Roles & Access Control
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Define system-wide roles and map granular permissions to each.
          </p>
        </div>
        <Button
          varients="filled"
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl shadow-lg shadow-primary/20"
          onClick={() => openDrawer()}
        >
          <Plus size={18} />
          Create New Role
        </Button>
      </div>

      {/* Grid of Roles */}
      {isLoading ? (
        <div className="h-[40vh] flex items-center justify-center">
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(roles as Role[])?.map((role) => (
            <div
              key={role.id}
              className="group relative bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-primary/5 rounded-2xl text-primary">
                  <Shield size={24} />
                </div>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => openDrawer(role, "view")}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full text-gray-500 transition-colors"
                  >
                    <Eye size={16} />
                  </button>
                  <button
                    onClick={() => openDrawer(role, "edit")}
                    className="p-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-full text-blue-500 transition-colors"
                  >
                    <Edit3 size={16} />
                  </button>
                  <button
                    onClick={() => {
                      if (confirm("Delete this role? This might affect assigned users.")) {
                        deleteMutation.mutate({ id: role.id });
                      }
                    }}
                    className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{role.name}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-6 h-10">
                {role.description || "No description provided for this role."}
              </p>

              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {role.permissions.map((p: string) => (
                    <span
                      key={p}
                      className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-lg"
                    >
                      {p.replace("MANAGE_", "").replace("VIEW_", "")}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-gray-50 dark:border-gray-800 flex justify-between items-center text-xs">
                  <span className="text-gray-400">Assigned Users</span>
                  <span className="font-bold text-primary">{role._count.users} Users</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Drawer Form */}
      <Drawer
        open={isOpen}
        onClose={closeDrawer}
        direction="right"
        className="!bg-white dark:!bg-gray-950 !w-full max-w-md md:max-w-xl"
        lockBackgroundScroll={true}
      >
        <div className="flex flex-col h-full">
          {/* Drawer Header */}
          <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white capitalize">
                {mode} Role
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                {mode === "view"
                  ? "Review role details and permissions"
                  : "Configure role identity and access levels"}
              </p>
            </div>
            <button
              onClick={closeDrawer}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Drawer Body */}
          <form
            onSubmit={handleSubmit}
            className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar"
          >
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">
                  Role Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                  disabled={mode === "view"}
                  placeholder="e.g. Content Manager"
                  className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl px-5 py-3.5 outline-none focus:border-primary/50 transition-all text-gray-900 dark:text-white font-medium"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData((p) => ({ ...p, description: e.target.value }))}
                  disabled={mode === "view"}
                  placeholder="Briefly explain what this role is for..."
                  rows={3}
                  className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl px-5 py-3.5 outline-none focus:border-primary/50 transition-all text-gray-900 dark:text-white resize-none"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">
                  Permissions
                </label>
                <span className="text-[10px] text-primary bg-primary/10 px-2 py-0.5 rounded-full font-bold">
                  {formData.permissions.length} Selected
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {AVAILABLE_PERMISSIONS.map((perm) => (
                  <div
                    key={perm.value}
                    onClick={() => togglePermission(perm.value)}
                    className={clsx(
                      "relative p-4 rounded-2xl border transition-all duration-200 cursor-pointer overflow-hidden",
                      formData.permissions.includes(perm.value)
                        ? "border-primary bg-primary/[0.02]"
                        : "border-gray-100 dark:border-gray-800 hover:border-gray-200 dark:hover:border-gray-700 bg-white dark:bg-gray-900",
                      mode === "view" && "cursor-default opacity-80",
                    )}
                  >
                    <div className="flex items-start gap-4 relative z-10">
                      <div
                        className={clsx(
                          "mt-1 w-5 h-5 rounded-md border flex items-center justify-center transition-colors",
                          formData.permissions.includes(perm.value)
                            ? "bg-primary border-primary text-white"
                            : "border-gray-300 dark:border-gray-700",
                        )}
                      >
                        {formData.permissions.includes(perm.value) && (
                          <CheckCircle2 size={14} strokeWidth={3} />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-sm text-gray-900 dark:text-white leading-none mb-1.5">
                          {perm.label}
                        </p>
                        <p className="text-xs text-gray-500 leading-relaxed">{perm.description}</p>
                      </div>
                    </div>
                    {formData.permissions.includes(perm.value) && (
                      <div className="absolute -right-2 -bottom-2 text-primary opacity-5">
                        <Shield size={64} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {mode !== "view" && (
              <div className="pt-6">
                <Button
                  type="submit"
                  varients="filled"
                  className="w-full py-4 rounded-2xl font-bold shadow-xl shadow-primary/20 flex items-center justify-center gap-2"
                  disabled={createMutation.isPending || updateMutation.isPending}
                >
                  {createMutation.isPending || updateMutation.isPending ? (
                    <Loader2 className="animate-spin" size={20} />
                  ) : mode === "create" ? (
                    <>
                      <Plus size={20} />
                      Create Role
                    </>
                  ) : (
                    <>
                      <Edit3 size={18} />
                      Save Changes
                    </>
                  )}
                </Button>
              </div>
            )}
          </form>
        </div>
      </Drawer>
    </div>
  );
}
