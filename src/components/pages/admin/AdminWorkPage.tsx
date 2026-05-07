"use client";

import { useState } from "react";
import CommonTable, { Column } from "@/components/table/CommonTable";
import {
  Trash2,
  Plus,
  Edit2,
  Eye,
  Globe,
  ExternalLink,
  Loader2,
  ToggleLeft,
  ToggleRight,
} from "lucide-react";
import { Button } from "@/components/global";
import { trpc } from "@/trpc/client";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Carousel from "@/components/global/Crousel";
import clsx from "clsx";
import { Project } from "@/types/work";

export default function AdminWorkPage() {
  const router = useRouter();
  const utils = trpc.useUtils();
  const { data: projects, isLoading } = trpc.work.getAll.useQuery();

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);

  const deleteMutation = trpc.work.delete.useMutation({
    onSuccess: () => {
      toast.success("Project deleted successfully");
      utils.work.getAll.invalidate();
    },
    onError: (err) => toast.error(err.message),
  });

  const toggleMutation = trpc.work.toggleVisibility.useMutation({
    onSuccess: () => {
      utils.work.getAll.invalidate();
      toast.success("Visibility updated");
    },
    onError: (err) => toast.error(err.message),
  });

  const viewProject = (project: Project) => {
    setSelectedProject(project);
    setIsViewModalOpen(true);
  };

  const closeViewModal = () => {
    setIsViewModalOpen(false);
    setSelectedProject(null);
  };

  const columns: Column<Project>[] = [
    {
      key: "project",
      header: "Project Details",
      sortable: true,
      render: (row) => (
        <div className="flex items-start gap-4 py-2">
          {row?.images?.[0] && (
            <div className="w-24 h-16 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
              <Carousel
                images={row.images}
                className="w-full h-full object-cover"
                grayscaleEffect={false}
              />
            </div>
          )}
          <div className="flex flex-col gap-1">
            <h3 className="font-bold text-gray-900 dark:text-white line-clamp-1">{row.title}</h3>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase tracking-wider font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">
                {row.service?.title || "No Service"}
              </span>
              <button
                onClick={() => toggleMutation.mutate({ id: row.id, isVisible: !row.isVisible })}
                className={clsx(
                  "flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full transition-all",
                  row.isVisible ? "text-green-600 bg-green-50" : "text-gray-400 bg-gray-100",
                )}
              >
                {row.isVisible ? <ToggleRight size={10} /> : <ToggleLeft size={10} />}
                {row.isVisible ? "LIVE" : "HIDDEN"}
              </button>
            </div>
          </div>
        </div>
      ),
    },
    {
      key: "technologies",
      header: "Stack",
      render: (row) => (
        <div className="flex flex-wrap gap-1 max-w-[150px]">
          {row?.skills?.slice(0, 3)?.map((skill, index) => (
            <span
              key={index}
              className="text-[10px] bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 px-1.5 py-0.5 rounded border border-gray-200 dark:border-gray-700"
            >
              {skill.name}
            </span>
          ))}
          {row?.skills && row.skills.length > 3 && (
            <span className="text-[10px] text-gray-400 font-medium">+{row.skills.length - 3}</span>
          )}
        </div>
      ),
    },
    {
      key: "client",
      header: "Client",
      render: (row) => (
        <div className="text-xs space-y-0.5">
          {row.client ? (
            <>
              <p className="font-bold text-gray-900 dark:text-white">{row.client.name}</p>
              <p className="text-gray-500 dark:text-gray-400 truncate max-w-[120px]">
                {row.client.company || row.client.email}
              </p>
            </>
          ) : (
            <span className="text-gray-400 italic">Self Project</span>
          )}
        </div>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: (row) => (
        <div className="flex items-center gap-1">
          <button
            onClick={() => viewProject(row)}
            className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
          >
            <Eye size={16} />
          </button>
          <button
            onClick={() => router.push(`/admin/work/create/${row.id}`)}
            className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors"
          >
            <Edit2 size={16} />
          </button>
          <button
            onClick={() => {
              if (confirm("Delete this project?")) {
                deleteMutation.mutate({ id: row.id });
              }
            }}
            className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ),
    },
  ];

  if (isLoading) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
        <p className="text-gray-500 animate-pulse">Loading portfolio...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Portfolio</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Manage your project showcase and case studies.
          </p>
        </div>
        <Button
          varients="filled"
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl shadow-lg shadow-primary/20"
          onClick={() => router.push("/admin/work/create")}
        >
          <Plus size={18} /> Add Project
        </Button>
      </div>

      <div className="bg-white dark:bg-dark rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 overflow-hidden">
        <CommonTable data={(projects as Project[]) || []} columns={columns} itemsPerPage={10} />
      </div>

      {isViewModalOpen && selectedProject && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50 p-4 animate-in fade-in">
          <div className="bg-white dark:bg-gray-950 text-deep-dark dark:text-light-gray rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className="flex justify-between items-center p-6 border-b border-gray-100 dark:border-gray-800">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {selectedProject.title}
              </h2>
              <button
                onClick={closeViewModal}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <Plus className="rotate-45" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <div className="space-y-6">
                  {selectedProject.images && (
                    <div className="rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm">
                      <Carousel
                        grayscaleEffect={false}
                        images={selectedProject.images}
                        className="w-full aspect-video object-cover"
                      />
                    </div>
                  )}

                  <div className="flex gap-3">
                    {selectedProject.url && (
                      <a
                        href={selectedProject.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 bg-primary text-white px-4 py-3 rounded-xl font-bold hover:shadow-lg transition-all"
                      >
                        <Globe size={18} /> Live Demo
                      </a>
                    )}
                    {selectedProject.githubRepo && (
                      <a
                        href={selectedProject.githubRepo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 bg-gray-900 dark:bg-gray-800 text-white px-4 py-3 rounded-xl font-bold hover:shadow-lg transition-all"
                      >
                        <ExternalLink size={18} /> Source Code
                      </a>
                    )}
                  </div>
                </div>

                <div className="space-y-8">
                  <div>
                    <h3 className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2">
                      Project Overview
                    </h3>
                    <div
                      className="text-gray-700 dark:text-gray-300 leading-relaxed prose dark:prose-invert prose-sm"
                      dangerouslySetInnerHTML={{ __html: selectedProject.description }}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2">
                        Service Type
                      </h3>
                      <span className="text-sm font-bold text-primary bg-primary/10 px-3 py-1.5 rounded-lg">
                        {selectedProject.service?.title || "No Service"}
                      </span>
                    </div>
                    {selectedProject.client && (
                      <div>
                        <h3 className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2">
                          Client
                        </h3>
                        <p className="text-sm font-bold text-gray-900 dark:text-white">
                          {selectedProject.client.name}
                        </p>
                      </div>
                    )}
                  </div>

                  <div>
                    <h3 className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-3">
                      Tech Stack
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.skills?.map((skill, index) => (
                        <span
                          key={index}
                          className="text-xs bg-gray-50 dark:bg-gray-900 text-gray-600 dark:text-gray-400 px-3 py-1.5 rounded-lg border border-gray-100 dark:border-gray-800 font-medium"
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
