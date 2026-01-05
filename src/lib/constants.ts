import { ValleyZone, IntelItem, Perk } from "@shared/types";
export const ZIP_DATA: Record<string, ValleyZone> = {
  "18015": {
    id: "bethlehem-south",
    city: "Bethlehem",
    zip: "18015",
    color: "cyan",
    streets: ["4th Street", "Wyandotte", "Broadway", "Packer Ave"]
  },
  "18101": {
    id: "allentown-center",
    city: "Allentown",
    zip: "18101",
    color: "magenta",
    streets: ["Hamilton St", "7th Street", "Linden St", "MLK Drive"]
  },
  "18042": {
    id: "easton-center",
    city: "Easton",
    zip: "18042",
    color: "lime",
    streets: ["Northampton St", "Centre Square", "Third St", "Larry Holmes Dr"]
  }
};
export const DEFAULT_ZONE: ValleyZone = {
  id: "lv-global",
  city: "Lehigh Valley",
  zip: "18000",
  color: "amber",
  streets: ["Route 22", "I-78", "MacArthur Rd"]
};
export const INITIAL_INTEL: IntelItem[] = [
  {
    id: "i1",
    category: "URGENT",
    title: "Grid Fluctuation: Route 22",
    summary: "Heavy traffic congestion near Airport Rd exit. Expect 20m delays in neural transmission.",
    timestamp: Date.now() - 1000 * 60 * 15,
    tags: ["traffic", "infrastructure"],
    zoneId: "lv-global"
  },
  {
    id: "i2",
    category: "EVENT",
    title: "Musikfest Neural Link",
    summary: "Public hotspots established across North Side Bethlehem. Free bandwidth for all registered nodes.",
    timestamp: Date.now() - 1000 * 60 * 120,
    tags: ["event", "community"],
    zoneId: "bethlehem-south"
  },
  {
    id: "i3",
    category: "INTEL",
    title: "Center City Hub Expansion",
    summary: "New residential nodes coming online in Allentown. Real estate values projected to spike.",
    timestamp: Date.now() - 1000 * 60 * 400,
    tags: ["realestate", "dev"],
    zoneId: "allentown-center"
  }
];
export const LOCAL_PERKS: Perk[] = [
  {
    id: "p1",
    vendor: "The Cup",
    offer: "Free Overclocked Espresso",
    cost: 50,
    category: "FOOD",
    zoneId: "bethlehem-south"
  },
  {
    id: "p2",
    vendor: "Strange Brew",
    offer: "BOGO Neural Stimulants",
    cost: 30,
    category: "FOOD",
    zoneId: "allentown-center"
  },
  {
    id: "p3",
    vendor: "Crayola Factory",
    offer: "Exclusive Spectrum Pass",
    cost: 100,
    category: "ACCESS",
    zoneId: "easton-center"
  }
];