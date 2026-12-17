export interface DocumentAiStructuredExtraction {
  name: string;
  dob: string;
  marks: string;
  seal_present: boolean;
  signature_present: boolean;
  blur_ok: boolean;
  document_type?: string;
  roll_number?: string;
  institution_or_board?: string;
  year_of_passing?: string;
  issuing_authority?: string;
  cropped_edges?: boolean;
  quality_notes?: string[];
}

export interface LevenshteinComparisonResult {
  extractedName: string;
  referenceName: string;
  distance: number;
  maxLength: number;
  normalizedDistance: number;
  similarityScore: number; // 0 to 1
  status: 'Exact Match' | 'Minor Variation' | 'Mismatch' | 'Unavailable';
}
