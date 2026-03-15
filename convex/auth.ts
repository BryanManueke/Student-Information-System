import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const register = mutation({
    args: {
        username: v.string(),
        password: v.string(),
        name: v.string(),
        email: v.string(),
        role: v.union(v.literal("Admin"), v.literal("Teacher"), v.literal("Student"), v.literal("ProgramHead")),
    },
    handler: async (ctx, args) => {
        // Check if user exists
        const existing = await ctx.db
            .query("users")
            .withIndex("by_username", (q) => q.eq("username", args.username))
            .first();

        if (existing) {
            throw new Error("Username already taken.");
        }

        // In a production app, hash the password. Used plain text for educational purposes mock
        const userId = await ctx.db.insert("users", {
            username: args.username,
            passwordHash: args.password,
            name: args.name,
            email: args.email,
            role: args.role,
            isActive: true,
            lastLogin: Date.now(),
        });

        return {
            _id: userId,
            username: args.username,
            role: args.role,
            name: args.name,
            email: args.email
        };
    },
});

export const login = mutation({
    args: {
        username: v.string(),
        password: v.string(),
    },
    handler: async (ctx, args) => {
        const user = await ctx.db
            .query("users")
            .withIndex("by_username", (q) => q.eq("username", args.username))
            .first();

        if (!user) {
            throw new Error("Invalid username or password.");
        }

        if (user.passwordHash !== args.password) {
            throw new Error("Invalid username or password.");
        }

        if (!user.isActive) {
            throw new Error("Account is deactivated.");
        }

        // Update lastLogin
        await ctx.db.patch(user._id, { lastLogin: Date.now() });

        return {
            _id: user._id,
            username: user.username,
            role: user.role,
            name: user.name,
            email: user.email,
        };
    },
});

export const resetPassword = mutation({
    args: {
        email: v.string(),
        newPassword: v.string(),
    },
    handler: async (ctx, args) => {
        const user = await ctx.db
            .query("users")
            .filter((q) => q.eq(q.field("email"), args.email))
            .first();

        if (!user) {
            throw new Error("User dengan email tersebut tidak ditemukan.");
        }

        await ctx.db.patch(user._id, {
            passwordHash: args.newPassword,
        });

        return { success: true };
    },
});

export const getCurrentUser = query({
    args: {
        userId: v.id("users"),
    },
    handler: async (ctx, args) => {
        return await ctx.db.get(args.userId);
    },
});
