// src/components/forms/Step4_Enrollment.tsx
import React from 'react';
import InlineFieldError from '../InlineFieldError';
import type { FormProps } from './types';


type Step4Props = FormProps;

// Define a consistent input class for Tailwind for reusability
const inputClass = "border border-gray-300 p-3 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150";

const Step4_Enrollment: React.FC<Step4Props> = ({ formData, updateFormData, fieldErrors = [] }) => {

    const handleEnrollmentChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        updateFormData({ 
            Enrollment: { ...formData.Enrollment, [name]: value }
        });
    };
    
    const handleDisabilityChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        // Handle number conversion for Percentage
        const updatedValue = name === 'Percentage' ? parseInt(value) || undefined : value;
        updateFormData({ 
            Disability: { ...formData.Disability, [name]: updatedValue }
        });
    };
    
    const handleEthnicityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        updateFormData({ 
            EthnicityInfo: { ...formData.EthnicityInfo, Name: value }
        });
    };
    
    const handleTransportationChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const { value } = e.target;
        updateFormData({ 
            Transportation: { ...formData.Transportation, Method: value }
        });
    };

    const handleEmergencyContactChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        updateFormData({
            EmergencyContact: { ...formData.EmergencyContact, [name]: value }
        });
    };

    

    return (
        // Replaced inline style with Tailwind classes for main layout
        <div className="p-6 bg-white rounded-lg shadow-xl border border-gray-100">
            
            <h3 className="text-2xl font-bold mb-6 text-indigo-800">
                4. Enrollment & Other Details 🎓
            </h3>

            {/* --- Enrollment Section --- */}
            <h4 className="text-xl font-semibold mb-4 text-gray-700 border-b pb-2">Enrollment Information</h4>
            {/* Replaced inline style with Tailwind grid classes */}
            <div className="grid md:grid-cols-3 gap-4">
                <div>
                    <input type="text" name="Faculty" value={formData.Enrollment.Faculty} onChange={handleEnrollmentChange} placeholder="Faculty *" className={inputClass} />
                    <InlineFieldError fieldName="Faculty" errors={fieldErrors} />
                </div>
                <div>
                    <input type="text" name="Program" value={formData.Enrollment.Program} onChange={handleEnrollmentChange} placeholder="Program *" className={inputClass} />
                    <InlineFieldError fieldName="Program" errors={fieldErrors} />
                </div>
                <div>
                    <select name="CourseLevel" value={formData.Enrollment.CourseLevel} onChange={handleEnrollmentChange} className={inputClass}>
                        <option value="">Course Level *</option>
                        <option value="Bachelor">Bachelor</option>
                        <option value="Master">Master</option>
                    </select>
                    <InlineFieldError fieldName="CourseLevel" errors={fieldErrors} />
                </div>
                <div>
                    <input type="text" name="AcademicYear" value={formData.Enrollment.AcademicYear} onChange={handleEnrollmentChange} placeholder="Academic Year *" className={inputClass} />
                    <InlineFieldError fieldName="AcademicYear" errors={fieldErrors} />
                </div>
                <div>
                    <input type="text" name="Semester" value={formData.Enrollment.Semester} onChange={handleEnrollmentChange} placeholder="Semester *" className={inputClass} />
                    <InlineFieldError fieldName="Semester" errors={fieldErrors} />
                </div>
                <div>
                    <input type="text" name="Section" value={formData.Enrollment.Section} onChange={handleEnrollmentChange} placeholder="Section *" className={inputClass} />
                    <InlineFieldError fieldName="Section" errors={fieldErrors} />
                </div>
                <div>
                    <input type="text" name="RollNumber" value={formData.Enrollment.RollNumber} onChange={handleEnrollmentChange} placeholder="Roll Number *" className={inputClass} />
                    <InlineFieldError fieldName="RollNumber" errors={fieldErrors} />
                </div>
                    <div>
                    <input type="text" name="RegistrationNumber" value={formData.Enrollment.RegistrationNumber} onChange={handleEnrollmentChange} placeholder="Registration Number *" className={inputClass} />
                    <InlineFieldError fieldName="RegistrationNumber" errors={fieldErrors} />
                </div>
                <div>
                    <input type="date" name="EnrollDate" value={formData.Enrollment.EnrollDate} onChange={handleEnrollmentChange} className={inputClass} />
                    <InlineFieldError fieldName="EnrollDate" errors={fieldErrors} />
                </div>
                <div>
                    <select name="AcademicStatus" value={formData.Enrollment.AcademicStatus} onChange={handleEnrollmentChange} className={inputClass}>
                        <option value="Active">Active</option>
                        <option value="On Hold">On Hold</option>
                        <option value="Completed">Completed</option>
                    </select>
                    <InlineFieldError fieldName="AcademicStatus" errors={fieldErrors} />
                </div>
            </div>
            
            {/* Replaced inline style with Tailwind classes */}
            <hr className="my-8 border-gray-300"/>

            {/* --- Emergency Contact --- */}
            <h4 className="text-xl font-semibold mb-4 text-gray-700 border-b pb-2">Emergency Contact</h4>
            {/* Replaced inline style with Tailwind grid classes */}
            <div className="grid md:grid-cols-3 gap-4">
                <div>
                    <input type="text" name="ContactName" value={formData.EmergencyContact.ContactName} onChange={handleEmergencyContactChange} placeholder="Contact Name *" className={inputClass} />
                    <InlineFieldError fieldName="EmergencyContactName" errors={fieldErrors} />
                </div>
                <div>
                    <input type="text" name="Relation" value={formData.EmergencyContact.Relation} onChange={handleEmergencyContactChange} placeholder="Relation *" className={inputClass} />
                    <InlineFieldError fieldName="EmergencyContactRelation" errors={fieldErrors} />
                </div>
                <div>
                    <input type="tel" name="ContactNumber" value={formData.EmergencyContact.ContactNumber} onChange={handleEmergencyContactChange} placeholder="Contact Number *" className={inputClass} />
                    <InlineFieldError fieldName="EmergencyContactNumber" errors={fieldErrors} />
                </div>
            </div>

            {/* Replaced inline style with Tailwind classes */}
            <hr className="my-8 border-gray-300"/>
            
            {/* --- Disability, Ethnicity, Transportation --- */}
            <h4 className="text-xl font-semibold mb-4 text-gray-700 border-b pb-2">Other Information</h4>
            {/* Replaced inline style with Tailwind grid classes */}
            <div className="grid md:grid-cols-3 gap-4">
                {/* Disability */}
                <div>
                    <select name="Status" value={formData.Disability.Status} onChange={handleDisabilityChange} className={inputClass}>
                        <option value="None">Disability Status: None</option>
                        <option value="Physical">Physical</option>
                        <option value="Visual">Visual</option>
                        <option value="Hearing">Hearing</option>
                        <option value="Other">Other</option>
                    </select>
                    <InlineFieldError fieldName="DisabilityStatus" errors={fieldErrors} />
                </div>
                <div>
                    <input 
                        type="number" 
                        name="Percentage" 
                        value={formData.Disability.Percentage ?? ''} 
                        onChange={handleDisabilityChange} 
                        placeholder="Percentage (if applicable)" 
                        disabled={formData.Disability.Status === 'None'} 
                        className={`${inputClass} ${formData.Disability.Status === 'None' ? 'bg-gray-100 cursor-not-allowed' : ''}`}
                    />
                </div>

                {/* Ethnicity */}
                <div>
                    <input type="text" name="Name" value={formData.EthnicityInfo.Name} onChange={handleEthnicityChange} placeholder="Ethnicity Name" className={inputClass} />
                    <InlineFieldError fieldName="EthnicityName" errors={fieldErrors} />
                </div>
                
                {/* Transportation */}
                <div>
                    <select name="Method" value={formData.Transportation.Method} onChange={handleTransportationChange} className={inputClass}>
                        <option value="">Transportation Method *</option>
                        <option value="Walk">Walk</option>
                        <option value="Bicycle">Bicycle</option>
                        <option value="Bus">Bus</option>
                        <option value="Private Vehicle">Private Vehicle</option>
                    </select>
                    <InlineFieldError fieldName="TransportationMethod" errors={fieldErrors} />
                </div>
            </div>

            {/* Navigation - Replaced inline style with Tailwind classes */}
            
        </div>
    );
};

export default Step4_Enrollment;