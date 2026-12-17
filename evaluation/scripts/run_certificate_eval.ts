/**
 * Synthetic Certificate Error Detector Evaluation Script (Upgrade 9)
 * Runs all 30 synthetic certificate samples through the Document AI + Normalised Levenshtein validator,
 * measuring Field Schema Validation Accuracy, Error Detection Precision, Error Detection Recall, and F1.
 * Outputs: evaluation/results/certificate_evaluation.json
 */

import fs from 'fs';
import path from 'path';
import {
  evaluateExtractionAgainstProfile,
  validateStructuredExtraction,
} from '../../src/services/document-processing/documentAiService';
import { computeF1, computeMean, computePrecision, computeRecall } from './metrics';

interface CertificateEvalSample {
  sampleId: string;
  category: string;
  profile: {
    fullName: string;
    dateOfBirth: string;
    declaredPercentage: number;
  };
  extraction: Record<string, unknown>;
  expectedErrors: string[];
}

function runCertificateEvaluation() {
  const datasetPath = path.join(process.cwd(), 'evaluation', 'datasets', 'certificates', 'synthetic_certificates.json');
  const raw = JSON.parse(fs.readFileSync(datasetPath, 'utf-8'));
  const samples: CertificateEvalSample[] = raw.samples || [];

  let tp = 0;
  let fp = 0;
  let fn = 0;
  let validFieldTotal = 0;
  const totalFieldsChecked = samples.length * 6;
  const latencies: number[] = [];

  const sampleOutcomes: Array<{
    sampleId: string;
    expectedErrors: string[];
    detectedErrors: string[];
    levenshteinSimilarity?: number;
    qualityScore: number;
  }> = [];

  for (const s of samples) {
    const start = Date.now();
    const validated = validateStructuredExtraction(s.extraction);
    if (validated) {
      validFieldTotal += 6;
    }

    const evaluation = validated
      ? evaluateExtractionAgainstProfile(validated, s.category, s.profile, 150 * 1024)
      : { issues: [], qualityScore: 0 };

    latencies.push(Date.now() - start);

    const detectedTypes = Array.from(new Set(evaluation.issues.map((i) => i.issueType)));
    const expectedSet = new Set(s.expectedErrors);

    for (const det of detectedTypes) {
      if (expectedSet.has(det)) tp++;
      else fp++;
    }
    for (const exp of expectedSet) {
      if (!detectedTypes.includes(exp)) fn++;
    }

    sampleOutcomes.push({
      sampleId: s.sampleId,
      expectedErrors: s.expectedErrors,
      detectedErrors: detectedTypes,
      levenshteinSimilarity: evaluation.levenshteinCheck?.similarityScore,
      qualityScore: evaluation.qualityScore,
    });
  }

  const precision = computePrecision(tp, fp);
  const recall = computeRecall(tp, fn);
  const f1 = computeF1(precision, recall);
  const fieldExtractionAccuracy = Number((validFieldTotal / Math.max(1, totalFieldsChecked)).toFixed(4));

  const report = {
    executedAt: new Date().toISOString(),
    datasetVersion: raw.datasetVersion,
    sampleCount: samples.length,
    metrics: {
      documentFieldExtractionAccuracy: fieldExtractionAccuracy,
      errorDetectionPrecision: precision,
      errorDetectionRecall: recall,
      errorDetectionF1: f1,
      truePositives: tp,
      falsePositives: fp,
      falseNegatives: fn,
      meanValidationLatencyMs: computeMean(latencies),
    },
    samples: sampleOutcomes,
  };

  const outDir = path.join(process.cwd(), 'evaluation', 'results');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, 'certificate_evaluation.json');
  fs.writeFileSync(outPath, JSON.stringify(report, null, 2), 'utf-8');

  console.log('Certificate Evaluation Summary:', JSON.stringify(report.metrics, null, 2));
}

runCertificateEvaluation();
