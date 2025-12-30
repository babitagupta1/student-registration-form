using Student_From_using_API.Entites;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Student_From_using_API.Entities
{
    public class CitizenshipInfo : BaseEntites
    {
        [Required]
        [StringLength(50)]
        public string Nationality { get; set; } = "Nepali";
        
        [Required]
        [StringLength(50)]
        public string CitizenshipNumber { get; set; } = null!;
        
        [Required]
        public DateTime CitizenshipIssueDate { get; set; }
        
        [Required]
        [StringLength(100)]
        public string CitizenshipIssueDistrict { get; set; } = null!;


        // Navigation Property
        public PersonalDetails? PersonalDetails { get; set; }
        // Foreign key to Student
        [ForeignKey("PersonalDetails")]
        public int PersonalId { get; set; }

        
    }
}