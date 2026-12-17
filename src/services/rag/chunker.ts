/**
 * Knowledge Base Chunking & Metadata Attacher (Upgrade 2)
 * Collects HITS official records organized across all 20 directory categories,
 * splits long documents into meaningful semantic chunks, and attaches required metadata:
 * - category
 * - pageTitle
 * - sourceUrl
 * - lastSyncedAt
 * - chunkId
 */

import { HITS_KNOWLEDGE_BASE } from '../../data/knowledgeBase';
import { HITS_COURSES } from '../../data/coursesData';
import { HITS_DEPARTMENTS_DATA } from '../../data/departmentsData';
import { INITIAL_OFFICIAL_ADMISSION_DATES } from '../../data/officialAdmissionDatesData';
import { RagDocumentChunk } from '../../types/rag';

const CATEGORY_OFFICIAL_URL_MAP: Record<string, string> = {
  Admissions: 'https://apply.hindustanuniv.ac.in/',
  Courses: 'https://hindustanuniv.ac.in/',
  Eligibility: 'https://hindustanuniv.ac.in/admissions-eligibility/',
  Fees: 'https://apply.hindustanuniv.ac.in/',
  Scholarships: 'https://hindustanuniv.ac.in/',
  Documents: 'https://apply.hindustanuniv.ac.in/',
  Certificates: 'https://apply.hindustanuniv.ac.in/',
  'Important Dates': 'https://hindustanuniv.ac.in/hitseee/',
  Departments: 'https://hindustanuniv.ac.in/',
  Hostel: 'https://hindustanuniv.ac.in/',
  Transportation: 'https://hindustanuniv.ac.in/',
  Library: 'https://hindustanuniv.ac.in/',
  'Campus Facilities': 'https://hindustanuniv.ac.in/',
  Placements: 'https://hindustanuniv.ac.in/placement/',
  'International Affairs': 'https://hindustanuniv.ac.in/',
  Examinations: 'https://hindustanuniv.ac.in/',
  'Student Services': 'https://hindustanuniv.ac.in/',
  FAQs: 'https://hindustanuniv.ac.in/',
  'Contact Information': 'https://hindustanuniv.ac.in/',
  'University Policies': 'https://hindustanuniv.ac.in/',
};

function splitIntoMeaningfulSegments(text: string, maxChars = 650, overlapChars = 120): string[] {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) return [cleaned];

  const sentences = cleaned.split(/(?<=[.!?])\s+/);
  const segments: string[] = [];
  let current = '';

  for (const sentence of sentences) {
    if ((current + ' ' + sentence).trim().length > maxChars && current.length > 0) {
      segments.push(current.trim());
      const overlap = current.slice(Math.max(0, current.length - overlapChars)).trim();
      current = overlap ? `${overlap} ${sentence}` : sentence;
    } else {
      current = current ? `${current} ${sentence}` : sentence;
    }
  }

  if (current.trim().length > 0) {
    segments.push(current.trim());
  }
  return segments;
}

