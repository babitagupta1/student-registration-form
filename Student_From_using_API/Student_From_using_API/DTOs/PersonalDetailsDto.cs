using System.ComponentModel.DataAnnotations;

namespace Student_From_using_API.DTOs
{
    // --- 1. PERSONAL & CITIZENSHIP DTOs (UPDATED) ---

    public class CitizenshipInfoDto
    {
        [Required(ErrorMessage = "Nationality is required.")]
        [StringLength(50, ErrorMessage = "Nationality cannot exceed 50 characters.")]
        public string Nationality { get; set; } = "Nepali";
        
        [Required(ErrorMessage = "Citizenship number is required.")]
        [StringLength(50, ErrorMessage = "Citizenship number cannot exceed 50 characters.")]
        public string CitizenshipNumber { get; set; } = null!;
        
        [Required(ErrorMessage = "Citizenship issue date is required.")]
        public DateTime CitizenshipIssueDate { get; set; }
        
        [Required(ErrorMessage = "Citizenship issue district is required.")]
        [StringLength(100, ErrorMessage = "Citizenship issue district cannot exceed 100 characters.")]
        public string CitizenshipIssueDistrict { get; set; } = null!;
    }

    public class PersonalDetailsDto
    {
        [Required(ErrorMessage = "Date of birth is required.")]
        public DateTime DateOfBirth { get; set; }
        
        [Required(ErrorMessage = "Place of birth is required.")]
        [StringLength(100, ErrorMessage = "Place of birth cannot exceed 100 characters.")]
        public string PlaceOfBirth { get; set; } = null!;
        
        [Required(ErrorMessage = "Blood group is required.")]
        [StringLength(10, ErrorMessage = "Blood group cannot exceed 10 characters.")]
        public string BloodGroup { get; set; } = null!;
        
        [Required(ErrorMessage = "Marital status is required.")]
        [StringLength(20, ErrorMessage = "Marital status cannot exceed 20 characters.")]
        public string MaritalStatus { get; set; } = null!;
        
        [Required(ErrorMessage = "Religion is required.")]
        [StringLength(50, ErrorMessage = "Religion cannot exceed 50 characters.")]
        public string Religion { get; set; } = null!;
        
        [Required(ErrorMessage = "Citizenship information is required.")]
        public CitizenshipInfoDto CitizenshipInfo { get; set; } = null!; // Nested
    }

    // --- 2. ONE-TO-ONE RELATED DTOs ---

    public class ContactInfoDto
    {
        [Required(ErrorMessage = "Primary mobile is required.")]
        [Phone(ErrorMessage = "Invalid phone number format.")]
        [StringLength(20, ErrorMessage = "Primary mobile cannot exceed 20 characters.")]
        public string PrimaryMobile { get; set; } = null!;
        
        [Phone(ErrorMessage = "Invalid phone number format.")]
        [StringLength(20, ErrorMessage = "Secondary mobile cannot exceed 20 characters.")]
        public string? SecondaryMobile { get; set; }
        
        [Required(ErrorMessage = "Email is required.")]
        [EmailAddress(ErrorMessage = "Invalid email format.")]
        [StringLength(100, ErrorMessage = "Email cannot exceed 100 characters.")]
        public string Email { get; set; } = null!;
        
        [EmailAddress(ErrorMessage = "Invalid email format.")]
        [StringLength(100, ErrorMessage = "Alternate email cannot exceed 100 characters.")]
        public string? AlternateEmail { get; set; }
    }

    public class EmergencyContactDto
    {
        [Required(ErrorMessage = "Contact name is required.")]
        [StringLength(100, ErrorMessage = "Contact name cannot exceed 100 characters.")]
        public string ContactName { get; set; } = null!;
        
        [Required(ErrorMessage = "Relation is required.")]
        [StringLength(50, ErrorMessage = "Relation cannot exceed 50 characters.")]
        public string Relation { get; set; } = null!;
        
        [Required(ErrorMessage = "Contact number is required.")]
        [Phone(ErrorMessage = "Invalid phone number format.")]
        [StringLength(20, ErrorMessage = "Contact number cannot exceed 20 characters.")]
        public string ContactNumber { get; set; } = null!;
    }

    public class EnrollmentDto
    {
        [Required(ErrorMessage = "Faculty is required.")]
        [StringLength(100, ErrorMessage = "Faculty cannot exceed 100 characters.")]
        public string Faculty { get; set; } = null!;
        
        [Required(ErrorMessage = "Program is required.")]
        [StringLength(100, ErrorMessage = "Program cannot exceed 100 characters.")]
        public string Program { get; set; } = null!;
        
