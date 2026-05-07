// src/components/cards/BlogCard.tsx
"use client";
import React from "react";
import Image from "next/image";
import { Trash2, Pencil } from "lucide-react";
import { formatDate } from "@/_utils/formatDate";
import { BlogCardProps } from "@/types/blogs";



export const BlogListCard: React.FC<BlogCardProps> = ({
  id,
  images,
  title,
  excerpt,
  date,
  onDelete,
  onEdit,
}) => {
  return (
    <div className="relative rounded-lg overflow-hidden shadow-lg bg-white dark:bg-light-dark dark:border dark:border-deep-gray">
      {/* Action buttons */}
      <div className="absolute top-2 right-2 flex gap-2 z-10">
        <button
          onClick={() => onEdit && onEdit(id)}
          className="
            inline-flex items-center justify-center
             w-8 h-8 rounded-full
            bg-white/90 text-deep-gray
            shadow-sm ring-1 ring-black/5
            hover:bg-white
            dark:bg-deep-gray/80 dark:text-light-gray dark:ring-white/10 dark:hover:bg-deep-gray
            transition
          "
          title="Edit"
          aria-label="Edit post"
        >
          <Pencil size={16} strokeWidth={2} />
        </button>
        <button
          onClick={() => onDelete && onDelete(id)}
          className="
            inline-flex items-center justify-center
            h-8 w-8 rounded-full
            bg-white/90 text-red-600
            shadow-sm ring-1 ring-black/5
            hover:bg-white
            dark:bg-deep-gray/80 dark:text-red-400 dark:ring-white/10 dark:hover:bg-deep-gray
            transition
          "
          title="Delete"
          aria-label="Delete post"
        >
          <Trash2 size={16} strokeWidth={2} />
        </button>
      </div>

      <div className="h-48 bg-primary-light dark:bg-deep-gray">
        <Image
          src={images[0]}
          alt={title}
          width={600}
          height={600}
          className="max-w-full max-h-full object-cover"
        />
      </div>

      <div className="p-6">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm font-medium text-primary dark:text-primary">
            Abhishek Sharma
          </span>
          <span className="text-xs text-custom-gray dark:text-light-gray">{formatDate(date)}</span>
        </div>

        <h3 className="text-lg md:text-xl font-bold mb-2 text-deep-gray dark:text-white">
          {title}
        </h3>

        <p className="text-xs md:text-sm  mb-4 line-clamp-2 text-custom-gray dark:text-light-gray">
          {excerpt}
        </p>

        <div className="flex justify-between items-center">
          <button className="text-xs md:text-sm font-medium text-primary dark:text-primary">
            Read more →
          </button>
        </div>
      </div>
    </div>
  );
};
