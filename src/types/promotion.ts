export interface Promotion {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: string | null;
  validUntil: string | null;
  status: "active" | "inactive" | "expired";
  featured: boolean;
  sample: boolean;
  conditions: string | null;
}
