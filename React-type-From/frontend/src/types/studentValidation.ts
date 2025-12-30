import { z } from 'zod';

// Zod validation schema with custom error messages
export const StudentValidationSchema = z.object({
  FirstName: z.string()
    .min(1, 'First name is required')
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must not exceed 50 characters'),
  
  MiddleName: z.string()
    .max(50, 'Middle name must not exceed 50 characters')
    .optional()
    .or(z.literal('')),
  
  LastName: z.string()
    .min(1, 'Last name is required')
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must not exceed 50 characters'),
  
  Email: z.string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  
  Gender: z.string()
    .min(1, 'Gender is required'),

  PersonalDetails: z.object({
    DateOfBirth: z.string()
      .min(1, 'Date of birth is required'),
    
    PlaceOfBirth: z.string()
      .min(1, 'Place of birth is required'),
    
    BloodGroup: z.string()
      .min(1, 'Blood group is required'),
    
    MaritalStatus: z.string()
      .min(1, 'Marital status is required'),
    
    Religion: z.string()
      .min(1, 'Religion is required'),
    
    CitizenshipInfo: z.object({
      Nationality: z.string()
        .min(1, 'Nationality is required'),
      
      CitizenshipNumber: z.string()
        .min(1, 'Citizenship number is required')
        .min(8, 'Citizenship number must be at least 8 characters'),
      
      CitizenshipIssueDate: z.string()
        .min(1, 'Citizenship issue date is required'),
      
      CitizenshipIssueDistrict: z.string()
        .min(1, 'Citizenship issue district is required'),
    }),
  }),

  ContactInfo: z.object({
    PrimaryMobile: z.string()
      .min(1, 'Primary mobile number is required')
      .regex(/^\d{10}$/, 'Primary mobile must be 10 digits'),
    
    SecondaryMobile: z.string()
      .regex(/^\d{10}$/, 'Secondary mobile must be 10 digits')
      .optional()
      .or(z.literal('')),
    
    Email: z.string()
      .email('Please enter a valid email address')
      .optional()
      .or(z.literal('')),
    
    AlternateEmail: z.string()
      .email('Please enter a valid email address')
      .optional()
      .or(z.literal('')),
  }),

  Addresses: z.array(z.object({
    Type: z.string()
      .min(1, 'Address type is required'),
    
    Province: z.string()
      .min(1, 'Province is required'),
    
    District: z.string()
      .min(1, 'District is required'),
    
    Municipality: z.string()
      .min(1, 'Municipality is required'),
    
    Ward: z.string()
      .min(1, 'Ward is required'),
    
    Street: z.string()
      .min(1, 'Street address is required'),
    
    HouseNumber: z.string()
      .min(1, 'House number is required'),
  })),

  Guardians: z.array(z.object({
    GuardianName: z.string()
      .min(1, 'Guardian name is required'),
    
    GuardianMobile: z.string()
      .min(1, 'Guardian mobile is required')
      .regex(/^\d{10}$/, 'Guardian mobile must be 10 digits'),
    
    GuardianRelation: z.string()
      .min(1, 'Guardian relation is required'),
    
    GuardianType: z.string()
      .min(1, 'Guardian type is required'),
  })),

  EmergencyContact: z.object({
    ContactName: z.string()
      .min(1, 'Emergency contact name is required'),
    
    Relation: z.string()
      .min(1, 'Emergency contact relation is required'),
    
    ContactNumber: z.string()
      .min(1, 'Emergency contact number is required')
      .regex(/^\d{10}$/, 'Contact number must be 10 digits'),
  }),

  Enrollment: z.object({
    Faculty: z.string()
      .min(1, 'Faculty is required'),
    
    Program: z.string()
      .min(1, 'Program is required'),
    
    CourseLevel: z.string()
      .min(1, 'Course level is required'),
    
    AcademicYear: z.string()
      .min(1, 'Academic year is required'),
    
    Semester: z.string()
      .min(1, 'Semester is required'),
    
    Section: z.string()
      .min(1, 'Section is required'),
    
    RollNumber: z.string()
      .min(1, 'Roll number is required'),
    
    RegistrationNumber: z.string()
      .min(1, 'Registration number is required'),
    
    EnrollDate: z.string()
      .min(1, 'Enrollment date is required'),
    
    AcademicStatus: z.string()
      .min(1, 'Academic status is required'),
  }),

  Financial: z.object({
    FeeCategory: z.string()
      .min(1, 'Fee category is required'),
    
    Scholarship: z.any().optional(),
  }),

  Disability: z.object({
    Status: z.string(),
  }).optional(),

  EthnicityInfo: z.object({
    Name: z.string().optional().or(z.literal('')),
  }).optional(),

  Transportation: z.object({
    Method: z.string().optional(),
  }).optional(),

  Documents: z.array(z.any()).optional(),
  Extracurriculars: z.array(z.any()).optional(),
  Achievements: z.array(z.any()).optional(),
  AcademicHistories: z.array(z.any()).optional(),
});

// Type inference from schema
export type StudentFormType = z.infer<typeof StudentValidationSchema>;

// Validate function with error formatting
export const validateStudentForm = (data: any) => {
  try {
    const result = StudentValidationSchema.parse(data);
    return { success: true, data: result, errors: null };
  } catch (error) {
    if (error instanceof z.ZodError) {
      const formattedErrors: Record<string, string[]> = {};
      
      error.issues.forEach((err: z.ZodIssue) => {
        const path = err.path.join('.');
        if (!formattedErrors[path]) {
          formattedErrors[path] = [];
        }
        formattedErrors[path].push(err.message);
      });
      
      return { success: false, data: null, errors: formattedErrors };
    }
    throw error;
  }
};

// Get error message for specific field
export const getFieldError = (fieldName: string, errors: Record<string, string[]> | null): string | null => {
  if (!errors) return null;
  return errors[fieldName]?.[0] || null;
};

// Check if field has error
export const hasFieldError = (fieldName: string, errors: Record<string, string[]> | null): boolean => {
  if (!errors) return false;
  return fieldName in errors && errors[fieldName].length > 0;
};
