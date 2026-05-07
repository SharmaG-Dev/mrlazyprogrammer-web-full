"use client";

import React from "react";
import { trpc } from "@/trpc/client";
import { User as UserIcon, Trash2, Loader2 } from "lucide-react";
import CommonTable, { Column } from "@/components/table/CommonTable";
import Image from "next/image";
import { toast } from "sonner";
import clsx from "clsx";

type UserRecord = {
  id: string;
  name: string | null;
  email: string | null;
  image: string | null;
  roleId: string | null;
  role?: { id: string; name: string } | null;
};

export default function UsersPageContent() {
  const utils = trpc.useUtils();
  const { data: users, isLoading: usersLoading } = trpc.users.getAll.useQuery();
  const { data: roles } = trpc.roles.getAll.useQuery();

  const assignRole = trpc.users.assignRole.useMutation({
    onSuccess: () => {
      utils.users.getAll.invalidate();
      toast.success("Role assigned successfully");
    },
    onError: (err) => {
      toast.error("Failed to assign role", { description: err.message });
    },
  });

  const deleteUser = trpc.users.delete.useMutation({
    onSuccess: () => {
      utils.users.getAll.invalidate();
      toast.success("User deleted successfully");
    },
    onError: (err) => {
      toast.error("Failed to delete user", { description: err.message });
    },
  });

  const columns: Column<UserRecord>[] = [
    {
      key: "user",
      header: "User",
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-gray-100 dark:border-gray-800">
            {row.image ? (
              <Image src={row.image} alt={row.name || ""} fill className="object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gray-100 dark:bg-gray-800 text-gray-400">
                <UserIcon size={20} />
              </div>
            )}
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-gray-900 dark:text-white leading-tight">
              {row.name || "Unknown User"}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">{row.email}</span>
          </div>
        </div>
      ),
    },
    {
      key: "role",
      header: "Role",
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-2">
          <select
            value={row.roleId || ""}
            onChange={(e) => assignRole.mutate({ userId: row.id, roleId: e.target.value })}
            disabled={assignRole.isPending}
            className={clsx(
              "text-xs font-medium px-3 py-1.5 rounded-lg border bg-transparent outline-none transition-all",
              row.role
                ? "border-primary/30 text-primary bg-primary/5"
                : "border-gray-200 dark:border-gray-800 text-gray-500",
            )}
          >
            <option value="" disabled>
              Select Role
            </option>
            {roles?.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>
          {assignRole.isPending && <Loader2 className="w-3 h-3 animate-spin text-primary" />}
        </div>
      ),
    },
    {
      key: "id",
      header: "User ID",
      render: (row) => <span className="text-[10px] font-mono text-gray-400">{row.id}</span>,
    },
    {
      key: "actions",
      header: "Actions",
      render: (row) => (
        <button
          onClick={() => {
            if (confirm("Are you sure you want to delete this user?")) {
              deleteUser.mutate({ id: row.id });
            }
          }}
          className="p-2 text-gray-400 hover:text-red-500 transition-colors"
        >
          <Trash2 size={18} />
        </button>
      ),
    },
  ];

  if (usersLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
            <UserIcon className="text-primary h-8 w-8" />
            User Management
          </h1>
          <p className="text-gray-500 mt-2">
            View all registered users and assign roles to manage their permissions.
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 px-4 py-2 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <span className="text-sm font-bold text-primary">{users?.length || 0}</span>
          <span className="text-xs text-gray-500 ml-2">Total Registered Users</span>
        </div>
      </div>

      <div className="bg-white dark:bg-dark rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 overflow-hidden">
        <CommonTable data={(users as UserRecord[]) || []} columns={columns} itemsPerPage={10} />
      </div>
    </div>
  );
}
