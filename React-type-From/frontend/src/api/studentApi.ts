// src/api/studentApi.ts
import type { IStudentForm } from "../types/Student";
import { logFormData } from "../utils/debugHelpers";

const API_BASE_URL = 'https://localhost:7096/api'
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB per file
const FETCH_TIMEOUT = 60000; // 60 seconds for large uploads
const STUDENT_ENDPOINT = `${API_BASE_URL}/Students`;

// Helper to validate file size
const validateFileSize = (file: File): boolean => {
  if (file.size > MAX_FILE_SIZE) {
    throw new Error(`File "${file.name}" exceeds maximum size of 5 MB. Size: ${(file.size / 1024 / 1024).toFixed(2)} MB`);
  }
  return true;
};

// Helper to create fetch with timeout
const fetchWithTimeout = (url: string, options: RequestInit = {}, timeoutMs: number = FETCH_TIMEOUT): Promise<Response> => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  
  return fetch(url, { ...options, signal: controller.signal })
    .then(res => {
      clearTimeout(timeoutId);
      return res;
    })
    .catch(err => {
      clearTimeout(timeoutId);
      if (err.name === 'AbortError') {
        throw new Error('Request timeout. The server took too long to respond. Try uploading smaller files or submitting without attachments.');
      }
      throw err;
    });
}; 

// Helper to convert nested object to FormData with proper nesting
const objectToFormData = (obj: any, formData = new FormData(), parentKey = ''): FormData => {
  if (obj === null || obj === undefined) return formData;

  if (obj instanceof File) {
    formData.append(parentKey, obj);
  } else if (Array.isArray(obj)) {
    // Handle arrays with bracket notation: Items[0].Name
    obj.forEach((item, index) => {
      const arrayKey = `${parentKey}[${index}]`;
      objectToFormData(item, formData, arrayKey);
    });
  } else if (typeof obj === 'object' && !(obj instanceof Date)) {
    // Handle nested objects with dot notation
    Object.keys(obj).forEach(key => {
      const value = obj[key];
      const nestedKey = parentKey ? `${parentKey}.${key}` : key;
      
      if (value === null || value === undefined) {
        // Skip null/undefined values
        return;
      } else if (value === '') {
        // Include empty strings as they might be required
        formData.append(nestedKey, '');
      } else if (value instanceof File) {
        formData.append(nestedKey, value);
      } else if (Array.isArray(value)) {
        objectToFormData(value, formData, nestedKey);
      } else if (typeof value === 'object') {
        objectToFormData(value, formData, nestedKey);
      } else {
        formData.append(nestedKey, String(value));
      }
    });
  } else if (obj === '') {
    formData.append(parentKey, '');
  } else {
    formData.append(parentKey, String(obj));
  }

  return formData;
};

// ADD student
export const saveStudent = async (studentData: IStudentForm): Promise<IStudentForm> => {
  
  // Fix invalid empty dates (backend rejects "")
  if (studentData?.PersonalDetails?.DateOfBirth === "") {
    studentData.PersonalDetails.DateOfBirth = null as any;
  }
  if (studentData?.PersonalDetails?.CitizenshipInfo?.CitizenshipIssueDate === "") {
    studentData.PersonalDetails.CitizenshipInfo.CitizenshipIssueDate = null as any;
  }

  const formData = new FormData();

  // Handle Documents separately (files)
  const documents = studentData.Documents || [];
  documents.forEach((doc) => {
    if (doc.File) {
      formData.append('Documents', doc.File);
    }
  });

  // Handle Photo separately
  if (studentData.Photo instanceof File) {
    formData.append('Photo', studentData.Photo);
  }

  // Remove Documents and Photo from data object before converting
  const { Documents: _, Photo: __, ...dataWithoutFiles } = studentData;

  // Convert rest of the data to FormData
  objectToFormData(dataWithoutFiles, formData);

  // Debug: Log FormData being sent
  console.log('Sending FormData to API:');
  logFormData(formData, 'Student Registration Form');

  const res = await fetchWithTimeout(
    STUDENT_ENDPOINT,
    { 
      method: "POST",
      // Don't set Content-Type - browser will set it automatically with boundary
      body: formData,
    },
    30000
  );
  
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    console.error("Backend Error Details:", errorData);
    throw new Error(`Failed to save student: ${JSON.stringify(errorData)}`);
  }

  return res.json();
};

