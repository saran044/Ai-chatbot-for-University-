/**
 * Agentic Tool 3: compare_courses(a, b)
 * Side-by-side verified factual comparison of two HITS programmes.
 */

import { HITS_COURSES } from '../../data/coursesData';
import { Course } from '../../types';
import { CourseComparisonOutput } from '../../types/admission';

function findCourse(query: string): Course | undefined {
  const q = (query || '').trim().toLowerCase();
  if (!q) return undefined;
  return (
    HITS_COURSES.find((c) => c.id.toLowerCase() === q || c.name.toLowerCase().includes(q)) ||
    HITS_COURSES.find((c) => {
      const toks = q.split(/\s+/).filter((t) => t.length >= 2);
      const hay = `${c.name} ${c.degree} ${c.department} ${c.keySpecializations.join(' ')}`.toLowerCase();
      return toks.filter((t) => hay.includes(t)).length >= Math.min(2, toks.length);
    })
  );
}

export function executeCompareCoursesTool(args: {
  a?: string;
  b?: string;
}): { ok: boolean; data?: CourseComparisonOutput; error?: string } {
  if (!args.a || !args.b) {
    return { ok: false, error: 'Both parameters "a" and "b" (course names) are required for comparison.' };
  }

  const courseA = findCourse(args.a);
  const courseB = findCourse(args.b);

  if (!courseA || !courseB) {
    return {
      ok: false,
      error: `Could not locate ${!courseA ? `"${args.a}"` : ''}${!courseA && !courseB ? ' and ' : ''}${!courseB ? `"${args.b}"` : ''} in the official HITS course catalog.`,
    };
  }

  const summary = [
    `${courseA.name} (${courseA.duration}) belongs to ${courseA.department} with an indicative fee of ${courseA.demoFeePerYear}, while ${courseB.name} (${courseB.duration}) belongs to ${courseB.department} at ${courseB.demoFeePerYear}.`,
    `Minimum aggregate percentage: ${courseA.minPercentage}% for ${courseA.degree} vs ${courseB.minPercentage}% for ${courseB.degree}.`,
  ];

  return {
    ok: true,
    data: {
      courseA: {
        id: courseA.id,
        name: courseA.name,
        degree: courseA.degree,
        department: courseA.department,
        duration: courseA.duration,
        minPercentage: courseA.minPercentage,
        requiredSubjects: courseA.requiredSubjects,
        annualFee: courseA.demoFeePerYear,
        specializations: courseA.keySpecializations,
      },
      courseB: {
        id: courseB.id,
        name: courseB.name,
        degree: courseB.degree,
        department: courseB.department,
        duration: courseB.duration,
        minPercentage: courseB.minPercentage,
        requiredSubjects: courseB.requiredSubjects,
        annualFee: courseB.demoFeePerYear,
        specializations: courseB.keySpecializations,
      },
      comparisonSummary: summary,
      sourceUrl: 'https://hindustanuniv.ac.in/',
    },
  };
}
