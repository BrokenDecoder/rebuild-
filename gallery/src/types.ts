export type FileRec = {
  path: string;
  bytes: number;
  sha256: string;
  ctype: string | null;
  kind: 'js' | 'css' | 'font' | 'media';
};

export type Manifest = {
  site: string;
  page: string;
  title: string;
  captured: string;
  fileCount: number;
  totalBytes: number;
  hashCheck: { match: number; checked: number };
  files: FileRec[];
};

// Where the offline mirror lives. The mirror server defaults to :5174 and
// serves the original URL paths, so this is just origin + path.
export const RUNNER_ORIGIN =
  (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_RUNNER_ORIGIN ??
  'http://127.0.0.1:5174';

export const PAGE_PATH = '/team/voidy';

export const fmtBytes = (n: number) => {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1024 / 1024).toFixed(2)} MB`;
};
