import * as React from "react";

import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

type TimelineEntry = {
  date: string;
  title: string;
  content: string;
};

const timelineData: TimelineEntry[] = [
  {
    date: "2022",
    title: "Dellepere Enterprises",
    content:
      "Started Working at Dellepere Enterprises as a Full Stack Developer. Worked on a complex web application using React, Node.js, and PostgreSQL. Implemented new features, fixed bugs, and improved performance.",
  },
  {
    date: "2024",
    title: "Started Working Freelance",
    content:
      "Began offering freelance web development services, focusing on building responsive and user-friendly web applications. Collaborated with various clients to deliver tailored solutions using modern technologies.",
  },
  {
    date: "2025",
    title: "Backend Developer at UOPCA",
    content:
      "Worked as a Backend Developer at UOPCA, focusing on building scalable APIs and microservices. Collaborated with cross-functional teams to design and implement robust backend solutions using Laravel and MySQL.",
  },
];

const Timeline = () => {
  return (
    <section className="bg-background mt-5">
      <div className="container">
        <div className="relative mx-auto max-w-4xl">
          <Separator
            orientation="vertical"
            className="bg-muted absolute left-2 top-4"
          />
          {timelineData.map((entry, index) => (
            <div key={index} className="relative mb-10 pl-8">
              <div className="bg-foreground absolute left-0 top-3.5 flex size-4 items-center justify-center rounded-full" />
              <h4 className="rounded-xl py-2 text-xl font-bold tracking-tight xl:mb-2 xl:px-3">
                {entry.title}
              </h4>

              <h5 className="text-md -left-16 text-muted-foreground top-3 rounded-xl tracking-tight xl:absolute">
                {entry.date}
              </h5>

              <Card className=" border-none shadow-none">
                <CardContent className="px-0 xl:px-2">
                  <div
                    className="prose dark:prose-invert text-foreground"
                    dangerouslySetInnerHTML={{ __html: entry.content }}
                  />
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { Timeline };

