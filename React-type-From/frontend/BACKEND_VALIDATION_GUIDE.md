# Backend DTO Validation - Implementation Guide

## Quick Start

Add `[Required]` data annotations to your DTOs in the **backend C# project**.

### Simple Example

**Before:**
```csharp
public class StudentCreationDto
{
    public string FirstName { get; set; } = null!;
    public string LastName { get; set; } = null!;
    public string Email { get; set; } = null!;
}
```

**After:**
```csharp
using System.ComponentModel.DataAnnotations;

public class StudentCreationDto
{
    [Required(ErrorMessage = "First name is required.")]
    public string FirstName { get; set; } = null!;

    [Required(ErrorMessage = "Last name is required.")]
    public string LastName { get; set; } = null!;

    [Required(ErrorMessage = "Email is required.")]
    [EmailAddress]
    public string Email { get; set; } = null!;
}
```

---

## What Needs [Required]

### ✅ Must Add [Required]

| DTO | Properties | Count |
|-----|-----------|-------|
| StudentCreationDto | FirstName, MiddleName, LastName, Email, Gender, PersonalDetails, ContactInfo, EmergencyContact, Enrollment, Financial, Disability, EthnicityInfo, Transportation, Addresses | 14 |
| PersonalDetailsDto | DateOfBirth, PlaceOfBirth, BloodGroup, MaritalStatus, Religion, CitizenshipInfo | 6 |
| CitizenshipInfoDto | Nationality, CitizenshipNumber, CitizenshipIssueDate, CitizenshipIssueDistrict | 4 |
| ContactInfoDto | PrimaryMobile, Email | 2 |
| AddressDto | Type, Province, District, Municipality, Ward, Street, HouseNumber | 7 |
| EmergencyContactDto | ContactName, Relation, ContactNumber | 3 |
| EnrollmentDto | Faculty, Program, CourseLevel, AcademicYear, Semester, Section, RollNumber, RegistrationNumber, EnrollDate, AcademicStatus | 10 |
| FinancialDto | FeeCategory | 1 |
| DisabilityDto | Status | 1 |
| EthnicityInfoDto | Name | 1 |
| TransportationDto | Method | 1 |

### ⭕ Keep Optional (no [Required])

- GuardianDto - all properties
- AcademicHistoryDto - all properties
- ExtracurricularDto - all properties
- AchievementDto - all properties
- ScholarshipDto - all properties (only required if scholarship selected)

---

## Step-by-Step Implementation

### Step 1: Add Using Statement
```csharp
using System.ComponentModel.DataAnnotations;
```

### Step 2: Add Attributes to Each DTO

#### StudentCreationDto
```csharp
[Required(ErrorMessage = "First name is required.")]
[StringLength(100)]
public string FirstName { get; set; } = null!;

[Required(ErrorMessage = "Email is required.")]
[EmailAddress]
public string Email { get; set; } = null!;

[Required(ErrorMessage = "Personal details are required.")]
public PersonalDetailsDto PersonalDetails { get; set; } = null!;

[Required(ErrorMessage = "At least one address is required.")]
[MinLength(1)]
public List<AddressDto> Addresses { get; set; } = new();
```

#### PersonalDetailsDto
```csharp
[Required(ErrorMessage = "Date of birth is required.")]
public DateTime DateOfBirth { get; set; }

[Required(ErrorMessage = "Blood group is required.")]
public string BloodGroup { get; set; } = null!;

[Required(ErrorMessage = "Citizenship information is required.")]
public CitizenshipInfoDto CitizenshipInfo { get; set; } = null!;
```

#### ContactInfoDto
```csharp
[Required(ErrorMessage = "Primary mobile is required.")]
[Phone]
[RegularExpression(@"^\d{10}$")]
public string PrimaryMobile { get; set; } = null!;

[Required(ErrorMessage = "Email is required.")]
[EmailAddress]
public string Email { get; set; } = null!;
```

#### AddressDto
```csharp
[Required(ErrorMessage = "Province is required.")]
public string Province { get; set; } = null!;

[Required(ErrorMessage = "District is required.")]
public string District { get; set; } = null!;

// ... all other address fields
```

#### EnrollmentDto
```csharp
[Required(ErrorMessage = "Faculty is required.")]
public string Faculty { get; set; } = null!;

[Required(ErrorMessage = "Roll number is required.")]
public string RollNumber { get; set; } = null!;

[Required(ErrorMessage = "Registration number is required.")]
public string RegistrationNumber { get; set; } = null!;

// ... all other enrollment fields
```

