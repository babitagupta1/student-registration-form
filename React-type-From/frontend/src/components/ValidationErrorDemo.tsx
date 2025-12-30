import React, { useState } from 'react';
import { showValidationErrors, displayErrorsTable, prettyPrintErrors } from '../types/errorDisplay';
import type { IStudentForm } from '../types/Student';

/**
 * Demo component to show validation errors
 * Useful for testing and understanding how errors work
 */
const ValidationErrorDemo: React.FC = () => {
  const [errors, setErrors] = useState<Record<string, string[]> | null>(null);

  // Sample incomplete data
  const incompleteData: IStudentForm = {
    FirstName: '',
    MiddleName: '',
    LastName: '',
    Email: 'invalid-email',
    Gender: 'Male',
    PersonalDetails: {
      DateOfBirth: '',
      PlaceOfBirth: '',
      BloodGroup: '',
      MaritalStatus: '',
      Religion: '',
      CitizenshipInfo: {
        Nationality: '',
        CitizenshipNumber: '',
        CitizenshipIssueDate: '',
        CitizenshipIssueDistrict: ''
      }
    },
    ContactInfo: {
      PrimaryMobile: '123', // Invalid - should be 10 digits
      SecondaryMobile: '',
      Email: '',
      AlternateEmail: ''
    },
    Addresses: [
      {
        Type: 'Permanent',
        Province: '',
        District: '',
        Municipality: '',
        Ward: '',
        Street: '',
        HouseNumber: ''
      }
    ],
    Guardians: [
      {
        GuardianName: '',
        GuardianMobile: '',
        GuardianRelation: 'Father',
        GuardianType: 'Father'
      }
    ],
    EmergencyContact: {
      ContactName: '',
      Relation: '',
      ContactNumber: ''
    },
    Enrollment: {
      Faculty: '',
      Program: '',
      CourseLevel: '',
      AcademicYear: '',
      Semester: '',
      Section: '',
      RollNumber: '',
      RegistrationNumber: '',
      EnrollDate: '',
      AcademicStatus: 'Active'
    },
    Financial: {
      FeeCategory: '',
      Scholarship: undefined
    },
    Disability: {
      Status: 'None'
    },
    EthnicityInfo: {
      Name: ''
    },
    Transportation: {
      Method: 'Walk'
    },
    Documents: [],
    Extracurriculars: [],
    Achievements: [],
    AcademicHistories: []
  };

  const handleShowErrors = () => {
    // Show errors in console
    const formattedErrors = showValidationErrors(incompleteData);
    setErrors(formattedErrors);

    // Also display in different formats
    console.log('\n--- Table Format ---');
    displayErrorsTable(formattedErrors);

    console.log('\n--- Pretty Print ---');
    prettyPrintErrors(formattedErrors);
  };

  return (
    <div style={{
      maxWidth: '800px',
      margin: '20px auto',
      padding: '20px',
      backgroundColor: '#f5f5f5',
      borderRadius: '8px'
    }}>
      <h2>Validation Error Demo</h2>

      <button
        onClick={handleShowErrors}
        style={{
          padding: '10px 20px',
          backgroundColor: '#d32f2f',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '14px',
          marginBottom: '20px'
        }}
      >
        Test Validation & Show Errors
      </button>

      <p style={{ color: '#666' }}>
        💡 Click the button above, then open browser console (F12) to see error details
      </p>

      {errors && (
        <div style={{
          backgroundColor: '#fee',
          border: '2px solid #d32f2f',
          borderRadius: '4px',
          padding: '16px',
          marginTop: '20px'
        }}>
          <h3 style={{ color: '#d32f2f', marginTop: 0 }}>
            Found {Object.keys(errors).length} validation errors
          </h3>

          {Object.entries(errors).map(([field, messages]) => (
            <div key={field} style={{ marginBottom: '12px' }}>
              <strong style={{ color: '#c62828' }}>{field}:</strong>
              <ul style={{ margin: '4px 0 0 0', paddingLeft: '20px' }}>
                {messages.map((msg, idx) => (
                  <li key={idx} style={{ color: '#d32f2f', fontSize: '14px' }}>
                    {msg}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      <div style={{
        backgroundColor: 'white',
        border: '1px solid #ddd',
        borderRadius: '4px',
        padding: '12px',
        marginTop: '20px',
        fontSize: '12px',
        fontFamily: 'monospace'
      }}>
        <strong>How to use:</strong>
        <pre style={{ margin: '8px 0', whiteSpace: 'pre-wrap' }}>
{`import { showValidationErrors } from '../types/errorDisplay';

const errors = showValidationErrors(formData);
// Logs detailed errors to console
// Returns: { "FirstName": ["error msg"], ... }

// Display errors in UI
setErrors(errors);`}
        </pre>
      </div>
    </div>
  );
};

export default ValidationErrorDemo;
