import { describe, expect, it } from "vitest";
import { getSegmentAccess } from "./segmentAccess";

const access = (role: string, ...slugs: string[]) => getSegmentAccess(role, (slug) => slugs.includes(slug));

describe("getSegmentAccess", () => {
  it("gives owners everything", () => {
    expect(access("user")).toEqual({ canView: true, canAdd: true, canRemove: true, showBox: true });
  });

  it.each([
    [["view.segments"], { canView: true, canAdd: false, canRemove: false, showBox: false }],
    [["update.segments"], { canView: false, canAdd: false, canRemove: false, showBox: false }],
    [["delete.segments"], { canView: false, canAdd: false, canRemove: false, showBox: false }],
    [["view.segments", "update.segments"], { canView: true, canAdd: true, canRemove: false, showBox: true }],
    [["view.segments", "delete.segments"], { canView: true, canAdd: false, canRemove: true, showBox: true }],
    [["view.segments", "update.segments", "delete.segments"], { canView: true, canAdd: true, canRemove: true, showBox: true }],
    [[], { canView: false, canAdd: false, canRemove: false, showBox: false }],
  ])("matches the API for an agent with %j", (slugs, expected) => {
    expect(access("agent", ...slugs)).toEqual(expected);
  });
});
