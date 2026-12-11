import type { Metadata } from "next";
import { About } from "@/components/home/about";
import { Campaign } from "@/components/home/campaign";
import { Featured } from "@/components/home/featured";
import { GemCuts } from "@/components/home/gem-cuts";
import { Hero } from "@/components/home/hero";
import { Trust } from "@/components/home/trust";
import { site } from "@/data/site";

export const metadata: Metadata = { alternates: { canonical: `${site.url}/` } };

export default function Home() {
  return (
    <>
      <Hero />
      <Featured />
      <GemCuts />
      <Campaign />
      <About />
      <Trust />
    </>
  );
}
