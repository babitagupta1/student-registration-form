/**
 * BACKEND DTO VALIDATION GUIDE
 * 
 * Add [Required] attributes to your StudentCreationDto and related DTOs
 * This will enforce validation on the backend
 */

// ============================================================================
// FILE: DTOs/StudentCreationDto.cs
// ============================================================================

using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Http;

namespace Student_From_using_API.DTOs
{
    public class StudentCreationDto
    {
        [Required(ErrorMessage = "First name is required.")]
        [StringLength(100, MinimumLength = 1)]
        public string FirstName { get; set; } = null!;

        [Required(ErrorMessage = "Middle name is required.")]
        [StringLength(100, MinimumLength = 1)]
        public string MiddleName { get; set; } = null!;

        [Required(ErrorMessage = "Last name is required.")]
        [StringLength(100, MinimumLength = 1)]
        public string LastName { get; set; } = null!;

        [Required(ErrorMessage = "Email is required.")]
        [EmailAddress(ErrorMessage = "Invalid email format.")]
        public string Email { get; set; } = null!;

        [Required(ErrorMessage = "Gender is required.")]
        public string Gender { get; set; } = null!;

        // Nested DTOs - Mark as [Required]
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

        // Collections
        [Required(ErrorMessage = "At least one address is required.")]
        [MinLength(1, ErrorMessage = "At least one address is required.")]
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

// ============================================================================
// FILE: DTOs/PersonalDetailsDto.cs
// ============================================================================

namespace Student_From_using_API.DTOs
{
    public class PersonalDetailsDto
    {
        [Required(ErrorMessage = "Date of birth is required.")]
        public DateTime DateOfBirth { get; set; }

        [Required(ErrorMessage = "Place of birth is required.")]
        [StringLength(100)]
        public string PlaceOfBirth { get; set; } = null!;

        [Required(ErrorMessage = "Blood group is required.")]
        public string BloodGroup { get; set; } = null!;

        [Required(ErrorMessage = "Marital status is required.")]
        public string MaritalStatus { get; set; } = null!;

        [Required(ErrorMessage = "Religion is required.")]
        public string Religion { get; set; } = null!;

        [Required(ErrorMessage = "Citizenship information is required.")]
        public CitizenshipInfoDto CitizenshipInfo { get; set; } = null!;
    }
}

// ============================================================================
// FILE: DTOs/CitizenshipInfoDto.cs
// ============================================================================

namespace Student_From_using_API.DTOs
{
    public class CitizenshipInfoDto
    {
        [Required(ErrorMessage = "Nationality is required.")]
        [StringLength(100)]
        public string Nationality { get; set; } = null!;

        [Required(ErrorMessage = "Citizenship number is required.")]
        [StringLength(20)]
        [RegularExpression(@"^\d+$", ErrorMessage = "Citizenship number must contain only digits.")]
        public string CitizenshipNumber { get; set; } = null!;

        [Required(ErrorMessage = "Citizenship issue date is required.")]
        public DateTime CitizenshipIssueDate { get; set; }

        [Required(ErrorMessage = "Citizenship issue district is required.")]
        [StringLength(100)]
        public string CitizenshipIssueDistrict { get; set; } = null!;
    }
}

// ============================================================================
// FILE: DTOs/ContactInfoDto.cs
// ============================================================================

namespace Student_From_using_API.DTOs
{
    public class ContactInfoDto
    {
        [Required(ErrorMessage = "Primary mobile is required.")]
        [Phone(ErrorMessage = "Invalid phone number format.")]
        [RegularExpression(@"^\d{10}$", ErrorMessage = "Primary mobile must be 10 digits.")]
        public string PrimaryMobile { get; set; } = null!;

        [Phone(ErrorMessage = "Invalid phone number format.")]
        public string? SecondaryMobile { get; set; }

        [Required(ErrorMessage = "Email is required.")]
        [EmailAddress(ErrorMessage = "Invalid email format.")]
        public string Email { get; set; } = null!;

        [EmailAddress(ErrorMessage = "Invalid email format.")]
        public string? AlternateEmail { get; set; }
    }
}

// ============================================================================
// FILE: DTOs/AddressDto.cs
// ============================================================================

namespace Student_From_using_API.DTOs
{
    public class AddressDto
    {
        [Required(ErrorMessage = "Address type is required.")]
        public int Type { get; set; } // 1 = Permanent, 2 = Temporary

