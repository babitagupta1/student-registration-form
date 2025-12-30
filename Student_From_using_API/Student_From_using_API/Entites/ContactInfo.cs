using Student_From_using_API.Entites;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Student_From_using_API.Entities
{
    public class ContactInfo : BaseEntites
    {
        [Required]
        [Phone]
        [StringLength(20)]
        public string PrimaryMobile { get; set; } = null!;
        
        [Phone]
        [StringLength(20)]
        public string? SecondaryMobile { get; set; }
        
        [Required]
        [EmailAddress]
        [StringLength(100)]
        public string Email { get; set; } = null!;
        
        [EmailAddress]
        [StringLength(100)]
        public string? AlternateEmail { get; set; }

        public Student? Student { get; set; }
        
        [ForeignKey("Student")]
        public int StudentId { get; set; }
    }
}
