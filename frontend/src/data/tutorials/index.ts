import { statsBasicTutorial } from './stats-basic';
import { statsSpreadTutorial } from './stats-spread';
import { statsAnalysisTutorial } from './stats-analysis';
import type { Tutorial, ServiceName } from '../../types';

export const tutorials: Record<ServiceName, Tutorial> = {
  'stats-basic': statsBasicTutorial,
  'stats-spread': statsSpreadTutorial,
  'stats-analysis': statsAnalysisTutorial,
};
