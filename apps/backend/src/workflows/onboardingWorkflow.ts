import { Workflow } from '@mastra/core/workflows';

import { z } from 'zod';

export const onboardingWorkflow = new Workflow({
  id: 'developer-onboarding',
  inputSchema: z.object({}),
  outputSchema: z.object({}),
  // Below we define the orchestration steps
});
