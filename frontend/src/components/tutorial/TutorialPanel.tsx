import { useEffect, useRef } from 'react';
import { TutorialBlockRenderer } from './TutorialBlocks';
import { Button } from '../shared';
import { useTutorialProgress, useApp } from '../../contexts/AppContext';
import type { Tutorial, ServiceName } from '../../types';
import './TutorialPanel.css';

interface TutorialPanelProps {
  tutorials: Record<ServiceName, Tutorial>;
}

export function TutorialPanel({ tutorials }: TutorialPanelProps) {
  const { currentService, currentStep, setStep, completeStep, completedSteps } = useTutorialProgress();
  const { isServiceUnlocked } = useApp();
  const tutorial = tutorials[currentService];
  const contentRef = useRef<HTMLDivElement>(null);

  // Scroll to top of content when step or service changes
  useEffect(() => {
    contentRef.current?.scrollTo(0, 0);
    window.scrollTo(0, 0);
  }, [currentStep, currentService]);

  if (!tutorial) {
    return <div className="tutorial-panel">Loading...</div>;
  }

  const steps = tutorial.steps;
  const step = steps[currentStep];
  const isLastStep = currentStep === steps.length - 1;
  const isFirstStep = currentStep === 0;

  const handleNext = () => {
    completeStep(currentService, currentStep);
    if (!isLastStep) {
      setStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (!isFirstStep) {
      setStep(currentStep - 1);
    }
  };

  return (
    <div className="tutorial-panel">
      <div className="tutorial-panel__sidebar">
        <ServiceSelector
          services={Object.keys(tutorials) as ServiceName[]}
          currentService={currentService}
          isServiceUnlocked={isServiceUnlocked}
        />
        <StepList
          steps={steps}
          currentStep={currentStep}
          completedSteps={completedSteps[currentService] || []}
          onStepClick={setStep}
        />
      </div>

      <div className="tutorial-panel__content" ref={contentRef}>
        <div className="tutorial-panel__header">
          <span className="tutorial-panel__service-badge">{tutorial.title}</span>
          <h1 className="tutorial-panel__title">{step.title}</h1>
          <p className="tutorial-panel__subtitle">{step.subtitle}</p>
        </div>

        <div className="tutorial-panel__body">
          {step.content.map((block, index) => (
            <TutorialBlockRenderer key={index} block={block} />
          ))}
        </div>

        <div className="tutorial-panel__navigation">
          <Button
            variant="ghost"
            onClick={handlePrevious}
            disabled={isFirstStep}
          >
            Previous
          </Button>
          <span className="tutorial-panel__progress">
            Step {currentStep + 1} of {steps.length}
          </span>
          <Button
            variant="primary"
            onClick={handleNext}
          >
            {isLastStep ? 'Complete' : 'Next'}
          </Button>
        </div>
      </div>
    </div>
  );
}

interface ServiceSelectorProps {
  services: ServiceName[];
  currentService: ServiceName;
  isServiceUnlocked: (service: ServiceName) => boolean;
}

function ServiceSelector({ services, currentService, isServiceUnlocked }: ServiceSelectorProps) {
  const { setService } = useTutorialProgress();

  const serviceNames: Record<ServiceName, string> = {
    'stats-basic': 'Stats Basic',
    'stats-spread': 'Stats Spread',
    'stats-analysis': 'Stats Analysis',
  };

  return (
    <div className="service-selector">
      <h3 className="service-selector__title">Services</h3>
      {services.map((service, index) => {
        const isUnlocked = isServiceUnlocked(service);
        const isCurrent = service === currentService;

        return (
          <button
            key={service}
            className={`service-selector__item ${isCurrent ? 'service-selector__item--active' : ''} ${!isUnlocked ? 'service-selector__item--locked' : ''}`}
            onClick={() => setService(service)} // TEMP: removed isUnlocked check
            disabled={false} // TEMP: always enabled
          >
            <span className="service-selector__number">{index + 1}</span>
            <span className="service-selector__name">{serviceNames[service]}</span>
            {/* TEMP: lock icon hidden */}
            {/* {!isUnlocked && <LockIcon />} */}
          </button>
        );
      })}
    </div>
  );
}

interface StepListProps {
  steps: Tutorial['steps'];
  currentStep: number;
  completedSteps: number[];
  onStepClick: (step: number) => void;
}

function StepList({ steps, currentStep, completedSteps, onStepClick }: StepListProps) {
  return (
    <div className="step-list">
      <h3 className="step-list__title">Steps</h3>
      {steps.map((step, index) => {
        const isCompleted = completedSteps.includes(index);
        const isCurrent = index === currentStep;

        return (
          <button
            key={step.id}
            className={`step-list__item ${isCurrent ? 'step-list__item--active' : ''} ${isCompleted ? 'step-list__item--completed' : ''}`}
            onClick={() => onStepClick(index)}
          >
            <span className="step-list__indicator">
              {isCompleted ? <CheckIcon /> : index + 1}
            </span>
            <span className="step-list__text">{step.title}</span>
          </button>
        );
      })}
    </div>
  );
}

// TEMP: LockIcon commented out (not used when all services unlocked)
// function LockIcon() {
//   return (
//     <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//       <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
//       <path d="M7 11V7a5 5 0 0110 0v4" />
//     </svg>
//   );
// }

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
