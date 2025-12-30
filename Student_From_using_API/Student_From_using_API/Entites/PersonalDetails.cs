using Student_From_using_API.Entites;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Student_From_using_API.Entities
{
    public class PersonalDetails :BaseEntites
    {
        public CitizenshipInfo? CitizenshipInfo { get; set; }
        
        [Required]
        public DateTime DateOfBirth { get; set; }
        
        [Required]
        [StringLength(100)]
        public string PlaceOfBirth { get; set; } = null!;
        
        [Required]
        [StringLength(10)]
        public string BloodGroup { get; set; } = null!;
        
        [Required]
        [StringLength(20)]
        public string MaritalStatus { get; set; } = null!;
        
        [Required]
        [StringLength(50)]
        public string Religion { get; set; } = null!;

        public Student? Student { get; set; }
        
        [ForeignKey("Student")]
        public int StudentId { get; set; }
    }
}