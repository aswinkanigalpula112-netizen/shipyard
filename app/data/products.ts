export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  color: string;
  mark: string;
};

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    category: "On the water",
    price: 129,
    description: "A light, quick-drying shell built for long days on open water.",
    color: "#d9e9e5",
    mark: "WR",
  },
  {
    id: "trail-pack",
    name: "Trail Pack",
    category: "On the trail",
    price: 84,
    description: "A balanced 24-litre pack with room for the miles ahead.",
    color: "#e6dfcc",
    mark: "TP",
  },
  {
    id: "summit-bottle",
    name: "Summit Bottle",
    category: "Everyday carry",
    price: 32,
    description: "Double-wall steel keeps your drink cold from first light to last.",
    color: "#dfe4d2",
    mark: "SB",
  },
  {
    id: "camp-lantern",
    name: "Camp Lantern",
    category: "At camp",
    price: 58,
    description: "Warm, dimmable light in a compact lantern made for camp evenings.",
    color: "#e9d9c8",
    mark: "CL",
  },
  {
    id: "field-jacket",
    name: "Field Jacket",
    category: "On the trail",
    price: 148,
    description: "Weather-ready outerwear with a quiet, easy-moving fit.",
    color: "#d8dfdf",
    mark: "FJ",
  },
  {
    id: "ridge-mug",
    name: "Ridge Mug",
    category: "At camp",
    price: 24,
    description: "A sturdy enamel mug for slow mornings and trailhead coffee.",
    color: "#eadfc8",
    mark: "RM",
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
