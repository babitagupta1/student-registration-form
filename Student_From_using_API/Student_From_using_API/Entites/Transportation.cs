using Student_From_using_API.Entites;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Student_From_using_API.Entities
{
    public class Transportation : BaseEntites
    {
        [Required]
        [StringLength(50)]
        public string Method { get; set; } = null!; // Walk, Bicycle, Bus, Private Vehicle

        public Student? Student { get; set; }
        [ForeignKey("Student")]

        public int StudentId { get; set; }
        
    }
}
