import { NavbarDemo } from "@/components/rezable-navbar";
import ScrollProgress from "@/components/ScrollProgress";
import LetsTalk from "@/components/letsTalk";
import { WorkCard } from "@/components/WorkCard";
import { products } from "@/constans/work";

export default function Page() {
  return (
    <div className="min-h-screen bg-[#08080a] text-[#f4f3ef]">
      <ScrollProgress />
      <NavbarDemo />
      <main>
        <WorkCard items={products} />
      </main>
      <LetsTalk />
    </div>
  );
}
