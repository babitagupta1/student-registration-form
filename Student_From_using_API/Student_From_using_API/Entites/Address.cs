using Student_From_using_API.Entites;
using Student_From_using_API.Enums;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Student_From_using_API.Entities
{
    public class Address :BaseEntites
    {
        [Required]
        public AddressType AddressType { get; set; } = AddressType.Permanent;

        [Required]
        [StringLength(100)]
        public string Province { get; set; } = null!;
        
        [Required]
        [StringLength(100)]
        public string District { get; set; } = null!;
        
        [Required]
        [StringLength(100)]
        public string Municipality { get; set; } = null!;
        
        [Required]
        [StringLength(20)]
        public string Ward { get; set; } = null!;
        
        [Required]
        [StringLength(100)]
        public string Street { get; set; } = null!;
        
        [Required]
        [StringLength(50)]
        public string HouseNumber { get; set; } = null!;

        public Student? Student { get; set; }

        [ForeignKey("Student")]
        public int StudentId { get; set; }
    }
}
