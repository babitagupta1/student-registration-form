using Student_From_using_API.Entites;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Student_From_using_API.Entities
{
    public class AcademicHistory : BaseEntites
    {
        [Required]
        [StringLength(100)]
        public string Qualification { get; set; } = null!;
        
        [Required]
        [StringLength(100)]
        public string BoardUniversity { get; set; } = null!;
        
        [Required]
        [StringLength(200)]
        public string InstitutionName { get; set; } = null!;
        
        [Required]
        [StringLength(10)]
        public string PassedYear { get; set; } = null!;
        
        [Required]
        [StringLength(20)]
        public string DivisionGPA { get; set; } = null!;
        
        [StringLength(500)]
        public string? MarksheetPath { get; set; }

        public Student? Student { get; set; }

        [ForeignKey("Student")]
        public int StudentId { get; set; }
    }
}
