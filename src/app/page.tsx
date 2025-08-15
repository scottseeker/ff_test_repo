"use client";

import { useRouter } from "next/navigation";
import { useAppContext } from "@/app/context/AppContext";

export default function Welcome() {
  const router = useRouter();
  const { setCurrentStep } = useAppContext();

  const handleNext = () => {
    setCurrentStep("providers");
    router.push("/providers");
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4 flex flex-row text-center">Let&apos;s get started building your benefit database</h1>
      <div className="flex flex-row justify-center">
        <button
          onClick={handleNext}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mx-w-3 "
        >
          Next
        </button>
      </div>
    </div>
  );
}