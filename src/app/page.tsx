import { HomeHero } from "@/components/sections/HomeHero";
import { Intro } from "@/components/sections/Intro";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { Specialties } from "@/components/sections/Specialties";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { Testimonials } from "@/components/sections/Testimonials";
import { VisitUs } from "@/components/sections/VisitUs";
import { BookingBanner } from "@/components/sections/BookingBanner";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Intro />
      <ServicesPreview />
      <Specialties />
      <GalleryPreview />
      <Testimonials />
      <BookingBanner />
      <VisitUs />
    </>
  );
}
