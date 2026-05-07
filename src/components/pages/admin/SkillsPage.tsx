"use client";

import React, { useState, useEffect, useRef } from "react";
import { trpc } from "@/trpc/client";
import {
  Trash2,
  Plus,
  Loader2,
  Edit3,
  X,
  Image as ImageIcon,
  ToggleLeft,
  ToggleRight,
  UploadCloud,
} from "lucide-react";
import { Button } from "@/components/global";
import { toast } from "sonner";
import Drawer from "react-modern-drawer";
import "react-modern-drawer/dist/index.css";
import CommonTable, { Column } from "@/components/table/CommonTable";
import Image from "next/image";
import clsx from "clsx";

interface Skill {
  id: string;
  name: string;
  image: string | null;
  percentage: number;
  isVisible: boolean;
}

export default function SkillsPageContent() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [mode, setMode] = useState<"create" | "edit">("create");
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    name: "",
    image: "",
    percentage: 80,
    isVisible: true,
  });

  const utils = trpc.useUtils();
  const { data: skills } = trpc.skills.getAll.useQuery();

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file");
      return;
    }

    setIsUploading(true);
    const data = new FormData();
    data.set("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: data,
      });

      if (!res.ok) throw new Error("Upload failed");

      const result = await res.json();
      setFormData((prev) => ({ ...prev, image: result.url }));
      toast.success("Image uploaded successfully");
    } catch {
      toast.error("Failed to upload image");
    } finally {
      setIsUploading(false);
    }
  };

  const createMutation = trpc.skills.create.useMutation({
    onSuccess: () => {
      toast.success("Skill added successfully");
      utils.skills.getAll.invalidate();
      closeDrawer();
    },
    onError: (err) => toast.error(err.message),
  });

  const updateMutation = trpc.skills.update.useMutation({
    onSuccess: () => {
      toast.success("Skill updated successfully");
      utils.skills.getAll.invalidate();
      closeDrawer();
    },
    onError: (err) => toast.error(err.message),
  });

  const toggleMutation = trpc.skills.toggleVisibility.useMutation({
    onSuccess: () => {
      utils.skills.getAll.invalidate();
      toast.success("Visibility updated");
    },
    onError: (err) => toast.error(err.message),
  });

  const deleteMutation = trpc.skills.delete.useMutation({
    onSuccess: () => {
      toast.success("Skill deleted successfully");
      utils.skills.getAll.invalidate();
    },
    onError: (err) => toast.error(err.message),
  });

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  const openDrawer = (skill?: Skill) => {
    if (skill) {
      setMode("edit");
      setSelectedSkill(skill);
      setFormData({
        name: skill.name,
        image: skill.image || "",
        percentage: skill.percentage,
        isVisible: skill.isVisible,
      });
    } else {
      setMode("create");
      setSelectedSkill(null);
      setFormData({ name: "", image: "", percentage: 80, isVisible: true });
    }
    setIsOpen(true);
  };

  const closeDrawer = () => {
    setIsOpen(false);
    setSelectedSkill(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.image) {
      toast.error("Please upload a skill icon");
      return;
    }
    if (mode === "create") {
      createMutation.mutate(formData);
    } else if (selectedSkill) {
      updateMutation.mutate({ id: selectedSkill.id, ...formData });
    }
  };

  const columns: Column<Skill>[] = [
    {
      key: "skill",
      header: "Skill",
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800 border dark:border-gray-700 flex items-center justify-center">
            {row.image ? (
              <Image
                src={row.image}
                alt={row.name}
                fill
                sizes="40px"
                className="object-contain p-1"
              />
            ) : (
              <ImageIcon className="text-gray-400" size={20} />
            )}
          </div>
          <span className="font-bold text-gray-900 dark:text-white">{row.name}</span>
        </div>
      ),
    },
    {
      key: "proficiency",
      header: "Proficiency",
      sortable: true,
      render: (row) => (
        <div className="w-full max-w-[120px]">
          <div className="flex justify-between text-[10px] font-bold mb-1">
            <span>{row.percentage}%</span>
          </div>
          <div className="h-1.5 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${row.percentage}%` }}
            />
          </div>
        </div>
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
            "flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all",
            row.isVisible
              ? "bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400"
              : "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400",
          )}
        >
          {row.isVisible ? <ToggleRight size={16} /> : <ToggleLeft size={16} />}
          {row.isVisible ? "Visible" : "Hidden"}
        </button>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: (row) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => openDrawer(row)}
            className="p-2 hover:bg-primary/10 text-primary rounded-lg transition-colors"
          >
            <Edit3 size={18} />
          </button>
          <button
            onClick={() => {
              if (confirm("Delete this skill?")) {
                deleteMutation.mutate({ id: row.id });
              }
            }}
            className="p-2 hover:bg-red-50 text-red-500 dark:hover:bg-red-900/20 rounded-lg transition-colors"
          >
            <Trash2 size={18} />
          </button>
        </div>
      ),
    },
  ];

  if (!mounted) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Technical Skills</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Manage your technical expertise and showcase them on the landing page.
          </p>
        </div>
        <Button
          varients="filled"
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl shadow-lg shadow-primary/20"
          onClick={() => openDrawer()}
        >
          <Plus size={18} />
          Add New Skill
        </Button>
      </div>

      <div className="bg-white dark:bg-dark rounded-3xl shadow-xl border border-gray-100 dark:border-gray-800 overflow-hidden">
        <CommonTable data={(skills as Skill[]) || []} columns={columns} itemsPerPage={10} />
      </div>

      <Drawer
        open={isOpen}
        onClose={closeDrawer}
        direction="right"
        className="!bg-white dark:!bg-gray-950 !w-full max-w-md"
      >
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white capitalize">
              {mode} Skill
            </h2>
            <button
              onClick={closeDrawer}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-8 space-y-6">
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400">
                Skill Icon
              </label>
              <div
                onClick={() => fileInputRef.current?.click()}
                className={clsx(
                  "relative aspect-video rounded-3xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all overflow-hidden bg-gray-50 dark:bg-gray-900",
                  formData.image
                    ? "border-primary/30"
                    : "border-gray-200 dark:border-gray-800 hover:border-primary/50",
                )}
              >
                {isUploading ? (
                  <div className="flex flex-col items-center gap-2">
                    <Loader2 className="w-8 h-8 animate-spin text-primary" />
                    <span className="text-xs font-bold text-gray-500">Uploading...</span>
                  </div>
                ) : formData.image ? (
                  <>
                    <Image
                      src={formData.image}
                      alt="Preview"
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-contain p-4"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="bg-white text-black px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2">
                        <UploadCloud size={14} />
                        Change Image
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center gap-2 text-gray-400">
                    <UploadCloud size={32} />
                    <p className="text-sm font-bold">Click to upload icon</p>
                    <p className="text-[10px]">PNG, SVG or JPEG (Max 2MB)</p>
                  </div>
                )}
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  className="hidden"
                  accept="image/*"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400">
                Skill Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                placeholder="e.g. React.js"
                className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl px-5 py-3.5 outline-none focus:border-primary/50 transition-all text-gray-900 dark:text-white"
                required
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">
                  Proficiency
                </label>
                <span className="text-sm font-bold text-primary">{formData.percentage}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={formData.percentage}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, percentage: parseInt(e.target.value) }))
                }
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl">
              <div className="space-y-1">
                <p className="text-sm font-bold text-gray-900 dark:text-white">
                  Visible on Website
                </p>
                <p className="text-xs text-gray-500">Show this skill in the skills section</p>
              </div>
              <button
                type="button"
                onClick={() => setFormData((p) => ({ ...p, isVisible: !p.isVisible }))}
                className={clsx(
                  "w-12 h-6 rounded-full transition-colors relative",
                  formData.isVisible ? "bg-primary" : "bg-gray-300 dark:bg-gray-700",
                )}
              >
                <div
                  className={clsx(
                    "absolute top-1 w-4 h-4 bg-white rounded-full transition-all",
                    formData.isVisible ? "left-7" : "left-1",
                  )}
                />
              </button>
            </div>

            <div className="pt-6">
              <Button
                type="submit"
                varients="filled"
                className="w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2"
                disabled={createMutation.isPending || updateMutation.isPending || isUploading}
              >
                {createMutation.isPending || updateMutation.isPending ? (
                  <Loader2 className="animate-spin" size={20} />
                ) : mode === "create" ? (
                  <>
                    <Plus size={20} />
                    Add Skill
                  </>
                ) : (
                  <>
                    <Edit3 size={18} />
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
