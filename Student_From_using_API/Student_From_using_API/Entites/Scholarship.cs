using Student_From_using_API.Entites;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Student_From_using_API.Entities
{
    public class Scholarship : BaseEntites
    {
        [Required]
        [StringLength(100)]
        public string Type { get; set; } = null!;
        
        [Required]
        [StringLength(200)]
        public string ProviderName { get; set; } = null!;
        
        [Required]
        [Range(0, double.MaxValue)]
        public decimal Amount { get; set; }
        
        [Required]
        [StringLength(100)]
        public string AccountHolder { get; set; } = null!;
        
        [Required]
        [StringLength(100)]
        public string BankName { get; set; } = null!;
        
        [Required]
        [StringLength(50)]
        public string AccountNumber { get; set; } = null!;
        
        [Required]
        [StringLength(100)]
        public string Branch { get; set; } = null!;

        public Financial? Financial { get; set; }

        [ForeignKey("Financial")]
        public int FinancialId { get; set; }
    }
}
