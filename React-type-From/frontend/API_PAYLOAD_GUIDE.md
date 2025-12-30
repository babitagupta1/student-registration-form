# API Payload & Validation Guide

## Quick Reference: Required Fields by Step

### Step 1: Personal Details (Required)
- `FirstName` - Student's first name
- `MiddleName` - Student's middle name
- `LastName` - Student's last name
- `Email` - Primary email address
- `Gender` - Male / Female / Other
- `PersonalDetails.DateOfBirth` - Format: YYYY-MM-DD
- `PersonalDetails.PlaceOfBirth` - City/District name
- `PersonalDetails.BloodGroup` - A+, A-, B+, B-, AB+, AB-, O+, O-
- `PersonalDetails.MaritalStatus` - Single / Married / Divorced / Widowed
- `PersonalDetails.Religion` - Hinduism / Buddhism / Christianity / Islam / Other
- `PersonalDetails.CitizenshipInfo.Nationality` - Country name
- `PersonalDetails.CitizenshipInfo.CitizenshipNumber` - 11-digit citizenship number
- `PersonalDetails.CitizenshipInfo.CitizenshipIssueDate` - Format: YYYY-MM-DD
- `PersonalDetails.CitizenshipInfo.CitizenshipIssueDistrict` - District name

### Step 2: Contact & Address (Required)
- `ContactInfo.PrimaryMobile` - 10-digit number (98xxxxxxxx)
- `ContactInfo.Email` - Valid email address
- `Addresses` - At least 1 address object:
  - `Type` - "Permanent" or "Temporary"
  - `Province` - Bagmati / Gandaki / Koshi / etc
  - `District` - Kathmandu / Lalitpur / Bhaktapur / etc
  - `Municipality` - KMC / Bhaktapur Metropolitan / etc
  - `Ward` - Ward number (1-32 typically)
  - `Street` - Street name
  - `HouseNumber` - House/Building number

### Step 3: Guardian & Academic (Optional)
- `Guardians` - Array of guardian objects (optional, can be empty)
- `AcademicHistories` - Array of academic history (optional)

### Step 4: Enrollment & Other Details (Required)
- `Enrollment.Faculty` - Engineering / Science / Humanities / etc
- `Enrollment.Program` - Computer Science / Electronics / etc
- `Enrollment.CourseLevel` - Bachelor / Master / Diploma / etc
- `Enrollment.AcademicYear` - 2025 or 2025-2026
- `Enrollment.Semester` - 1 / 2 / Fall / Spring / etc
- `Enrollment.Section` - A / B / C / etc
- `Enrollment.RollNumber` - CS001 / ENG101 / etc
- `Enrollment.RegistrationNumber` - 2025001 / 2024-0001 / etc
- `Enrollment.EnrollDate` - Format: YYYY-MM-DD
- `Enrollment.AcademicStatus` - Active / On Hold / Completed
- `EmergencyContact.ContactName` - Full name
- `EmergencyContact.Relation` - Father / Mother / Guardian / Brother / Sister / etc
- `EmergencyContact.ContactNumber` - 10-digit number
- `Disability.Status` - None / Physical / Visual / Hearing / Other
- `EthnicityInfo.Name` - Brahmin / Chhetri / Newari / etc
- `Transportation.Method` - Walk / Bicycle / Bus / Private Vehicle
- `Financial.FeeCategory` - Full Fee / Half Fee / Scholarship / Free / etc

### Step 5: Financial & Documents (Optional)
- `Financial.Scholarship` - Optional scholarship object:
  - `Type` - Merit / Need-based / etc
  - `ProviderName` - Organization name
  - `Amount` - Scholarship amount
  - `AccountHolder` - Bank account holder name
  - `BankName` - Bank name
  - `AccountNumber` - Bank account number
  - `Branch` - Bank branch
- `Documents` - Array of uploaded files
- `Photo` - Student photo file
- `Extracurriculars` - Array of activities (optional)
- `Achievements` - Array of achievements (optional)

---

## Testing with cURL

### Minimal Valid Payload (No Files)
```bash
curl -X POST https://localhost:7096/api/Students \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "FirstName=John&MiddleName=Kumar&LastName=Doe&Email=john@example.com&Gender=Male&PersonalDetails.DateOfBirth=2001-05-15&PersonalDetails.PlaceOfBirth=Kathmandu&PersonalDetails.BloodGroup=O+&PersonalDetails.MaritalStatus=Single&PersonalDetails.Religion=Hinduism&PersonalDetails.CitizenshipInfo.Nationality=Nepali&PersonalDetails.CitizenshipInfo.CitizenshipNumber=12345678901&PersonalDetails.CitizenshipInfo.CitizenshipIssueDate=2019-01-15&PersonalDetails.CitizenshipInfo.CitizenshipIssueDistrict=Kathmandu&ContactInfo.PrimaryMobile=9841234567&ContactInfo.Email=john@example.com&Addresses[0].Type=Permanent&Addresses[0].Province=Bagmati&Addresses[0].District=Kathmandu&Addresses[0].Municipality=KMC&Addresses[0].Ward=10&Addresses[0].Street=Road&Addresses[0].HouseNumber=101&EmergencyContact.ContactName=Jane&EmergencyContact.Relation=Mother&EmergencyContact.ContactNumber=9811234567&Enrollment.Faculty=Engineering&Enrollment.Program=ComputerScience&Enrollment.CourseLevel=Bachelor&Enrollment.AcademicYear=2025&Enrollment.Semester=1&Enrollment.Section=A&Enrollment.RollNumber=CS001&Enrollment.RegistrationNumber=2025001&Enrollment.EnrollDate=2025-08-01&Enrollment.AcademicStatus=Active&Disability.Status=None&EthnicityInfo.Name=Brahmin&Transportation.Method=Bus&Financial.FeeCategory=FullFee"
```

