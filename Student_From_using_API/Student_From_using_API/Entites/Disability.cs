using Student_From_using_API.Entites;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Student_From_using_API.Entities
{
    public class Disability : BaseEntites
    {
        [Required]
        [StringLength(50)]
        public string Status { get; set; } = "None";
        
        [StringLength(100)]
        public string? Type { get; set; }
        
        [Range(0, 100)]
        public int? Percentage { get; set; }

        public Student? Student { get; set; }

        [ForeignKey("Student")]
        public int StudentId { get; set; }
    }
}
