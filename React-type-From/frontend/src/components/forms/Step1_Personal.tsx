// src/components/forms/Step1_Personal.tsx (FIXED)
import React from 'react';
import type { FormProps } from './types';
import InlineFieldError from '../InlineFieldError';

// Helper Type
type Step1Props = FormProps;

const Step1_Personal: React.FC<Step1Props> = ({ formData, updateFormData, fieldErrors = [] }) => {

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        
        // Student Root Fields
        if (['FirstName', 'MiddleName', 'LastName', 'Email', 'Gender'].includes(name)) {
            // Correct: Pass a simple Partial<IStudentProfile>
            updateFormData({ [name]: value });
        } 
        // Personal Details Fields
        else if (['DateOfBirth', 'PlaceOfBirth', 'BloodGroup', 'MaritalStatus', 'Religion'].includes(name)) {
            // Correct: Pass the full PersonalDetails object for replacement
            updateFormData({ 
                PersonalDetails: { 
                    ...formData.PersonalDetails, 
                    [name]: value 
                }
            });
        }
        // Citizenship Info (nested)
        else if (['CitizenshipNumber', 'CitizenshipIssueDate', 'CitizenshipIssueDistrict'].includes(name)) {
            // Correct: Pass the full PersonalDetails object, containing the new CitizenshipInfo object
            updateFormData({ 
                PersonalDetails: { 
                    ...formData.PersonalDetails, // Keep all other PersonalDetails fields (DOB, BloodGroup, etc.)
                    CitizenshipInfo: {
                        ...formData.PersonalDetails.CitizenshipInfo, // Keep other CitizenshipInfo fields
                        [name]: value 
                    }
                }
            });
        }
    };
    
    // ... (handleContinue function remains the same)

    return (
        // ... (UI remains the same)
        <div className="p-6 bg-white rounded-lg shadow-md border border-gray-100">
            
            <h3 className="text-2xl font-bold mb-6 text-indigo-700">
                👤 1. Personal Details 
            </h3>
            
            {/* Student Fields: 3-column responsive grid */}
            <div className="grid md:grid-cols-3 gap-4 mb-4">
                <div>
                    <input type="text" name="FirstName" value={formData.FirstName} onChange={handleChange} placeholder="First Name *" 
                        className="w-full border border-gray-300 p-3 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150" />
                    <InlineFieldError fieldName="FirstName" errors={fieldErrors} />
                </div>
                <div>
                    <input type="text" name="MiddleName" value={formData.MiddleName} onChange={handleChange} placeholder="Middle Name" 
                        className="w-full border border-gray-300 p-3 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150" />
                    <InlineFieldError fieldName="MiddleName" errors={fieldErrors} />
                </div>
                <div>
                    <input type="text" name="LastName" value={formData.LastName} onChange={handleChange} placeholder="Last Name *" 
                        className="w-full border border-gray-300 p-3 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150" />
                    <InlineFieldError fieldName="LastName" errors={fieldErrors} />
                </div>
            </div>
            
            {/* Gender and Email: 3-column layout (1:2 ratio) */}
            <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div>
                    <select name="Gender" value={formData.Gender} onChange={handleChange} 
                        className="w-full border border-gray-300 p-3 rounded-lg bg-white focus:ring-indigo-500 focus:border-indigo-500 transition duration-150">
                        <option value="">Select Gender *</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>
                    <InlineFieldError fieldName="Gender" errors={fieldErrors} />
                </div>
                <div className="col-span-2">
                    <input type="email" name="Email" value={formData.Email} onChange={handleChange} placeholder="Primary Email (Root) *" 
                        className="w-full border border-gray-300 p-3 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"/>
                    <InlineFieldError fieldName="Email" errors={fieldErrors} />
                </div>
            </div>

            <h4 className="text-xl font-semibold mt-6 mb-4 text-gray-700 border-t pt-4">Personal Info</h4>
            
            {/* Personal Info fields: 3-column grid */}
            <div className="grid md:grid-cols-3 gap-4 mb-4">
                <div>
                    <input type="date" name="DateOfBirth" value={formData.PersonalDetails.DateOfBirth} onChange={handleChange} 
                        className="w-full border border-gray-300 p-3 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150" />
                    <InlineFieldError fieldName="DateOfBirth" errors={fieldErrors} />
                </div>
                <div>
                    <input type="text" name="PlaceOfBirth" value={formData.PersonalDetails.PlaceOfBirth} onChange={handleChange} placeholder="Place of Birth *" 
                        className="w-full border border-gray-300 p-3 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150" />
                    <InlineFieldError fieldName="PlaceOfBirth" errors={fieldErrors} />
                </div>
                
                {/* Select fields with consistent styling */}
                <div>
                    <select name="BloodGroup" value={formData.PersonalDetails.BloodGroup} onChange={handleChange}
                        className="w-full border border-gray-300 p-3 rounded-lg bg-white focus:ring-indigo-500 focus:border-indigo-500 transition duration-150">
                        <option value="">Blood Group *</option>
                        {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => <option key={bg} value={bg}>{bg}</option>)}
                    </select>
                    <InlineFieldError fieldName="BloodGroup" errors={fieldErrors} />
                </div>
                <div>
                    <select name="MaritalStatus" value={formData.PersonalDetails.MaritalStatus} onChange={handleChange}
                        className="w-full border border-gray-300 p-3 rounded-lg bg-white focus:ring-indigo-500 focus:border-indigo-500 transition duration-150">
                        <option value="">Marital Status *</option>
                        {['Single', 'Married', 'Divorced', 'Widowed'].map(ms => <option key={ms} value={ms}>{ms}</option>)}
                    </select>
                    <InlineFieldError fieldName="MaritalStatus" errors={fieldErrors} />
                </div>
                <div>
                    <select name="Religion" value={formData.PersonalDetails.Religion} onChange={handleChange}
                        className="w-full border border-gray-300 p-3 rounded-lg bg-white focus:ring-indigo-500 focus:border-indigo-500 transition duration-150">
                        <option value="">Religion *</option>
                        {['Hinduism', 'Buddhism', 'Christianity', 'Islam', 'Other'].map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                    <InlineFieldError fieldName="Religion" errors={fieldErrors} />
                </div>
            </div>

            <h4 className="text-xl font-semibold mt-6 mb-4 text-gray-700 border-t pt-4">Citizenship Info</h4>
            
            {/* Citizenship Info fields: 3-column grid */}
            <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div>
                    <input type="text" name="CitizenshipNumber" value={formData.PersonalDetails.CitizenshipInfo.CitizenshipNumber} onChange={handleChange} placeholder="Citizenship Number *" 
                        className="w-full border border-gray-300 p-3 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150" />
                    <InlineFieldError fieldName="CitizenshipNumber" errors={fieldErrors} />
                </div>
                <div>
                    <input type="date" name="CitizenshipIssueDate" value={formData.PersonalDetails.CitizenshipInfo.CitizenshipIssueDate} onChange={handleChange} 
                        className="w-full border border-gray-300 p-3 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150" />
                    <InlineFieldError fieldName="CitizenshipIssueDate" errors={fieldErrors} />
                </div>
                <div>
                    <input type="text" name="CitizenshipIssueDistrict" value={formData.PersonalDetails.CitizenshipInfo.CitizenshipIssueDistrict} onChange={handleChange} placeholder="Issue District *" 
                        className="w-full border border-gray-300 p-3 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150" />
                    <InlineFieldError fieldName="CitizenshipIssueDistrict" errors={fieldErrors} />
                </div>
            </div>
            
        </div>
    );
};

export default Step1_Personal;