### Step 3: Test

1. **Rebuild** the backend solution
2. **Run** the API
3. **Submit** the form from frontend
4. Backend will validate and show errors for missing fields

---

## Validation Attributes Reference

### Common Attributes

```csharp
// String/Text Validation
[Required(ErrorMessage = "Custom error message")]
[StringLength(100)]
[MinLength(1)]

// Email Validation
[EmailAddress(ErrorMessage = "Invalid email format")]

// Phone Validation
[Phone(ErrorMessage = "Invalid phone number")]

// Numeric Validation
[Range(0, 100, ErrorMessage = "Must be between 0 and 100")]

// Format Validation
[RegularExpression(@"^\d{10}$", ErrorMessage = "Must be 10 digits")]

// Collection Validation
[MinLength(1, ErrorMessage = "At least one item required")]

// Custom Messages
[Required(ErrorMessage = "This field is required")]
```

---

## Error Response Example

When validation fails, backend will return:

```json
{
  "type": "https://tools.ietf.org/html/rfc9110#section-15.5.1",
  "title": "One or more validation errors occurred.",
  "status": 400,
  "errors": {
    "FirstName": ["First name is required."],
    "LastName": ["Last name is required."],
    "Email": ["The Email field is required.", "Invalid email format"],
    "PersonalDetails.CitizenshipInfo.CitizenshipNumber": ["Citizenship number must contain only digits."]
  }
}
```

---

## Complete Files to Update

See `BACKEND_DTO_VALIDATION.cs` for complete code for:

1. ✅ StudentCreationDto.cs
2. ✅ PersonalDetailsDto.cs
3. ✅ CitizenshipInfoDto.cs
4. ✅ ContactInfoDto.cs
5. ✅ AddressDto.cs
6. ✅ EmergencyContactDto.cs
7. ✅ EnrollmentDto.cs
8. ✅ FinancialDto.cs
9. ✅ ScholarshipDto.cs
10. ✅ DisabilityDto.cs
11. ✅ EthnicityInfoDto.cs
12. ✅ TransportationDto.cs
13. ⭕ GuardianDto.cs (Optional)
14. ⭕ AcademicHistoryDto.cs (Optional)
15. ⭕ ExtracurricularDto.cs (Optional)
16. ⭕ AchievementDto.cs (Optional)

---

## Pro Tips

### 1. Custom Error Messages
```csharp
[Required(ErrorMessage = "Organization name is required.")]
```

### 2. Combined Validation
```csharp
[Required(ErrorMessage = "Email is required.")]
[EmailAddress(ErrorMessage = "Invalid email format.")]
public string Email { get; set; } = null!;
```

### 3. Collection Validation
```csharp
[Required]
[MinLength(1, ErrorMessage = "At least one address required.")]
public List<AddressDto> Addresses { get; set; } = new();
```

### 4. Nested Object Validation
```csharp
[Required(ErrorMessage = "Personal details are required.")]
public PersonalDetailsDto PersonalDetails { get; set; } = null!;
```

---

## Checklist

- [ ] Add `using System.ComponentModel.DataAnnotations;` to each DTO file
- [ ] Add `[Required]` to all required StudentCreationDto properties
- [ ] Add `[Required]` to all PersonalDetailsDto properties
- [ ] Add `[Required]` to all CitizenshipInfoDto properties
- [ ] Add `[Required]` to all ContactInfoDto required properties
- [ ] Add `[Required]` to all AddressDto properties
- [ ] Add `[Required]` to all EmergencyContactDto properties
- [ ] Add `[Required]` to all EnrollmentDto properties
- [ ] Add `[Required]` to FinancialDto FeeCategory
- [ ] Add `[Required]` to DisabilityDto Status
- [ ] Add `[Required]` to EthnicityInfoDto Name
- [ ] Add `[Required]` to TransportationDto Method
- [ ] Leave optional DTOs without [Required]
- [ ] Rebuild backend solution
- [ ] Test API with form submission

---

## Frontend Integration

The frontend will now:

1. **Send FormData** to backend
2. **Backend validates** all [Required] fields
3. **Returns errors** if fields missing
4. **Frontend displays** backend error messages
5. **User fixes** missing fields and resubmits

---

## Need Help?

1. Copy the complete code from `BACKEND_DTO_VALIDATION.cs`
2. Update each DTO file in your backend project
3. Rebuild the solution
4. Test by submitting form with empty fields
5. Check backend response for validation errors

**That's it! Your backend will now properly validate all required fields.** ✅
