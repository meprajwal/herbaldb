import gingerImg from "@/assets/ginger.jpg";
import turmericImg from "@/assets/turmeric.jpg";
import peppermintImg from "@/assets/peppermint.jpg";
import chamomileImg from "@/assets/chamomile.jpg";
import lemonBalmImg from "@/assets/lemon-balm.jpg";
import garlicImg from "@/assets/garlic.jpg";
import aloeVeraImg from "@/assets/aloe-vera.jpg";
import basilImg from "@/assets/basil.jpg";

export interface Plant {
  id: string;
  name: string;
  scientificName: string;
  image: string;
  uses: string[];
  preparation: string;
  caution: string;
  ailments: string[];
}

export const plants: Plant[] = [
  {
    id: "1",
    name: "Ginger",
    scientificName: "Zingiber officinale",
    image: gingerImg,
    uses: ["Relieves nausea and digestive issues", "Anti-inflammatory properties", "Boosts immune system"],
    preparation: "Slice fresh ginger root and steep in hot water for 10-15 minutes. Strain and drink as tea. Can add honey to taste.",
    caution: "May interact with blood thinners. Consult healthcare provider if pregnant or on medication.",
    ailments: ["nausea", "digestive", "inflammation", "cold", "flu"]
  },
  {
    id: "2",
    name: "Turmeric",
    scientificName: "Curcuma longa",
    image: turmericImg,
    uses: ["Powerful anti-inflammatory", "Supports joint health", "Aids digestion"],
    preparation: "Mix 1 teaspoon of turmeric powder with warm milk or water. Add black pepper to enhance absorption. Drink once daily.",
    caution: "High doses may cause stomach upset. Avoid if you have gallbladder problems.",
    ailments: ["inflammation", "arthritis", "digestive", "pain"]
  },
  {
    id: "3",
    name: "Peppermint",
    scientificName: "Mentha × piperita",
    image: peppermintImg,
    uses: ["Soothes digestive discomfort", "Relieves headaches", "Freshens breath"],
    preparation: "Steep fresh or dried peppermint leaves in boiling water for 5-7 minutes. Strain and drink warm.",
    caution: "May worsen acid reflux in some individuals. Not recommended for infants.",
    ailments: ["digestive", "headache", "nausea", "stomach"]
  },
  {
    id: "4",
    name: "Chamomile",
    scientificName: "Matricaria chamomilla",
    image: chamomileImg,
    uses: ["Promotes relaxation and sleep", "Reduces anxiety", "Soothes stomach"],
    preparation: "Steep 1-2 teaspoons of dried chamomile flowers in hot water for 5-10 minutes. Strain and drink before bedtime.",
    caution: "May cause allergic reactions in people sensitive to ragweed. Avoid if pregnant.",
    ailments: ["anxiety", "insomnia", "sleep", "stress", "digestive"]
  },
  {
    id: "5",
    name: "Lemon Balm",
    scientificName: "Melissa officinalis",
    image: lemonBalmImg,
    uses: ["Calms nervousness", "Improves mood", "Supports cognitive function"],
    preparation: "Steep 1-2 teaspoons of dried lemon balm leaves in hot water for 10 minutes. Strain and drink 2-3 times daily.",
    caution: "May interact with thyroid medications. Use caution if pregnant or breastfeeding.",
    ailments: ["anxiety", "stress", "insomnia", "mood"]
  },
  {
    id: "6",
    name: "Garlic",
    scientificName: "Allium sativum",
    image: garlicImg,
    uses: ["Boosts immune system", "Lowers blood pressure", "Antibacterial properties"],
    preparation: "Crush 1-2 fresh garlic cloves and let sit for 10 minutes. Mix with honey or consume raw for maximum benefit.",
    caution: "May cause bad breath and body odor. Can interact with blood thinners.",
    ailments: ["cold", "flu", "infection", "blood pressure", "immune"]
  },
  {
    id: "7",
    name: "Aloe Vera",
    scientificName: "Aloe barbadensis miller",
    image: aloeVeraImg,
    uses: ["Soothes burns and wounds", "Moisturizes skin", "Aids digestion when consumed"],
    preparation: "For external use: Apply gel directly to affected area. For internal use: Mix 1-2 tablespoons of pure aloe juice with water.",
    caution: "Internal use may cause diarrhea. Not recommended during pregnancy. Only use food-grade aloe internally.",
    ailments: ["burns", "skin", "digestive", "wounds"]
  },
  {
    id: "8",
    name: "Basil",
    scientificName: "Ocimum basilicum",
    image: basilImg,
    uses: ["Relieves stress", "Supports respiratory health", "Anti-inflammatory"],
    preparation: "Steep fresh basil leaves in hot water for 5-10 minutes. Strain and drink warm. Can also chew fresh leaves.",
    caution: "Generally safe but high doses may affect blood sugar levels.",
    ailments: ["stress", "cough", "respiratory", "inflammation"]
  }
];
