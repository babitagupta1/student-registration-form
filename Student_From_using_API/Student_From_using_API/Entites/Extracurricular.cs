using Student_From_using_API.Entites;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Student_From_using_API.Entities
{
    public class Extracurricular : BaseEntites
    {
        [Required]
        [StringLength(100)]
        public string Activity { get; set; } = null!; // Sports, Music, Coding, Other
        
        public Student? Student { get; set; }

        [ForeignKey("Student")]
        public int StudentId { get; set; }
        
    }
}
