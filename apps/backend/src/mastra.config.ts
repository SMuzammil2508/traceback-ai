import { Mastra } from '@mastra/core';
import { onboardingAgent } from './agents/onboardingAgent';
import { profilerAgent } from './agents/profiler';
import { onboardingWorkflow } from './workflows/onboardingWorkflow';

export const mastra = new Mastra({
  workflows: {
    onboardingWorkflow,
  },
  agents: {
    onboardingAgent,
    profilerAgent,
  },
});
