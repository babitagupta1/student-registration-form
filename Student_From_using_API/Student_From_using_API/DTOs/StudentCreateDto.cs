using Microsoft.AspNetCore.Http;
using System.ComponentModel.DataAnnotations;

namespace Student_From_using_API.DTOs
{
    public class StudentCreationDto
    {
        [Required(ErrorMessage = "First name is required.")]
        [StringLength(50, ErrorMessage = "First name cannot exceed 50 characters.")]
        public string FirstName { get; set; } = null!;
        
        [Required(ErrorMessage = "Middle name is required.")]
        [StringLength(50, ErrorMessage = "Middle name cannot exceed 50 characters.")]
        public string MiddleName { get; set; } = null!;
        
        [Required(ErrorMessage = "Last name is required.")]
        [StringLength(50, ErrorMessage = "Last name cannot exceed 50 characters.")]
        public string LastName { get; set; } = null!;
        
        [Required(ErrorMessage = "Email is required.")]
        [EmailAddress(ErrorMessage = "Invalid email format.")]
        [StringLength(100, ErrorMessage = "Email cannot exceed 100 characters.")]
        public string Email { get; set; } = null!;
        
        [Required(ErrorMessage = "Gender is required.")]
        public string Gender { get; set; } = null!;

        // One-to-one relationships
        [Required(ErrorMessage = "Personal details are required.")]
        public PersonalDetailsDto PersonalDetails { get; set; } = null!;
        
        [Required(ErrorMessage = "Contact information is required.")]
        public ContactInfoDto ContactInfo { get; set; } = null!;
        
        [Required(ErrorMessage = "Emergency contact is required.")]
        public EmergencyContactDto EmergencyContact { get; set; } = null!;
        
        [Required(ErrorMessage = "Enrollment information is required.")]
        public EnrollmentDto Enrollment { get; set; } = null!;
        
        [Required(ErrorMessage = "Financial information is required.")]
        public FinancialDto Financial { get; set; } = null!;
        
        [Required(ErrorMessage = "Disability information is required.")]
        public DisabilityDto Disability { get; set; } = null!;
        
        [Required(ErrorMessage = "Ethnicity information is required.")]
        public EthnicityInfoDto EthnicityInfo { get; set; } = null!;
        
        [Required(ErrorMessage = "Transportation information is required.")]
        public TransportationDto Transportation { get; set; } = null!;

        // Lists
        public List<AddressDto> Addresses { get; set; } = new List<AddressDto>();
        public List<GuardianDto> Guardians { get; set; } = new List<GuardianDto>();
        public List<ExtracurricularDto> Extracurriculars { get; set; } = new List<ExtracurricularDto>();
        public List<AchievementDto> Achievements { get; set; } = new List<AchievementDto>();
        public List<AcademicHistoryDto> AcademicHistories { get; set; } = new List<AcademicHistoryDto>();

        // Files for upload
        public List<IFormFile>? Documents { get; set; }
        public IFormFile? Photo { get; set; }
    }
}
