import { AXEL_INSTRUCTIONS } from './instructions';

const { capture_lead_config, capture_lead } = require('../tools/capture-lead');

export const MODEL = 'gpt-4o';

export const INSTRUCTIONS = AXEL_INSTRUCTIONS;

// Vector store / files backing the assistant's knowledge base, mirrored
// from the live OpenAI assistant (asst_vrF5dcLpBCExhimOsq78xw8s) as of 2026-07-24.
const VECTOR_STORE_ID = 'vs_68665844a1f481919d3f991f1e06e828';
const CODE_INTERPRETER_FILE_IDS = ['file-X7zqsZ484dB2ZXyJembhpN', 'file-9GPukAmxh42czZxDHoz9Fo', 'file-V2cef49SNAuWu5uhzcW1pS'];

export const TOOLS = [
  { type: 'file_search', vector_store_ids: [VECTOR_STORE_ID] },
  { type: 'code_interpreter', container: { type: 'auto', file_ids: CODE_INTERPRETER_FILE_IDS } },
  capture_lead_config,
];

export const SUPPORTED_ACTIONS = {
  capture_lead,
};
