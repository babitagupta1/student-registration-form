using Student_From_using_API.Entites;
using Student_From_using_API.Enums;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Student_From_using_API.Entities
{
    public class Guardian : BaseEntites
    {
        [Required]
        [StringLength(100)]
        public string GuardianName { get; set; } = null!;
        
        [Required]
        [Phone]
        [StringLength(20)]
        public string GuardianMobile { get; set; } = null!;
        
        [Required]
        [StringLength(50)]
        public string GuardianRelation { get; set; } = null!;

        [Required]
        public GuardianType GuardianType { get; set; } 

        [StringLength(100)]
        public string? Occupation { get; set; }  

        public Student? Student { get; set; }

        [ForeignKey("Student")]
        public int StudentId { get; set; }
    }
}
