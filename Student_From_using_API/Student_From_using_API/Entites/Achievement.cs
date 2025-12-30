using Student_From_using_API.Entites;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace Student_From_using_API.Entities
{
    public class Achievement: BaseEntites
    {
        [Required]
        [StringLength(200)]
        public string Title { get; set; } = null!;
        
        [Required]
        [StringLength(200)]
        public string Organization { get; set; } = null!;
        
        [Required]
        [Range(1900, 2100)]
        public int Year { get; set; }

        //[JsonIgnore]
        public Student? Student { get; set; }

        [ForeignKey("Student")]
        public int StudentId { get; set; }
    }
}
