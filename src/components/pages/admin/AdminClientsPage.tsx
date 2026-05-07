"use client";

import React, { useState } from "react";
import { trpc } from "@/trpc/client";
import { Trash2, Plus, Edit3, X, Mail, Phone, Loader2, User } from "lucide-react";
import { Button, Input } from "@/components/global";
import { toast } from "sonner";
import Drawer from "react-modern-drawer";
import "react-modern-drawer/dist/index.css";
import CommonTable, { Column } from "@/components/table/CommonTable";
import Image from "next/image";
import { ClientInfo } from "@/types/work";

type ClientWithCounts = ClientInfo & {
  _count: {
    works: number;
    testimonials: number;
  };
  image?: string | null;
};

export default function AdminClientsPageContent() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<ClientWithCounts | null>(null);
  const [mode, setMode] = useState<"create" | "edit">("create");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    website: "",
    image: "",
  });

  const utils = trpc.useUtils();
  const { data: clients, isLoading } = trpc.clients.getAll.useQuery();

  const createMutation = trpc.clients.create.useMutation({
    onSuccess: () => {
      toast.success("Client added successfully");
      utils.clients.getAll.invalidate();
      closeDrawer();
    },
    onError: (err) => toast.error(err.message),
  });

  const updateMutation = trpc.clients.update.useMutation({
    onSuccess: () => {
      toast.success("Client updated successfully");
      utils.clients.getAll.invalidate();
      closeDrawer();
    },
    onError: (err) => toast.error(err.message),
  });

  const deleteMutation = trpc.clients.delete.useMutation({
    onSuccess: () => {
      toast.success("Client deleted successfully");
      utils.clients.getAll.invalidate();
    },
    onError: (err) => toast.error(err.message),
  });

  const openDrawer = (client?: ClientWithCounts) => {
    if (client) {
      setMode("edit");
      setSelectedClient(client);
      setFormData({
        name: client.name,
        email: client.email || "",
        phone: client.phone || "",
        company: client.company || "",
        website: client.website || "",
        image: client.image || "",
      });
    } else {
      setMode("create");
      setSelectedClient(null);
      setFormData({ name: "", email: "", phone: "", company: "", website: "", image: "" });
    }
    setIsOpen(true);
  };

  const closeDrawer = () => {
    setIsOpen(false);
    setSelectedClient(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "create") {
      createMutation.mutate(formData);
    } else if (selectedClient) {
      updateMutation.mutate({ id: selectedClient.id, ...formData });
    }
  };

  const columns: Column<ClientWithCounts>[] = [
    {
      key: "client",
      header: "Client",
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-gray-100 dark:border-gray-800">
            {row.image ? (
              <Image src={row.image} alt={row.name} fill className="object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gray-100 dark:bg-gray-800 text-gray-400">
                <User size={20} />
              </div>
            )}
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-gray-900 dark:text-white leading-tight">
              {row.name}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">{row.company}</span>
          </div>
        </div>
      ),
    },
    {
      key: "contact",
      header: "Contact Info",
      render: (row) => (
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <Mail size={12} />
            {row.email}
          </div>
          {row.phone && (
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <Phone size={12} />
              {row.phone}
            </div>
          )}
        </div>
      ),
    },
    {
      key: "stats",
      header: "Statistics",
      render: (row) => (
        <div className="flex items-center gap-4">
          <div className="flex flex-col">
            <span className="text-xs text-gray-400">Projects</span>
            <span className="text-sm font-bold text-primary">{row._count.works}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-gray-400">Reviews</span>
            <span className="text-sm font-bold text-primary">{row._count.testimonials}</span>
          </div>
        </div>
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
              if (confirm("Delete this client? This will remove all their projects and reviews.")) {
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

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Clients</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Manage your client base and their associated data.
          </p>
        </div>
        <Button
          varients="filled"
          className="flex items-center gap-2 px-5 py-2 rounded-lg"
          onClick={() => openDrawer()}
        >
          <Plus size={18} />
          Add Client
        </Button>
      </div>

      <div className="bg-white dark:bg-dark rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
        {isLoading ? (
          <div className="h-64 flex items-center justify-center">
            <Loader2 className="animate-spin text-primary" />
          </div>
        ) : (
          <CommonTable
            data={(clients as ClientWithCounts[]) || []}
            columns={columns}
            itemsPerPage={10}
          />
        )}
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
              {mode} Client
            </h2>
            <button
              onClick={closeDrawer}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full text-gray-500"
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
            <div className="space-y-4">
              <Input
                label="Full Name"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                required
              />
              <Input
                label="Email Address"
                type="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                required
              />
              <Input
                label="Phone Number"
                placeholder="+1 234 567 890"
                value={formData.phone}
                onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
              />
              <Input
                label="Company Name"
                placeholder="Acme Corp"
                value={formData.company}
                onChange={(e) => setFormData((p) => ({ ...p, company: e.target.value }))}
              />
              <Input
                label="Website URL"
                placeholder="https://example.com"
                value={formData.website}
                onChange={(e) => setFormData((p) => ({ ...p, website: e.target.value }))}
              />
              <Input
                label="Avatar URL"
                placeholder="https://..."
                value={formData.image}
                onChange={(e) => setFormData((p) => ({ ...p, image: e.target.value }))}
              />
            </div>

            <div className="pt-4 pb-8">
              <Button
                type="submit"
                varients="filled"
                className="w-full py-3 font-semibold flex items-center justify-center gap-2"
                disabled={createMutation.isPending || updateMutation.isPending}
              >
                {createMutation.isPending || updateMutation.isPending ? (
                  <Loader2 className="animate-spin" size={20} />
                ) : mode === "create" ? (
                  <>
                    <Plus size={18} />
                    Add Client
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
