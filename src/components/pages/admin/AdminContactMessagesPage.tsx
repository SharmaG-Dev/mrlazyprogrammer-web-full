"use client";

import { useState } from "react";
import CommonTable, { Column } from "@/components/table/CommonTable";
import {
  Trash2,
  Eye,
  Mail,
  Clock,
  MessageSquare,
  Loader2,
  CheckCircle2,
  Circle,
  X,
  User,
} from "lucide-react";
import { Button } from "@/components/global";
import { toast } from "sonner";
import { formatDate } from "@/_utils/formatDate";
import { trpc } from "@/trpc/client";
import clsx from "clsx";

type ContactMessage = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string | Date;
};

export default function AdminContactMessagesPage() {
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);

  const utils = trpc.useUtils();
  const { data: messages, isLoading } = trpc.contact.getAll.useQuery();

  const deleteMutation = trpc.contact.delete.useMutation({
    onSuccess: () => {
      toast.success("Message deleted");
      utils.contact.getAll.invalidate();
    },
    onError: (err) => toast.error(err.message),
  });

  const markReadMutation = trpc.contact.markAsRead.useMutation({
    onSuccess: () => {
      utils.contact.getAll.invalidate();
    },
  });

  const promoteMutation = trpc.contact.promoteToClient.useMutation({
    onSuccess: () => {
      toast.success("Message promoted to client record");
      utils.contact.getAll.invalidate();
      utils.clients.getAll.invalidate();
    },
    onError: (err) => toast.error(err.message),
  });

  const handleViewMessage = (message: ContactMessage) => {
    setSelectedMessage(message);
    setIsViewModalOpen(true);
    if (!message.isRead) {
      markReadMutation.mutate({ id: message.id });
    }
  };

  const columns: Column<ContactMessage>[] = [
    {
      key: "status",
      header: "",
      render: (row) => (
        <div className="flex items-center justify-center">
          {row.isRead ? (
            <CheckCircle2 className="text-green-500" size={16} />
          ) : (
            <Circle className="text-primary animate-pulse" size={16} fill="currentColor" />
          )}
        </div>
      ),
    },
    {
      key: "name",
      header: "From",
      sortable: true,
      render: (row) => (
        <div className="flex flex-col">
          <span
            className={clsx(
              "text-sm",
              !row.isRead
                ? "font-bold text-gray-900 dark:text-white"
                : "text-gray-600 dark:text-gray-400",
            )}
          >
            {row.name}
          </span>
          <span className="text-xs text-gray-500">{row.email}</span>
        </div>
      ),
    },
    {
      key: "subject",
      header: "Subject",
      render: (row) => (
        <span
          className={clsx(
            "text-sm line-clamp-1",
            !row.isRead ? "font-bold text-gray-900 dark:text-white" : "text-gray-500",
          )}
        >
          {row.subject}
        </span>
      ),
    },
    {
      key: "createdAt",
      header: "Received",
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-1.5 text-xs text-gray-500">
          <Clock size={12} />
          {formatDate(row.createdAt)}
        </div>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: (row) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleViewMessage(row)}
            className="p-2 hover:bg-primary/10 text-primary rounded-lg transition-colors"
          >
            <Eye size={18} />
          </button>
          <button
            onClick={() => {
              if (confirm("Delete this message?")) {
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

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
            <Mail className="text-primary h-8 w-8" />
            Inquiries
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Manage incoming contact requests and potential leads.
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-dark rounded-3xl shadow-xl border border-gray-100 dark:border-gray-800 overflow-hidden">
        {isLoading ? (
          <div className="h-64 flex items-center justify-center">
            <Loader2 className="animate-spin text-primary" />
          </div>
        ) : (
          <CommonTable
            data={(messages as ContactMessage[]) || []}
            columns={columns}
            itemsPerPage={10}
          />
        )}
      </div>

      {/* Message View Modal */}
      {isViewModalOpen && selectedMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-gray-950 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-800 animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-start">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                  <User size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    {selectedMessage.name}
                  </h2>
                  <p className="text-sm text-gray-500">{selectedMessage.email}</p>
                </div>
              </div>
              <button
                onClick={() => setIsViewModalOpen(false)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-8 space-y-6 max-h-[60vh] overflow-y-auto custom-scrollbar">
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/10 px-2 py-0.5 rounded">
                  Subject
                </span>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  {selectedMessage.subject}
                </h3>
              </div>

              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                  Message
                </span>
                <div className="p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                    {selectedMessage.message}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-gray-400">
                <Clock size={14} />
                Received on {formatDate(selectedMessage.createdAt)}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row gap-3">
              <Button
                varients="filled"
                className="flex-1 py-3 rounded-xl flex items-center justify-center gap-2 font-bold"
                onClick={() => {
                  window.location.href = `mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`;
                }}
              >
                <MessageSquare size={18} />
                Reply via Email
              </Button>
              <Button
                varients="Outline"
                className="flex-1 py-3 rounded-xl flex items-center justify-center gap-2 font-bold border-primary/20 text-primary hover:bg-primary/5"
                disabled={promoteMutation.isPending}
                onClick={() => promoteMutation.mutate({ id: selectedMessage.id })}
              >
                {promoteMutation.isPending ? (
                  <Loader2 className="animate-spin" size={18} />
                ) : (
                  <>
                    <CheckCircle2 size={18} />
                    Promote to Client
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
