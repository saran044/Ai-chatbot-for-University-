/**
 * Agentic RAG Tool Registry & Audit Logger (Upgrade 4)
 * Declares Gemini Interactions API function tools (`get_fee`, `check_eligibility`, `compare_courses`, `get_dates`),
 * executes validated backend handlers, and logs redacted telemetry.
 */

import { ToolCallLogEntry } from '../../types/admission';
import { sanitizeObjectForLog } from '../../security/pii-redaction';
import { executeGetFeeTool } from './get-fee';
import { executeCheckEligibilityTool } from './check-eligibility';
import { executeCompareCoursesTool } from './compare-courses';
import { executeGetDatesTool } from './get-dates';

const toolLogs: ToolCallLogEntry[] = [];
const MAX_TOOL_LOGS = 200;

export const HITS_AGENT_TOOL_DECLARATIONS = [
  {
    type: 'function',
    name: 'get_fee',
    description:
      'Retrieve authoritative annual tuition fee, optional hostel cost, and total Cost = T + H for an official HITS programme.',
    parameters: {
      type: 'object',
      properties: {
        programme: {
          type: 'string',
          description: 'Programme name or degree, e.g. "B.Tech CSE", "B.Tech Aeronautical", "B.Arch", "MBA".',
        },
        hostel: {
          type: 'boolean',
          description: 'Whether annual hostel & mess fees should be included.',
        },
        hostelType: {
          type: 'string',
          description: 'Optional hostel room category such as "AC" or "Non-AC".',
        },
      },
      required: ['programme'],
    },
  },
  {
    type: 'function',
    name: 'check_eligibility',
    description:
      'Validate student admission eligibility for a HITS programme using aggregate percentage, stream/PCM marks, and entrance score.',
    parameters: {
      type: 'object',
      properties: {
        programme: {
          type: 'string',
          description: 'Target HITS programme name.',
        },
        percentage: {
          type: 'number',
          description: 'Qualifying examination aggregate percentage (0-100).',
        },
        mathsMarks: { type: 'number', description: 'Optional Mathematics score out of 100.' },
        physicsMarks: { type: 'number', description: 'Optional Physics score out of 100.' },
        chemistryMarks: { type: 'number', description: 'Optional Chemistry score out of 100.' },
        hasEntranceScore: { type: 'boolean', description: 'Whether the student has HITSEEE / NATA / CAT score.' },
        applicantCategory: { type: 'string', description: 'Optional applicant quota category.' },
      },
      required: ['programme', 'percentage'],
    },
  },
  {
    type: 'function',
    name: 'compare_courses',
    description: 'Compare two HITS degree programmes side by side (duration, fee, eligibility, specializations).',
    parameters: {
      type: 'object',
      properties: {
        a: { type: 'string', description: 'First HITS programme name.' },
        b: { type: 'string', description: 'Second HITS programme name.' },
      },
      required: ['a', 'b'],
    },
  },
  {
    type: 'function',
    name: 'get_dates',
    description:
      'Fetch active, verified HITS admission/exam/counselling deadlines in Asia/Kolkata time zone, automatically excluding expired dates.',
    parameters: {
      type: 'object',
      properties: {
        exam: {
          type: 'string',
          description: 'Optional exam or program filter such as "HITSEEE", "B.Tech", "MBA", "counselling".',
        },
        academicYear: {
          type: 'string',
          description: 'Academic year, default "2026-2027".',
        },
      },
    },
  },
];

export type ValidToolName = 'get_fee' | 'check_eligibility' | 'compare_courses' | 'get_dates';

export function invokeRegisteredTool(
  toolName: string,
  rawArgs: Record<string, unknown>
): { ok: boolean; result: unknown; logEntry: ToolCallLogEntry } {
  const start = Date.now();
  const safeArgs = (sanitizeObjectForLog(rawArgs || {}) as Record<string, unknown>) || {};
  let outcome: { ok: boolean; data?: unknown; error?: string };

  switch (toolName) {
    case 'get_fee':
      outcome = executeGetFeeTool(rawArgs as any);
      break;
    case 'check_eligibility':
      outcome = executeCheckEligibilityTool(rawArgs as any);
      break;
    case 'compare_courses':
      outcome = executeCompareCoursesTool(rawArgs as any);
      break;
    case 'get_dates':
      outcome = executeGetDatesTool(rawArgs as any);
      break;
    default:
      outcome = { ok: false, error: `Unregistered tool "${toolName}"` };
      break;
  }

  const latencyMs = Date.now() - start;
  const logEntry: ToolCallLogEntry = {
    id: `tool-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    toolName: (['get_fee', 'check_eligibility', 'compare_courses', 'get_dates'].includes(toolName)
      ? toolName
      : 'get_dates') as ValidToolName,
    timestamp: new Date().toISOString(),
    status: outcome.ok ? 'success' : 'validation_error',
    latencyMs,
    sanitizedArguments: safeArgs,
    ...(outcome.error ? { errorMessage: outcome.error } : {}),
  };

  toolLogs.unshift(logEntry);
  if (toolLogs.length > MAX_TOOL_LOGS) {
    toolLogs.length = MAX_TOOL_LOGS;
  }

  return {
    ok: outcome.ok,
    result: outcome.ok ? outcome.data : { error: outcome.error },
    logEntry,
  };
}

export function getRecentToolCallLogs(limit = 50): ToolCallLogEntry[] {
  return toolLogs.slice(0, limit);
}