        [Required(ErrorMessage = "Course level is required.")]
        [StringLength(50, ErrorMessage = "Course level cannot exceed 50 characters.")]
        public string CourseLevel { get; set; } = null!;
        
        [Required(ErrorMessage = "Academic year is required.")]
        [StringLength(20, ErrorMessage = "Academic year cannot exceed 20 characters.")]
        public string AcademicYear { get; set; } = null!;
        
        [Required(ErrorMessage = "Semester is required.")]
        [StringLength(20, ErrorMessage = "Semester cannot exceed 20 characters.")]
        public string Semester { get; set; } = null!;
        
        [Required(ErrorMessage = "Section is required.")]
        [StringLength(20, ErrorMessage = "Section cannot exceed 20 characters.")]
        public string Section { get; set; } = null!;
        
        [Required(ErrorMessage = "Roll number is required.")]
        [StringLength(50, ErrorMessage = "Roll number cannot exceed 50 characters.")]
        public string RollNumber { get; set; } = null!;
        
        [Required(ErrorMessage = "Registration number is required.")]
        [StringLength(50, ErrorMessage = "Registration number cannot exceed 50 characters.")]
        public string RegistrationNumber { get; set; } = null!;
        
        [Required(ErrorMessage = "Enrollment date is required.")]
        public DateTime EnrollDate { get; set; }
        
        [Required(ErrorMessage = "Academic status is required.")]
        [StringLength(50, ErrorMessage = "Academic status cannot exceed 50 characters.")]
        public string AcademicStatus { get; set; } = null!;
    }

    public class DisabilityDto
    {
        [Required(ErrorMessage = "Disability status is required.")]
        [StringLength(50, ErrorMessage = "Status cannot exceed 50 characters.")]
        public string Status { get; set; } = "None";
        
        [StringLength(100, ErrorMessage = "Type cannot exceed 100 characters.")]
        public string? Type { get; set; }
        
        [Range(0, 100, ErrorMessage = "Percentage must be between 0 and 100.")]
        public int? Percentage { get; set; }
    }

    public class EthnicityInfoDto
    {
        [Required(ErrorMessage = "Ethnicity name is required.")]
        [StringLength(100, ErrorMessage = "Name cannot exceed 100 characters.")]
        public string Name { get; set; } = null!;
    }

    public class TransportationDto
    {
        [Required(ErrorMessage = "Transportation method is required.")]
        [StringLength(50, ErrorMessage = "Method cannot exceed 50 characters.")]
        public string Method { get; set; } = null!;
    }

    // --- FINANCIAL DTOs (with nested Scholarship) ---

    public class ScholarshipDto
    {
        [Required(ErrorMessage = "Scholarship type is required.")]
        [StringLength(100, ErrorMessage = "Type cannot exceed 100 characters.")]
        public string Type { get; set; } = null!;
        
        [Required(ErrorMessage = "Provider name is required.")]
        [StringLength(200, ErrorMessage = "Provider name cannot exceed 200 characters.")]
        public string ProviderName { get; set; } = null!;
        
        [Required(ErrorMessage = "Amount is required.")]
        [Range(0, double.MaxValue, ErrorMessage = "Amount must be greater than or equal to 0.")]
        public decimal Amount { get; set; }
        
        [Required(ErrorMessage = "Account holder is required.")]
        [StringLength(100, ErrorMessage = "Account holder cannot exceed 100 characters.")]
        public string AccountHolder { get; set; } = null!;
        
        [Required(ErrorMessage = "Bank name is required.")]
        [StringLength(100, ErrorMessage = "Bank name cannot exceed 100 characters.")]
        public string BankName { get; set; } = null!;
        
        [Required(ErrorMessage = "Account number is required.")]
        [StringLength(50, ErrorMessage = "Account number cannot exceed 50 characters.")]
        public string AccountNumber { get; set; } = null!;
        
        [Required(ErrorMessage = "Branch is required.")]
        [StringLength(100, ErrorMessage = "Branch cannot exceed 100 characters.")]
        public string Branch { get; set; } = null!;
    }

    public class FinancialDto
    {
        [Required(ErrorMessage = "Fee category is required.")]
        [StringLength(50, ErrorMessage = "Fee category cannot exceed 50 characters.")]
        public string FeeCategory { get; set; } = null!;
        
        public ScholarshipDto? Scholarship { get; set; }
    }


    // --- 3. ONE-TO-MANY RELATED DTOs (Lists) ---

    public class GuardianDto
    {
        [Required(ErrorMessage = "Guardian name is required.")]
        [StringLength(100, ErrorMessage = "Guardian name cannot exceed 100 characters.")]
        public string? GuardianName { get; set; }
        
