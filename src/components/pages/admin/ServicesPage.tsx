"use client";

import React, { useState, useEffect, useMemo, FormEvent } from "react";
import { trpc } from "@/trpc/client";
import { Trash2, Plus, Loader2, Edit3, X, ToggleLeft, ToggleRight, Search } from "lucide-react";
import * as LucideIcons from "lucide-react";
import { Button } from "@/components/global";
import { toast } from "sonner";
import Drawer from "react-modern-drawer";
import "react-modern-drawer/dist/index.css";
import CommonTable, { Column } from "@/components/table/CommonTable";
import LucideIcon from "@/components/global/LucideIcon";
import clsx from "clsx";

type Service = {
  id: string;
  title: string;
  description: string;
  icon: string;
  isVisible: boolean;
};

export default function ServicesPageContent() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [mode, setMode] = useState<"create" | "edit">("create");
  const [iconSearch, setIconSearch] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    icon: "Code2",
    isVisible: true,
  });

  const allIconNames = useMemo(() => {
    return Object.keys(LucideIcons)
      .filter((key) => {
        const potentialIcon = (LucideIcons as Record<string, unknown>)[key];
        return (
          typeof potentialIcon === "function" ||
          (potentialIcon !== null && typeof potentialIcon === "object" && "render" in potentialIcon)
        );
      })
      .sort();
  }, []);

  const utils = trpc.useUtils();
  const { data: services } = trpc.services.getAll.useQuery();

  const createMutation = trpc.services.create.useMutation({
    onSuccess: () => {
      toast.success("Service added successfully");
      utils.services.getAll.invalidate();
      closeDrawer();
    },
    onError: (err) => toast.error(err.message),
  });

  const updateMutation = trpc.services.update.useMutation({
    onSuccess: () => {
      toast.success("Service updated successfully");
      utils.services.getAll.invalidate();
      closeDrawer();
    },
    onError: (err) => toast.error(err.message),
  });

  const toggleMutation = trpc.services.toggleVisibility.useMutation({
    onSuccess: () => {
      utils.services.getAll.invalidate();
      toast.success("Visibility updated");
    },
    onError: (err) => toast.error(err.message),
  });

  const deleteMutation = trpc.services.delete.useMutation({
    onSuccess: () => {
      toast.success("Service deleted successfully");
      utils.services.getAll.invalidate();
    },
    onError: (err) => toast.error(err.message),
  });

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  const openDrawer = (service?: Service) => {
    if (service) {
      setMode("edit");
      setSelectedService(service);
      setFormData({
        title: service.title,
        description: service.description,
        icon: service.icon,
        isVisible: service.isVisible,
      });
    } else {
      setMode("create");
      setSelectedService(null);
      setFormData({ title: "", description: "", icon: "Code2", isVisible: true });
    }
    setIsOpen(true);
  };

  const closeDrawer = () => {
    setIsOpen(false);
    setSelectedService(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mode === "create") {
      createMutation.mutate(formData);
    } else if (selectedService) {
      updateMutation.mutate({ id: selectedService.id, ...formData });
    }
  };

  const filteredIcons = useMemo(() => {
    const search = iconSearch.toLowerCase();
    if (!search) return allIconNames.slice(0, 100);
    return allIconNames.filter((icon) => icon.toLowerCase().includes(search)).slice(0, 200);
  }, [iconSearch, allIconNames]);

  const columns: Column<Service>[] = [
    {
      key: "service",
      header: "Service",
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/5 text-primary border border-primary/10">
            <LucideIcon name={row.icon} size={20} />
          </div>
          <span className="font-semibold text-gray-900 dark:text-white">{row.title}</span>
        </div>
      ),
    },
    {
      key: "description",
      header: "Description",
      render: (row) => (
        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-1 max-w-[300px]">
          {row.description}
        </p>
      ),
    },
    {
      key: "visibility",
      header: "Landing Page",
      render: (row) => (
        <button
          onClick={() => toggleMutation.mutate({ id: row.id, isVisible: !row.isVisible })}
          disabled={toggleMutation.isPending}
          className={clsx(
            "flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium transition-all",
            row.isVisible
              ? "bg-green-50 text-green-600 dark:bg-green-900/10 dark:text-green-400"
              : "bg-gray-50 text-gray-500 dark:bg-gray-800 dark:text-gray-400",
          )}
        >
          {row.isVisible ? <ToggleRight size={14} /> : <ToggleLeft size={14} />}
          {row.isVisible ? "Visible" : "Hidden"}
        </button>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: (row) => (
        <div className="flex items-center gap-1">
          <button
            onClick={() => openDrawer(row)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-md transition-colors"
          >
            <Edit3 size={16} />
          </button>
          <button
            onClick={() => {
              if (confirm("Delete this service?")) {
                deleteMutation.mutate({ id: row.id });
              }
            }}
            className="p-2 hover:bg-red-50 text-red-500 dark:hover:bg-red-900/10 rounded-md transition-colors"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ),
    },
  ];

  if (!mounted) return null;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Services</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Manage your service offerings and visibility.
          </p>
        </div>
        <Button
          varients="filled"
          className="flex items-center gap-2 px-5 py-2 rounded-lg"
          onClick={() => openDrawer()}
        >
          <Plus size={18} />
          Add Service
        </Button>
      </div>

      <div className="bg-white dark:bg-dark rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
        <CommonTable data={(services as Service[]) || []} columns={columns} itemsPerPage={10} />
      </div>

      <Drawer
        open={isOpen}
        onClose={closeDrawer}
        direction="right"
        className="!bg-white dark:!bg-gray-950 !w-full max-w-md border-l border-gray-200 dark:border-gray-800"
      >
        <div className="flex flex-col h-full bg-white dark:bg-gray-950">
          <div className="p-5 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white capitalize">
              {mode} Service
            </h2>
            <button
              onClick={closeDrawer}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full text-gray-500"
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-500 uppercase">Service Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData((p) => ({ ...p, title: e.target.value }))}
                placeholder="e.g. Web Development"
                className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-900 dark:text-white"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-500 uppercase">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData((p) => ({ ...p, description: e.target.value }))}
                placeholder="What do you offer?"
                rows={3}
                className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-900 dark:text-white resize-none"
                required
              />
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-gray-500 uppercase">Icon</label>
                <div className="flex items-center gap-2 px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-md text-gray-700 dark:text-gray-300 text-sm">
                  <LucideIcon name={formData.icon} size={16} />
                  <span className="text-xs font-medium">{formData.icon}</span>
                </div>
              </div>

              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={14}
                />
                <input
                  type="text"
                  placeholder="Search among 1000+ icons..."
                  value={iconSearch}
                  onChange={(e) => setIconSearch(e.target.value)}
                  className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg pl-9 pr-4 py-2 text-sm outline-none focus:border-primary transition-all"
                />
              </div>

              <div className="grid grid-cols-6 gap-1.5 max-h-[180px] overflow-y-auto p-2 bg-gray-50 dark:bg-gray-900/50 rounded-lg border border-gray-100 dark:border-gray-800 custom-scrollbar">
                {filteredIcons.map((icon) => (
                  <button
                    key={icon}
                    type="button"
                    onClick={() => setFormData((p) => ({ ...p, icon }))}
                    className={clsx(
                      "aspect-square flex items-center justify-center rounded-md transition-all",
                      formData.icon === icon
                        ? "bg-primary text-white shadow-md"
                        : "bg-white dark:bg-gray-800 text-gray-400 hover:text-primary hover:bg-primary/5 border border-transparent hover:border-primary/20",
                    )}
                    title={icon}
                  >
                    <LucideIcon name={icon} size={18} />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg border border-gray-100 dark:border-gray-800">
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                  Show on Website
                </p>
                <p className="text-xs text-gray-500">Enable to display on landing page</p>
              </div>
              <button
                type="button"
                onClick={() => setFormData((p) => ({ ...p, isVisible: !p.isVisible }))}
                className={clsx(
                  "w-10 h-5 rounded-full transition-colors relative",
                  formData.isVisible ? "bg-primary" : "bg-gray-300 dark:bg-gray-700",
                )}
              >
                <div
                  className={clsx(
                    "absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all",
                    formData.isVisible ? "left-5" : "left-1",
                  )}
                />
              </button>
            </div>

            <div className="pt-4 pb-8">
              <Button
                type="submit"
                varients="filled"
                className="w-full py-3  font-semibold flex items-center justify-center gap-2"
                disabled={createMutation.isPending || updateMutation.isPending}
              >
                {createMutation.isPending || updateMutation.isPending ? (
                  <Loader2 className="animate-spin" size={20} />
                ) : mode === "create" ? (
                  <>
                    <Plus size={18} />
                    Add Service
                  </>
                ) : (
                  <>
                    <Edit3 size={16} />
                    Save Changes
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>
      </Drawer>
    </div>
  );
}
