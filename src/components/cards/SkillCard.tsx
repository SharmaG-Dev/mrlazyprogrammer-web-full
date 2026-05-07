import { SkillCardProps } from "@/types/blogs";
import clsx from "clsx";
import Image from "next/image";


export default function SkillCard({
  name,
  image,
  percentage,
  imageCustom,
  className,
}: SkillCardProps) {
  return (
    <div
      className={clsx(
        className,
        "dark:bg-gray-900 bg-white shadow-lg flex-col dark:text-white text-dark font-bold flex items-center gap-4 p-7 rounded-2xl w-40 border border-gray-100 dark:border-gray-800 hover:border-primary/30 transition-all group",
      )}
    >
      <div className="relative h-16 w-16 group-hover:scale-110 transition-transform duration-300">
        <Image
          src={image}
          className={clsx(imageCustom?.className, "object-contain")}
          fill
          alt={name || "skill"}
        />
      </div>
      <div className="text-center">
        <p className="text-sm font-bold truncate w-full">{name}</p>
        {percentage !== undefined && <p className="text-[10px] text-primary mt-1">{percentage}%</p>}
      </div>
    </div>
  );
}
