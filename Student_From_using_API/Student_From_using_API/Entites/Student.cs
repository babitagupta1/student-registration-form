using Student_From_using_API.Entites;
using Student_From_using_API.Enums;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace Student_From_using_API.Entities
{
    public class Student : BaseEntites
    {
        [Required]
        [StringLength(50)]
        public string FirstName { get; set; } = null!;
        
        [Required]
        [StringLength(50)]
        public string MiddleName { get; set; } = null!;
        
        [Required]
        [StringLength(50)]
        public string LastName { get; set; } = null!;
        
        [Required]
        [EmailAddress]
        [StringLength(100)]
        public string Email { get; set; } = null!;
        
        [Required]
        public Gender Gender { get; set; } = Gender.Male;

        // Navigation properties
        public PersonalDetails? PersonalDetails { get; set; }
        public ContactInfo? ContactInfo { get; set; }
        public List<Address>? Addresses { get; set; }
        public List<Guardian>? Guardians { get; set; }
        public EmergencyContact? EmergencyContact { get; set; }
        public Enrollment? Enrollment { get; set; }
        public List<Document>? Documents { get; set; }
        public Financial? Financial { get; set; }
        public Disability? Disability { get; set; }
        public EthnicityInfo? EthnicityInfo { get; set; }
        public Transportation? Transportation { get; set; }
        public List<Extracurricular>? Extracurriculars { get; set; }
        public List<Achievement>? Achievements { get; set; }
        public List<AcademicHistory>? AcademicHistories { get; set; }

        // Store only relative path in DB
        [StringLength(500)]
        public string? PhotoPath { get; set; }
    }
}
