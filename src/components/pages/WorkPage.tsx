"use client";

import PortfolioCard from "@/components/cards/PortfolioCard";
import { Container, PageBanner } from "@/components/global";
import { Loader2, Search } from "lucide-react";
import { useState } from "react";
import { trpc } from "@/trpc/client";

export default function WorkPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const { data: projects, isLoading } = trpc.work.getVisible.useQuery();

  const filteredProjects = projects?.filter(
    (p) =>
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.skills.some((s) => s.name.toLowerCase().includes(searchTerm.toLowerCase())),
  );

  return (
    <div>
      <PageBanner
        title="My Work Portfolio"
        description="“This portfolio showcases a range of applications I’ve built as a full-stack developer. Each project demonstrates my ability to craft efficient, scalable, and secure solutions that prioritize user experience and business goals.”"
      />
      <Container>
        <div className="py-12">
          <div className="flex justify-between items-center mb-10">
            <div className="p-3 flex items-center gap-3 border border-gray-200 dark:border-gray-800 rounded-2xl w-full max-w-md bg-white dark:bg-dark focus-within:ring-2 focus-within:ring-primary/50 transition-all">
              <Search className="text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search projects by name, tech or description..."
                className="outline-none bg-transparent w-full text-gray-900 dark:text-white"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-32 gap-4">
              <Loader2 className="w-12 h-12 animate-spin text-primary" />
              <p className="text-gray-500 animate-pulse font-medium">Curating projects...</p>
            </div>
          ) : (
            <div className="flex flex-col gap-8">
              {filteredProjects?.map((project) => (
                <PortfolioCard key={project.id} data={project} />
              ))}
              {filteredProjects?.length === 0 && (
                <div className="text-center py-32 bg-gray-50 dark:bg-gray-900/50 rounded-3xl border-2 border-dashed border-gray-200 dark:border-gray-800">
                  <p className="text-gray-500 italic">No projects found matching your search.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}
