import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock the db module
vi.mock("./db", () => ({
  insertContact: vi.fn().mockResolvedValue({
    id: 1,
    name: "Test User",
    email: "test@example.com",
    category: "ai-strategy",
    message: "I need AI consulting for my business.",
    organization: "Test Corp",
    createdAt: new Date(),
  }),
  getAllContacts: vi.fn().mockResolvedValue([]),
}));

// Mock the notification module
vi.mock("./_core/notification", () => ({
  notifyOwner: vi.fn().mockResolvedValue(true),
}));

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

describe("contact.submit", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("accepts a valid contact submission and returns success", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.submit({
      name: "Test User",
      email: "test@example.com",
      category: "ai-strategy",
      message: "I need AI consulting for my business.",
      organization: "Test Corp",
    });

    expect(result).toMatchObject({
      success: true,
      id: 1,
      message: expect.any(String),
    });
  });

  it("accepts a submission without organization", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.submit({
      name: "Music Fan",
      email: "fan@example.com",
      category: "music",
      message: "I want to book Moses for a live performance.",
    });

    expect(result.success).toBe(true);
    expect(result.id).toBe(1);
  });

  it("rejects submission with invalid email", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.contact.submit({
        name: "Test",
        email: "not-an-email",
        category: "education",
        message: "I want to learn about AI.",
      })
    ).rejects.toThrow();
  });

  it("rejects submission with empty name", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.contact.submit({
        name: "",
        email: "test@example.com",
        category: "music",
        message: "Hello, I'd like to connect.",
      })
    ).rejects.toThrow();
  });

  it("rejects submission with empty message", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.contact.submit({
        name: "Test",
        email: "test@example.com",
        category: "ai-strategy",
        message: "",
      })
    ).rejects.toThrow();
  });

  it("accepts all three category types", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    for (const category of ["music", "ai-strategy", "education"] as const) {
      const result = await caller.contact.submit({
        name: "Test",
        email: "test@example.com",
        category,
        message: "Testing category submission.",
      });
      expect(result.success).toBe(true);
    }
  });

  it("calls insertContact with correct data", async () => {
    const { insertContact } = await import("./db");
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await caller.contact.submit({
      name: "William",
      email: "william@test.com",
      category: "ai-strategy",
      message: "Enterprise AI implementation inquiry.",
      organization: "Fortune 500 Corp",
    });

    expect(insertContact).toHaveBeenCalledWith({
      name: "William",
      email: "william@test.com",
      category: "ai-strategy",
      message: "Enterprise AI implementation inquiry.",
      organization: "Fortune 500 Corp",
    });
  });

  it("calls notifyOwner on successful submission", async () => {
    const { notifyOwner } = await import("./_core/notification");
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await caller.contact.submit({
      name: "Notif Test",
      email: "notif@test.com",
      category: "education",
      message: "Testing notification flow.",
    });

    expect(notifyOwner).toHaveBeenCalledWith(
      expect.objectContaining({
        title: expect.stringContaining("Education Lab"),
        content: expect.stringContaining("Notif Test"),
      })
    );
  });
});