        [Required(ErrorMessage = "Guardian mobile is required.")]
        [Phone(ErrorMessage = "Invalid phone number format.")]
        [StringLength(20, ErrorMessage = "Guardian mobile cannot exceed 20 characters.")]
        public string? GuardianMobile { get; set; }
        
        [Required(ErrorMessage = "Guardian relation is required.")]
        [StringLength(50, ErrorMessage = "Guardian relation cannot exceed 50 characters.")]
        public string? GuardianRelation { get; set; }
        
        [Required(ErrorMessage = "Guardian type is required.")]
        public string GuardianType { get; set; } = null!;

        [StringLength(100, ErrorMessage = "Occupation cannot exceed 100 characters.")]
        public string? Occupation { get; set; } 
    }
    
    public class AddressDto
    {
        [Required(ErrorMessage = "Address type is required.")]
        public string Type { get; set; } = null!;
        
        [Required(ErrorMessage = "Province is required.")]
        [StringLength(100, ErrorMessage = "Province cannot exceed 100 characters.")]
        public string Province { get; set; } = null!;
        
        [Required(ErrorMessage = "District is required.")]
        [StringLength(100, ErrorMessage = "District cannot exceed 100 characters.")]
        public string District { get; set; } = null!;
        
        [Required(ErrorMessage = "Municipality is required.")]
        [StringLength(100, ErrorMessage = "Municipality cannot exceed 100 characters.")]
        public string Municipality { get; set; } = null!;
        
        [Required(ErrorMessage = "Ward is required.")]
        [StringLength(20, ErrorMessage = "Ward cannot exceed 20 characters.")]
        public string Ward { get; set; } = null!;
        
        [Required(ErrorMessage = "Street is required.")]
        [StringLength(100, ErrorMessage = "Street cannot exceed 100 characters.")]
        public string Street { get; set; } = null!;
        
        [Required(ErrorMessage = "House number is required.")]
        [StringLength(50, ErrorMessage = "House number cannot exceed 50 characters.")]
        public string HouseNumber { get; set; } = null!;
    }

    public class DocumentDto
    {
        [Required(ErrorMessage = "Document type is required.")]
        [StringLength(100, ErrorMessage = "Type cannot exceed 100 characters.")]
        public string Type { get; set; } = null!;
        
        [StringLength(500, ErrorMessage = "File path cannot exceed 500 characters.")]
        public string? FilePath { get; set; } = null!;
    }

    public class ExtracurricularDto
    {
        [Required(ErrorMessage = "Activity is required.")]
        [StringLength(100, ErrorMessage = "Activity cannot exceed 100 characters.")]
        public string Activity { get; set; } = null!;
    }

    public class AchievementDto
    {
        [Required(ErrorMessage = "Title is required.")]
        [StringLength(200, ErrorMessage = "Title cannot exceed 200 characters.")]
        public string Title { get; set; } = null!;
        
        [Required(ErrorMessage = "Organization is required.")]
        [StringLength(200, ErrorMessage = "Organization cannot exceed 200 characters.")]
        public string Organization { get; set; } = null!;
        
        [Required(ErrorMessage = "Year is required.")]
        [Range(1900, 2100, ErrorMessage = "Year must be between 1900 and 2100.")]
        public int Year { get; set; }
    }

    public class AcademicHistoryDto
    {
        [Required(ErrorMessage = "Qualification is required.")]
        [StringLength(100, ErrorMessage = "Qualification cannot exceed 100 characters.")]
        public string Qualification { get; set; } = null!;
        
        [Required(ErrorMessage = "Board/University is required.")]
        [StringLength(100, ErrorMessage = "Board/University cannot exceed 100 characters.")]
        public string BoardUniversity { get; set; } = null!;
        
        [Required(ErrorMessage = "Institution name is required.")]
        [StringLength(200, ErrorMessage = "Institution name cannot exceed 200 characters.")]
        public string InstitutionName { get; set; } = null!;
        
        [Required(ErrorMessage = "Passed year is required.")]
        [StringLength(10, ErrorMessage = "Passed year cannot exceed 10 characters.")]
        public string PassedYear { get; set; } = null!;
        
        [Required(ErrorMessage = "Division/GPA is required.")]
        [StringLength(20, ErrorMessage = "Division/GPA cannot exceed 20 characters.")]
        public string DivisionGPA { get; set; } = null!;
        
        [StringLength(500, ErrorMessage = "Marksheet path cannot exceed 500 characters.")]
        public string? MarksheetPath { get; set; }
    }
}