import { StoryScrollFlow } from '@/components/home/StoryScrollFlow';
import { ScrollScrubBurger } from '@/components/home/ScrollScrubBurger';
import { ForestMarketShowcase } from '@/components/home/ForestMarketShowcase';

export function HomePage() {
  return (
    <>
      <StoryScrollFlow />
      <ScrollScrubBurger />
      <ForestMarketShowcase />
    </>
  );
}
