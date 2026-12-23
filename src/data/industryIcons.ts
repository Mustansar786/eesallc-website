import {
  Briefcase,
  Building2,
  HeartPulse,
  Hotel,
  Landmark,
  Rocket,
  ShoppingBag,
  Truck,
  type LucideIcon,
} from "lucide-react";

export const industryIcons: Record<string, LucideIcon> = {
  "real-estate": Building2,
  healthcare: HeartPulse,
  "retail-ecommerce": ShoppingBag,
  "financial-services": Landmark,
  "logistics-transportation": Truck,
  hospitality: Hotel,
  "professional-services": Briefcase,
  "startups-technology": Rocket,
};
