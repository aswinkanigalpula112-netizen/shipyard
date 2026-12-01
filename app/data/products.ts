export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  color: string;
  image: string;
  imageAlt: string;
};

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    category: "On the water",
    price: 129,
    description: "A light, quick-drying shell built for long days on open water.",
    color: "#d9e9e5",
    image: "/products/wave-runner.webp",
    imageAlt: "A kayaker paddling a black kayak across a blue ocean.",
  },
  {
    id: "trail-pack",
    name: "Trail Pack",
    category: "On the trail",
    price: 84,
    description: "A balanced 24-litre pack with room for the miles ahead.",
    color: "#e6dfcc",
    image: "/products/trail-pack.webp",
    imageAlt: "A green hiking backpack resting on a rock beside the water.",
  },
  {
    id: "summit-bottle",
    name: "Summit Bottle",
    category: "Everyday carry",
    price: 32,
    description: "Double-wall steel keeps your drink cold from first light to last.",
    color: "#dfe4d2",
    image: "/products/summit-bottle.webp",
    imageAlt: "An orange insulated bottle standing on grass outdoors.",
  },
  {
    id: "camp-lantern",
    name: "Camp Lantern",
    category: "At camp",
    price: 58,
    description: "Warm, dimmable light in a compact lantern made for camp evenings.",
    color: "#e9d9c8",
    image: "/products/camp-lantern.webp",
    imageAlt: "A vintage camping lantern glowing beside a tent at night.",
  },
  {
    id: "field-jacket",
    name: "Field Jacket",
    category: "On the trail",
    price: 148,
    description: "Weather-ready outerwear with a quiet, easy-moving fit.",
    color: "#d8dfdf",
    image: "/products/field-jacket.webp",
    imageAlt: "A hiker in an orange jacket carrying a pack on a forest trail.",
  },
  {
    id: "ridge-mug",
    name: "Ridge Mug",
    category: "At camp",
    price: 24,
    description: "A sturdy enamel mug for slow mornings and trailhead coffee.",
    color: "#eadfc8",
    image: "/products/ridge-mug.webp",
    imageAlt: "A hand holding an enamel mug of coffee against a mountain forest.",
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
