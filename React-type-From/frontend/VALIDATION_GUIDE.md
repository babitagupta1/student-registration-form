# Student API - Complete Validation & Payload Guide

## ✅ What Was Fixed

### 1. **Backend CORS Configuration** ✅
- Added `http://localhost:5174` to allowed origins in `Program.cs`
- Frontend can now communicate with backend API

### 2. **FormData Format** ✅
- Changed from JSON to `multipart/form-data`
- Backend expects form data, not JSON
- Proper nesting with dot notation (e.g., `PersonalDetails.BloodGroup`)

### 3. **Frontend Validation Removed** ✅
- No more frontend `required` attributes blocking submission
- Backend validates all fields
- Users see backend error messages

### 4. **Required Fields Documentation** ✅
- Created comprehensive required fields list
- Visual helper component shows which fields are needed per step
- Example payloads provided in `payloadExamples.ts`

### 5. **Debug Tools** ✅
- FormData logger to view exact payload being sent
- Helpers to validate and compare payloads
- Export debug logs for troubleshooting

---

## 📋 Required Fields Checklist

### **Step 1: Personal Details**
- [ ] FirstName
- [ ] MiddleName
- [ ] LastName
- [ ] Email
- [ ] Gender
- [ ] DateOfBirth (YYYY-MM-DD)
- [ ] PlaceOfBirth
- [ ] BloodGroup (A+, B+, O+, etc)
- [ ] MaritalStatus
- [ ] Religion
- [ ] Nationality
- [ ] CitizenshipNumber (11 digits)
- [ ] CitizenshipIssueDate (YYYY-MM-DD)
- [ ] CitizenshipIssueDistrict

### **Step 2: Contact & Address**
- [ ] PrimaryMobile (10 digits)
- [ ] Email (Contact)
- [ ] Address Type (Permanent/Temporary)
- [ ] Province
- [ ] District
- [ ] Municipality
- [ ] Ward
- [ ] Street
- [ ] HouseNumber

### **Step 3: Guardian & Academic** (Optional)
- [ ] Guardians (can be empty array)
- [ ] AcademicHistories (can be empty array)

### **Step 4: Enrollment & Other**
- [ ] Faculty
- [ ] Program
- [ ] CourseLevel
- [ ] AcademicYear
- [ ] Semester
- [ ] Section
- [ ] RollNumber
- [ ] RegistrationNumber
- [ ] EnrollDate (YYYY-MM-DD)
- [ ] AcademicStatus
- [ ] EmergencyContact.ContactName
- [ ] EmergencyContact.Relation
- [ ] EmergencyContact.ContactNumber
- [ ] Disability.Status
- [ ] EthnicityInfo.Name
- [ ] Transportation.Method
- [ ] Financial.FeeCategory

### **Step 5: Financial & Documents** (Optional)
- [ ] Photo (file upload)
- [ ] Documents (file upload)
- [ ] Scholarship (optional nested object)
- [ ] Extracurriculars
- [ ] Achievements
- [ ] AcademicHistories

---

## 🔍 How to Debug

### Check What's Being Sent
When you submit the form, check the **Browser Console (F12)**:

```
📋 Student Registration Form
  FirstName: John
  MiddleName: Kumar
  LastName: Doe
  Email: john@example.com
  ... (all fields)
```

### View Structured Data
The console also shows:
```
📊 Student Registration Form (Structured)
```

### Common Issues

**❌ 400 Error - Missing Field**
- Solution: Check console logs, add the missing field in the form

**❌ Empty String Being Sent**
- Solution: That's OK! Empty strings are converted by FormData properly

**❌ File Not Uploaded**
- Solution: Make sure to use `handlePhotoUpload()` and `handleDocumentUpload()` functions

**❌ Nested Field Not Recognized**
- Solution: Check that it uses dot notation: `PersonalDetails.BloodGroup` not `PersonalDetailsBloodGroup`

---

## 📱 Frontend Components Added

### 1. **RequiredFieldsHelper Component**
Shows which fields are required for the current step
```tsx
<RequiredFieldsHelper step={currentStep} />
```

### 2. **Validation Helpers**
```tsx
import { getRequiredFieldsByStep } from '../utils/validationHelpers';
const fields = getRequiredFieldsByStep(1);
```

### 3. **Payload Examples**
```tsx
import { VALID_STUDENT_PAYLOAD, MINIMAL_STUDENT_PAYLOAD } from '../utils/payloadExamples';
```

### 4. **Debug Helpers**
```tsx
import { logFormData, formDataToObject, exportDebugLogs } from '../utils/debugHelpers';
logFormData(formData, 'My Form');
```

---

## 🚀 Testing Your API

### Using Postman
1. Set method to **POST**
2. URL: `https://localhost:7096/api/Students`
3. Headers: 
   - Accept: `application/json`
   - ~~Content-Type: multipart/form-data~~ (Let Postman set it)
4. Body: Select **form-data** (NOT raw JSON)
5. Add all required fields as key-value pairs

### Using cURL
```bash
curl -X POST https://localhost:7096/api/Students \
  -F "FirstName=John" \
  -F "LastName=Doe" \
  -F "Email=john@example.com" \
  ... (all other fields)
```

### Using Frontend Form
1. Fill in all required fields across steps 1-5
2. Click Next to proceed through steps
3. Click Submit on Step 5
4. Check console for logs
5. Check for success/error message

---

## 📚 File Structure

```
frontend/src/
├── api/
│   └── studentApi.ts (updated with debug logging)
├── components/
│   ├── StudentRegistrationForm.tsx (shows required fields helper)
│   ├── RequiredFieldsHelper.tsx (NEW - shows required fields)
│   └── forms/
│       ├── Step1_Personal.tsx
│       ├── Step2_ContactAddress.tsx
│       ├── Step3_GuardianAcademic.tsx
│       ├── Step4_Enrollment.tsx
│       └── Step5_FinancialExtra.tsx
├── utils/
│   ├── validationHelpers.ts (NEW - required fields mapping)
│   ├── payloadExamples.ts (NEW - valid payload examples)
│   └── debugHelpers.ts (NEW - debug logging tools)
└── types/
    └── Student.ts

docs/
└── API_PAYLOAD_GUIDE.md (this file)
```

---

## ✨ Next Steps

1. **Fill Form**: Go through all 5 steps and fill required fields
2. **Upload Files** (Step 5): Add photo and documents
3. **Submit**: Click Submit button
4. **Check Console**: Look for FormData logs (F12)
5. **Check Response**: Success message or backend error details

If you get validation errors from backend:
- Check console logs to see what was sent
- Compare with required fields checklist
- Add missing fields and try again

---

## 🆘 Need Help?

1. **Check console (F12)** for detailed FormData logs
2. **Verify all fields** against the checklist
3. **Compare with VALID_STUDENT_PAYLOAD** in payloadExamples.ts
4. **Check backend error response** for specific missing fields
5. **Export debug logs** using `exportDebugLogs()` to share with support

---

**Last Updated**: 2025-12-29  
**Status**: ✅ Ready for Testing
