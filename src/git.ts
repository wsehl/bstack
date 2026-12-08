import { join } from "node:path";

import { parseRawCommit, rewriteCommit } from "./commit";
import type { Commit } from "./model";
import type { ProcessRunner } from "./process-runner";

export type CommitRewrite = {
  commit: Commit;
  message: string;
};

export type BranchUpdate = {
  name: string;
  oid: string;
};

export type PushResult = {
  checked: number;
  updated: Array<string>;
};

export interface GitRepository {
  assertReady(): void;
  isClean(): boolean;
  currentBranch(): string | undefined;
  resolveRemote(requested?: string): string;
  fetchBase(remote: string, base: string): string;
  fetchRemoteBranch(remote: string, branch: string): string;
  checkout(ref: string): void;
  mergeBase(left: string, right: string): string;
  commitsSince(baseOid: string): Array<Commit>;
  rewriteCommits(rewrites: ReadonlyArray<CommitRewrite>): Array<string>;
  outdatedBranches(
    remote: string,
    branches: ReadonlyArray<BranchUpdate>,
  ): Array<string>;
  pushBranches(
    remote: string,
    branches: ReadonlyArray<BranchUpdate>,
  ): PushResult;
  statePath(): string;
}

export class GitCliRepository implements GitRepository {
  constructor(
    readonly cwd: string,
    private readonly runner: ProcessRunner,
  ) {}

  private git(
    args: ReadonlyArray<string>,
    options: { stdin?: string; allowFailure?: boolean } = {},
  ) {
    return this.runner.run(["git", ...args], { cwd: this.cwd, ...options });
  }

  assertReady() {
    this.git(["rev-parse", "--show-toplevel"]);
  }

  isClean() {
    const status = this.git(["status", "--porcelain"]).stdout;

    return status.trim() === "";
  }

  currentBranch() {
    const branch = this.git(["symbolic-ref", "--quiet", "--short", "HEAD"], {
      allowFailure: true,
    }).stdout.trim();

    return branch || undefined;
  }

  resolveRemote(requested?: string) {
    if (requested) {
      if (!this.remotes().includes(requested)) {
        throw new Error(`Git remote ${requested} does not exist`);
      }

      return requested;
    }

    const configured = this.configuredPushRemote();

    if (configured) {
      return configured;
    }

    const remotes = this.remotes();
    const [onlyRemote] = remotes;

    if (remotes.length === 1 && onlyRemote !== undefined) {
      return onlyRemote;
    }

    if (remotes.includes("origin")) {
      return "origin";
    }

    throw new Error(
      "Cannot choose a Git remote. Pass --remote or configure remote.pushDefault",
    );
  }

  fetchBase(remote: string, base: string) {
    const destination = `refs/remotes/${remote}/${base}`;

    this.git([
      "fetch",
      "--no-tags",
      remote,
      `refs/heads/${base}:${destination}`,
    ]);

    return destination;
  }

  fetchRemoteBranch(remote: string, branch: string) {
    const destination = `refs/remotes/${remote}/${branch}`;

    this.git([
      "fetch",
      "--no-tags",
      remote,
      `+refs/heads/${branch}:${destination}`,
    ]);

    return destination;
  }

  checkout(ref: string) {
    this.git(["checkout", "--detach", ref]);
  }

  mergeBase(left: string, right: string) {
    return this.git(["merge-base", left, right]).stdout.trim();
  }

  commitsSince(baseOid: string) {
    const oids = this.git([
      "rev-list",
      "--reverse",
      "--first-parent",
      `${baseOid}..HEAD`,
    ])
      .stdout.split("\n")
      .filter(Boolean);

    return oids.map((oid) =>
      parseRawCommit(oid, this.git(["cat-file", "commit", oid]).stdout),
    );
  }

  rewriteCommits(rewrites: ReadonlyArray<CommitRewrite>) {
    const first = rewrites[0];
    const last = rewrites.at(-1);

    if (first === undefined || last === undefined) {
      return [];
    }

    let parent = first.commit.parent;
    const rewrittenOids: Array<string> = [];

    for (const rewrite of rewrites) {
      const raw = rewriteCommit(rewrite.commit, parent, rewrite.message);

      const oid = this.git(["hash-object", "-t", "commit", "-w", "--stdin"], {
        stdin: raw,
      }).stdout.trim();

      rewrittenOids.push(oid);
      parent = oid;
    }

    // After the loop, parent is the last rewritten commit.
    this.git(["update-ref", "HEAD", parent, last.commit.oid]);

    return rewrittenOids;
  }

  outdatedBranches(remote: string, branches: ReadonlyArray<BranchUpdate>) {
    const existing = this.remoteBranchOids(
      remote,
      branches.map((branch) => branch.name),
    );

    return branches.flatMap((branch) =>
      existing.get(branch.name) === branch.oid ? [] : [branch.name],
    );
  }

  pushBranches(remote: string, branches: ReadonlyArray<BranchUpdate>) {
    const existing = this.remoteBranchOids(
      remote,
      branches.map((branch) => branch.name),
    );

    const updates = branches.filter(
      (branch) => existing.get(branch.name) !== branch.oid,
    );

    if (updates.length === 0) {
      return {
        checked: branches.length,
        updated: [],
      };
    }

    const leases: Array<string> = [];
    const refspecs: Array<string> = [];

    for (const branch of updates) {
      const expected = existing.get(branch.name) ?? "";
      leases.push(`--force-with-lease=refs/heads/${branch.name}:${expected}`);
      refspecs.push(`${branch.oid}:refs/heads/${branch.name}`);
    }

    this.git(["push", "--atomic", ...leases, remote, ...refspecs]);

    return {
      checked: branches.length,
      updated: updates.map((branch) => branch.name),
    };
  }

  // Store state in the common git directory so every worktree shares it.
  statePath() {
    const commonDir = this.git([
      "rev-parse",
      "--path-format=absolute",
      "--git-common-dir",
    ]).stdout.trim();

    return join(commonDir, "bstack", "state.json");
  }

  private remotes() {
    return this.git(["remote"]).stdout.split("\n").filter(Boolean);
  }

  private configuredPushRemote() {
    const result = this.git(["config", "--get", "remote.pushDefault"], {
      allowFailure: true,
    });

    return result.exitCode === 0
      ? result.stdout.trim() || undefined
      : undefined;
  }

  private remoteBranchOids(remote: string, branches: ReadonlyArray<string>) {
    if (branches.length === 0) {
      return new Map<string, string>();
    }

    const result = this.git([
      "ls-remote",
      "--heads",
      remote,
      ...branches.map((branch) => `refs/heads/${branch}`),
    ]);

    return new Map(
      result.stdout
        .split("\n")
        .filter(Boolean)
        .map((line) => {
          const [oid = "", ref = ""] = line.split(/\s+/, 2);

          return [ref.replace("refs/heads/", ""), oid] as const;
        }),
    );
  }
}
