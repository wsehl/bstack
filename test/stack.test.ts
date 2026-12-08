import { describe, expect, test } from "vitest";

import type { PullRequest, StackChange, StoredStack } from "../src/model";
import { Stack } from "../src/stack";
import type { StackTransitionLookups } from "../src/stack";

describe("stack transition analysis", () => {
  test("rejects an empty stack", () => {
    expect(() => Stack.fromChanges([])).toThrow(
      "A stack must contain at least one change",
    );
  });

  test.each([
    {
      name: "starts a stack without previous state",
      previous: undefined,
      changes: changes("a", "b"),
      expected: { kind: "full" },
    },
    {
      name: "appends changes to a known native stack",
      previous: stack("a", "b"),
      changes: changes("a", "b", "c"),
      expected: {
        kind: "append",
        stackNumber: 7,
        branches: ["bstack/c"],
      },
    },
    {
      name: "skips an unchanged submitted stack",
      previous: stack("a", "b"),
      changes: changes("a", "b"),
      expected: { kind: "skip" },
    },
    {
      name: "rebuilds unchanged pull requests when the base changes",
      previous: stack("a", "b"),
      changes: changes("a", "b"),
      base: "release",
      expected: {
        kind: "rebuild",
        stackNumber: 7,
        action: "change-base",
      },
    },
    {
      name: "rebuilds when a change is inserted",
      previous: stack("a", "b"),
      changes: changes("x", "a", "b"),
      expected: { kind: "rebuild", stackNumber: 7, action: "insert" },
    },
    {
      name: "rebuilds when submitted changes are reordered",
      previous: stack("a", "b", "c"),
      changes: changes("c", "a", "b"),
      expected: { kind: "rebuild", stackNumber: 7, action: "reorder" },
    },
    {
      name: "removes a merged prefix without rebuilding",
      previous: stack("a", "b", "c"),
      changes: changes("b", "c"),
      states: { 1: "MERGED" },
      expected: { kind: "skip" },
    },
    {
      name: "rebuilds reordered survivors after removing a merged prefix",
      previous: stack("a", "b", "c"),
      changes: changes("c", "b"),
      states: { 1: "MERGED" },
      expected: { kind: "rebuild", stackNumber: 7, action: "reorder" },
    },
    {
      name: "appends after a merged prefix",
      previous: stack("a", "b"),
      changes: changes("b", "c"),
      states: { 1: "MERGED" },
      expected: {
        kind: "append",
        stackNumber: 7,
        branches: ["bstack/c"],
      },
    },
    {
      name: "collapses to one pull request",
      previous: stack("a", "b"),
      changes: changes("b"),
      states: { 1: "OPEN" },
      expected: { kind: "collapse", stackNumber: 7 },
    },
    {
      name: "rebuilds when a change is removed from the middle",
      previous: stack("a", "b", "c"),
      changes: changes("a", "c"),
      expected: { kind: "rebuild", stackNumber: 7, action: "remove" },
    },
    {
      name: "rebuilds when removal and insertion happen together",
      previous: stack("a", "b", "c"),
      changes: changes("a", "x", "c"),
      expected: { kind: "rebuild", stackNumber: 7, action: "update" },
    },
  ] as const)(
    "$name",
    ({
      previous,
      changes: localChanges,
      states = {},
      base = "main",
      expected,
    }) => {
      const transition = Stack.fromChanges(localChanges).transitionFrom(
        previous,
        {
          base,
          preserveHigherChanges: false,
          lookups: lookups(states),
        },
      );

      expect(transition).toMatchObject(expected);
      expect(transition.previous).toBe(previous);
    },
  );

  test("preserves higher changes when syncing a detached down-stack prefix", () => {
    const previous = stack("a", "b", "c");

    const transition = Stack.fromChanges(changes("b")).transitionFrom(
      previous,
      {
        base: "main",
        preserveHigherChanges: true,
        lookups: lookups({ 1: "MERGED" }),
      },
    );

    expect(transition).toMatchObject({ kind: "partial", previousOffset: 1 });
    expect(transition.previous).toBe(previous);
  });

  test("uses a discovered stack number when local state lacks one", () => {
    const previous = stackWithoutNumber("a", "b");

    const transition = Stack.fromChanges(changes("x", "a", "b")).transitionFrom(
      previous,
      {
        base: "main",
        preserveHigherChanges: false,
        lookups: lookups({}, 11),
      },
    );

    expect(transition).toMatchObject({
      kind: "rebuild",
      stackNumber: 11,
      action: "insert",
    });
    expect(transition.previous).toBe(previous);
  });

  test("rejects appending after a merge when local state lacks a stack number", () => {
    expect(() =>
      Stack.fromChanges(changes("b", "c")).transitionFrom(
        stackWithoutNumber("a", "b"),
        {
          base: "main",
          preserveHigherChanges: false,
          lookups: lookups({ 1: "MERGED" }, 11),
        },
      ),
    ).toThrow("Cannot append after a merge");
  });

  test("finds previous state by its stored index", () => {
    const unrelated = stack("x");
    const previous = stack("a", "b");

    const found = Stack.fromChanges(changes("b")).findPrevious({
      schemaVersion: 1,
      stacks: [unrelated, previous],
    });

    expect(found).toEqual({
      index: 1,
      stack: previous,
    });
  });
});

function changes(...ids: Array<string>): Array<StackChange> {
  return ids.map((id) => ({
    id,
    oid: `oid-${id}`,
    subject: `Change ${id}`,
    body: "",
    remoteBranch: `bstack/${id}`,
  }));
}

function stack(...ids: Array<string>): StoredStack {
  return {
    ...stackWithoutNumber(...ids),
    stackNumber: 7,
  };
}

function stackWithoutNumber(...ids: Array<string>): StoredStack {
  return {
    remote: "origin",
    base: "main",
    changes: ids.map((id, index) => ({
      id,
      remoteBranch: `bstack/${id}`,
      pullRequest: index + 1,
      url: `https://example.test/pull/${index + 1}`,
    })),
  };
}

function lookups(
  states: Record<number, PullRequest["state"]> = {},
  stackNumber: number | undefined = 7,
): StackTransitionLookups {
  return {
    pullRequestState(pullRequest) {
      return states[pullRequest] ?? "OPEN";
    },
    stackNumberForPullRequest() {
      return stackNumber;
    },
  };
}
