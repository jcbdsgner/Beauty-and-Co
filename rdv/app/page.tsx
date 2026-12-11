import { Hero } from "@/components/sections/hero";
import { Localisation } from "@/components/sections/localisation";
import { GiftCard } from "@/components/sections/gift-card";
import { BoutiqueShowcase } from "@/components/sections/boutique-showcase";
import { PacksSection } from "@/components/packs/packs-section";
import { InstagramGallery } from "@/components/sections/instagram-gallery";
import { BookingHelp } from "@/components/sections/booking-help";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Localisation />
      <GiftCard />
      <PacksSection />
      <BoutiqueShowcase />
      <InstagramGallery />
      <BookingHelp />
    </>
  );
}
