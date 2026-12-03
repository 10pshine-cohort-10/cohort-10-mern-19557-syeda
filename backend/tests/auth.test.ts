import { expect } from "chai";
import { after, afterEach, before, beforeEach, describe, it } from "mocha";
import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import app from "../src/app";
import User from "../src/models/user.model";
import bcrypt from "bcryptjs";

describe("Authentication API", function () {
  this.timeout(30000);

  let mongoServer: MongoMemoryServer;

  before(async () => {
    process.env.JWT_SECRET = "test-secret-key-for-authentication";
    process.env.JWT_EXPIRES_IN = "1d";

    mongoServer = await MongoMemoryServer.create();

    await mongoose.connect(mongoServer.getUri());
  });

  after(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  afterEach(async () => {
    await User.deleteMany({});
  });

  describe("POST /api/auth/register", () => {
    it("should register a user successfully", async () => {
      const response = await request(app)
        .post("/api/auth/register")
        .send({
          name: "Test User",
          email: "test@example.com",
          password: "Password123",
        });

      expect(response.status).to.equal(201);
      expect(response.body.success).to.equal(true);
      expect(response.body.data.user.email).to.equal("test@example.com");
      expect(response.body.data.user).not.to.have.property("password");
    });

    it("should reject duplicate email addresses", async () => {
      const user = {
        name: "Test User",
        email: "test@example.com",
        password: "Password123",
      };

      await request(app).post("/api/auth/register").send(user);

      const response = await request(app)
        .post("/api/auth/register")
        .send(user);

      expect(response.status).to.equal(409);
    });

    it("should reject invalid email addresses", async () => {
      const response = await request(app)
        .post("/api/auth/register")
        .send({
          name: "Test User",
          email: "invalid-email",
          password: "Password123",
        });

      expect(response.status).to.equal(400);
    });

    it("should reject passwords shorter than eight characters", async () => {
      const response = await request(app)
        .post("/api/auth/register")
        .send({
          name: "Test User",
          email: "test@example.com",
          password: "123",
        });

      expect(response.status).to.equal(400);
    });

    it("should store a hashed password instead of plain text", async () => {
      await request(app)
        .post("/api/auth/register")
        .send({
          name: "Test User",
          email: "test@example.com",
          password: "Password123",
        });

      const user = await User.findOne({
        email: "test@example.com",
      }).select("+password");

      expect(user).to.not.equal(null);

      const passwordMatches = await bcrypt.compare(
        "Password123",
        user!.password
      );

      expect(passwordMatches).to.equal(true);
      expect(user!.password).not.to.equal("Password123");
    });
  });

  describe("POST /api/auth/login", () => {
    beforeEach(async () => {
      await request(app)
        .post("/api/auth/register")
        .send({
          name: "Test User",
          email: "test@example.com",
          password: "Password123",
        });
    });

    it("should login with valid credentials", async () => {
      const response = await request(app)
        .post("/api/auth/login")
        .send({
          email: "test@example.com",
          password: "Password123",
        });

      expect(response.status).to.equal(200);
      expect(response.body.success).to.equal(true);
      expect(response.body.data).to.have.property("token");
      expect(response.body.data.user.email).to.equal("test@example.com");
    });

    it("should reject an incorrect password", async () => {
      const response = await request(app)
        .post("/api/auth/login")
        .send({
          email: "test@example.com",
          password: "WrongPassword123",
        });

      expect(response.status).to.equal(401);
    });

    it("should reject an unknown email address", async () => {
      const response = await request(app)
        .post("/api/auth/login")
        .send({
          email: "unknown@example.com",
          password: "Password123",
        });

      expect(response.status).to.equal(401);
    });
  });

  describe("GET /api/auth/me", () => {
    it("should reject requests without a token", async () => {
      const response = await request(app).get("/api/auth/me");

      expect(response.status).to.equal(401);
    });

    it("should return the authenticated user", async () => {
      await request(app)
        .post("/api/auth/register")
        .send({
          name: "Test User",
          email: "test@example.com",
          password: "Password123",
        });

      const loginResponse = await request(app)
        .post("/api/auth/login")
        .send({
          email: "test@example.com",
          password: "Password123",
        });

      const token = loginResponse.body.data.token;

      const response = await request(app)
        .get("/api/auth/me")
        .set("Authorization", `Bearer ${token}`);

      expect(response.status).to.equal(200);
      expect(response.body.data.user.email).to.equal("test@example.com");
      expect(response.body.data.user).not.to.have.property("password");
    });

    it("should reject an invalid token", async () => {
      const response = await request(app)
        .get("/api/auth/me")
        .set("Authorization", "Bearer invalid-token");

      expect(response.status).to.equal(401);
    });
  });
});