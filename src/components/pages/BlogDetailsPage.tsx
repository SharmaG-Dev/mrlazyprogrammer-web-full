"use client";

import { Container } from "@/components/global";
import Image from "next/image";
import React from "react";
import { formatDate } from "@/_utils/formatDate";
import clsx from "clsx";
import { BlogPost } from "@/types/blogs";

interface BlogDetailsPageProps {
  blog: BlogPost;
}

export default function BlogDetailsPage({ blog }: BlogDetailsPageProps) {
  if (!blog) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-bold">Blog post not found</h1>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-700 bg-white dark:bg-deep-dark min-h-screen pb-32">
      <Container>
        <div className="max-w-4xl mx-auto pt-20">
          {/* 1. Images Gallery Section */}
          <div className="mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {blog.images?.map((img: string, idx: number) => (
                <div
                  key={idx}
                  className={clsx(
                    "relative rounded-3xl overflow-hidden shadow-sm transition-all hover:shadow-xl",
                    idx === 0 && blog.images.length % 2 !== 0
                      ? "md:col-span-2 aspect-[21/9]"
                      : "aspect-video",
                  )}
                >
                  <Image
                    src={img}
                    alt={blog.title}
                    fill
                    className="object-cover"
                    priority={idx === 0}
                  />
                  {idx === 0 && (
                    <span className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg">
                      Featured Story
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 2. Title Section */}
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight">
              {blog.title}
            </h1>
          </div>

          {/* 3. Category & Meta Section */}
          <div className="mb-12 flex items-center gap-4 text-sm font-bold">
            <span className="text-primary uppercase tracking-widest text-xs">
              {blog.service?.title || "Updates"}
            </span>
            <div className="w-1.5 h-1.5 rounded-full bg-gray-200 dark:bg-gray-800" />
            <span className="text-gray-400 font-medium">{formatDate(blog.createdAt)}</span>
          </div>

          {/* 4. Short Description (Summary) */}
          <div className="mb-16 border-l-4 border-primary/20 pl-8 italic">
            <p className="text-xl text-gray-500 dark:text-gray-400 leading-relaxed">
              {blog.shortDescription}
            </p>
          </div>

          {/* 5. Main Content Area */}
          <div
            className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-bold prose-a:text-primary hover:prose-a:text-primary-dark transition-all selection:bg-primary/20"
            dangerouslySetInnerHTML={{ __html: blog.description }}
          />

          {/* 6. Skills / Tech Stack Section (New) */}
          {blog.skills && blog.skills.length > 0 && (
            <div className="mt-20 py-10 border-t border-gray-100 dark:border-gray-800">
              <h4 className="text-xs font-black uppercase tracking-[0.3em] text-gray-400 mb-6">
                Tech Stack & Concepts
              </h4>
              <div className="flex flex-wrap gap-3">
                {blog.skills.map((skill) => (
                  <div
                    key={skill.id}
                    className="flex items-center gap-3 bg-gray-50 dark:bg-dark/50 px-5 py-2.5 rounded-2xl border border-gray-100 dark:border-gray-800 transition-all hover:scale-105 hover:shadow-md"
                  >
                    {skill.image && (
                      <Image
                        src={skill.image}
                        alt={skill.name}
                        width={20}
                        height={20}
                        className="object-contain grayscale hover:grayscale-0 transition-all"
                      />
                    )}
                    <span className="text-sm font-bold text-gray-700 dark:text-gray-300">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Share / Footer Section */}
          <div className="mt-12 pt-12 border-t border-gray-100 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-gray-400 text-sm italic">
              Thanks for following along this journey.
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
