"use client";

import { Container, SectionTag } from "../global";
import { ServicesCard } from "../cards";
import { trpc } from "@/trpc/client";
import { Loader2 } from "lucide-react";
import LucideIcon from "../global/LucideIcon";

export default function Services() {
  const { data: services, isLoading } = trpc.services.getVisible.useQuery();

  return (
    <Container>
      <section
        id="services"
        className="h-fit min-h-screen md:h-screen flex items-center justify-center md:py-0 py-10"
      >
        <div className="h-fit md:h-[60vh] w-full flex flex-col justify-between gap-8">
          <div className="flex w-full flex-col gap-5  md:flex-row justify-between  items-start">
            <h1 className="text-3xl text-center md:text-left md:text-5xl font-semibold md:max-w-lg text-dark dark:text-white ">
              7+ years experience working
            </h1>
            <div className="max-w-md flex flex-col gap-2">
              <SectionTag
                name="Services"
                className="flex items-center justify-center md:justify-start gap-4 text-lg font-semibold text-primary"
              />
              <p className="text-custom-gray text-center md:text-left">
                Discover the best services I offer, designed to ensure the success of your project.
              </p>
            </div>
          </div>

          {/* cards */}
          {isLoading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="w-10 h-10 animate-spin text-primary" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 py-3">
              {services?.map((service) => (
                <ServicesCard
                  key={service.id}
                  Icon={<LucideIcon name={service.icon} size={50} />}
                  title={service.title}
                  description={service.description}
                />
              ))}
              {services?.length === 0 && (
                <div className="col-span-full text-center py-10 text-gray-500 italic">
                  No services to display at the moment.
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </Container>
  );
}
