// src/components/forms/Step5_FinancialExtra.tsx
import React, { useState } from 'react';
import InlineFieldError from '../InlineFieldError';
import type { FormProps } from './types';
// Note: IStudentProfile, IExtracurricular, IAchievement are implicitly imported via FormProps 

type Step5Props = FormProps;

// Define consistent Tailwind classes for inputs and buttons
const inputClass = "w-full border border-gray-300 p-3 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150";
const removeBtnClass = "px-3 py-1 bg-red-600 text-white font-semibold rounded-lg shadow-sm hover:bg-red-700 transition duration-200";

const Step5_FinancialExtra: React.FC<Step5Props> = ({ formData, updateFormData, fieldErrors = [] }) => {
    const [wantsScholarship, setWantsScholarship] = useState(!!formData.Financial?.Scholarship);

    // --- Financial & Scholarship Logic ---
    const handleFinancialChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        
        // This handler seems to manage fields from other steps (Disability, Ethnicity) too.
        // It's assumed the corresponding types exist in FormProps/Student.
        if (name === 'FeeCategory') {
            updateFormData({ 
                Financial: { 
                    ...(formData.Financial || {} as any), 
                    FeeCategory: value 
                }
            });
        }
        
        else if (name === 'Status' || name === 'Percentage') {
            const updatedValue = name === 'Percentage' ? parseInt(value) || undefined : value;
            updateFormData({
                Disability: {
                    ...(formData.Disability || {}),
                    [name]: updatedValue
                }
            });
        }
 
        else if (name === 'EthnicityName') {
             updateFormData({
                EthnicityInfo: {
                    ...(formData.EthnicityInfo || {}),
                    Name: value
                }
            });
        }
    };
    
    const handleScholarshipChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        const updatedValue = type === 'number' ? parseFloat(value) || undefined : value; // Amount

        const currentFinancial = formData.Financial || { FeeCategory: '' }; 
        const currentScholarship = currentFinancial.Scholarship || {} as any; 

        updateFormData({
            Financial: {
                ...currentFinancial,
                Scholarship: {
                    ...currentScholarship,
                    [name]: updatedValue,
                }
            }
        });
    };

    // --- Document Upload Handler ---
    const handleDocumentUpload = (e: React.ChangeEvent<HTMLInputElement>, docType: string) => {
        const file = e.target.files ? e.target.files[0] : null;
        if (file) {
            const existingDocs = formData.Documents || [];
            const updatedDocs = [...existingDocs.filter(d => d.Type !== docType), { Type: docType, File: file }];
            updateFormData({ Documents: updatedDocs });
            console.log(`Uploaded ${docType}: ${file.name}`);
        }
    };

    // --- Photo Upload Handler ---
    const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files ? e.target.files[0] : null;
        if (file) {
            updateFormData({ Photo: file });
            console.log(`Uploaded photo: ${file.name}`);
        }
    };
    
    // --- List Management (Extracurricular) ---
    const handleExtracurricularChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        const updatedList = formData.Extracurriculars.map((item, i) => i === index ? { Activity: value } : item);
        updateFormData({ Extracurriculars: updatedList });
    };

    const handleAddExtracurricular = () => {
        updateFormData({ Extracurriculars: [...formData.Extracurriculars, { Activity: '' }] });
    };

    const handleRemoveExtracurricular = (index: number) => {
        const updatedList = formData.Extracurriculars.filter((_, i) => i !== index);
        updateFormData({ Extracurriculars: updatedList });
    };
    
    // --- List Management (Achievement) ---
    const handleAchievementChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type } = e.target;
        const updatedValue = type === 'number' ? parseInt(value) || new Date().getFullYear() : value;
        
        const updatedList = formData.Achievements.map((item, i) => i === index ? { ...item, [name]: updatedValue } : item);
        updateFormData({ Achievements: updatedList });
    };

    const handleAddAchievement = () => {
        updateFormData({ Achievements: [...formData.Achievements, { Title: '', Organization: '', Year: new Date().getFullYear() }] });
    };

    const handleRemoveAchievement = (index: number) => {
        const updatedList = formData.Achievements.filter((_, i) => i !== index);
        updateFormData({ Achievements: updatedList });
    };

    return (
        // Replaced inline style with Tailwind classes for main layout
        <div className="p-6 bg-white rounded-lg shadow-xl border border-gray-100">
            
            <h3 className="text-2xl font-bold mb-6 text-indigo-800">
                 5. Financial, Documents, & Extra Details 
            </h3>

            {/* --- Financial Section --- */}
            <h4 className="text-xl font-semibold mb-4 text-gray-700 border-b pb-2">Financial Information</h4>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                    <input 
                        type="text" 
                        name="FeeCategory" 
                        value={formData.Financial?.FeeCategory || ''} 
                        onChange={handleFinancialChange} 
                        placeholder="Fee Category (e.g., General, Scholarship)" 
                        className={inputClass} 
                    />
                    <InlineFieldError fieldName="FeeCategory" errors={fieldErrors} />
                </div>
                
                <div>
                    <input 
                        type="text" 
                        name="EthnicityName" 
                        value={formData.EthnicityInfo?.Name || ''} 
                        onChange={handleFinancialChange} 
                        placeholder="Ethnicity (e.g., Khas/Arya, Janajati) - Re-entered"
                        className={inputClass} 
                    />
                    <InlineFieldError fieldName="EthnicityName" errors={fieldErrors} />
                </div>
            </div>

            <label className="block my-4">
                <input 
                    type="checkbox" 
                    checked={wantsScholarship} 
                    onChange={(e) => setWantsScholarship(e.target.checked)} 
                    className="mr-2 h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500" 
                />
                <span className="font-bold text-gray-700">Apply for Scholarship?</span>
            </label>

            {wantsScholarship && (
                <div className="border border-dashed border-indigo-500 bg-indigo-50 p-4 rounded-lg mb-6 shadow-inner">
                    <h5 className="text-lg font-bold text-indigo-700 mb-3">Scholarship Details</h5>
                    <div className="grid md:grid-cols-3 gap-4">
                        {/* INPUTS */}
                        <input type="text" name="Type" value={formData.Financial?.Scholarship?.Type || ''} onChange={handleScholarshipChange} placeholder="Scholarship Type *" required className={inputClass} />
                        <input type="text" name="ProviderName" value={formData.Financial?.Scholarship?.ProviderName || ''} onChange={handleScholarshipChange} placeholder="Provider Name *" required className={inputClass} />
                        <input type="number" name="Amount" value={formData.Financial?.Scholarship?.Amount || ''} onChange={handleScholarshipChange} placeholder="Amount *" required className={inputClass} />
                        <input type="text" name="AccountHolder" value={formData.Financial?.Scholarship?.AccountHolder || ''} onChange={handleScholarshipChange} placeholder="Bank Account Holder *" required className={inputClass} />
                        <input type="text" name="BankName" value={formData.Financial?.Scholarship?.BankName || ''} onChange={handleScholarshipChange} placeholder="Bank Name *" required className={inputClass} />
                        <input type="text" name="AccountNumber" value={formData.Financial?.Scholarship?.AccountNumber || ''} onChange={handleScholarshipChange} placeholder="Account Number *" required className={inputClass} />
                        <input type="text" name="Branch" value={formData.Financial?.Scholarship?.Branch || ''} onChange={handleScholarshipChange} placeholder="Branch *" required className={inputClass} />
                        <div className="hidden md:block" /> {/* Grid alignment filler */}
                    </div>
                </div>
            )}
            
            <hr className="my-8 border-gray-300"/>
            
            {/* NEW: Document Upload Section */}
            <h4 className="text-xl font-semibold mb-4 text-gray-700 border-b pb-2">Required Documents & Photo 📑</h4>
            <div className="grid md:grid-cols-2 gap-6 p-4 border border-green-500 bg-green-50 rounded-lg shadow-sm">
                
                {/* 1. Student Photo */}
                <div>
                    <label htmlFor="studentPhoto" className="block mb-1 font-bold text-green-800">1. Student Passport Size Photo *</label>
                    <input 
                        id="studentPhoto"
                        type="file" 
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-100 file:text-green-700 hover:file:bg-green-200"
                    />
                    <p className="text-xs text-gray-500 mt-1">Max size 1MB, JPEG/PNG format.</p>
                </div>
                
                {/* 2. Citizenship/ID */}
                <div>
                    <label htmlFor="studentID" className="block mb-1 font-bold text-green-800">2. Citizenship/National ID Proof *</label>
                    <input 
                        id="studentID"
                        type="file" 
                        accept=".pdf, image/*"
                        onChange={(e) => handleDocumentUpload(e, 'ID')}
                         className="w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-100 file:text-green-700 hover:file:bg-green-200"
                        required
                    />
                    <p className="text-xs text-gray-500 mt-1">PDF or JPEG format.</p>
                </div>
                
                {/* 3. Marksheet */}
                <div>
                    <label htmlFor="marksheet" className="block mb-1 font-bold text-green-800">3. Last Passed Marksheet *</label>
                    <input 
                        id="marksheet"
                        type="file" 
                        accept=".pdf, image/*"
                        onChange={(e) => handleDocumentUpload(e, 'Marksheet')}
                         className="w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-100 file:text-green-700 hover:file:bg-green-200"
                        required
                    />
                    <p className="text-xs text-gray-500 mt-1">PDF or JPEG format.</p>
                </div>
                {/* Filler for 2-column grid */}
                <div />

            </div>
            
            <hr className="my-8 border-gray-300"/>
            
            {/* --- Extracurricular Section --- */}
            <h4 className="text-xl font-semibold mb-4 text-gray-700 border-b pb-2">Extracurricular Activities ⚽</h4>
            {formData.Extracurriculars.map((item, index) => (
                <div key={index} className="flex gap-4 mb-3 items-center">
                    <input 
                        type="text" 
                        value={item.Activity} 
                        onChange={(e) => handleExtracurricularChange(index, e)} 
                        placeholder={`Activity #${index + 1} (e.g., Football, Debate Club)`} 
                        className={inputClass}
                    />
                    <button type="button" onClick={() => handleRemoveExtracurricular(index)} className={removeBtnClass}>
                        Remove
                    </button>
                </div>
            ))}
            <button type="button" onClick={handleAddExtracurricular} 
                className="px-6 py-2 bg-cyan-600 text-white font-semibold rounded-lg shadow-md hover:bg-cyan-700 transition duration-200 mt-2">
                + Add Activity
            </button>

            <hr className="my-8 border-gray-300"/>

            {/* --- Achievement Section --- */}
            <h4 className="text-xl font-semibold mb-4 text-gray-700 border-b pb-2">Achievements/Awards 🥇</h4>
            {formData.Achievements.map((item, index) => (
                <div key={index} className="border border-dashed border-purple-500 bg-purple-50 p-4 mb-4 rounded-lg shadow-sm">
                    <div className="grid md:grid-cols-3 gap-4">
                        {/* INPUTS */}
                        <input type="text" name="Title" value={item.Title} onChange={(e) => handleAchievementChange(index, e)} placeholder="Title/Award Name *" required className={inputClass} />
                        <input type="text" name="Organization" value={item.Organization} onChange={(e) => handleAchievementChange(index, e)} placeholder="Issuing Organization *" required className={inputClass} />
                        <input type="number" name="Year" value={item.Year} onChange={(e) => handleAchievementChange(index, e)} placeholder="Year *" required className={inputClass} />
                    </div>
                    <button type="button" onClick={() => handleRemoveAchievement(index)} className={`${removeBtnClass} mt-4`}>
                        Remove Achievement
                    </button>
                </div>
            ))}
            <button type="button" onClick={handleAddAchievement} 
                className="px-6 py-2 bg-purple-600 text-white font-semibold rounded-lg shadow-md hover:bg-purple-700 transition duration-200 mt-2">
                + Add Achievement
            </button>


            
        </div>
    );
};

export default Step5_FinancialExtra;