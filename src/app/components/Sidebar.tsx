"use client";

import Link from "next/link";
import { useAppContext } from "../context/AppContext";

const sections = [
  { name: "Welcome", path: "/" },
  { name: "Providers", path: "/providers" },
  { name: "FAQs", path: "/faqs" },
  { name: "Finish", path: "/finish" },
];

export default function Sidebar() {
  const { currentStep, completedSteps } = useAppContext();

  const getStepIndex = (step: string) => {
    switch (step) {
      case "welcome":
        return 0;
      case "providers":
        return 1;
      case "faqs":
        return 2;
      case "finish":
        return 3;
      default:
        return 0;
    }
  };

  return (
    <aside className="w-64 bg-gray-100 p-4">
      <h2 className="text-xl font-bold mb-4">Sections</h2>
      <ul>
        {sections.map((section, index) => (
          <li key={section.name} className="flex items-center">
            <Link
              href={section.path}
              className={`block py-2 px-4 rounded ${
                index > getStepIndex(currentStep)
                  ? "text-gray-400 cursor-not-allowed"
                  : "text-blue-500 hover:bg-gray-200"
              }`}
              onClick={(e) => {
                if (index > getStepIndex(currentStep)) {
                  e.preventDefault();
                }
              }}
            >
              {section.name}
            </Link>
            {completedSteps.includes(section.name.toLowerCase()) && (
              <span className="ml-2 text-green-500">✔</span>
            )}
          </li>
        ))}
      </ul>
    </aside>
  );
}