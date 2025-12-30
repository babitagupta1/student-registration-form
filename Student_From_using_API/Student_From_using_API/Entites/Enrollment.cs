using Student_From_using_API.Entites;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Student_From_using_API.Entities
{
    public class Enrollment : BaseEntites
    {
        [Required]
        [StringLength(100)]
        public string Faculty { get; set; } = null!;
        
        [Required]
        [StringLength(100)]
        public string Program { get; set; } = null!;
        
        [Required]
        [StringLength(50)]
        public string CourseLevel { get; set; } = null!;
        
        [Required]
        [StringLength(20)]
        public string AcademicYear { get; set; } = null!;
        
        [Required]
        [StringLength(20)]
        public string Semester { get; set; } = null!;
        
        [Required]
        [StringLength(20)]
        public string Section { get; set; } = null!;
        
        [Required]
        [StringLength(50)]
        public string RollNumber { get; set; } = null!;
        
        [Required]
        [StringLength(50)]
        public string RegistrationNumber { get; set; } = null!;
        
        [Required]
        public DateTime EnrollDate { get; set; }
        
        [Required]
        [StringLength(50)]
        public string AcademicStatus { get; set; } = null!;

        public Student? Student { get; set; }
        
        [ForeignKey("Student")]
        public int StudentId { get; set; }
    }
}
