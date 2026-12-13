import { describe, expect, it } from "vitest";
import { getPhoneRequestState, PHONE_REQUEST_COOLDOWN_MS } from "./phoneRequest";

const now = Date.parse("2026-12-13T10:00:00Z");
const base = { isAgent: false, isMine: false, canReplyAll: false, now };

describe("getPhoneRequestState", () => {
  it("hides the button when the number is known or the line is not QR", () => {
    expect(getPhoneRequestState({ ...base, phoneRequest: { available: false } })).toEqual({ show: false, waiting: false });
    expect(getPhoneRequestState({ ...base, phoneRequest: undefined }).show).toBe(false);
  });

  it("shows it to the owner", () => {
    expect(getPhoneRequestState({ ...base, phoneRequest: { available: true, requested_at: null } })).toEqual({ show: true, waiting: false });
  });

  it("shows it to agents only on their own chats or with reply-to-all", () => {
    const phoneRequest = { available: true };
    expect(getPhoneRequestState({ ...base, isAgent: true, phoneRequest }).show).toBe(false);
    expect(getPhoneRequestState({ ...base, isAgent: true, isMine: true, phoneRequest }).show).toBe(true);
    expect(getPhoneRequestState({ ...base, isAgent: true, canReplyAll: true, phoneRequest }).show).toBe(true);
    expect(getPhoneRequestState({ ...base, isAgent: true, canReplyAll: true, isResolved: true, phoneRequest }).show).toBe(false);
  });

  it("waits 24 hours after a request", () => {
    const recent = new Date(now - 60_000).toISOString();
    const old = new Date(now - PHONE_REQUEST_COOLDOWN_MS - 1).toISOString();
    expect(getPhoneRequestState({ ...base, phoneRequest: { available: true, requested_at: recent } }).waiting).toBe(true);
    expect(getPhoneRequestState({ ...base, phoneRequest: { available: true, requested_at: old } }).waiting).toBe(false);
  });
});
