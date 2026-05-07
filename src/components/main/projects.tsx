"use client";

import { ProjectCard } from "../cards";
import { Button, Container, SectionTag } from "../global";
import { trpc } from "@/trpc/client";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Projects() {
  const router = useRouter();
  const { data: projects, isLoading } = trpc.work.getVisible.useQuery();

  return (
    <section id="projects" className=" bg-light-dark">
      <Container>
        <div className="flex flex-col justify-start gap-2 w-full py-20">
          <SectionTag name="Recent Works" />
          <div className="flex flex-col-reverse gap-3 md:flex-row md:items-center justify-between w-full py-5">
            <h1 className="max-w-lg text-2xl md:text-5xl text-center md:text-left  font-bold dark:text-white text-white">
              Some of my favorite projects.
            </h1>
            <Button className=" p-1.5 px-4" varients="Outline" onClick={() => router.push("/work")}>
              View All Project
            </Button>
          </div>
        </div>

        {/* cards */}
        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-10 pb-20">
            {projects?.map((project) => (
              <ProjectCard
                key={project.id}
                image={project.images[0] || "/assets/placeholder.png"}
                name={project.title}
                projectLink={project.url || "#"}
              />
            ))}
            {projects?.length === 0 && (
              <div className="col-span-full text-center py-10 text-gray-400 italic">
                No projects to show at the moment.
              </div>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}
