import { describe, expect, it } from "vitest";
import { getContactHeading } from "./contactHeading";

describe("getContactHeading", () => {
  it("shows the number under the name", () => {
    expect(getContactHeading({ name: "Sara", phone_number: "99900000001" }, false)).toEqual({ title: "Sara", number: "99900000001" });
  });

  it("does not repeat the number when it is the title", () => {
    expect(getContactHeading({ name: "99900000001", phone_number: "99900000001" }, false)).toEqual({ title: "99900000001", number: null });
  });

  it("shows no number when WhatsApp hides it", () => {
    expect(getContactHeading({ name: "WA User (4003)", phone_number: null }, false)).toEqual({ title: "WA User (4003)", number: null });
    expect(getContactHeading(undefined, false)).toEqual({ title: "WhatsApp user", number: null });
  });

  it("never returns the number to an agent with Hide Phone", () => {
    expect(getContactHeading({ name: "Customer #12", phone_number: "99900000001" }, true)).toEqual({ title: "Customer #12", number: null });
    expect(getContactHeading({ phone_number: "99900000001" }, true)).toEqual({ title: "Customer", number: null });
  });
});
