"use client";

import { projects } from "@/data/projects";
import { useTheme } from "@/context/ThemeContext";
import { useState } from "react";
import Image from "next/image";
import EyeHubIcon from "@/components/icons/EyeHubicon";
import GitHubIcon from "@/components/icons/GitHubicon";
import StarryBackground from "@/components/Starrybackground";
import ProjectTabs from "./ProjectTabs";
import clsx from "clsx";
import Link from "next/link";

export default function Projects() {
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState("personal");

  return (
    <section
      id="Proyectos"
      className="relative h-auto container mx-auto px-2 py-36 sm-px-4 dark:bg-transparent"
    >
      {theme == "dark" && <StarryBackground />}
      <h1 className="text-center text-2xl font-bold uppercase dark:text-white text-black">
        proyectos
      </h1>
      <p className="mb-16 text-center font-light dark:text-white text-black">
        Mis proyectos más destacados
      </p>
      <ProjectTabs activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="grid grid-cols-12 gap-5">
        {projects
          .filter(({ category }) => category === activeTab)
          .map(
            (
              {
                id,
                link,
                img,
                title,
                gitHub,
                description,
                technology,
                account,
              },
              index,
            ) => (
              <div
                data-aos="fade-up"
                data-aos-delay={index > 0 ? index * 200 : 0}
                data-aos-duration="300"
                className="col-span-12  min-h-[400px] grid grid-rows-[subgrid] row-span-4 gap-y-3 overflow-hidden rounded-lg dark:bg-transparent dark:border-4 dark:border-gray-500/50 bg-white shadow-[0_0.5rem_1rem_rgba(0,_0,_0,_0.15)] md:col-span-6 lg:col-span-4"
                key={id}
              >
                <figure>
                  <Image
                    className="h-auto w-full object-cover"
                    src={img}
                    alt={title}
                    width={0}
                    height={0}
                  />
                </figure>
                <div className="my-2 px-2">
                  <h2 className="text-xl font-semibold dark:text-white text-black">
                    {title}
                  </h2>
                  <p className="text-sm dark:text-gray-300 text-black">
                    {description}
                  </p>

                  {account?.map((aco) => (
                    <p key={aco.id} className="flex gap-2 mt-2">
                      <span className="whitespace-nowrap">user: {aco.user}</span>
                      <span className="whitespace-nowrap">pass: {aco.pass}</span>
                    </p>
                  ))}
                </div>
                <div className="flex gap-2 px-2 my-2 justify-center">
                  {technology?.map((tech) => (
                    <div key={tech} className="flex">
                      <Image
                        alt={`icon ${tech}`}
                        src={`/images/${tech}.png`}
                        width={28}
                        height={28}
                      />
                    </div>
                  ))}
                </div>
                <div className="flex justify-center gap-10 p-3">
                  {id > 1 && (
                    <Link
                      className={clsx(
                        "flex items-center gap-1 rounded-full px-2 py-1 text-white shadow-[inset_0px_-4px_2px_rgb(0_0_0_/_25%)] ",
                        description === "Próximamente"
                          ? "bg-gray-400 cursor-not-allowed"
                          : "bg-primary-500 hover:animate-zoom dark:border-2 dark:border-cyan-500 dark:bg-transparent",
                      )}
                      href={description === "Próximamente" ? "#" : link}
                      target="_blank"
                    >
                      <EyeHubIcon />
                      Demo
                    </Link>
                  )}
                  {gitHub && (
                    <Link
                      className={`flex items-center gap-1 rounded-full px-2 py-1 border-2 ${
                        description === "Próximamente"
                          ? "bg-gray-400 cursor-not-allowed text-white border-gray-500"
                          : "border-cyan-500  text-cyan-500 hover:animate-zoom"
                      }`}
                      href={gitHub}
                      target="_blank"
                    >
                      <GitHubIcon />
                      Repo
                    </Link>
                  )}
                </div>
              </div>
            ),
          )}
      </div>
    </section>
  );
}
