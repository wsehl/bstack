import { formatCommand } from "./process-runner";

export interface Reporter {
  progress(message: string): void;
}

export class ConsoleReporter implements Reporter {
  progress(message: string) {
    process.stderr.write(`[bstack] ${message}\n`);
  }

  command(command: ReadonlyArray<string>) {
    this.progress(`$ ${formatCommand(command)}`);
  }
}