        [Required(ErrorMessage = "Province is required.")]
        [StringLength(100)]
        public string Province { get; set; } = null!;

        [Required(ErrorMessage = "District is required.")]
        [StringLength(100)]
        public string District { get; set; } = null!;

        [Required(ErrorMessage = "Municipality is required.")]
        [StringLength(100)]
        public string Municipality { get; set; } = null!;

        [Required(ErrorMessage = "Ward is required.")]
        [StringLength(50)]
        public string Ward { get; set; } = null!;

        [Required(ErrorMessage = "Street is required.")]
        [StringLength(200)]
        public string Street { get; set; } = null!;

        [Required(ErrorMessage = "House number is required.")]
        [StringLength(50)]
        public string HouseNumber { get; set; } = null!;
    }
}

// ============================================================================
// FILE: DTOs/EmergencyContactDto.cs
// ============================================================================

namespace Student_From_using_API.DTOs
{
    public class EmergencyContactDto
    {
        [Required(ErrorMessage = "Contact name is required.")]
        [StringLength(150)]
        public string ContactName { get; set; } = null!;

        [Required(ErrorMessage = "Relation is required.")]
        [StringLength(50)]
        public string Relation { get; set; } = null!;

        [Required(ErrorMessage = "Contact number is required.")]
        [Phone(ErrorMessage = "Invalid phone number format.")]
        [RegularExpression(@"^\d{10}$", ErrorMessage = "Contact number must be 10 digits.")]
        public string ContactNumber { get; set; } = null!;
    }
}

// ============================================================================
// FILE: DTOs/EnrollmentDto.cs
// ============================================================================

namespace Student_From_using_API.DTOs
{
    public class EnrollmentDto
    {
        [Required(ErrorMessage = "Faculty is required.")]
        [StringLength(100)]
        public string Faculty { get; set; } = null!;

        [Required(ErrorMessage = "Program is required.")]
        [StringLength(100)]
        public string Program { get; set; } = null!;

        [Required(ErrorMessage = "Course level is required.")]
        [StringLength(50)]
        public string CourseLevel { get; set; } = null!;

        [Required(ErrorMessage = "Academic year is required.")]
        [StringLength(50)]
        public string AcademicYear { get; set; } = null!;

        [Required(ErrorMessage = "Semester is required.")]
        [StringLength(50)]
        public string Semester { get; set; } = null!;

        [Required(ErrorMessage = "Section is required.")]
        [StringLength(50)]
        public string Section { get; set; } = null!;

        [Required(ErrorMessage = "Roll number is required.")]
        [StringLength(50)]
        public string RollNumber { get; set; } = null!;

        [Required(ErrorMessage = "Registration number is required.")]
        [StringLength(50)]
        public string RegistrationNumber { get; set; } = null!;

        [Required(ErrorMessage = "Enrollment date is required.")]
        public DateTime EnrollDate { get; set; }

        [Required(ErrorMessage = "Academic status is required.")]
        [StringLength(50)]
        public string AcademicStatus { get; set; } = null!;
    }
}

// ============================================================================
// FILE: DTOs/FinancialDto.cs
// ============================================================================

namespace Student_From_using_API.DTOs
{
    public class FinancialDto
    {
        [Required(ErrorMessage = "Fee category is required.")]
        [StringLength(100)]
        public string FeeCategory { get; set; } = null!;

        public ScholarshipDto? Scholarship { get; set; }
    }

    public class ScholarshipDto
    {
        [Required(ErrorMessage = "Scholarship type is required.")]
        [StringLength(100)]
        public string Type { get; set; } = null!;

        [Required(ErrorMessage = "Provider name is required.")]
        [StringLength(150)]
        public string ProviderName { get; set; } = null!;

        [Required(ErrorMessage = "Amount is required.")]
        [Range(0, double.MaxValue, ErrorMessage = "Amount must be greater than 0.")]
        public decimal Amount { get; set; }

        [Required(ErrorMessage = "Account holder is required.")]
        [StringLength(150)]
        public string AccountHolder { get; set; } = null!;

        [Required(ErrorMessage = "Bank name is required.")]
        [StringLength(100)]
        public string BankName { get; set; } = null!;

        [Required(ErrorMessage = "Account number is required.")]
        [StringLength(50)]
        public string AccountNumber { get; set; } = null!;

