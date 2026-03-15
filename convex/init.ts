import { mutation } from "./_generated/server";

// Sample helper script for initializing system logic
export const seedInitialData = mutation({
  args: {},
  handler: async (ctx) => {
    // 1. Cek apakah admin sudah ada, agar tidak double seed
    const existingAdmin = await ctx.db
      .query("users")
      .withIndex("by_username", (q) => q.eq("username", "admin_unklab"))
      .first();

    if (existingAdmin) return "Data sudah di-seed sebelumnya.";

    // 2. Insert User: Admin
    const adminId = await ctx.db.insert("users", {
      username: "admin_unklab",
      name: "Administrator Utama",
      email: "admin@unklab.ac.id",
      role: "Admin",
      passwordHash: "dummyhash123", // In real app: bcrypt hash
      isActive: true,
      lastLogin: Date.now(),
    });

    // 3. Insert User: Teacher (Dosen)
    const teacherUserId = await ctx.db.insert("users", {
      username: "11223344", // NIDN
      name: "Dr. Budi Santoso, M.Kom",
      email: "budi.santoso@unklab.ac.id",
      role: "Teacher",
      passwordHash: "supersekret",
      isActive: true,
    });

    // 4. Input Detail Tabel Teachers
    await ctx.db.insert("teachers", {
      userId: teacherUserId,
      nidn: "11223344",
      fullName: "Dr. Budi Santoso, M.Kom",
      educationHistory: "S3 Ilmu Komputer UI, S2 MTI UGM, S1 Teknik Informatika Unklab",
      employmentStatus: "Dosen Tetap",
      department: "Fakultas Ilmu Komputer (Filsafat & TI)",
    });

    // 5. Insert User: Student (Siswa)
    const studentUserId = await ctx.db.insert("users", {
      username: "10501234", // NIM
      name: "Andi Saputra",
      email: "andi.saputra@student.unklab.ac.id",
      role: "Student",
      passwordHash: "mahasiswau",
      isActive: true,
    });

    // 6. Input Detail Tabel Students
    await ctx.db.insert("students", {
      userId: studentUserId,
      nim: "10501234",
      fullName: "Andi Saputra",
      dateOfBirth: "2004-05-10",
      address: "Airmadidi Bawah, Minahasa Utara",
      phone: "08123456789",
      guardianName: "Jono Saputra",
      guardianPhone: "08129876543",
      status: "Active",
      enrollmentYear: 2023,
      major: "Sistem Informasi",
    });

    // 7. Input Detail Tabel Admissions (PMB)
    await ctx.db.insert("admissions", {
      full_name: "Michael Jonathan Smith",
      email: "michael.smith01@example.com",
      phone_number: "+62 812 3456 7891",
      gender: "Male",
      date_of_birth: "2005-03-15",
      place_of_birth: "Manado",
      address: "Jl. Sam Ratulangi No. 25, Manado",
      nationality: "Indonesian",
      religion: "Christian",
      high_school: "SMA Negeri 1 Manado",
      graduation_year: 2023,
      major_in_high_school: "Science",
      gpa: 3.78,  
      study_program: "Informatics",
      registration_status: "Pending Verification"
    });

    return "Berhasil inisialisasi Database Convex dengan entitas relasi Universitas Klabat!";
  },
});
