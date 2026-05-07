"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { BlogListCard } from "@/components/cards/BlogListCard";
import { trpc } from "@/trpc/client";
import toast from "react-hot-toast";
import { Loader2, Plus } from "lucide-react";
import { Button } from "@/components/global";
import { BlogPost } from "@/types/blogs";

export default function AdminBlogsPage() {
  const router = useRouter();
  const utils = trpc.useUtils();
  const { data: blogs, isLoading } = trpc.blogs.getAll.useQuery();

  const deleteMutation = trpc.blogs.delete.useMutation({
    onSuccess: () => {
      toast.success("Blog Deleted Successfully");
      utils.blogs.getAll.invalidate();
    },
    onError: (err) => toast.error(err.message),
  });

  const handleCreateBlog = () => {
    router.push("/admin/blogs/create");
  };

  const handleOnEdit = useCallback(
    (id: string) => {
      router.push(`/admin/blogs/edit/${id}`);
    },
    [router],
  );

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this blog?")) return;
    deleteMutation.mutate({ id });
  };

  if (isLoading) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
        <p className="text-gray-500 animate-pulse">Loading blogs...</p>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      <main className="mx-auto px-0 md:px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Blog Management</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Manage your stories and articles.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500 font-medium bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">
              {blogs?.length || 0} Posts
            </span>
            <Button
              varients="filled"
              className="flex items-center gap-2 px-6"
              onClick={handleCreateBlog}
            >
              <Plus size={18} /> Create Post
            </Button>
          </div>
        </div>

        <div className="min-h-[400px]">
          {!blogs || blogs.length === 0 ? (
            <div className="bg-gray-50 dark:bg-dark/50 rounded-3xl border-2 border-dashed border-gray-200 dark:border-gray-800 text-center py-20 px-4">
              <div className="max-w-md mx-auto">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">No stories yet</h3>
                <p className="text-gray-500 dark:text-gray-400 mt-2 mb-8">
                  Start sharing your knowledge and updates with your audience today.
                </p>
                <Button varients="filled" onClick={handleCreateBlog} className="px-8">
                  Write Your First Blog
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {(blogs as BlogPost[]).map((blog) => (
                <BlogListCard
                  id={blog.id}
                  images={blog.images}
                  key={blog.id}
                  title={blog.title}
                  excerpt={blog.shortDescription}
                  date={blog.createdAt}
                  onDelete={handleDelete}
                  onEdit={handleOnEdit}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
