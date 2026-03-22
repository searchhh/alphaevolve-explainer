import PixelTerminal from '@/components/PixelTerminal';
import SeedProgram from '@/components/SeedProgram';
import EvolutionLoop from '@/components/EvolutionLoop';
import PopulationIslands from '@/components/PopulationIslands';
import ResultComparison from '@/components/ResultComparison';
import ScenarioBreakdown from '@/components/ScenarioBreakdown';
import InnovationsList from '@/components/InnovationsList';

export default function Home() {
  return (
    <main className="flex flex-col">
      <PixelTerminal />
      <SeedProgram />
      <EvolutionLoop />
      <PopulationIslands />
      <ResultComparison />
      <ScenarioBreakdown />
      <InnovationsList />
    </main>
  );
}
