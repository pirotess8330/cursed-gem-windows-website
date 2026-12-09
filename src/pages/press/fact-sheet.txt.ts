import type { APIRoute } from "astro";
import {url, parent, contact} from "../../data/site";
import release from "../../data/release.json";
export const GET: APIRoute = ({site}) => new Response([
  "Gothic Gem Windows: Color Sort", "Find your light.", "A game by Velvet & Pixel.",
  "Former title: Cursed Gem Windows", "Platform: Android", "Availability: Available on Google Play",
  "Website: " + new URL(url(),site).href, "Press: " + new URL(url("press/"),site).href,
  "Google Play: " + release.googlePlayUrl, "Android package: com.velvetandpixel.cursedgemwindows",
  "Studio: " + parent, "Media contact: " + contact,
  "Sort luminous jewels and restore stained-glass windows across nine fantasy chapels, with Peaceful and Challenge modes, gate mini-games and visual customization.",
  "Four complete free chapels. Five optional premium chapels with six introductory levels free in each. Optional one-time purchases; see Google Play and in-game screens for current prices.",
  "Previously published artwork/captures may retain the former title. Promotional artwork is not a gameplay screenshot."
].join("\n\n")+"\n",{headers:{"Content-Type":"text/plain; charset=utf-8"}});