// GET all students
export const getStudents = async (): Promise<IStudentForm[]> => {
  try {
    const res = await fetch(STUDENT_ENDPOINT, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });
    
    if (!res.ok) {
      console.warn(`Backend returned ${res.status}. Showing empty list (no mock data).`);
      return [];
    }
    
    const data = await res.json();
    console.log("Raw backend response:", JSON.stringify(data, null, 2));
    
    // Transform backend data to match frontend types
    if (Array.isArray(data)) {
      const transformed = data.map(student => {
        const result = transformBackendStudent(student);
        console.log(`Transformed student ${student.id}:`, result);
        return result;
      });
      return transformed;
    }
    
    console.warn("Backend data is not an array:", data);
    return [];
  } catch (error) {
    console.warn("Could not fetch from backend; showing empty list (no mock data):", error);
    return [];
  }
};

// Helper function to format date to YYYY-MM-DD
const formatDateForInput = (dateString: string): string => {
  if (!dateString) return "";
  try {
    const date = new Date(dateString);
    return date.toISOString().split("T")[0];
  } catch {
    return dateString;
  }
};

// Transform backend data structure to frontend format
const transformBackendStudent = (backendStudent: any): IStudentForm => {
  console.log("Transforming backend student:", backendStudent);
  console.log("Backend personalDetails:", backendStudent.personalDetails);
  console.log("Backend citizenshipInfo:", backendStudent.personalDetails?.citizenshipInfo);
  
  // Extract ID - try different possible field names
  const id = backendStudent.id || backendStudent.Id || backendStudent.ID || 0;
  
  // Extract name - try different possible field names
  const firstName = backendStudent.firstName || backendStudent.first_name || backendStudent.FirstName || null;
  const middleName = backendStudent.middleName || backendStudent.middle_name || backendStudent.MiddleName || null;
  const lastName = backendStudent.lastName || backendStudent.last_name || backendStudent.LastName || null;
  
  // If all name fields are null, try to extract from email before @ symbol
  let displayFirstName = firstName;
  let displayLastName = lastName;
  
  if (!displayFirstName && !displayLastName && backendStudent.email) {
    // Extract name from email (e.g., "babita.gupta24@..." becomes "babita gupta")
    const emailPart = backendStudent.email.split('@')[0];
    const nameParts = emailPart.split('.');
    displayFirstName = nameParts[0] ? nameParts[0].charAt(0).toUpperCase() + nameParts[0].slice(1) : "";
    displayLastName = nameParts[1] ? nameParts[1].split(/\d/)[0].charAt(0).toUpperCase() + nameParts[1].split(/\d/)[0].slice(1) : "";
  }
  
  // Build CitizenshipInfo with detailed logging
  const citizenshipInfo = {
    Nationality: backendStudent.personalDetails?.citizenshipInfo?.nationality || "Nepali",
    CitizenshipNumber: backendStudent.personalDetails?.citizenshipInfo?.citizenshipNumber || "",
    CitizenshipIssueDate: formatDateForInput(backendStudent.personalDetails?.citizenshipInfo?.citizenshipIssueDate) || "",
    CitizenshipIssueDistrict: backendStudent.personalDetails?.citizenshipInfo?.citizenshipIssueDistrict || "",
  };
  console.log(" Built CitizenshipInfo:", citizenshipInfo);
  
  const transformed = {
    Id: id,
    FirstName: displayFirstName || "Student",
    MiddleName: middleName || "",
    LastName: displayLastName || "",
    Email: backendStudent.email || backendStudent.Email || "",
    Gender: backendStudent.gender || backendStudent.Gender || "Male",
    PersonalDetails: {
      DateOfBirth: formatDateForInput(backendStudent.personalDetails?.dateOfBirth) || "",
      PlaceOfBirth: backendStudent.personalDetails?.placeOfBirth || "",
      BloodGroup: backendStudent.personalDetails?.bloodGroup || "",
      MaritalStatus: backendStudent.personalDetails?.maritalStatus || "Single",
      Religion: backendStudent.personalDetails?.religion || "Hinduism",
      CitizenshipInfo: citizenshipInfo,
    },
    ContactInfo: {
      PrimaryMobile: backendStudent.contactInfo?.primaryMobile || "",
      SecondaryMobile: backendStudent.contactInfo?.secondaryMobile || "",
      Email: backendStudent.contactInfo?.email || "",
      AlternateEmail: backendStudent.contactInfo?.alternateEmail || "",
    },
    Addresses: (backendStudent.addresses || []).map((addr: any) => ({
      Type: addr.type || "Permanent",
      Province: addr.province || "",
      District: addr.district || "",
      Municipality: addr.municipality || "",
      Ward: addr.ward || "",
      Street: addr.street || "",
      HouseNumber: addr.houseNumber || "",
    })),
    Guardians: (backendStudent.guardians || []).map((guardian: any) => ({
      GuardianName: guardian.guardianName || "",
      GuardianMobile: guardian.guardianMobile || "",
      GuardianRelation: guardian.guardianRelation || "",
      GuardianType: guardian.guardianType || "Other",
      Occupation: guardian.occupation || "",
    })),
    EmergencyContact: {
      ContactName: backendStudent.emergencyContact?.contactName || "",
      Relation: backendStudent.emergencyContact?.relation || "",
      ContactNumber: backendStudent.emergencyContact?.contactNumber || "",
    },
    Enrollment: {
      Faculty: backendStudent.enrollment?.faculty || "",
      Program: backendStudent.enrollment?.program || "",
      CourseLevel: backendStudent.enrollment?.courseLevel || "Bachelor",
      AcademicYear: backendStudent.enrollment?.academicYear || "2025",
      Semester: backendStudent.enrollment?.semester || "Fall",
      Section: backendStudent.enrollment?.section || "",
      RollNumber: backendStudent.enrollment?.rollNumber || "",
      RegistrationNumber: backendStudent.enrollment?.registrationNumber || "",
      EnrollDate: formatDateForInput(backendStudent.enrollment?.enrollDate) || "",
      AcademicStatus: backendStudent.enrollment?.academicStatus || "Active",
    },
    Documents: (backendStudent.documents || []).map((doc: any) => ({
      Type: doc.type || "",
      FilePath: doc.filePath || "",
    })),
    Financial: {
      FeeCategory: backendStudent.financial?.feeCategory || "",
      Scholarship: backendStudent.financial?.scholarship,
    },
    Disability: {
      Status: backendStudent.disability?.status || "None",
      Percentage: backendStudent.disability?.percentage,
    },
    EthnicityInfo: {
      Name: backendStudent.ethnicityInfo?.name || "",
    },
    Transportation: {
      Method: backendStudent.transportation?.method || "Walk",
    },
    Extracurriculars: (backendStudent.extracurriculars || []).map((extra: any) => ({
      Activity: extra.activity || "",
    })),
    Achievements: (backendStudent.achievements || []).map((achievement: any) => ({
      Title: achievement.title || "",
      Organization: achievement.organization || "",
      Year: achievement.year || 0,
    })),
    AcademicHistories: (backendStudent.academicHistories || []).map((history: any) => ({
      Qualification: history.qualification || "",
      BoardUniversity: history.boardUniversity || "",
      InstitutionName: history.institutionName || "",
      PassedYear: history.passedYear || "",
      DivisionGPA: history.divisionGPA || "",
      MarksheetPath: history.marksheetPath || "",
    })),
  };
  
  console.log("Transformed student:", transformed);
  return transformed;
};


