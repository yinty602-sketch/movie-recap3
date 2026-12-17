export function buildTrimArgs(inputName: string, outputName: string, startSec: number, durationSec: number): string[] {
  return ['-ss', String(startSec), '-t', String(durationSec), '-i', inputName, '-c', 'copy', outputName];
}
