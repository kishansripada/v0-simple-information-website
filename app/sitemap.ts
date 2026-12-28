import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
   const base = "https://www.bodyspiritmind.com";
   const paths = ["/", "/about", "/founder", "/approach", "/programs", "/resources",
      "/resources/from-survival-to-transformation", "/testimonials-brochure", "/professionals", "/faq", "/contact"];
   return paths.map((path) => ({
      url: path === "/" ? base + "/" : base + path,
   }));
}
