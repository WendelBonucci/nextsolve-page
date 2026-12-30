import { origin, pages, route } from "@/components/site";
export default function sitemap() {
  return Object.keys(pages).map((key) => ({ url: origin + route(key) }));
}
