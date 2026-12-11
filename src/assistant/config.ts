import { AXEL_INSTRUCTIONS } from './instructions';

const { capture_lead_config, capture_lead } = require('../tools/capture-lead');

// gpt-6-luna replaces gpt-4o: OpenAI shuts gpt-4o down on 2027-01-14 and
// names gpt-6-luna as its replacement. Same model and reasoning setting as the
// Orient 99 assistant, which runs on the same code.
export const MODEL = 'gpt-6-luna';

// Sent on every responses.create call. Only reasoning models accept it: if
// MODEL changes to one without reasoning (gpt-4o, gpt-4.1), remove this too,
// or every call fails with a 400 and the client only gets the fallback reply.
export const REASONING = { effort: 'low' as const };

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
