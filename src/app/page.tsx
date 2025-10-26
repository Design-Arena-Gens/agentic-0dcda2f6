import { Suspense } from "react";
import InteractivePortfolio from "@/components/InteractivePortfolio";
import { getPortfolioProjects } from "@/lib/projects";

export const revalidate = 21600;

export default async function HomePage() {
  const projects = await getPortfolioProjects();

  return (
    <main id="main" className="relative overflow-hidden">
      <Suspense fallback={<div className="p-12 text-center text-lg">Loading experience...</div>}>
        <InteractivePortfolio projects={projects} />
      </Suspense>
    </main>
  );
}
