"use client";

import { ServicesCard } from "@/components/cards";
import { Container, PageBanner } from "@/components/global";
import { trpc } from "@/trpc/client";
import { Loader2 } from "lucide-react";
import LucideIcon from "@/components/global/LucideIcon";

export default function PublicServicesPageContent() {
  const { data: services, isLoading } = trpc.services.getAll.useQuery();

  return (
    <div>
      <PageBanner
        title="Expert IT Solutions for Digital Growth"
        description="We provide tailored IT services, from web design and development to DevOps and cloud solutions. With full-stack expertise, we help businesses scale efficiently and stay competitive in a fast-paced digital world."
      />
      <Container>
        {isLoading ? (
          <div className="flex justify-center py-32">
            <Loader2 className="w-12 h-12 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 py-16">
            {services?.map((service) => (
              <ServicesCard
                key={service.id}
                Icon={<LucideIcon name={service.icon} size={50} />}
                title={service.title}
                description={service.description}
              />
            ))}
            {services?.length === 0 && (
              <div className="col-span-full text-center py-20 text-gray-500 italic">
                No services listed yet. Check back soon!
              </div>
            )}
          </div>
        )}
      </Container>
    </div>
  );
}
