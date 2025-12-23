import { useEffect, useRef } from "react";

const partners = [
  { name: "University of Cape Town", logo: "/images/partners/uct.png" },
  { name: "Yale University", logo: "/images/partners/yale.png" },
  { name: "Kyoto University", logo: "/images/partners/kyoto.png" },
  { name: "University of KwaZulu-Natal", logo: "/images/partners/ukzn.png" },
  { name: "Stellenbosch University", logo: "/images/partners/stellenbosch.png" },
  { name: "Université de la Réunion", logo: "/images/partners/reunion.png" },
  { name: "Université de Genève", logo: "/images/partners/geneva.png" },
  { name: "Waseda University", logo: "/images/partners/waseda.png" },
  { name: "Stony Brook University", logo: "/images/partners/stonybrook.png" },
  { name: "Duke University", logo: "/images/partners/duke.png" },
  { name: "Field Museum", logo: "/images/partners/field_museum.png" },
  { name: "Missouri Botanical Garden", logo: "/images/partners/missouri_garden.png" },
];

interface PartnersSliderProps {
  showTitle?: boolean;
}

export default function PartnersSlider({ showTitle = true }: PartnersSliderProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!scrollerRef.current) return;

    const scrollerContent = scrollerRef.current.querySelector(".scroller__inner");
    if (!scrollerContent) return;

    const scrollerContentArray = Array.from(scrollerContent.children);

    scrollerContentArray.forEach((item) => {
      const duplicatedItem = item.cloneNode(true) as HTMLElement;
      duplicatedItem.setAttribute("aria-hidden", "true");
      scrollerContent.appendChild(duplicatedItem);
    });
  }, []);

  return (
    <div className="w-full py-12 bg-white overflow-hidden">
      {showTitle && (
        <div className="container mx-auto px-4 mb-8 text-center">
          <h2 className="font-serif text-3xl font-bold text-gray-900 mb-4">Nos Partenaires Internationaux</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            L'Université d'Antananarivo collabore avec des institutions prestigieuses à travers le monde pour promouvoir l'excellence académique et la recherche.
          </p>
        </div>
      )}
      
      <div 
        ref={scrollerRef}
        className="scroller relative max-w-7xl mx-auto overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]"
      >
        <div className="scroller__inner flex items-center gap-12 py-4 w-max animate-scroll">
          {partners.map((partner, index) => (
            <div 
              key={index} 
              className="flex-shrink-0 w-32 h-24 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100"
            >
              <img 
                src={partner.logo} 
                alt={partner.name} 
                className="max-w-full max-h-full object-contain"
                title={partner.name}
              />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .animate-scroll {
          animation: scroll 40s linear infinite;
        }
        
        @keyframes scroll {
          to {
            transform: translate(calc(-50% - 1.5rem));
          }
        }

        .scroller:hover .animate-scroll {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
