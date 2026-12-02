"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Bij welk weer kan glasbewassing niet doorgaan?",
    answer:
      "Bij extreme weersomstandigheden, zoals zware regenval, harde wind of onweer, kan het voorkomen dat glasbewassing niet verantwoord is. In dat geval bespreek ik met u een passend alternatief moment.",
  },
  {
    question: "Wat doet vorst met glasbewassing?",
    answer:
      "Bij vorst kan glasbewassing minder veilig en minder effectief zijn. Daarom beoordeel ik de omstandigheden vooraf. Als het werk niet verantwoord kan worden uitgevoerd, plannen we in overleg een ander moment.",
  },
  {
    question: "Hoe vaak moet ik mijn ramen laten wassen?",
    answer:
      "Dat bepaalt u zelf. Of het nu gaat om uw woning of bedrijfspand, u kiest hoe vaak u de ramen wilt laten reinigen. Wilt u advies over een passend onderhoudsschema? Dan bespreek ik graag samen met u de mogelijkheden. Zo stemmen we de frequentie af op uw wensen, de situatie en uw budget.",
  },
  {
    question: "Werkt u ook in het weekend?",
    answer:
      "Mijn werkzaamheden plan ik in overleg met u. Heeft u een specifieke voorkeur voor een dag of tijdstip? Dan bespreek ik graag wat mogelijk is.",
  },
  {
    question: "Hoe kan ik een offerte aanvragen?",
    answer:
      "U kunt eenvoudig een offerte aanvragen via het contactformulier op deze website. Vermeld daarbij uw wensen en de werkzaamheden. Ik neem persoonlijk contact met u op om de mogelijkheden te bespreken.",
  },
  {
    question: "Wat zijn uw betaalvoorwaarden?",
    answer:
      "De prijs en betaalafspraken bespreek ik vooraf met u. Zo weet u waar u aan toe bent voordat de werkzaamheden worden uitgevoerd.",
  },
  {
    question: "Heeft u een aansprakelijkheidsverzekering?",
    answer:
      "Mijn werkzaamheden zijn verzekerd via een aansprakelijkheidsverzekering. De precieze dekking is afhankelijk van de polisvoorwaarden.",
  },
  {
    question: "Gebruikt u milieuverantwoorde schoonmaakmiddelen?",
    answer:
      "Bij de keuze van schoonmaakmiddelen houd ik rekening met de werkzaamheden en de ondergrond. Voor glasbewassing maak ik onder andere gebruik van osmosewater. Dit is gezuiverd water dat geschikt is voor het reinigen van glas.",
  },
  {
    question: "Hoe lang van tevoren moet ik een afspraak plannen?",
    answer:
      "Dat hangt af van de werkzaamheden en mijn beschikbare planning. Neem gerust contact met mij op. Dan bespreken we uw wensen en kijken we samen naar een geschikt moment.",
  },
];

export default function FAQSection() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const sectionId = useId();

  const toggleFAQ = (index: number) => {
    setOpenFAQ((current) => (current === index ? null : index));
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-block bg-[#1a3a52]/10 text-[#1a3a52] rounded-full px-4 py-2 text-sm font-semibold mb-4">
            VEELGESTELDE VRAGEN
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold text-[#1a3a52] mb-4">
            Vragen over glasbewassing in uw regio?
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Antwoorden op de meest gestelde vragen over mijn diensten in Nijkerk
            en omgeving.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openFAQ === index;
            const answerId = `${sectionId}-answer-${index}`;

            return (
              <div
                key={faq.question}
                className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-medium text-gray-900 text-sm md:text-base">
                    {faq.question}
                  </span>

                  <ChevronDown
                    className={`w-5 h-5 transition-transform flex-shrink-0 ml-4 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    style={{ color: "#0e304d" }}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={answerId}
                    className="px-4 pb-4 text-gray-600 text-sm leading-relaxed"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

