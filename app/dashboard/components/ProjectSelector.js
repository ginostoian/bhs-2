"use client";

import { useProject } from "./ProjectContext";
import { useState } from "react";
import { Building2, Check, ChevronDown } from "lucide-react";

const ProjectSelector = () => {
  const { projects, selectedProject, selectProject, loading } = useProject();
  const [isOpen, setIsOpen] = useState(false);

  if (loading) {
    return (
      <div className="h-[42px] w-full animate-pulse rounded-lg bg-[#EFEBE3]" />
    );
  }

  return (
    <div className="relative w-full text-left">
      <div>
        <button
          type="button"
          className="flex w-full items-center gap-2.5 rounded-lg bg-white px-2.5 py-2 text-left shadow-[0_0_0_1px_#E4DED3] transition-colors hover:bg-[#FDFCFA] disabled:cursor-default"
          id="project-menu-button"
          aria-expanded={isOpen}
          aria-haspopup="true"
          onClick={() => setIsOpen(!isOpen)}
          disabled={projects.length < 2}
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#F4F1EA] text-[#4D5B4B]">
            <Building2 className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[11px] leading-4 text-[#7A807B]">
              {projects.length > 1 ? `Project · ${projects.length} total` : "Your project"}
            </span>
            <span className="block truncate text-[13px] font-medium leading-5 text-[#202925]">
              {selectedProject?.name || "No project yet"}
            </span>
          </span>
          {projects.length > 1 ? (
            <ChevronDown
              aria-hidden="true"
              className={`h-4 w-4 shrink-0 opacity-60 transition-transform ${isOpen ? "rotate-180" : ""}`}
            />
          ) : null}
        </button>
      </div>

      {isOpen && projects.length > 1 && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          ></div>
          <div
            className="absolute left-0 z-20 mt-1.5 w-full min-w-[220px] origin-top-left overflow-hidden rounded-lg bg-white p-1 shadow-[0_0_0_1px_#E4DED3,0_12px_32px_rgba(32,41,37,0.14)] focus:outline-none"
            role="menu"
            aria-orientation="vertical"
            aria-labelledby="project-menu-button"
            tabIndex="-1"
          >
            <div role="none">
              {projects.map((project) => (
                <button
                  key={project.id}
                  className={`flex min-h-9 w-full items-center gap-2 rounded-md px-2.5 text-left text-[13px] transition-colors ${
                    selectedProject?.id === project.id
                      ? "bg-[#F4F1EA] font-medium text-[#202925]"
                      : "text-[#4A524D] hover:bg-[#F4F1EA] hover:text-[#202925]"
                  }`}
                  role="menuitem"
                  tabIndex="-1"
                  onClick={() => {
                    selectProject(project);
                    setIsOpen(false);
                  }}
                >
                  {project.name}
                  {selectedProject?.id === project.id && (
                    <span className="ml-auto text-[#4D5B4B]">
                      <Check aria-hidden="true" className="h-4 w-4" />
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ProjectSelector;