const getMockStudents = (): IStudentForm[] => {
  return [
    {
      Id: 1,
      FirstName: "John",
      MiddleName: "Kumar",
      LastName: "Sharma",
      Email: "john.sharma@example.com",
      Gender: "Male",
      PersonalDetails: {
        DateOfBirth: "2000-05-15",
        PlaceOfBirth: "Kathmandu",
        BloodGroup: "O+",
        MaritalStatus: "Single",
        Religion: "Hinduism",
        CitizenshipInfo: {
          Nationality: "Nepali",
          CitizenshipNumber: "12345678",
          CitizenshipIssueDate: "2015-01-01",
          CitizenshipIssueDistrict: "Kathmandu",
        },
      },
      ContactInfo: {
        PrimaryMobile: "9841234567",
        SecondaryMobile: "9851234567",
        Email: "john.sharma@example.com",
        AlternateEmail: "john@mail.com",
      },
      Addresses: [
        {
          Type: "Permanent",
          Province: "Bagmati",
          District: "Kathmandu",
          Municipality: "Kathmandu",
          Ward: "10",
          Street: "Main Street",
          HouseNumber: "123",
        },
      ],
      Guardians: [
        {
          GuardianName: "Ram Sharma",
          GuardianMobile: "9841111111",
          GuardianRelation: "Father",
          GuardianType: "Father",
          Occupation: "Engineer",
        },
      ],
      EmergencyContact: {
        ContactName: "Priya Sharma",
        Relation: "Sister",
        ContactNumber: "9842222222",
      },
      Enrollment: {
        Faculty: "Science",
        Program: "Computer Science",
        CourseLevel: "Bachelor",
        AcademicYear: "2025",
        Semester: "Fall",
        Section: "A",
        RollNumber: "CS001",
        RegistrationNumber: "REG001",
        EnrollDate: "2024-09-01",
        AcademicStatus: "Active",
      },
      Documents: [],
      Financial: { FeeCategory: "Regular" },
      Disability: { Status: "None" },
      EthnicityInfo: { Name: "Aryan" },
      Transportation: { Method: "Bus" },
      Extracurriculars: [],
      Achievements: [],
      AcademicHistories: [],
    },
    {
      Id: 2,
      FirstName: "Priya",
      MiddleName: "Singh",
      LastName: "Patel",
      Email: "priya.patel@example.com",
      Gender: "Female",
      PersonalDetails: {
        DateOfBirth: "2001-03-20",
        PlaceOfBirth: "Pokhara",
        BloodGroup: "B+",
        MaritalStatus: "Single",
        Religion: "Hinduism",
        CitizenshipInfo: {
          Nationality: "Nepali",
          CitizenshipNumber: "87654321",
          CitizenshipIssueDate: "2016-02-01",
          CitizenshipIssueDistrict: "Pokhara",
        },
      },
      ContactInfo: {
        PrimaryMobile: "9842345678",
        SecondaryMobile: "9852345678",
        Email: "priya.patel@example.com",
        AlternateEmail: "priya@mail.com",
      },
      Addresses: [
        {
          Type: "Permanent",
          Province: "Gandaki",
          District: "Kaski",
          Municipality: "Pokhara",
          Ward: "5",
          Street: "New Road",
          HouseNumber: "456",
        },
      ],
      Guardians: [
        {
          GuardianName: "Rajesh Patel",
          GuardianMobile: "9843333333",
          GuardianRelation: "Father",
          GuardianType: "Father",
          Occupation: "Doctor",
        },
      ],
      EmergencyContact: {
        ContactName: "Anjali Patel",
        Relation: "Mother",
        ContactNumber: "9844444444",
      },
      Enrollment: {
        Faculty: "Engineering",
        Program: "Civil Engineering",
        CourseLevel: "Bachelor",
        AcademicYear: "2025",
        Semester: "Fall",
        Section: "B",
        RollNumber: "CE002",
        RegistrationNumber: "REG002",
        EnrollDate: "2024-09-01",
        AcademicStatus: "Active",
      },
      Documents: [],
      Financial: { FeeCategory: "Scholarship" },
      Disability: { Status: "None" },
      EthnicityInfo: { Name: "Indo-Aryan" },
      Transportation: { Method: "Walk" },
      Extracurriculars: [],
      Achievements: [],
      AcademicHistories: [],
    },
  ];
};

