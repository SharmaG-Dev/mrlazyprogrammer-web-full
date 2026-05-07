"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "../global";
import { BlogPost } from "@/types/blogs";

export default function BlogCard({ item }: { item: BlogPost }) {
  const navigate = useRouter();
  return (
    <div className="flex flex-col gap-3 max-w-lg">
      <div className="relative aspect-video rounded-xl overflow-hidden group">
        <Image
          src={item?.images[0]}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          alt={item?.title}
        />
        {item.service?.title && (
          <span className="absolute left-3 top-3 bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
            {item.service.title}
          </span>
        )}
      </div>

      <h3 className="text-lg font-bold text-dark dark:text-white line-clamp-2">{item?.title}</h3>
      <p className="text-custom-gray dark:text-gray-400 text-sm line-clamp-3">
        {item?.shortDescription}
      </p>

      <div className="mt-auto pt-2">
        <Button
          onClick={() => navigate.push(`/blog/${item?.id}`)}
          className="text-sm dark:text-primary text-primary font-bold hover:underline p-0 h-auto"
        >
          Read More →
        </Button>
      </div>
    </div>
  );
}
