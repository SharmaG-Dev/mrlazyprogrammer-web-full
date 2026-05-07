// src/components/TestimonialCard.tsx
import { Testimonial } from "@/types/testimonials";
import React from "react";
import cn from "clsx";
import Image from "next/image";

const TestimonialCard: React.FC<{ data: Testimonial, className?: string }> = ({ data, className }) => {
  const { message, userName, profession, company, image } = data;

  return (
    <article
      className={cn(
        "rounded-xl border border-light-gray bg-white dark:bg-dark dark:border-light-dark shadow-sm",
        "p-5 sm:p-6 transition-colors",
        className,
      )}
    >
      <div className="flex items-start gap-4">
        <Image
          src={image}
          width={600}
          height={600}
          alt={`${userName} avatar`}
          className="h-14 w-14 rounded-full object-cover ring-2 ring-primary/40"
        />
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-deep-gray dark:text-lightest-gray">
            {userName}
          </h3>
          <p className="text-sm text-custom-gray dark:text-light-gray">
            {profession} • {company}
          </p>
        </div>
      </div>

      <p className="mt-4 text-[15px] leading-6 text-deep-gray dark:text-lightest-gray">
        “{message}”
      </p>

      <div className="mt-4 h-1 w-16 rounded-full bg-primary"></div>
    </article>
  );
};

export default TestimonialCard;
