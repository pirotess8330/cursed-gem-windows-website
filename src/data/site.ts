export const review = import.meta.env.SITE_MODE !== "production";
export const base = import.meta.env.BASE_URL;
export const url = (path = "") => base + path.replace(/^\//, "");
export const parent = "https://pirotess8330.github.io/velvet-and-pixel/";
export const contact = "velvetandpixel@gmail.com";
