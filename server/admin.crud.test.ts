import { describe, it, expect, beforeAll } from "vitest";
import { appRouter } from "./routers";
import type { Context } from "./_core/context";

// Mock context for admin user
const createMockAdminContext = (): Context => ({
  user: {
    id: 1,
    openId: "test-admin",
    name: "Test Admin",
    email: "admin@test.com",
    role: "admin",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
    loginMethod: "test",
  },
  req: {} as any,
  res: {} as any,
});

// Mock context for regular user (should be denied)
const createMockUserContext = (): Context => ({
  user: {
    id: 2,
    openId: "test-user",
    name: "Test User",
    email: "user@test.com",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
    loginMethod: "test",
  },
  req: {} as any,
  res: {} as any,
});

describe("Admin CRUD API Tests", () => {
  let caller: ReturnType<typeof appRouter.createCaller>;

  beforeAll(() => {
    caller = appRouter.createCaller(createMockAdminContext());
  });

  describe("News CRUD", () => {
    it("should create, update, and delete a news article", async () => {
      // Create
      const createResult = await caller.admin.news.create({
        title: "Test News Article",
        slug: "test-news-article-" + Date.now(),
        category: "Test",
        content: "This is a test news article",
        published: "draft",
      });

      expect(createResult).toBeDefined();
      expect(createResult.insertId).toBeGreaterThan(0);
      const newsId = createResult.insertId;

      // Update
      const updateResult = await caller.admin.news.update({
        id: newsId,
        title: "Updated Test News",
      });

      expect(updateResult.success).toBe(true);

      // Delete
      const deleteResult = await caller.admin.news.delete({
        id: newsId,
      });

      expect(deleteResult.success).toBe(true);
    });

    it("should get all news", async () => {
      const result = await caller.admin.news.getAll();
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe("Events CRUD", () => {
    it("should create, update, and delete an event", async () => {
      // Create
      const createResult = await caller.admin.events.create({
        title: "Test Event",
        slug: "test-event-" + Date.now(),
        startDate: new Date("2025-12-25"),
        published: "draft",
      });

      expect(createResult).toBeDefined();
      expect(createResult.insertId).toBeGreaterThan(0);
      const eventId = createResult.insertId;

      // Update
      const updateResult = await caller.admin.events.update({
        id: eventId,
        title: "Updated Test Event",
      });

      expect(updateResult.success).toBe(true);

      // Delete
      const deleteResult = await caller.admin.events.delete({
        id: eventId,
      });

      expect(deleteResult.success).toBe(true);
    });

    it("should get all events", async () => {
      const result = await caller.admin.events.getAll();
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe("Establishments CRUD", () => {
    it("should create, update, and delete an establishment", async () => {
      // Create
      const createResult = await caller.admin.establishments.create({
        name: "Test Faculty",
        slug: "test-faculty-" + Date.now(),
        type: "faculty",
        published: "draft",
      });

      expect(createResult).toBeDefined();
      expect(createResult.insertId).toBeGreaterThan(0);
      const establishmentId = createResult.insertId;

      // Update
      const updateResult = await caller.admin.establishments.update({
        id: establishmentId,
        name: "Updated Test Faculty",
      });

      expect(updateResult.success).toBe(true);

      // Delete
      const deleteResult = await caller.admin.establishments.delete({
        id: establishmentId,
      });

      expect(deleteResult.success).toBe(true);
    });

    it("should get all establishments", async () => {
      const result = await caller.admin.establishments.getAll();
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe("Formations CRUD", () => {
    it("should create, update, and delete a formation", async () => {
      // Create
      const createResult = await caller.admin.formations.create({
        title: "Test Formation",
        slug: "test-formation-" + Date.now(),
        degree: "Licence",
        published: "draft",
      });

      expect(createResult).toBeDefined();
      expect(createResult.insertId).toBeGreaterThan(0);
      const formationId = createResult.insertId;

      // Update
      const updateResult = await caller.admin.formations.update({
        id: formationId,
        title: "Updated Test Formation",
      });

      expect(updateResult.success).toBe(true);

      // Delete
      const deleteResult = await caller.admin.formations.delete({
        id: formationId,
      });

      expect(deleteResult.success).toBe(true);
    });

    it("should get all formations", async () => {
      const result = await caller.admin.formations.getAll();
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe("Authorization Tests", () => {
    it("should deny non-admin users access to admin endpoints", async () => {
      const userCaller = appRouter.createCaller(createMockUserContext());

      await expect(
        userCaller.admin.news.create({
          title: "Unauthorized News",
          slug: "unauthorized",
          category: "Test",
          content: "Should fail",
          published: "draft",
        })
      ).rejects.toThrow();
    });
  });
});
