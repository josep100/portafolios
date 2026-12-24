import clsx from "clsx";

interface ProjectTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const ProjectTabs = ({ activeTab, onTabChange }: ProjectTabsProps) => {
  return (
    <nav className="mb-8 " aria-label="Categorías de proyectos">
      <ul className="flex gap-5 mb-3 justify-center lg:justify-start">
        <li>
          <button
            onClick={() => onTabChange("personal")}
            className={clsx(
              "pb-2 transition-colors dark:text-white whitespace-nowrap",
              activeTab === "personal" ? "border-b-2 border-sky-500" : "",
            )}
          >
            Proyectos individuales
          </button>
        </li>
        <li>
          <button
            onClick={() => onTabChange("collaborative")}
            className={clsx(
              "pb-2 transition-colors dark:text-white whitespace-nowrap",
              activeTab === "collaborative" ? "border-b-2 border-sky-500" : "",
            )}
          >
            Proyectos cooperativos
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default ProjectTabs;
