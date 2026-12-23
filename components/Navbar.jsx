"use client";
import { useEffect } from "react";
import { useActiveSection } from "@/context/ ActiveSectionContext";
import NavLink from "@/components/Navlinks";
import Link from "next/link";

export default function Navbar() {
  const { setActiveSection } = useActiveSection();

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const handleScroll = () => {
      if (window.scrollY === 0) {
        setActiveSection("Inicio");

        return;
      }
      const viewportCenter = window.innerHeight / 2;
      let closestSection = "";
      let minDistance = Infinity;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const sectionCenter = rect.top + rect.height / 2;
        const distance = Math.abs(sectionCenter - viewportCenter);

        if (distance < minDistance) {
          minDistance = distance;

          closestSection = section.id;
        }
      });

      if (closestSection) {
        setActiveSection(closestSection);
      }

      if (window.location.hash) {
        history.replaceState(null, "", window.location.pathname);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [setActiveSection]); // Dependencia de `activeSection` para que no se actualice innecesariamente

  return (
    <nav className="nav hidden lg:flex">
      <NavLink className="flex justify-center items-center gap-8 lg:gap-6" />
    </nav>
  );
}