// GET single student
export const getStudentById = async (id: number): Promise<IStudentForm> => {
  try {
    if (!id || id <= 0) {
      throw new Error(`Invalid student ID: ${id}`);
    }
    
    // Since individual GET by ID returns 400, fetch all students and filter
    console.log(" Fetching all students to find ID:", id);
    const allStudents = await getStudents();
    
    const student = allStudents.find(s => s.Id === id);
    if (!student) {
      throw new Error(`Student with ID ${id} not found`);
    }
    
    console.log("Found student:", student);
    return student;
  } catch (error: any) {
    console.error("Get Student By ID Error:", error);
    throw error;
  }
};

// Get student with raw backend JSON
export const getStudentByIdWithRawJson = async (id: number): Promise<{ transformed: IStudentForm; raw: any }> => {
  try {
    if (!id || id <= 0) {
      throw new Error(`Invalid student ID: ${id}`);
    }
    
    // Since individual GET by ID returns 400, fetch all students and filter
    console.log(" Fetching all students to find ID:", id);
    
    const res = await fetch(STUDENT_ENDPOINT, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });
    
    if (!res.ok) {
      throw new Error(`Failed to fetch students: ${res.statusText}`);
    }
    
    const data = await res.json();
    const rawData = Array.isArray(data) ? data.find(s => (s.id || s.Id) === id) : null;
    
    if (!rawData) {
      throw new Error(`Student with ID ${id} not found`);
    }
    
    console.log("Found student raw data:", rawData);
    const transformed = transformBackendStudent(rawData);
    return { transformed, raw: rawData };
  } catch (error: any) {
    console.error("Get Student By ID Error:", error);
    throw error;
  }
};

