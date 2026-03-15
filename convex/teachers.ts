import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const getStats = query({
    handler: async (ctx) => {
        const students = await ctx.db.query("students").collect();
        const allAdmissions = await ctx.db.query("admissions").collect();

        return {
            totalStudents: students.length,
            pendingAdmissions: allAdmissions.filter(a => a.registration_status === "Pending Verification").length,
            totalAdmissions: allAdmissions.length,
            acceptedAdmissions: allAdmissions.filter(a => a.registration_status === "Accepted").length,
            draftAdmissions: allAdmissions.filter(a => a.registration_status === "Draft" || a.registration_status === "Submitted").length,
        };
    },
});

export const listAllAdmissions = query({
    handler: async (ctx) => {
        const admissions = await ctx.db.query("admissions").collect();

        // Enrich with file URLs
        return await Promise.all(admissions.map(async (a) => {
            return {
                ...a,
                passport_photo_url: a.passport_photo ? await ctx.storage.getUrl(a.passport_photo) : null,
                id_card_url: a.id_card ? await ctx.storage.getUrl(a.id_card) : null,
                diploma_url: a.diploma ? await ctx.storage.getUrl(a.diploma) : null,
            };
        }));
    },
});

export const listStudents = query({
    handler: async (ctx) => {
        return await ctx.db.query("students").collect();
    },
});

export const listPendingAdmissions = query({
    handler: async (ctx) => {
        const admissions = await ctx.db
            .query("admissions")
            .withIndex("by_status", (q) => q.eq("registration_status", "Pending Verification"))
            .collect();

        // Enrich with file URLs
        return await Promise.all(admissions.map(async (a) => {
            return {
                ...a,
                passport_photo_url: a.passport_photo ? await ctx.storage.getUrl(a.passport_photo) : null,
                id_card_url: a.id_card ? await ctx.storage.getUrl(a.id_card) : null,
                diploma_url: a.diploma ? await ctx.storage.getUrl(a.diploma) : null,
            };
        }));
    },
});

export const updateAdmissionStatus = mutation({
    args: {
        id: v.id("admissions"),
        status: v.union(v.literal("Accepted"), v.literal("Rejected"), v.literal("Pending Verification")),
    },
    handler: async (ctx, args) => {
        const admission = await ctx.db.get(args.id);
        if (!admission) throw new Error("Admission not found");

        await ctx.db.patch(args.id, {
            registration_status: args.status,
        });

        if (args.status === "Accepted") {
            // Check if student already exists for this email
            const existingUser = await ctx.db
                .query("users")
                .withIndex("by_username", (q) => q.eq("username", admission.email))
                .first();

            let userId = existingUser?._id;

            if (!existingUser) {
                // Create a user record for the student
                userId = await ctx.db.insert("users", {
                    username: admission.email,
                    name: admission.full_name || "Mahasiswa Baru",
                    email: admission.email,
                    role: "Student",
                    passwordHash: "hashed_password", // Placeholder
                    isActive: true,
                });
            }

            const existingStudent = await ctx.db
                .query("students")
                .withIndex("by_userId", (q) => q.eq("userId", userId!))
                .first();

            if (!existingStudent) {
                // Generate a simple NIM (e.g., 1050 + random)
                const nim = "1050" + Math.floor(Math.random() * 90000 + 10000);

                await ctx.db.insert("students", {
                    userId: userId!,
                    nim: nim,
                    fullName: admission.full_name || "Mahasiswa Baru",
                    dateOfBirth: admission.date_of_birth || "2000-01-01",
                    address: admission.address || "Alamat belum diatur",
                    phone: admission.phone_number || "-",
                    guardianName: "-",
                    guardianPhone: "-",
                    status: "Active",
                    enrollmentYear: 2026,
                    major: admission.study_program || "Umum",
                    gender: admission.gender,
                    residency_type: admission.residency_type,
                    dorm_name: admission.dorm_name,
                });
            }
        }
        return { success: true };
    },
});

export const confirmStudentPayment = mutation({
    args: {
        email: v.string(),
    },
    handler: async (ctx, args) => {
        const admission = await ctx.db
            .query("admissions")
            .withIndex("by_email", (q) => q.eq("email", args.email))
            .first();

        if (!admission) throw new Error("Data pendaftaran tidak ditemukan");

        // Find the student linked to this admission
        const user = await ctx.db
            .query("users")
            .withIndex("by_username", (q) => q.eq("username", args.email))
            .first();

        if (!user) throw new Error("User record not found. Approval might be pending.");

        const student = await ctx.db
            .query("students")
            .withIndex("by_userId", (q) => q.eq("userId", user._id))
            .first();

        if (!student) throw new Error("Student profile not found. Approval might be pending.");

        // Check for existing invoice
        const existingInvoice = await ctx.db
            .query("invoices")
            .withIndex("by_student", (q) => q.eq("studentId", student._id))
            .first();

        if (existingInvoice) {
            await ctx.db.patch(existingInvoice._id, { status: "Paid" });
        } else {
            // Create a new invoice marked as paid
            await ctx.db.insert("invoices", {
                studentId: student._id,
                title: "Tagihan Registrasi Awal Semester",
                amount: 15000000, // Placeholder amount
                dueDate: Date.now() + 86400000 * 7,
                status: "Paid",
                type: "SPP"
            });
        }

        return { success: true };
    },
});
