import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// Mock helper to get the current admission data
export const getMyAdmission = query({
  args: { email: v.optional(v.string()) },
  handler: async (ctx, args) => {
    if (!args.email) return null;
    const email = args.email;
    return await ctx.db
      .query("admissions")
      .withIndex("by_email", (q) => q.eq("email", email))
      .first();
  },
});

export const submitBiodata = mutation({
  args: {
    full_name: v.optional(v.string()),
    email: v.string(),
    phone_number: v.optional(v.string()),
    gender: v.optional(v.string()),
    date_of_birth: v.optional(v.string()),
    place_of_birth: v.optional(v.string()),
    address: v.optional(v.string()),
    nationality: v.optional(v.string()),
    religion: v.optional(v.string()),
    high_school: v.optional(v.string()),
    graduation_year: v.optional(v.number()),
    major_in_high_school: v.optional(v.string()),
    gpa: v.optional(v.number()),
    faculty: v.optional(v.string()),
    study_program: v.optional(v.string()),
    residency_type: v.optional(v.string()),
    dorm_name: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db.query("admissions").withIndex("by_email", (q) => q.eq("email", args.email)).first();

    if (existing) {
      const newStatus = existing.registration_status === "Draft" ? "Submitted" : existing.registration_status;
      return await ctx.db.patch(existing._id, {
        ...args,
        registration_status: newStatus,
      });
    } else {
      return await ctx.db.insert("admissions", {
        ...args,
        registration_status: "Submitted",
      });
    }
  },
});

export const finalizeApplication = mutation({
  args: { email: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("admissions")
      .withIndex("by_email", (q) => q.eq("email", args.email))
      .first();

    if (!existing) throw new Error("Admission record not found. Mohon isi biodata terlebih dahulu.");

    // Check if documents are uploaded
    if (!existing.passport_photo || !existing.id_card || !existing.diploma) {
      throw new Error("Mohon lengkapi semua dokumen (Foto, KTP, Ijazah) sebelum mengirim pendaftaran.");
    }

    await ctx.db.patch(existing._id, {
      registration_status: "Pending Verification",
    });

    return { success: true };
  },
});

export const generateUploadUrl = mutation(async (ctx) => {
  return await ctx.storage.generateUploadUrl();
});

export const updateDocuments = mutation({
  args: {
    email: v.string(),
    field: v.union(v.literal("passport_photo"), v.literal("id_card"), v.literal("diploma")),
    storageId: v.string(),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("admissions")
      .withIndex("by_email", (q) => q.eq("email", args.email))
      .first();

    if (!existing) {
      // Create record if it doesn't exist (Upsert)
      await ctx.db.insert("admissions", {
        email: args.email,
        [args.field]: args.storageId,
        registration_status: "Draft",
      });
    } else {
      await ctx.db.patch(existing._id, {
        [args.field]: args.storageId,
      });
    }

    return { success: true };
  },
});

export const deleteAdmission = mutation({
  args: { email: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("admissions")
      .withIndex("by_email", (q) => q.eq("email", args.email))
      .first();

    if (existing) {
      await ctx.db.delete(existing._id);
      return { success: true };
    }
    return { success: false, message: "Record not found" };
  },
});