        [Required(ErrorMessage = "Branch is required.")]
        [StringLength(100)]
        public string Branch { get; set; } = null!;
    }
}

// ============================================================================
// FILE: DTOs/DisabilityDto.cs
// ============================================================================

namespace Student_From_using_API.DTOs
{
    public class DisabilityDto
    {
        [Required(ErrorMessage = "Disability status is required.")]
        [StringLength(100)]
        public string Status { get; set; } = null!;

        [Range(0, 100, ErrorMessage = "Percentage must be between 0 and 100.")]
        public int? Percentage { get; set; }
    }
}

// ============================================================================
// FILE: DTOs/EthnicityInfoDto.cs
// ============================================================================

namespace Student_From_using_API.DTOs
{
    public class EthnicityInfoDto
    {
        [Required(ErrorMessage = "Ethnicity name is required.")]
        [StringLength(100)]
        public string Name { get; set; } = null!;
    }
}

// ============================================================================
// FILE: DTOs/TransportationDto.cs
// ============================================================================

namespace Student_From_using_API.DTOs
{
    public class TransportationDto
    {
        [Required(ErrorMessage = "Transportation method is required.")]
        [StringLength(100)]
        public string Method { get; set; } = null!;
    }
}

// ============================================================================
// FILE: DTOs/GuardianDto.cs (Optional)
// ============================================================================

namespace Student_From_using_API.DTOs
{
    public class GuardianDto
    {
        [StringLength(150)]
        public string? GuardianName { get; set; }

        [Phone(ErrorMessage = "Invalid phone number format.")]
        public string? GuardianMobile { get; set; }

        [StringLength(50)]
        public string? GuardianRelation { get; set; }

        public int? GuardianType { get; set; }

        [StringLength(100)]
        public string? Occupation { get; set; }
    }
}

// ============================================================================
// FILE: DTOs/AcademicHistoryDto.cs (Optional)
// ============================================================================

namespace Student_From_using_API.DTOs
{
    public class AcademicHistoryDto
    {
        [StringLength(100)]
        public string? Qualification { get; set; }

        [StringLength(100)]
        public string? BoardUniversity { get; set; }

        [StringLength(200)]
        public string? InstitutionName { get; set; }

        [StringLength(20)]
        public string? PassedYear { get; set; }

        [StringLength(50)]
        public string? DivisionGPA { get; set; }

        [StringLength(500)]
        public string? MarksheetPath { get; set; }
    }
}

// ============================================================================
// FILE: DTOs/ExtracurricularDto.cs (Optional)
// ============================================================================

namespace Student_From_using_API.DTOs
{
    public class ExtracurricularDto
    {
        [StringLength(200)]
        public string? Activity { get; set; }
    }
}

// ============================================================================
// FILE: DTOs/AchievementDto.cs (Optional)
// ============================================================================

namespace Student_From_using_API.DTOs
{
    public class AchievementDto
    {
        [StringLength(200)]
        public string? Title { get; set; }

        [StringLength(200)]
        public string? Organization { get; set; }

        [Range(1900, 2100, ErrorMessage = "Year must be valid.")]
        public int? Year { get; set; }
    }
}

// ============================================================================
// SUMMARY: What to Add
// ============================================================================

/*
✅ REQUIRED (must have [Required])
- StudentCreationDto: All main properties
- PersonalDetailsDto: DateOfBirth, PlaceOfBirth, BloodGroup, MaritalStatus, Religion
- CitizenshipInfoDto: All properties
- ContactInfoDto: PrimaryMobile, Email
- AddressDto: All properties
- EmergencyContactDto: All properties
- EnrollmentDto: All properties
- FinancialDto: FeeCategory
- DisabilityDto: Status
- EthnicityInfoDto: Name
- TransportationDto: Method

⭕ OPTIONAL (no [Required])
- GuardianDto: All properties
- AcademicHistoryDto: All properties
- ExtracurricularDto: Activity
- AchievementDto: All properties
- ScholarshipDto: All properties (only if selected)

✅ GOOD PRACTICES ADDED
- [StringLength] for string validation
- [EmailAddress] for email validation
- [Phone] for phone validation
- [Range] for numeric validation
- [RegularExpression] for format validation
- [MinLength] for collections
- Custom error messages
*/
