"use client";

import React from "react";
import { trpc } from "@/trpc/client";
import { toast } from "sonner";
import { Trash2, Loader2, ToggleLeft, ToggleRight } from "lucide-react";
import TestimonialCard from "@/components/dashboard/testimonialCard";
import TestimonialForm from "@/components/dashboard/testimonialForm";
import clsx from "clsx";
import { Testimonial, TestimonialInput } from "@/types/testimonials";


export default function AdminTestimonialsPage() {
  const utils = trpc.useUtils();
  const { data: testimonials, isLoading } = trpc.testimonials.getAll.useQuery();

  const createMutation = trpc.testimonials.create.useMutation({
    onSuccess: () => {
      toast.success("Testimonial added and published");
      utils.testimonials.getAll.invalidate();
    },
    onError: (err) => toast.error(err.message),
  });

  const deleteMutation = trpc.testimonials.delete.useMutation({
    onSuccess: () => {
      toast.success("Testimonial deleted successfully");
      utils.testimonials.getAll.invalidate();
    },
    onError: (err) => toast.error(err.message),
  });

  const toggleMutation = trpc.testimonials.toggleVisibility.useMutation({
    onSuccess: () => {
      utils.testimonials.getAll.invalidate();
      toast.success("Visibility updated");
    },
    onError: (err) => toast.error(err.message),
  });

  const handleAddTestimonial = async (data: TestimonialInput) => {
    createMutation.mutate(data);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this testimonial?")) return;
    deleteMutation.mutate({ id });
  };

  if (isLoading) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
        <p className="text-gray-500 animate-pulse">Loading testimonials...</p>
      </div>
    );
  }

  return (
    <section className="mx-auto md:max-w-6xl md:px-4 py-8">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Testimonials</h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">
          Real stories from customers and teammates.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="order-2 md:order-1 space-y-6">
          {(testimonials as Testimonial[])?.map((t) => (
            <div key={t.id} className="relative group">
              <TestimonialCard data={t} />
              <div className="absolute top-4 right-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => toggleMutation.mutate({ id: t.id, isVisible: !t.isVisible })}
                  className={clsx(
                    "p-2 rounded-full shadow-lg transition-all",
                    t.isVisible ? "bg-green-500 text-white" : "bg-gray-400 text-white",
                  )}
                  title={t.isVisible ? "Hide from website" : "Show on website"}
                >
                  {t.isVisible ? <ToggleRight size={16} /> : <ToggleLeft size={16} />}
                </button>
                <button
                  onClick={() => handleDelete(t.id)}
                  className="p-2 bg-red-500 text-white rounded-full shadow-lg hover:bg-red-600 transition-colors"
                  title="Delete testimonial"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
          {testimonials?.length === 0 && (
            <div className="text-center py-20 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-700">
              <p className="text-gray-500 italic">No testimonials yet. Add one from the right!</p>
            </div>
          )}
        </div>

        <div className="order-1 md:order-2 h-fit sticky top-24">
          <TestimonialForm onAdd={handleAddTestimonial} />
        </div>
      </div>
    </section>
  );
}
