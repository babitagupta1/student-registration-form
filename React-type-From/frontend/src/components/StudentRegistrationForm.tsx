import React, { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import Step1_Personal from "./forms/Step1_Personal";
import Step2_ContactAddress from "./forms/Step2_ContactAddress";
import Step3_GuardianAcademic from "./forms/Step3_GuardianAcademic";
import Step4_Enrollment from "./forms/Step4_Enrollment";
import Step5_FinancialExtra from "./forms/Step5_FinancialExtra";
import ValidationError from "./ValidationError";

import { saveStudent } from "../api/studentApi";
import type { IStudentForm } from "../types/Student";
import { validateStep, type StepValidationError } from "../utils/stepValidation";


const initialStudentProfile: IStudentForm= {
  FirstName: "", MiddleName: "", LastName: "", Email: "", Gender: "Male",
  PersonalDetails: { 
    DateOfBirth: "", PlaceOfBirth: "", BloodGroup: "", MaritalStatus: "Single", Religion: "Hinduism", 
    CitizenshipInfo: { Nationality: "Nepali", CitizenshipNumber: "", CitizenshipIssueDate: "", CitizenshipIssueDistrict: "" } 
  },
  ContactInfo: { PrimaryMobile: "", SecondaryMobile: "", Email: "", AlternateEmail: "" },
  Addresses: [{ Type: "Permanent", Province: "", District: "", Municipality: "", Ward: "", Street: "", HouseNumber: "" }],
  Guardians: [{ GuardianName: "", GuardianMobile: "", GuardianRelation: "Father", GuardianType: "Father" }],
  EmergencyContact: { ContactName: "", Relation: "", ContactNumber: "" },
  

  Enrollment: { 
    Faculty: "", Program: "", CourseLevel: "Bachelor", AcademicYear: "2025", Semester: "Fall", 
    Section: "", RollNumber: "", RegistrationNumber: "", EnrollDate: "", AcademicStatus: "Active" 
  },
  
  Documents: [], Financial: { FeeCategory: "", Scholarship: undefined }, Disability: { Status: "None" }, EthnicityInfo: { Name: "" }, Transportation: { Method: "Walk" }, Extracurriculars: [], Achievements: [], AcademicHistories: []
};

const StudentRegistrationForm: React.FC = () => {
  const [formData, setFormData] = useState<IStudentForm>(initialStudentProfile);
  const [currentStep, setCurrentStep] = useState(1);
  const [validationErrors, setValidationErrors] = useState<Record<string, string[]> | null>(null);
  const [stepErrors, setStepErrors] = useState<StepValidationError[]>([]);
  const totalSteps = 5;
  const navigate = useNavigate();

  const updateFormData = (newData: Partial<IStudentForm>) => {
    setFormData(prev => ({ ...prev, ...newData }));
    // Clear validation errors when user starts typing
    setValidationErrors(null);
    setStepErrors([]);
  };

  const handleBack = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const handleNext = () => {
    // Validate current step before proceeding
    const errors = validateStep(currentStep, formData);
    
    if (errors.length > 0) {
      setStepErrors(errors);
      return;
    }
    
    // Clear errors if validation passes
    setStepErrors([]);
    setCurrentStep(prev => Math.min(prev + 1, totalSteps));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (currentStep !== totalSteps) return;

    const cleanedData: Partial<IStudentForm> = { ...formData };

    
    if (!cleanedData.Extracurriculars || cleanedData.Extracurriculars.length === 0) {
      delete cleanedData.Extracurriculars;
    }
    if (!cleanedData.Achievements || cleanedData.Achievements.length === 0) {
      delete cleanedData.Achievements;
    }
    if (!cleanedData.AcademicHistories || cleanedData.AcademicHistories.length === 0) {
      delete cleanedData.AcademicHistories;
    }
    if (!cleanedData.Documents || cleanedData.Documents.length === 0) {
      delete cleanedData.Documents;
    }

   
    if (cleanedData.Financial) {
      if (!cleanedData.Financial.Scholarship) {
        cleanedData.Financial = { FeeCategory: cleanedData.Financial.FeeCategory || "" };
      }
    }

    
    if (cleanedData.Disability && cleanedData.Disability.Status === "None") {
      delete cleanedData.Disability;
    }
    
    
    if (cleanedData.PersonalDetails && cleanedData.PersonalDetails.DateOfBirth === "") {
        cleanedData.PersonalDetails.DateOfBirth = null as any; 
    }
    if (cleanedData.Enrollment && cleanedData.Enrollment.EnrollDate === "") {
        cleanedData.Enrollment.EnrollDate = null as any;
    }


    try {
      await saveStudent(cleanedData as IStudentForm); 
      
      // Success - clear errors and reset form
      setValidationErrors(null);
      alert("Student Registered Successfully!");
      setFormData(initialStudentProfile);
      setCurrentStep(1);
      navigate("/students");
    } catch (err: any) {
      console.error("API Error Response:", err);
      
      // Parse backend validation errors if available
      if (err.message) {
        try {
          const errorData = JSON.parse(err.message.replace(/^Error: Failed to save student: /, ''));
          if (errorData.errors && typeof errorData.errors === 'object') {
            // Set validation errors for display
            setValidationErrors(errorData.errors);
            console.log("Validation errors:", errorData.errors);
            return;
          }
        } catch {
          // If JSON parsing fails, show generic error
          alert(err.message || "Failed to register student");
        }
      }
      
      alert("An error occurred. Please check the form for missing required fields.");
    }
  };

  const renderStep = () => {
    const stepProps = { formData, updateFormData, onNext: handleNext, onBack: handleBack, fieldErrors: stepErrors };
    switch (currentStep) {
      case 1: return <Step1_Personal {...stepProps} />;
      case 2: return <Step2_ContactAddress {...stepProps} />;
      case 3: return <Step3_GuardianAcademic {...stepProps} />;
      case 4: return <Step4_Enrollment {...stepProps} />;
      case 5: return <Step5_FinancialExtra {...stepProps} />;
      default: return <div>Error: Invalid Step</div>;
    }
  };


return (
    <>
      {/* Validation Error Display */}
      {validationErrors && <ValidationError errors={validationErrors} />}
      
    <form 
        onSubmit={handleSubmit} 
        
        style={{ 
            maxWidth: '800px', 
            margin: '40px auto', 
            padding: '25px', 
            border: '1px solid #dee2e6', 
            borderRadius: '8px',
            boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)'
        }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ textAlign: 'center', color: '#007bff', marginBottom: '0', flex: 1 }}>
            Student Registration - Step {currentStep} of {totalSteps}
        </h2>
        <button
          type="button"
          onClick={() => navigate('/students')}
          style={{
            padding: '10px 16px',
            backgroundColor: '#17a2b8',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '14px',
            whiteSpace: 'nowrap'
          }}
        >
          👥 View All Students
        </button>
      </div>
      
      {/* Progress Bar */}
      <div style={{ height: '5px', backgroundColor: '#e9ecef', marginBottom: '20px' }}>
          <div 
              style={{ 
                  width: `${(currentStep / totalSteps) * 100}%`, 
                  height: '100%', 
                  backgroundColor: '#28a745', 
                  transition: 'width 0.3s'
              }} 
          />
      </div>

      
      {renderStep()}

      
      {/* Navigation Buttons */}
      <div 
          style={{ display: 'flex', justifyContent: 'space-between', marginTop: '30px', paddingTop: '15px', borderTop: '1px solid #eee' }}
      >
        {currentStep > 1 && (
            <button 
                type="button" 
                onClick={handleBack} 
                style={{ padding: '10px 20px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
                ⬅️ Previous
            </button>
        )}
        
        {currentStep < totalSteps
          ? (
            <button 
                type="button" 
                onClick={handleNext} 
                style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginLeft: currentStep === 1 ? 'auto' : '0' }}
            >
                Next ➡️
            </button>
          ) : (
            <button 
                type="submit" 
                style={{ padding: '10px 20px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}
            >
                ✅ Submit
            </button>
          )
        }
      </div>
    </form>
    </>
  );
};

export default StudentRegistrationForm;