using Student_From_using_API.Entites;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Student_From_using_API.Entities
{
    public class Document : BaseEntites
    {
        [Required]
        [StringLength(100)]
        public string Type { get; set; } = null!;
        
        [StringLength(500)]
        public string? FilePath { get; set; }

        public Student? Student { get; set; }

        [ForeignKey("Student")]
        public int StudentId { get; set; }
    }
}
