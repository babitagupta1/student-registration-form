using Student_From_using_API.Entites;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Student_From_using_API.Entities
{
    public class Financial : BaseEntites
    {
        [Required]
        [StringLength(50)]
        public string FeeCategory { get; set; } = null!;

        public Scholarship? Scholarship { get; set; }

        public Student? Student { get; set; }

        [ForeignKey("Student")]
        public int StudentId { get; set; }
    }
}
