
import { expect } from "chai";
import { after, afterEach, before, beforeEach, describe, it } from "mocha";
import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import app from "../src/app";
import User from "../src/models/user.model";
import Note from "../src/models/note.model";

interface LoginResponse {
    data: {
        token: string;
    };
}

describe("Notes API", function () {
    this.timeout(30000);

    let mongoServer: MongoMemoryServer;
    let token: string;

    const richTextContent = {
        type: "doc",
        content: [
            {
                type: "paragraph",
                content: [
                    {
                        type: "text",
                        text: "This is my first rich-text note",
                        marks: [{ type: "bold" }],
                    },
                ],
            },
        ],
    };

    const registerAndLogin = async (email: string): Promise<string> => {
        await request(app)
            .post("/api/auth/register")
            .send({
                name: "Test User",
                email,
                password: "Password123",
            });

        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email,
                password: "Password123",
            });
        if (typeof response.body.data.token !== "string") {
            throw new Error("Token is not a string");
        }

        return response.body.data.token;
    };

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

    beforeEach(async () => {
        token = await registerAndLogin("test@example.com");
    });

    afterEach(async () => {
        await Note.deleteMany({});
        await User.deleteMany({});
    });

    describe("POST /api/notes", () => {
        it("should create a note successfully", async () => {
            const response = await request(app)
                .post("/api/notes")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    title: "My First Note",
                    content: richTextContent,
                });

            expect(response.status).to.equal(201);
            expect(response.body.success).to.equal(true);
            expect(response.body.data.title).to.equal("My First Note");
            expect(response.body.data.content).to.deep.equal(richTextContent);
        });

        it("should reject requests without authentication", async () => {
            const response = await request(app)
                .post("/api/notes")
                .send({
                    title: "My Note",
                    content: richTextContent,
                });

            expect(response.status).to.equal(401);
        });

        it("should reject a note without a title", async () => {
            const response = await request(app)
                .post("/api/notes")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    content: richTextContent,
                });

            expect(response.status).to.equal(400);
        });
        it("should preserve empty content objects", async () => {
            const response = await request(app)
                .post("/api/notes")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    title: "Empty Content Note",
                    content: {},
                });

            expect(response.status).to.equal(201);
            expect(response.body.data.content).to.deep.equal({});

            const savedNote = await Note.findById(response.body.data._id);

            expect(savedNote).to.not.equal(null);
            expect(savedNote!.content).to.deep.equal({});
        });

        it("should reject a note with an empty title", async () => {
            const response = await request(app)
                .post("/api/notes")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    title: "   ",
                    content: richTextContent,
                });

            expect(response.status).to.equal(400);
        });


        it("should create a note with a category", async () => {
            const response = await request(app)
                .post("/api/notes")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    title: "Work Note",
                    content: richTextContent,
                    category: "Work",
                });

            expect(response.status).to.equal(201);
            expect(response.body.data.category).to.equal("Work");
        });

        it("should use Personal as the default category", async () => {
            const response = await request(app)
                .post("/api/notes")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    title: "My Note",
                    content: richTextContent,
                });

            expect(response.status).to.equal(201);
            expect(response.body.data.category).to.equal("Personal");
        });

        it("should reject an invalid category", async () => {
            const response = await request(app)
                .post("/api/notes")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    title: "Invalid Category Note",
                    content: richTextContent,
                    category: "Travel",
                });

            expect(response.status).to.equal(400);
        });

    });

    describe("GET /api/notes", () => {
        it("should return all notes belonging to the logged-in user", async () => {
            await request(app)
                .post("/api/notes")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    title: "First Note",
                    content: richTextContent,
                });

            const response = await request(app)
                .get("/api/notes")
                .set("Authorization", `Bearer ${token}`);

            expect(response.status).to.equal(200);
            expect(response.body.success).to.equal(true);
            expect(response.body.count).to.equal(1);
            expect(response.body.data[0].title).to.equal("First Note");
        });

        it("should not return another user's notes", async () => {
            await request(app)
                .post("/api/notes")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    title: "Private Note",
                    content: richTextContent,
                });

            const otherToken = await registerAndLogin("other@example.com");

            const response = await request(app)
                .get("/api/notes")
                .set("Authorization", `Bearer ${otherToken}`);

            expect(response.status).to.equal(200);
            expect(response.body.count).to.equal(0);
            expect(response.body.data).to.be.an("array").that.is.empty;
        });
    });

    describe("GET /api/notes/:id", () => {
        it("should return a note by ID", async () => {
            const createResponse = await request(app)
                .post("/api/notes")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    title: "Single Note",
                    content: richTextContent,
                });

            const noteId = createResponse.body.data._id;

            const response = await request(app)
                .get(`/api/notes/${noteId}`)
                .set("Authorization", `Bearer ${token}`);

            expect(response.status).to.equal(200);
            expect(response.body.data.title).to.equal("Single Note");
        });

        it("should reject an invalid note ID", async () => {
            const response = await request(app)
                .get("/api/notes/invalid-id")
                .set("Authorization", `Bearer ${token}`);

            expect(response.status).to.equal(400);
        });

        it("should not allow users to access another user's note", async () => {
            const createResponse = await request(app)
                .post("/api/notes")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    title: "Private Note",
                    content: richTextContent,
                });

            const noteId = createResponse.body.data._id;
            const otherToken = await registerAndLogin("other@example.com");

            const response = await request(app)
                .get(`/api/notes/${noteId}`)
                .set("Authorization", `Bearer ${otherToken}`);

            expect(response.status).to.equal(404);
        });
    });

    describe("PUT /api/notes/:id", () => {
        it("should update a note successfully", async () => {
            const createResponse = await request(app)
                .post("/api/notes")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    title: "Original Title",
                    content: richTextContent,
                });

            const noteId = createResponse.body.data._id;

            const response = await request(app)
                .put(`/api/notes/${noteId}`)
                .set("Authorization", `Bearer ${token}`)
                .send({
                    title: "Updated Title",
                });

            expect(response.status).to.equal(200);
            expect(response.body.data.title).to.equal("Updated Title");
        });

        it("should reject an empty update request", async () => {
            const createResponse = await request(app)
                .post("/api/notes")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    title: "Original Title",
                    content: richTextContent,
                });

            const noteId = createResponse.body.data._id;

            const response = await request(app)
                .put(`/api/notes/${noteId}`)
                .set("Authorization", `Bearer ${token}`)
                .send({});

            expect(response.status).to.equal(400);
        });


        it("should update only the category", async () => {
            const createResponse = await request(app)
                .post("/api/notes")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    title: "Original Note",
                    content: richTextContent,
                });

            const noteId = createResponse.body.data._id;

            const response = await request(app)
                .put(`/api/notes/${noteId}`)
                .set("Authorization", `Bearer ${token}`)
                .send({
                    category: "Learning",
                });

            expect(response.status).to.equal(200);
            expect(response.body.data.category).to.equal("Learning");
        });

        it("should reject an invalid category during update", async () => {
            const createResponse = await request(app)
                .post("/api/notes")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    title: "Original Note",
                    content: richTextContent,
                });

            const noteId = createResponse.body.data._id;

            const response = await request(app)
                .put(`/api/notes/${noteId}`)
                .set("Authorization", `Bearer ${token}`)
                .send({
                    category: "Travel",
                });

            expect(response.status).to.equal(400);
        });

    });

    describe("DELETE /api/notes/:id", () => {
        it("should delete a note successfully", async () => {
            const createResponse = await request(app)
                .post("/api/notes")
                .set("Authorization", `Bearer ${token}`)
                .send({
                    title: "Note to Delete",
                    content: richTextContent,
                });

            const noteId = createResponse.body.data._id;

            const response = await request(app)
                .delete(`/api/notes/${noteId}`)
                .set("Authorization", `Bearer ${token}`);

            expect(response.status).to.equal(200);
            expect(response.body.success).to.equal(true);

            const deletedNote = await Note.findById(noteId);
            expect(deletedNote).to.equal(null);
        });
    });
});

