import { Project } from "@/types/work";
import { Button } from "../global";
import Crousel from "../global/Crousel";

interface PortfolioCardProps {
  data: Project;
}

export default function PortfolioCard({ data }: PortfolioCardProps) {
  return (
    <div className="border p-6 rounded-xl grid grid-cols-1 md:grid-cols-10 gap-8 dark:border-gray-800 shadow-sm bg-white dark:bg-dark transition-all hover:shadow-md">
      <Crousel images={data.images} className="col-span-1 md:col-span-4" grayscaleEffect={false} />
      <div className="h-full w-full flex flex-col justify-center col-span-1 md:col-span-6">
        <div className="flex justify-between items-start mb-4">
          <h1 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
            {data.title}
          </h1>
          {data.service?.title && (
            <span className="text-[10px] uppercase tracking-wider font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">
              {data.service.title}
            </span>
          )}
        </div>

        <div
          className="text-gray-600 dark:text-gray-400 text-sm md:text-base prose dark:prose-invert prose-sm max-w-none mb-6"
          dangerouslySetInnerHTML={{ __html: data.description }}
        />

        <div className="">
          <h2 className="text-xs font-bold uppercase tracking-widest text-primary mb-4">
            Technologies Used
          </h2>
          <div className="flex flex-wrap gap-2">
            {data.skills?.map((item, index) => (
              <span
                className="px-3 py-1.5 text-xs border dark:border-gray-800 rounded-lg bg-gray-50 dark:bg-gray-900 text-gray-700 dark:text-gray-300 font-medium"
                key={item.id || index}
              >
                {item.name}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 flex gap-3">
          {data.url && (
            <a href={data.url} target="_blank" rel="noopener noreferrer" className="flex-1">
              <Button varients="filled" className="w-full p-3 font-bold">
                Visit Project
              </Button>
            </a>
          )}
          {data.githubRepo && (
            <a href={data.githubRepo} target="_blank" rel="noopener noreferrer" className="flex-1">
              <Button varients="Outline" className="w-full p-3 font-bold">
                Source Code
              </Button>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
