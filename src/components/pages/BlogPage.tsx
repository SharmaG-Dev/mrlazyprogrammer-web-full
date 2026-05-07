"use client";

import { BlogCard } from "@/components/cards";
import { Button, Container, PageBanner } from "@/components/global";
import { trpc } from "@/trpc/client";
import { useState, useMemo } from "react";
import { Loader2 } from "lucide-react";

export default function BlogPage() {
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const { data: blogs, isLoading: isLoadingBlogs } = trpc.blogs.getAll.useQuery();
  const { data: services, isLoading: isLoadingServices } = trpc.services.getVisible.useQuery();

  const filteredBlogs = useMemo(() => {
    if (!blogs) return [];
    if (!activeServiceId) return blogs;
    return blogs.filter((blog) => blog.serviceId === activeServiceId);
  }, [blogs, activeServiceId]);

  if (isLoadingBlogs || isLoadingServices) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div>
      <PageBanner title="Blog" description="My Insights and Adventures as a Full-Stack Developer" />

      <Container>
        <div className="flex flex-col items-center justify-center gap-4 py-16 max-sm:p-4">
          <h6 className="text-sm font-semibold opacity-35">Filter By Service</h6>
          <div className="flex items-center justify-center flex-wrap gap-3">
            <Button
              className="opacity-40 transition-all duration-500 text-sm"
              activeClassName="!opacity-100"
              isActive={activeServiceId === null}
              onClick={() => setActiveServiceId(null)}
            >
              All Posts
            </Button>
            {services?.map((service, index) => (
              <Button
                className="opacity-40 transition-all duration-500 text-sm"
                activeClassName="!opacity-100"
                isActive={activeServiceId === service.id}
                onClick={() => setActiveServiceId(service.id)}
                key={index}
              >
                {service.title}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 py-8 w-full place-items-center">
            {filteredBlogs.length > 0 ? (
              filteredBlogs.map((item, index) => <BlogCard key={index} item={item} />)
            ) : (
              <div className="col-span-full py-20 text-center">
                <p className="text-gray-500 italic">No blog posts found in this category.</p>
              </div>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}
