import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { GalleryGrid, type GalleryItem } from "@/components/ui/GalleryGrid";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photography from Mulberry Saddle — the arenas, the stables, the horses, the homestead and the grounds in Knoppieslaagte, Centurion.",
};

const items: GalleryItem[] = [
  { src: "/images/farm-arena.jpg", alt: "The main sand arena with the lapa at its edge", category: "The Yard" },
  { src: "/images/stalls-brick.jpg", alt: "A row of stables along a shaded walkway", category: "The Yard", portrait: true },
  { src: "/images/stable-life.jpg", alt: "Evening rounds along the stable block", category: "The Yard" },
  { src: "/images/stalls-white.jpg", alt: "Horses settled in their boxes for the night", category: "The Yard" },
  { src: "/images/barn-exterior.jpg", alt: "The barn seen across open grazing", category: "The Yard" },

  { src: "/images/white-portrait.jpg", alt: "Portrait of a grey horse against a dark background", category: "Horses", portrait: true },
  { src: "/images/chestnut-portrait.jpg", alt: "A chestnut horse looking out over the yard", category: "Horses" },
  { src: "/images/two-horses.jpg", alt: "Two horses at the stable door", category: "Horses" },
  { src: "/images/mane.jpg", alt: "A horse's mane catching the low sun", category: "Horses" },
  { src: "/images/horse-field.jpg", alt: "A horse moving across open ground", category: "Horses" },
  { src: "/images/horse-trot.jpg", alt: "A horse trotting through summer grass", category: "Horses" },
  { src: "/images/chestnut-detail.jpg", alt: "Close detail of a chestnut coat and mane", category: "Horses" },
  { src: "/images/teal-horse.jpg", alt: "A horse resting its head over the paddock rail", category: "Horses" },

  { src: "/images/arena-rider.jpg", alt: "A rider schooling in the arena among the pines", category: "Riding", portrait: true },
  { src: "/images/arena-grey.jpg", alt: "A grey horse working across the arena", category: "Riding" },
  { src: "/images/trainer.jpg", alt: "A coach with a horse in the late afternoon", category: "Riding" },
  { src: "/images/golden-forest.jpg", alt: "Hacking out through the trees at golden hour", category: "Riding" },
  { src: "/images/groom-horse.jpg", alt: "A groom checking a horse in its box", category: "Riding" },

  { src: "/images/farm-house.jpg", alt: "The homestead behind a flowering coral tree", category: "The Homestead" },
  { src: "/images/farm-lounge-2.jpg", alt: "A light-filled living room with tiled floors", category: "The Homestead" },
  { src: "/images/farm-bed-1.jpg", alt: "A bedroom with wooden floors and corner windows", category: "The Homestead" },
  { src: "/images/farm-bed-2.jpg", alt: "A bedroom with a feature wall and ceiling fan", category: "The Homestead" },
  { src: "/images/farm-bath-2.jpg", alt: "A family bathroom with a corner bath", category: "The Homestead" },
  { src: "/images/farm-bath-1.jpg", alt: "A bathroom with mosaic detailing", category: "The Homestead" },
  { src: "/images/farm-lounge-1.jpg", alt: "A second reception room with wooden floors", category: "The Homestead" },
  { src: "/images/farm-closet.jpg", alt: "A fitted walk-in dressing room", category: "The Homestead" },
  { src: "/images/farm-office-1.jpg", alt: "The dedicated office space", category: "The Homestead" },
  { src: "/images/farm-office-2.jpg", alt: "The office with built-in desking", category: "The Homestead" },
  { src: "/images/farm-garage.jpg", alt: "The double garage with workstation", category: "The Homestead" },

  { src: "/images/farm-pool.jpg", alt: "The swimming pool with the lapa beyond", category: "The Grounds" },
  { src: "/images/farm-lapa.jpg", alt: "The thatched lapa on the lawn", category: "The Grounds" },
  { src: "/images/farm-orchard.jpg", alt: "Citrus and mulberry trees in the orchard", category: "The Grounds" },
];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="The estate, frame by frame."
        intro="Arenas and stables, horses at the door, the homestead and the grounds that hold it all together."
        image="/images/white-portrait.jpg"
        imageAlt="Portrait of a grey horse against a dark background"
      />

      <section className="bg-parchment py-20 lg:py-28">
        <Container size="wide">
          <GalleryGrid items={items} />
        </Container>
      </section>

      <CtaBand image="/images/stalls-brick.jpg" />
    </>
  );
}