export function buildHitsKnowledgeChunks(syncTimestamp?: string): RagDocumentChunk[] {
  const nowIso = syncTimestamp || new Date().toISOString();
  const chunks: RagDocumentChunk[] = [];

  // 1. All 20 Knowledge & Services Directory Categories
  for (const item of HITS_KNOWLEDGE_BASE) {
    const officialUrl = CATEGORY_OFFICIAL_URL_MAP[item.category] || 'https://hindustanuniv.ac.in/';
    const bulletsText = item.bullets && item.bullets.length > 0 ? `\nKey Points: ${item.bullets.join(' | ')}` : '';
    const fullText = `${item.question}\n${item.answer}${bulletsText}`;
    const segments = splitIntoMeaningfulSegments(fullText, 720, 120);

    segments.forEach((segment, idx) => {
      const chunkId = segments.length > 1 ? `kb-${item.id}-p${idx + 1}` : `kb-${item.id}`;
      chunks.push({
        chunkId,
        category: item.category,
        pageTitle: `${item.question} (${item.source})`,
        sourceUrl: officialUrl,
        lastSyncedAt: item.lastUpdated || nowIso,
        academicYear: item.academicYear || '2026-2027',
        content: segment,
        keywords: [...item.keywords, item.category.toLowerCase(), ...(item.course ? [item.course.toLowerCase()] : [])],
        bullets: item.bullets,
        verified: item.verified,
      });
    });
  }

  // 2. Official Course Directory Profiles (Fees, Eligibility, Specializations)
  for (const course of HITS_COURSES) {
    const content = `${course.name} (${course.degree}, ${course.department}). Duration: ${course.duration}. Eligibility: ${course.eligibility} Minimum aggregate: ${course.minPercentage}%. Required subjects: ${course.requiredSubjects.join(', ')}. Indicative Annual Fee: ${course.demoFeePerYear}. Specializations: ${course.keySpecializations.join(', ')}. ${course.description}`;

    chunks.push({
      chunkId: `crs-${course.id}`,
      category: 'Courses',
      pageTitle: `${course.name} — Curriculum & Eligibility`,
      sourceUrl: 'https://hindustanuniv.ac.in/',
      lastSyncedAt: nowIso,
      academicYear: '2026-2027',
      content,
      keywords: [
        course.id,
        course.name.toLowerCase(),
        course.degree.toLowerCase(),
        course.department.toLowerCase(),
        course.category.toLowerCase(),
        ...course.keySpecializations.map((s) => s.toLowerCase()),
        'fee',
        'eligibility',
      ],
      bullets: [
        `Degree: ${course.degree} (${course.duration})`,
        `Eligibility: ${course.eligibility}`,
        `Annual Fee: ${course.demoFeePerYear}`,
      ],
      verified: true,
    });
  }

  // 3. Department & School Directory Profiles
  for (const dept of HITS_DEPARTMENTS_DATA) {
    const programSummary = dept.programs
      .slice(0, 4)
      .map((p) => `${p.name} (${p.annualFee}, ${p.eligibilitySnippet})`)
      .join('; ');
    const content = `${dept.name} (${dept.school}), located at ${dept.buildingLocation}. Head of Department: ${dept.headOfDepartment}. Contact: ${dept.email}, ${dept.phone}. ${dept.description} Key programs: ${programSummary}. Research centers: ${dept.researchCenters.join(', ')}.`;

    chunks.push({
      chunkId: `dept-${dept.id}`,
      category: 'Departments',
      pageTitle: `${dept.name} (${dept.school})`,
      sourceUrl: dept.officialWebsiteUrl || 'https://hindustanuniv.ac.in/',
      lastSyncedAt: nowIso,
      academicYear: '2026-2027',
      content,
      keywords: [
        dept.id,
        dept.name.toLowerCase(),
        dept.school.toLowerCase(),
        'hod',
        'department',
        ...dept.industryPartners.map((p) => p.toLowerCase()),
      ],
      bullets: [
        `HOD: ${dept.headOfDepartment}`,
        `Location: ${dept.buildingLocation}`,
        `Industry Partners: ${dept.industryPartners.join(', ')}`,
      ],
      verified: true,
    });
  }

  // 4. Official Admission Dates (Only verified official records; runtime pipeline enforces Asia/Kolkata expiry)
  for (const dateRec of INITIAL_OFFICIAL_ADMISSION_DATES) {
    if (dateRec.status === 'Superseded') continue;
    const content = `${dateRec.program} (${dateRec.academicYear}) — ${dateRec.dateType}: ${dateRec.displayDate} (Time Zone: ${dateRec.timeZone}). Current Status: ${dateRec.status}. Applicant Category: ${dateRec.applicantCategory}. ${dateRec.notes}`;

    chunks.push({
      chunkId: `date-${dateRec.id}`,
      category: 'Important Dates',
      pageTitle: `${dateRec.program} — ${dateRec.dateType}`,
      sourceUrl: dateRec.officialSourceUrl,
      lastSyncedAt: dateRec.lastVerifiedTimestamp || nowIso,
      academicYear: dateRec.academicYear,
      content,
      keywords: [
        'date',
        'deadline',
        'last date',
        dateRec.dateType.toLowerCase(),
        dateRec.program.toLowerCase(),
        dateRec.academicYear,
        'hitseee',
        'counselling',
      ],
      bullets: [
        `Date Type: ${dateRec.dateType}`,
        `Scheduled Date: ${dateRec.displayDate} (IST)`,
        `Status: ${dateRec.status}`,
      ],
      verified: dateRec.status !== 'Needs Verification',
    });
  }

  return chunks;
}
