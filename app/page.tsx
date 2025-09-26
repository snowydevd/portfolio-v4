import Image from "next/image";
import FixedCard from "@/components/ux/FixedCard";
import {Timeline} from "@/components/ux/TimeLine";
import Projects from "@/components/ux/Projects";

export default function Home() {
  return (
    <main className="flex justify-center min-h-screen m-5 md:m-32 max-w-[1280px] mx-auto">
      {/* FixedCard column */}
      <div className="md:w-1/2 hidden md:block">
        <FixedCard />
      </div>
      {/* Info column */}
      <section className="w-full md:w-full md:ml-12">
        {/* ABOUT ME */}
        <div className="md:w-1/4 block md:hidden">
          <FixedCard />
        </div>
        <div>
          <h2 className="text-3xl font-semibold">About Me</h2>
          <ul className="list-disc gap-2 flex flex-col">
            <li><p>19 Years Old.</p></li>
            <li><p>Uruguay.</p></li>
            <li><p>Studying Software Engineering at ORT University.</p></li>
            <li><p>Learning new technologies and improving my skills every day.</p></li>
            <li><p className="text-green-700">Open to work.</p></li>
          </ul>
        </div>

        {/* EXPERIENCE */}
        <div className="mt-16 ">
          <h2 className="text-3xl font-semibold">Experience</h2>
          <Timeline />
        </div>

        {/* PROJECTS */}
        <section className="mt-16">
          <h2 className="text-3xl font-semibold mb-8">Projects</h2>
          <Projects />
        </section>
      </section>
    </main>
  );
}
