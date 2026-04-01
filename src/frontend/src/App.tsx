import { Toaster } from "@/components/ui/sonner";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import GetCreative from "./components/sections/GetCreative";
import HypeLab from "./components/sections/HypeLab";
import IntroVideo from "./components/sections/IntroVideo";
import MyJourney from "./components/sections/MyJourney";
import OutdoorAdventures from "./components/sections/OutdoorAdventures";
import SelfConfidence from "./components/sections/SelfConfidence";
import SkillUp from "./components/sections/SkillUp";
import SquadGoals from "./components/sections/SquadGoals";
import VideoFeed from "./components/sections/VideoFeed";
import WellBeing from "./components/sections/WellBeing";

export default function App() {
  return (
    <div className="min-h-screen bg-background font-body">
      <Header />
      <main>
        <Hero />
        <IntroVideo />
        <SelfConfidence />
        <SkillUp />
        <GetCreative />
        <WellBeing />
        <OutdoorAdventures />
        <VideoFeed />
        <MyJourney />
        <HypeLab />
        <SquadGoals />
      </main>
      <Footer />
      <Toaster richColors position="bottom-right" />
    </div>
  );
}
