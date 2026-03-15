import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // 1. Modul Manajemen Pengguna
  users: defineTable({
    username: v.string(), // NIM (Siswa) atau NIDN (Dosen)
    name: v.string(),
    email: v.string(),
    role: v.union(
      v.literal("Admin"),
      v.literal("Teacher"),
      v.literal("Student"),
      v.literal("ProgramHead")
    ),
    passwordHash: v.string(),
    isActive: v.boolean(),
    lastLogin: v.optional(v.number()),
  })
    .index("by_username", ["username"])
    .index("by_role", ["role"]),

  // 2. Modul Manajemen Data Siswa
  students: defineTable({
    userId: v.id("users"), // Relasi ke tabel users
    nim: v.string(),
    fullName: v.string(),
    dateOfBirth: v.string(),
    address: v.string(),
    phone: v.string(),
    guardianName: v.string(), // Data Wali
    guardianPhone: v.string(),
    status: v.union(
      v.literal("Active"),
      v.literal("Graduated"),
      v.literal("Transferred"),
      v.literal("Inactive")
    ),
    enrollmentYear: v.number(),
    major: v.string(), // Program Studi
    gender: v.optional(v.string()),
    residency_type: v.optional(v.string()),
    dorm_name: v.optional(v.string()),
  })
    .index("by_nim", ["nim"])
    .index("by_userId", ["userId"]),

  // 3. Modul Manajemen Dosen
  teachers: defineTable({
    userId: v.id("users"),
    nidn: v.string(),
    fullName: v.string(),
    educationHistory: v.string(),
    employmentStatus: v.string(),
    department: v.string(), // Fakultas/Jurusan
  })
    .index("by_nidn", ["nidn"])
    .index("by_userId", ["userId"]),

  // 4. Modul Keuangan (Tagihan)
  invoices: defineTable({
    studentId: v.id("students"),
    title: v.string(), // cth: "Tagihan SPP Semester Ganjil 2026"
    amount: v.number(),
    dueDate: v.number(), // Timestamp Unix
    status: v.union(v.literal("Unpaid"), v.literal("Paid"), v.literal("Partial")),
    type: v.union(v.literal("SPP"), v.literal("Activity"), v.literal("Other")),
  })
    .index("by_student", ["studentId"])
    .index("by_status", ["status"]),

  // 4. Modul Keuangan (Pembayaran)
  payments: defineTable({
    invoiceId: v.id("invoices"),
    studentId: v.id("students"),
    amountPaid: v.number(),
    paymentDate: v.number(), // Timestamp Transaksi
    method: v.string(), // cth: Bank Transfer, Virtual Account
  })
    .index("by_invoice", ["invoiceId"])
    .index("by_student", ["studentId"]),

  // 5. Modul Penerimaan Mahasiswa Baru (PMB / Admissions)
  admissions: defineTable({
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
    registration_status: v.union(
      v.literal("Draft"),
      v.literal("Submitted"),
      v.literal("Pending Verification"),
      v.literal("Accepted"),
      v.literal("Rejected")
    ),
    residency_type: v.optional(v.string()), // Asrama, Outsider Dekat, Outsider Jauh
    dorm_name: v.optional(v.string()), // Crystal, Guesthouse, etc.
    // Dokumen (Convex Storage IDs)
    passport_photo: v.optional(v.string()),
    id_card: v.optional(v.string()),
    diploma: v.optional(v.string()),
  })
    .index("by_email", ["email"])
    .index("by_status", ["registration_status"]),
});
