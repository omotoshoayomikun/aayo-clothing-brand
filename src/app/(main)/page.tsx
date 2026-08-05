import CollectionCard from "@/components/CollectionCard";
import CollectionTwo from "@/components/CollectionTwo";
import Hero from "@/components/shared/Hero";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <div className="text-3xl">
        <Hero />
        <div className="pt-[100vh]">
          <CollectionCard />
          <CollectionTwo />
        </div>
      </div>
    </>
  )
}
