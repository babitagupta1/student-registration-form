// src/components/forms/Step2_ContactAddress.tsx
import React from 'react';
import type { FormProps } from './types';
import type { IAddress } from '../../types/Student';
import InlineFieldError from '../InlineFieldError';


type Step2Props = FormProps;

// Define a consistent input class for Tailwind for reusability
const inputClass = "w-full border border-gray-300 p-3 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150";
const removeBtnClass = "px-3 py-2 bg-red-600 text-white font-semibold rounded-lg shadow-sm hover:bg-red-700 transition duration-200";

const Step2_ContactAddress: React.FC<Step2Props> = ({ formData, updateFormData, fieldErrors = [] }) => {

  const handleContactChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    updateFormData({ 
      ContactInfo: { ...formData.ContactInfo, [name]: value }
    });
  };

  const handleAddressChange = (index: number, e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const updatedAddresses = formData.Addresses.map((address, i) => {
      if (i === index) {
        return { ...address, [name]: value };
      }
      return address;
    });
    updateFormData({ Addresses: updatedAddresses });
  };
  
  const handleAddAddress = () => {
    const newAddress:IAddress = {
      // Logic to default to Temporary if Permanent already exists, otherwise Permanent
      Type: formData.Addresses.some(a => a.Type === 'Permanent') ? 'Temporary' : 'Permanent', 
      Province: '', District: '', Municipality: '', Ward: '', Street: '', HouseNumber: '',
    };
    updateFormData({ Addresses: [...formData.Addresses, newAddress] });
  };
  
  const handleRemoveAddress = (index: number) => {
    if (formData.Addresses.length === 1) {
        alert("You must have at least one address entry.");
        return;
    }
    const updatedAddresses = formData.Addresses.filter((_, i) => i !== index);
    updateFormData({ Addresses: updatedAddresses });
  };
  
  
  return (
    // Replaced inline style with Tailwind classes for main layout
    <div className="p-6 bg-white rounded-lg shadow-xl border border-gray-100">
      
      <h3 className="text-2xl font-bold mb-6 text-indigo-800">
        2. Contact & Address Information 📞
      </h3>

      {/* --- Contact Section --- */}
      <h4 className="text-xl font-semibold mb-4 text-gray-700 border-b pb-2">Contact Info</h4>
      {/* Replaced inline style with Tailwind grid classes */}
      <div className="grid md:grid-cols-2 gap-4">
          <div>
            <input type="tel" name="PrimaryMobile" value={formData.ContactInfo.PrimaryMobile} onChange={handleContactChange} placeholder="Primary Mobile (Required) *" className={inputClass} />
            <InlineFieldError fieldName="PrimaryMobile" errors={fieldErrors} />
          </div>
          <div>
            <input type="tel" name="SecondaryMobile" value={formData.ContactInfo.SecondaryMobile || ''} onChange={handleContactChange} placeholder="Secondary Mobile (Optional)" className={inputClass} />
            <InlineFieldError fieldName="SecondaryMobile" errors={fieldErrors} />
          </div>
          <div>
            <input type="email" name="Email" value={formData.ContactInfo.Email} onChange={handleContactChange} placeholder="Email (Required) *" className={inputClass} />
            <InlineFieldError fieldName="ContactEmail" errors={fieldErrors} />
          </div>
          <div>
            <input type="email" name="AlternateEmail" value={formData.ContactInfo.AlternateEmail || ''} onChange={handleContactChange} placeholder="Alternate Email (Optional)" className={inputClass} />
            <InlineFieldError fieldName="AlternateEmail" errors={fieldErrors} />
          </div>
      </div>

      {/* Replaced inline style with Tailwind classes */}
      <h4 className="text-xl font-semibold mt-8 mb-4 text-gray-700 border-b pb-2">Addresses (Permanent & Temporary) 🗺️</h4>
      
      {formData.Addresses.map((address, index) => (
        <div 
            key={index} 
            // Replaced inline style with Tailwind classes for dashed border, padding, margin, and rounded corners
            className="border border-dashed border-blue-500 p-4 mb-4 rounded-lg bg-blue-50"
        >
            <h5 className="text-lg font-bold mb-3 text-blue-800">Address #{index + 1} - {address.Type}</h5>
            
            {/* Replaced inline style with Tailwind grid classes */}
            <div className="grid md:grid-cols-3 gap-4">
                <div>
                    <select name="Type" value={address.Type} onChange={(e) => handleAddressChange(index, e)} className={inputClass}>
                        <option value="Permanent">Permanent</option>
                        <option value="Temporary">Temporary</option>
                    </select>
                    <InlineFieldError fieldName="AddressType" errors={fieldErrors} />
                </div>
                <div>
                    <input type="text" name="Province" value={address.Province} onChange={(e) => handleAddressChange(index, e)} placeholder="Province *" className={inputClass} />
                    <InlineFieldError fieldName="Province" errors={fieldErrors} />
                </div>
                <div>
                    <input type="text" name="District" value={address.District} onChange={(e) => handleAddressChange(index, e)} placeholder="District *" className={inputClass} />
                    <InlineFieldError fieldName="District" errors={fieldErrors} />
                </div>
                <div>
                    <input type="text" name="Municipality" value={address.Municipality} onChange={(e) => handleAddressChange(index, e)} placeholder="Municipality *" className={inputClass} />
                    <InlineFieldError fieldName="Municipality" errors={fieldErrors} />
                </div>
                <div>
                    <input type="text" name="Ward" value={address.Ward} onChange={(e) => handleAddressChange(index, e)} placeholder="Ward *" className={inputClass} />
                    <InlineFieldError fieldName="Ward" errors={fieldErrors} />
                </div>
                <div>
                    <input type="text" name="Street" value={address.Street} onChange={(e) => handleAddressChange(index, e)} placeholder="Street *" className={inputClass} />
                    <InlineFieldError fieldName="Street" errors={fieldErrors} />
                </div>
                <div>
                    <input type="text" name="HouseNumber" value={address.HouseNumber} onChange={(e) => handleAddressChange(index, e)} placeholder="House Number *" className={inputClass} />
                    <InlineFieldError fieldName="HouseNumber" errors={fieldErrors} />
                </div>
            </div>

            {formData.Addresses.length > 1 && (
                <button type="button" onClick={() => handleRemoveAddress(index)} 
                    className={`${removeBtnClass} mt-4`}>
                    Remove Address
                </button>
            )}
        </div>
      ))}
      
      <button type="button" onClick={handleAddAddress} 
        className="px-6 py-2 bg-cyan-600 text-white font-semibold rounded-lg shadow-md hover:bg-cyan-700 transition duration-200 mt-2">
        + Add Address
      </button>

      {/* Navigation - Replaced inline style with Tailwind classes */}
      
     
    </div>
  );
};

export default Step2_ContactAddress;