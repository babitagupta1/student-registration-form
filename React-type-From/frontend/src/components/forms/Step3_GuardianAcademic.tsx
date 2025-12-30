// src/components/forms/Step3_GuardianAcademic.tsx
import React from 'react';
import type { FormProps } from './types';
import type { IAcademicHistory, IGuardian } from '../../types/Student';
import InlineFieldError from '../InlineFieldError';


type Step3Props = FormProps;

// Define consistent Tailwind classes for inputs and buttons
const inputClass = "w-full border border-gray-300 p-3 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150";
const removeBtnClass = "px-3 py-2 bg-red-600 text-white font-semibold rounded-lg shadow-sm hover:bg-red-700 transition duration-200";

const Step3_GuardianAcademic: React.FC<Step3Props> = ({ formData, updateFormData, fieldErrors = [] }) => {

    // --- Guardian Logic ---
    const handleGuardianChange = (index: number, e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        const updatedGuardians = formData.Guardians.map((guardian, i) => {
            if (i === index) {
                return { ...guardian, [name]: value };
            }
            return guardian;
        });
        updateFormData({ Guardians: updatedGuardians });
    };

    const handleAddGuardian = () => {
        const newGuardian:IGuardian = { 
            GuardianName: '', GuardianMobile: '', GuardianRelation: '', GuardianType: 'Guardian', Occupation: '',
        };
        updateFormData({ Guardians: [...formData.Guardians, newGuardian] });
    };

    const handleRemoveGuardian = (index: number) => {
        if (formData.Guardians.length === 1) {
            alert("You must have at least one guardian entry.");
            return;
        }
        const updatedGuardians = formData.Guardians.filter((_, i) => i !== index);
        updateFormData({ Guardians: updatedGuardians });
    };

    // --- Academic History Logic ---
    const handleAcademicChange = (index: number, e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        const updatedAcademics = formData.AcademicHistories.map((academic, i) => {
            if (i === index) {
                // Simplified handling for MarksheetPath 
                return { ...academic, [name]: value };
            }
            return academic;
        });
        updateFormData({ AcademicHistories: updatedAcademics });
    };
    
    const handleAddAcademic = () => {
        const newAcademic: IAcademicHistory = {
            Qualification: '', BoardUniversity: '', InstitutionName: '', PassedYear: '', DivisionGPA: '', MarksheetPath: ''
        };
        updateFormData({ AcademicHistories: [...formData.AcademicHistories, newAcademic] });
    };

    const handleRemoveAcademic = (index: number) => {
        const updatedAcademics = formData.AcademicHistories.filter((_, i) => i !== index);
        updateFormData({ AcademicHistories: updatedAcademics });
    };

    

    return (
        // Replaced inline style with Tailwind classes for main layout
        <div className="p-6 bg-white rounded-lg shadow-xl border border-gray-100">
            
            <h3 className="text-2xl font-bold mb-6 text-indigo-800">
                3. Guardian & Academic History 📚
            </h3>

            {/* --- Guardian Section --- */}
            <h4 className="text-xl font-semibold mb-4 text-gray-700 border-b pb-2">Guardian/Parent Information</h4>
            {formData.Guardians.map((guardian, index) => (
                <div 
                    key={index} 
                    // Replaced inline style with Tailwind classes for dashed border, padding, margin, and rounded corners
                    className="border border-dashed border-gray-500 p-4 mb-4 rounded-lg bg-gray-50"
                >
                    <h5 className="text-lg font-bold mb-3 text-gray-800">Guardian #{index + 1} - {guardian.GuardianType}</h5>
                    
                    {/* Replaced inline style with Tailwind grid classes */}
                    <div className="grid md:grid-cols-3 gap-4">
                        <div>
                            <select 
                                name="GuardianType" 
                                value={guardian.GuardianType} 
                                onChange={(e) => handleGuardianChange(index, e)} 
                                className={inputClass} 
                            >
                                <option value="">Relation Type *</option>
                                {['Father', 'Mother', 'Guardian', 'Other'].map(type => <option key={type} value={type}>{type}</option>)}
                            </select>
                            <InlineFieldError fieldName={`Guardian${index}Type`} errors={fieldErrors} />
                        </div>
                        <div>
                            <input 
                                type="text" 
                                name="GuardianName" 
                                value={guardian.GuardianName} 
                                onChange={(e) => handleGuardianChange(index, e)} 
                                placeholder="Name *" 
                                className={inputClass}
                            />
                            <InlineFieldError fieldName={`Guardian${index}Name`} errors={fieldErrors} />
                        </div>
                        <div>
                            <input 
                                type="tel" 
                                name="GuardianMobile" 
                                value={guardian.GuardianMobile} 
                                onChange={(e) => handleGuardianChange(index, e)} 
                                placeholder="Mobile Number *" 
                                className={inputClass}
                            />
                            <InlineFieldError fieldName={`Guardian${index}Mobile`} errors={fieldErrors} />
                        </div>
                        <div>
                            <input 
                                type="text" 
                                name="GuardianRelation" 
                                value={guardian.GuardianRelation} 
                                onChange={(e) => handleGuardianChange(index, e)} 
                                placeholder="Exact Relation *" 
                                className={inputClass} 
                            />
                            <InlineFieldError fieldName={`Guardian${index}Relation`} errors={fieldErrors} />
                        </div>
                        <div>
                            <input 
                                type="text" 
                                name="Occupation" 
                                value={guardian.Occupation || ''} 
                                onChange={(e) => handleGuardianChange(index, e)} 
                                placeholder="Occupation (Optional)" 
                                className={inputClass} 
                            />
                        </div>
                        {/* Filler for layout */}
                        <div className="hidden md:block"/>
                    </div>

                    {formData.Guardians.length > 1 && (
                        <button type="button" onClick={() => handleRemoveGuardian(index)} 
                            className={`${removeBtnClass} mt-4`}>
                            Remove Guardian
                        </button>
                    )}
                </div>
            ))}
            
            <button type="button" onClick={handleAddGuardian} 
                className="px-6 py-2 bg-yellow-500 text-black font-semibold rounded-lg shadow-md hover:bg-yellow-600 transition duration-200 mt-2">
                + Add Guardian
            </button>

            {/* Replaced inline style with Tailwind classes */}
            <hr className="my-8 border-gray-300"/>

            {/* --- Academic History Section --- */}
            <h4 className="text-xl font-semibold mb-4 text-gray-700 border-b pb-2">Academic History (SLC/SEE onwards) 🎓</h4>
            {formData.AcademicHistories.map((academic, index) => (
                <div 
                    key={index} 
                    // Replaced inline style with Tailwind classes for dashed border, padding, margin, and rounded corners
                    className="border border-dashed border-green-500 p-4 mb-4 rounded-lg bg-green-50"
                >
                    <h5 className="text-lg font-bold mb-3 text-green-800">Record #{index + 1}</h5>
                    <div className="grid md:grid-cols-3 gap-4">
                        <div>
                            <input 
                                type="text" 
                                name="Qualification" 
                                value={academic.Qualification} 
                                onChange={(e) => handleAcademicChange(index, e)} 
                                placeholder="Qualification (e.g., SLC, +2) *" 
                                className={inputClass} 
                            />
                            <InlineFieldError fieldName={`AcademicHistory${index}Qualification`} errors={fieldErrors} />
                        </div>
                        <div>
                            <input 
                                type="text" 
                                name="BoardUniversity" 
                                value={academic.BoardUniversity} 
                                onChange={(e) => handleAcademicChange(index, e)} 
                                placeholder="Board/University *" 
                                className={inputClass} 
                            />
                            <InlineFieldError fieldName={`AcademicHistory${index}BoardUniversity`} errors={fieldErrors} />
                        </div>
                        <div>
                            <input 
                                type="text" 
                                name="InstitutionName" 
                                value={academic.InstitutionName} 
                                onChange={(e) => handleAcademicChange(index, e)} 
                                placeholder="Institution Name *" 
                                className={inputClass} 
                            />
                            <InlineFieldError fieldName={`AcademicHistory${index}InstitutionName`} errors={fieldErrors} />
                        </div>
                        <div>
                            <input 
                                type="text" 
                                name="PassedYear" 
                                value={academic.PassedYear} 
                                onChange={(e) => handleAcademicChange(index, e)} 
                                placeholder="Passed Year *" 
                                className={inputClass} 
                            />
                            <InlineFieldError fieldName={`AcademicHistory${index}PassedYear`} errors={fieldErrors} />
                        </div>
                        <div>
                            <input 
                                type="text" 
                                name="DivisionGPA" 
                                value={academic.DivisionGPA} 
                                onChange={(e) => handleAcademicChange(index, e)} 
                                placeholder="Division/GPA/Percentage *" 
                                className={inputClass} 
                            />
                            <InlineFieldError fieldName={`AcademicHistory${index}DivisionGPA`} errors={fieldErrors} />
                        </div>
                        <div>
                            <input 
                                type="text" 
                                name="MarksheetPath" 
                                value={academic.MarksheetPath || ''} 
                                onChange={(e) => handleAcademicChange(index, e)} 
                                placeholder="Marksheet File (Path/URL)" 
                                className={inputClass} 
                            />
                        </div>
                    </div>

                    <button type="button" onClick={() => handleRemoveAcademic(index)} 
                        className={`${removeBtnClass} mt-4`}>
                        Remove Record
                    </button>
                </div>
            ))}

            <button type="button" onClick={handleAddAcademic} 
                className="px-6 py-2 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition duration-200 mt-2">
                + Add Academic Record
            </button>

            
        </div>
    );
};

export default Step3_GuardianAcademic;