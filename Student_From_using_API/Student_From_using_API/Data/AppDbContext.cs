using Microsoft.EntityFrameworkCore;
using Student_From_using_API.Entities;


namespace Student_From_using_API.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        // --- DbSet Declarations (Total 16 Entities) ---
        public DbSet<Student> Students { get; set; }
        public DbSet<PersonalDetails> PersonalDetails { get; set; } // Note: Using PersonalDetails
        public DbSet<CitizenshipInfo> CitizenshipInfos { get; set; }
        public DbSet<ContactInfo> ContactInfos { get; set; }
        public DbSet<Address> Addresses { get; set; }
        public DbSet<Guardian> Guardians { get; set; } // Note: Using Guardian
        public DbSet<EmergencyContact> EmergencyContacts { get; set; }
        public DbSet<Enrollment> Enrollments { get; set; }
        public DbSet<Document> Documents { get; set; }
        public DbSet<Financial> Financials { get; set; }
        public DbSet<Scholarship> Scholarships { get; set; }
        public DbSet<Disability> Disabilities { get; set; }
        public DbSet<EthnicityInfo> EthnicityInfos { get; set; }
        public DbSet<Transportation> Transportations { get; set; }
        public DbSet<Extracurricular> Extracurriculars { get; set; }
        public DbSet<Achievement> Achievements { get; set; }
        public DbSet<AcademicHistory> AcademicHistories { get; set; }


        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            // --- 1. One-to-One Relationships (Student to Related Entity) ---

            // Student <-> PersonalDetails
            modelBuilder.Entity<Student>()
                .HasOne(s => s.PersonalDetails)
                .WithOne(p => p.Student)
                .HasForeignKey<PersonalDetails>(p => p.StudentId);

            // PersonalDetails <-> CitizenshipInfo (Nested 1-to-1)
            modelBuilder.Entity<PersonalDetails>()
                .HasOne(p => p.CitizenshipInfo)
                .WithOne(c => c.PersonalDetails)
                .HasForeignKey<CitizenshipInfo>(c => c.PersonalId);

            // Student <-> ContactInfo
            modelBuilder.Entity<Student>()
                .HasOne(s => s.ContactInfo)
                .WithOne(c => c.Student)
                .HasForeignKey<ContactInfo>(c => c.StudentId);

            // Student <-> EmergencyContact
            modelBuilder.Entity<Student>()
                .HasOne(s => s.EmergencyContact)
                .WithOne(e => e.Student)
                .HasForeignKey<EmergencyContact>(e => e.StudentId);

            // Student <-> Enrollment
            modelBuilder.Entity<Student>()
                .HasOne(s => s.Enrollment)
                .WithOne(e => e.Student)
                .HasForeignKey<Enrollment>(e => e.StudentId);

            // Student <-> Financial
            modelBuilder.Entity<Student>()
                .HasOne(s => s.Financial)
                .WithOne(f => f.Student)
                .HasForeignKey<Financial>(f => f.StudentId);

            // Financial <-> Scholarship (Nested 1-to-1)
            modelBuilder.Entity<Financial>()
                .HasOne(f => f.Scholarship)
                .WithOne(s => s.Financial)
                .HasForeignKey<Scholarship>(s => s.FinancialId);

            // Student <-> Disability
            modelBuilder.Entity<Student>()
                .HasOne(s => s.Disability)
                .WithOne(d => d.Student)
                .HasForeignKey<Disability>(d => d.StudentId);

            // Student <-> EthnicityInfo
            modelBuilder.Entity<Student>()
                .HasOne(s => s.EthnicityInfo)
                .WithOne(e => e.Student)
                .HasForeignKey<EthnicityInfo>(e => e.StudentId);

            // Student <-> Transportation
            modelBuilder.Entity<Student>()
                .HasOne(s => s.Transportation)
                .WithOne(t => t.Student)
                .HasForeignKey<Transportation>(t => t.StudentId);


            // --- 2. One-to-Many Relationships (Student to List of Related Entities) ---

            // Student -> Guardians (New/Updated List)
            modelBuilder.Entity<Student>()
                .HasMany(s => s.Guardians)
                .WithOne(g => g.Student)
                .HasForeignKey(g => g.StudentId);

            modelBuilder.Entity<Student>()
    .Property(s => s.Gender)
    .HasConversion<string>();


            // Student -> Addresses
            modelBuilder.Entity<Student>()
                .HasMany(s => s.Addresses)
                .WithOne(a => a.Student)
                .HasForeignKey(a => a.StudentId);

            // Student -> Documents
            modelBuilder.Entity<Student>()
                .HasMany(s => s.Documents)
                .WithOne(d => d.Student)
                .HasForeignKey(d => d.StudentId);

            // Student -> Achievements
            modelBuilder.Entity<Student>()
                .HasMany(s => s.Achievements)
                .WithOne(a => a.Student)
                .HasForeignKey(a => a.StudentId);

            // Student -> Extracurriculars
            modelBuilder.Entity<Student>()
                .HasMany(s => s.Extracurriculars)
                .WithOne(e => e.Student)
                .HasForeignKey(e => e.StudentId);

            // Student -> AcademicHistories
            modelBuilder.Entity<Student>()
                .HasMany(s => s.AcademicHistories)
                .WithOne(a => a.Student)
                .HasForeignKey(a => a.StudentId);

            // --- 3. Property Configuration / Value Conversion ---

            // Scholarship Amount data type
            modelBuilder.Entity<Scholarship>()
                .Property(s => s.Amount)
                .HasColumnType("decimal(18,2)");

            // AddressType Enum to string
            modelBuilder.Entity<Address>()
                .Property(a => a.AddressType)
                .HasConversion<string>();
        }
    }
}