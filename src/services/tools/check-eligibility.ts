/**
 * Agentic Tool 2: check_eligibility(profile)
 * Evaluates statutory HITS course eligibility using backend rule engine.
 */

import { HITS_COURSES } from '../../data/coursesData';
import { EligibilityCheckInput, EligibilityToolOutput } from '../../types/admission';

export function executeCheckEligibilityTool(
  args: Partial<EligibilityCheckInput>
): { ok: boolean; data?: EligibilityToolOutput; error?: string } {
  const programme = (args.programme || '').trim();
  const percentage = Number(args.percentage);

  if (!programme) {
    return { ok: false, error: 'Parameter "programme" is required (e.g., "B.Tech CSE", "B.Arch", "MBA").' };
  }
  if (Number.isNaN(percentage) || percentage <= 0 || percentage > 100) {
    return {
      ok: false,
      error: 'Valid qualifying aggregate "percentage" between 1 and 100 is required.',
    };
  }

  const q = programme.toLowerCase();
  const course =
    HITS_COURSES.find(
      (c) =>
        c.id.toLowerCase() === q ||
        c.name.toLowerCase().includes(q) ||
        q.split(/\s+/).every((tok) => `${c.name} ${c.degree} ${c.department}`.toLowerCase().includes(tok))
    ) ||
    HITS_COURSES.find((c) => {
      const toks = q.split(/\s+/).filter((t) => t.length >= 2);
      const hay = `${c.name} ${c.degree} ${c.category}`.toLowerCase();
      return toks.some((t) => hay.includes(t));
    });

  if (!course) {
    return {
      ok: false,
      error: `Programme "${programme}" was not found in the HITS statutory eligibility directory.`,
    };
  }

  const isSports = String(args.applicantCategory || '').toLowerCase().includes('sport');
  const requiredMin = isSports ? Math.max(45, course.minPercentage - 5) : course.minPercentage;

  const hasPcm =
    typeof args.mathsMarks === 'number' &&
    typeof args.physicsMarks === 'number' &&
    typeof args.chemistryMarks === 'number';
  const pcmAverage = hasPcm
    ? Math.round((((args.mathsMarks as number) + (args.physicsMarks as number) + (args.chemistryMarks as number)) / 3) * 10) / 10
    : undefined;

  const reasons: string[] = [];
  let eligible = true;
  let status: EligibilityToolOutput['status'] = 'Eligible';

  if (percentage < requiredMin) {
    eligible = false;
    status = 'Not Eligible';
    reasons.push(
      `Declared aggregate ${percentage}% is below the statutory minimum of ${requiredMin}% required for ${course.name}.`
    );
  } else {
    reasons.push(`Aggregate percentage (${percentage}%) meets the minimum requirement (${requiredMin}%).`);
  }

  if (pcmAverage !== undefined && (course.category === 'Computing' || course.category === 'Engineering' || course.category === 'Aviation')) {
    const minPcm = isSports ? 45 : 50;
    if (pcmAverage < minPcm) {
      eligible = false;
      status = 'Not Eligible';
      reasons.push(`Computed PCM average (${pcmAverage}%) is below the statutory ${minPcm}% threshold.`);
    } else {
      reasons.push(`PCM average (${pcmAverage}%) meets the ${minPcm}% subject threshold.`);
    }
  }

  if (eligible && (course.degree === 'B.Tech' || course.degree === 'B.Arch') && !args.hasEntranceScore) {
    status = 'Conditional / Entrance Required';
    reasons.push(
      course.degree === 'B.Arch'
        ? 'Valid NATA / JEE Paper-2 score is mandatory per Council of Architecture (COA) norms.'
        : 'HITSEEE entrance rank or qualifying merit counseling score is required for final seat allotment.'
    );
  }

  return {
    ok: true,
    data: {
      programmeName: course.name,
      eligible,
      status,
      requiredMinPercentage: requiredMin,
      pcmAverage,
      reasons,
      requiredDocuments: [
        'Class 10 / SSLC Marksheet (DOB Proof)',
        'Class 12 / Qualifying Exam Marksheet',
        'Transfer Certificate (TC) & Conduct Certificate',
        ...(course.degree === 'B.Tech' ? ['HITSEEE Admit / Rank Card'] : []),
        ...(course.degree === 'B.Arch' ? ['NATA Score Card'] : []),
      ],
      sourceUrl: 'https://hindustanuniv.ac.in/admissions-eligibility/',
    },
  };
}
