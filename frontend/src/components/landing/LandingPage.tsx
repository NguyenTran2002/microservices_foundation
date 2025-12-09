import { useApp, useUI } from '../../contexts/AppContext';
import { LandingHero } from './LandingHero';
import { LandingData } from './LandingData';
import { LandingBuild } from './LandingBuild';
import { LandingSkills } from './LandingSkills';
import { LandingOutcome } from './LandingOutcome';
import './LandingPage.css';

export function LandingPage() {
  const { state, navigateToTutorial } = useApp();
  const { setActiveTab } = useUI();

  const anyServiceHealthy = Object.values(state.services).some(
    (service) => service.status === 'healthy'
  );

  // Check if user has any tutorial progress
  const hasProgress = anyServiceHealthy ||
    state.tutorial.completedSteps['stats-basic'].length > 0 ||
    state.tutorial.completedSteps['stats-spread'].length > 0 ||
    state.tutorial.completedSteps['stats-analysis'].length > 0;

  const handleStartTutorial = () => {
    // Navigate to current service's last completed step
    navigateToTutorial(state.tutorial.currentService);
  };

  const handleViewShowcase = () => {
    setActiveTab('showcase');
  };

  return (
    <div className="landing">
      <LandingHero onStartTutorial={handleStartTutorial} hasProgress={hasProgress} />
      <LandingData />
      <LandingBuild />
      <LandingSkills />
      <LandingOutcome onStartTutorial={handleStartTutorial} onViewShowcase={handleViewShowcase} hasProgress={hasProgress} />
    </div>
  );
}
