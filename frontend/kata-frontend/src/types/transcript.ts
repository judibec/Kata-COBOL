export interface MigrationReport {
  warnings: string[];
  rulesApplied: string[];
  errors: string[];
}

export interface TranscriptResponse {
  convertedCode: string;
  report: MigrationReport;
}