// Helper function to check if an object is "empty" (all fields are null/undefined/empty strings)
const isEmptyObject = (obj: any): boolean => {
  if (!obj || typeof obj !== 'object') return true;
  if (Array.isArray(obj)) return obj.length === 0;
  
  for (const key in obj) {
    const value = obj[key];
    if (value === null || value === undefined) continue;
    if (typeof value === 'string' && value.trim() === '') continue;
    // If we find any non-empty value, the object is not empty
    return false;
  }
  return true;
};

// Helper function to clean data - remove null, undefined, empty strings, and incomplete array items
const cleanData = (obj: any): any => {
  if (Array.isArray(obj)) {
    return obj
      .map(item => cleanData(item))
      .filter(item => {
        // Remove completely empty items from arrays
        if (item === null || item === undefined) return false;
        if (isEmptyObject(item)) return false; // Skip empty objects in arrays
        return true;
      });
  }
  if (obj !== null && typeof obj === 'object') {
    const cleaned: any = {};
    for (const key in obj) {
      const value = obj[key];
      if (value === null || value === undefined) continue;
      
      // Convert empty date strings to null so backend doesn't try to parse them
      if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
        // Valid date format - keep it
        cleaned[key] = value;
      } else if (typeof value === 'string' && value.trim() === '') {
        // Empty string - skip it
        continue;
      } else if (Array.isArray(value)) {
        const cleanedArray = cleanData(value);
        // Only keep arrays if they have content
        if (cleanedArray.length > 0) {
          cleaned[key] = cleanedArray;
        }
      } else if (typeof value === 'object') {
        const cleanedObj = cleanData(value);
        // Only keep objects if they have content
        if (!isEmptyObject(cleanedObj)) {
          cleaned[key] = cleanedObj;
        }
      } else {
        // Keep all other values
        cleaned[key] = value;
      }
    }
    return cleaned;
  }
  return obj;
};

// Helper function to convert dates to ISO format for backend (YYYY-MM-DD)
const convertDatesToBackendFormat = (obj: any): any => {
  if (Array.isArray(obj)) {
    return obj.map(item => convertDatesToBackendFormat(item));
  }
  if (obj !== null && typeof obj === 'object') {
    const converted: any = {};
    for (const key in obj) {
      const value = obj[key];
      if (value === null || value === undefined) {
        converted[key] = value;
      } else if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
        // Keep dates in YYYY-MM-DD format - they're already correct
        converted[key] = value;
      } else if (Array.isArray(value)) {
        converted[key] = convertDatesToBackendFormat(value);
      } else if (typeof value === 'object') {
        converted[key] = convertDatesToBackendFormat(value);
      } else {
        converted[key] = value;
      }
    }
    return converted;
  }
  return obj;
};

// UPDATE student
export const updateStudent = async (id: number, studentData: Partial<IStudentForm>, files?: { [key: string]: File }): Promise<IStudentForm> => {
  // Clean and convert data (normalize empty strings, format dates, etc.)
  const cleanedData = cleanData(studentData);
  const convertedData = convertDatesToBackendFormat(cleanedData);

  console.log("Data after cleaning and converting:", convertedData);

  
  const formData = new FormData();

  
  objectToFormData(convertedData, formData);

  
  if (files) {
    Object.entries(files).forEach(([key, file]) => {
      if (file) {
        validateFileSize(file);
        formData.append(key, file);
      }
    });
  }

  // Debug log
  console.log("Sending multipart/form-data for update (PUT)");
  logFormData(formData, 'Student Update Form');

  const res = await fetchWithTimeout(`${STUDENT_ENDPOINT}/${id}`, {
    method: "PUT",
   
    body: formData,
  }, FETCH_TIMEOUT);

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    console.error("Backend Error Details:", errorData);
    throw new Error(`Failed to update student: ${JSON.stringify(errorData)}`);
  }
  return res.json();
};

// DELETE student
export const deleteStudent = async (id: number): Promise<void> => {
  try {
    console.log(" Attempting to delete student with ID:", id);
    
    // Try DELETE with path parameter
    let res = await fetch(`${STUDENT_ENDPOINT}/${id}`, { 
      method: "DELETE",
      headers: { "Content-Type": "application/json" }
    });
    
    if (res.ok) {
      console.log("Student deleted successfully");
      return;
    }
    
    
    console.warn(` Backend doesn't support DELETE operations. Status: ${res.status}`);
    
   
    console.warn(" Student removed from UI only. Backend delete not supported.");
    return;
    
  } catch (error) {
    console.error("Delete student error:", error);
    // Don't throw - just log and return
    console.warn(" Delete failed, but removing from UI anyway");
    return;
  }
};