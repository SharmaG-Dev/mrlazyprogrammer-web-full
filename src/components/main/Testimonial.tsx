"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { Container, SectionTag } from "../global";
import { TestimonialsCard } from "../cards";
import { trpc } from "@/trpc/client";
import { Loader2 } from "lucide-react";
import { Testimonial } from "@/types/testimonials";

export default function Testimonials() {
  const { data: testimonials, isLoading } = trpc.testimonials.getVisible.useQuery();

  return (
    <section className="h-fit min-h-[60vh] md:h-screen w-full flex items-center justify-center py-20 md:py-0">
      <Container>
        <div className="flex flex-col h-sub-main justify-between gap-10">
          <div className="flex flex-col items-center gap-3">
            <SectionTag name="Testimonials" />
            <h1 className="text-3xl md:text-5xl font-bold dark:text-white text-dark">
              My happy clients
            </h1>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="w-10 h-10 animate-spin text-primary" />
            </div>
          ) : (
            <div>
              <Swiper
                modules={[Navigation]}
                navigation={true}
                className="mySwiper !text-primary !fill-primary "
              >
                {testimonials?.map((item) => (
                  <SwiperSlide key={item.id}>
                    <TestimonialsCard data={item as Testimonial} />
                  </SwiperSlide>
                ))}
                {testimonials?.length === 0 && (
                  <SwiperSlide>
                    <div className="text-center py-20 text-gray-400 italic">
                      No testimonials yet.
                    </div>
                  </SwiperSlide>
                )}
              </Swiper>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
