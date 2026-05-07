"use client";

import { Container, SectionTag } from "../global";
import { SkillCard } from "../cards";
import { trpc } from "@/trpc/client";
import { Loader2 } from "lucide-react";

export default function Skills() {
  const { data: skills, isLoading } = trpc.skills.getVisible.useQuery();

  return (
    <div className="relative dark:bg-dark ">
      <Container>
        <div className="py-20">
          <div className="flex flex-col items-center gap-2">
            <SectionTag name="Skills" />
            <h1 className="text-5xl font-bold text-deep-gray dark:text-white">
              <span className="text-custom-gray">My</span> Expertise
            </h1>
            <p className="max-w-3xl text-center py-10 text-custom-gray">
              I specialize in a variety of technologies and tools to create high-performance,
              scalable, and user-centric digital experiences. Here are my primary skills.
            </p>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="w-10 h-10 animate-spin text-primary" />
            </div>
          ) : (
            <div className="flex flex-wrap justify-center gap-6 mt-10">
              {skills?.map((skill) => (
                <SkillCard
                  key={skill.id}
                  name={skill.name}
                  image={skill.image || "/assets/placeholder.png"}
                  percentage={skill.percentage}
                />
              ))}
              {skills?.length === 0 && (
                <p className="text-gray-500 italic">No skills to display at the moment.</p>
              )}
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}
