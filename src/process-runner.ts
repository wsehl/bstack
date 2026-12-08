import { spawnSync } from "node:child_process";
import type { SpawnSyncReturns } from "node:child_process";

export type ProcessOptions = {
  cwd: string;
  stdin?: string;
  env?: Record<string, string>;
  allowFailure?: boolean;
};

export type ProcessResult = {
  stdout: string;
  stderr: string;
  exitCode: number;
};

export class ProcessError extends Error {
  constructor(
    readonly command: ReadonlyArray<string>,
    readonly result: ProcessResult,
  ) {
    const detail = result.stderr.trim() || result.stdout.trim();
    super(
      `${formatCommand(command.map(abbreviateArgument))} failed with exit code ${result.exitCode}${detail ? `\n${detail}` : ""}`,
    );
  }
}

export interface ProcessRunner {
  run(command: ReadonlyArray<string>, options: ProcessOptions): ProcessResult;
}

export type ProcessLogger = (command: ReadonlyArray<string>) => void;

export class NodeProcessRunner implements ProcessRunner {
  constructor(private readonly logger?: ProcessLogger) {}

  run(command: ReadonlyArray<string>, options: ProcessOptions) {
    const [executable, ...args] = requireCommand(command);

    this.logger?.(command);

    const result = spawnSync(executable, args, {
      cwd: options.cwd,
      input: options.stdin,
      encoding: "utf8",
      env: mergeEnvironment(options.env),
    });

    const commandResult = normalizeResult(result);

    if (commandResult.exitCode !== 0 && !options.allowFailure) {
      throw new ProcessError(command, commandResult);
    }

    return commandResult;
  }
}

function requireCommand(
  command: ReadonlyArray<string>,
): [string, ...Array<string>] {
  const [executable, ...args] = command;

  if (!executable) {
    throw new Error("Cannot run an empty command");
  }

  return [executable, ...args];
}

function mergeEnvironment(
  environment: Record<string, string> | undefined,
): NodeJS.ProcessEnv {
  if (environment === undefined) {
    return process.env;
  }

  return { ...process.env, ...environment };
}

function normalizeResult(result: SpawnSyncReturns<string>): ProcessResult {
  const stderr = result.stderr ?? result.error?.message ?? "";

  return {
    stdout: result.stdout ?? "",
    stderr,
    exitCode: result.status ?? 1,
  };
}

export function formatCommand(command: ReadonlyArray<string>): string {
  return command.map(formatArgument).join(" ");
}

const maxArgumentLength = 60;

// Keep errors readable when an argument carries a whole PR body.
function abbreviateArgument(argument: string): string {
  const [firstLine = ""] = argument.split("\n", 1);

  if (firstLine === argument && argument.length <= maxArgumentLength) {
    return argument;
  }

  return `${firstLine.slice(0, maxArgumentLength)}…`;
}

function formatArgument(argument: string): string {
  if (/^[A-Za-z0-9_./:@%+=,-]+$/.test(argument)) {
    return argument;
  }

  return `'${argument.replaceAll("'", `'"'"'`)}'`;
}