### With Files (FormData)
```bash
curl -X POST https://localhost:7096/api/Students \
  -F "FirstName=John" \
  -F "MiddleName=Kumar" \
  -F "LastName=Doe" \
  -F "Email=john@example.com" \
  -F "Gender=Male" \
  -F "PersonalDetails.DateOfBirth=2001-05-15" \
  -F "PersonalDetails.PlaceOfBirth=Kathmandu" \
  -F "PersonalDetails.BloodGroup=O+" \
  -F "PersonalDetails.MaritalStatus=Single" \
  -F "PersonalDetails.Religion=Hinduism" \
  -F "PersonalDetails.CitizenshipInfo.Nationality=Nepali" \
  -F "PersonalDetails.CitizenshipInfo.CitizenshipNumber=12345678901" \
  -F "PersonalDetails.CitizenshipInfo.CitizenshipIssueDate=2019-01-15" \
  -F "PersonalDetails.CitizenshipInfo.CitizenshipIssueDistrict=Kathmandu" \
  -F "ContactInfo.PrimaryMobile=9841234567" \
  -F "ContactInfo.Email=john@example.com" \
  -F "Addresses[0].Type=Permanent" \
  -F "Addresses[0].Province=Bagmati" \
  -F "Addresses[0].District=Kathmandu" \
  -F "Addresses[0].Municipality=KMC" \
  -F "Addresses[0].Ward=10" \
  -F "Addresses[0].Street=Road" \
  -F "Addresses[0].HouseNumber=101" \
  -F "EmergencyContact.ContactName=Jane" \
  -F "EmergencyContact.Relation=Mother" \
  -F "EmergencyContact.ContactNumber=9811234567" \
  -F "Enrollment.Faculty=Engineering" \
  -F "Enrollment.Program=ComputerScience" \
  -F "Enrollment.CourseLevel=Bachelor" \
  -F "Enrollment.AcademicYear=2025" \
  -F "Enrollment.Semester=1" \
  -F "Enrollment.Section=A" \
  -F "Enrollment.RollNumber=CS001" \
  -F "Enrollment.RegistrationNumber=2025001" \
  -F "Enrollment.EnrollDate=2025-08-01" \
  -F "Enrollment.AcademicStatus=Active" \
  -F "Disability.Status=None" \
  -F "EthnicityInfo.Name=Brahmin" \
  -F "Transportation.Method=Bus" \
  -F "Financial.FeeCategory=FullFee" \
  -F "Photo=@/path/to/photo.jpg" \
  -F "Documents=@/path/to/document.pdf" \
  https://localhost:7096/api/Students
```

---

## Common Issues & Solutions

### ❌ "The X field is required" (400 Error)
**Solution**: Check the required fields list above. Ensure every field is included in the payload.

### ❌ Incorrect Date Format
**Problem**: Using "2001-5-15" instead of "2001-05-15"
**Solution**: Always use YYYY-MM-DD format with zero-padded month and day

### ❌ Phone Number Format
**Problem**: Using "98-41234567" instead of "9841234567"
**Solution**: Send 10-digit number without dashes or spaces

### ❌ Missing Nested Object
**Problem**: Forgetting to include PersonalDetails or ContactInfo objects
**Solution**: All nested objects MUST be included, even if partially empty

### ❌ Empty Array Instead of Object
**Problem**: `Guardians: []` when it expects an object
**Solution**: Include at least one guardian object or leave field empty from frontend

---

## Frontend Helper Usage

```tsx
import RequiredFieldsHelper from './components/RequiredFieldsHelper';
import { getRequiredFieldsByStep } from './utils/validationHelpers';

// In your form component:
<RequiredFieldsHelper step={currentStep} />

// Or show all required fields:
<RequiredFieldsHelper showAll={true} />

// Programmatic access:
const step1Fields = getRequiredFieldsByStep(1);
console.log(step1Fields); // Array of required field objects
```

---

## Reference JSON Payloads

See `src/utils/payloadExamples.ts` for:
- `VALID_STUDENT_PAYLOAD` - Complete payload with all fields
- `MINIMAL_STUDENT_PAYLOAD` - Minimal valid payload

Import and use as reference:
```tsx
import { VALID_STUDENT_PAYLOAD, MINIMAL_STUDENT_PAYLOAD } from '../utils/payloadExamples';
```
