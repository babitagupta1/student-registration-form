using Student_From_using_API.Entites;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Student_From_using_API.Entities
{
    public class EmergencyContact : BaseEntites
    {
        [Required]
        [StringLength(100)]
        public string ContactName { get; set; } = null!;
        
        [Required]
        [StringLength(50)]
        public string Relation { get; set; } = null!;
        
        [Required]
        [Phone]
        [StringLength(20)]
        public string ContactNumber { get; set; } = null!;

        public Student? Student { get; set; }
        
        [ForeignKey("Student")]
        public int StudentId { get; set; }
    }
}
