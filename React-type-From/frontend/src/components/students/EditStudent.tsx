import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getStudentById, updateStudent } from "../../api/studentApi";
import type { IStudentForm } from "../../types/Student";

const EditStudent: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<IStudentForm | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [files, setFiles] = useState<{ [key: string]: File }>({});

  const styles = {
    container: {
      maxWidth: "1200px",
      margin: "30px auto",
      padding: "30px",
      backgroundColor: "#f8f9fa",
      borderRadius: "8px",
      boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    },
    header: {
      textAlign: "center" as const,
      marginBottom: "30px",
      borderBottom: "2px solid #007bff",
      paddingBottom: "15px",
    },
    title: {
      fontSize: "28px",
      fontWeight: "bold",
      color: "#333",
      margin: "0 0 10px 0",
    },
    subtitle: {
      fontSize: "14px",
      color: "#666",
    },
    section: {
      backgroundColor: "white",
      padding: "20px",
      marginBottom: "20px",
      borderRadius: "6px",
      border: "1px solid #dee2e6",
    },
    sectionTitle: {
      fontSize: "18px",
      fontWeight: "bold",
      color: "#007bff",
      marginBottom: "15px",
      borderBottom: "1px solid #e9ecef",
      paddingBottom: "10px",
    },
    formGroup: {
      marginBottom: "15px",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "15px",
    },
    fullWidth: {
      gridColumn: "1 / -1",
    },
    label: {
      display: "block",
      marginBottom: "5px",
      fontWeight: "600",
      color: "#333",
      fontSize: "14px",
    },
    input: {
      width: "100%",
      padding: "10px",
      border: "1px solid #ddd",
      borderRadius: "4px",
      fontSize: "14px",
      boxSizing: "border-box" as const,
    },
    textarea: {
      width: "100%",
      padding: "10px",
      border: "1px solid #ddd",
      borderRadius: "4px",
      fontSize: "14px",
      boxSizing: "border-box" as const,
      minHeight: "80px",
      fontFamily: "Arial, sans-serif",
    },
    arraySection: {
      backgroundColor: "#f8f9fa",
      padding: "15px",
      borderRadius: "4px",
      marginBottom: "15px",
      border: "1px solid #dee2e6",
    },
    arrayItem: {
      backgroundColor: "white",
      padding: "15px",
      marginBottom: "10px",
      borderRadius: "4px",
      border: "1px solid #dee2e6",
    },
    buttonGroup: {
      display: "flex",
      gap: "10px",
      justifyContent: "center",
      marginTop: "30px",
    },
    submitButton: {
      padding: "12px 30px",
      backgroundColor: "#28a745",
      color: "white",
      border: "none",
      borderRadius: "4px",
      fontSize: "16px",
      fontWeight: "bold",
      cursor: "pointer",
    },
    cancelButton: {
      padding: "12px 30px",
      backgroundColor: "#6c757d",
      color: "white",
      border: "none",
      borderRadius: "4px",
      fontSize: "16px",
      fontWeight: "bold",
      cursor: "pointer",
    },
    loadingContainer: {
      textAlign: "center" as const,
      padding: "50px",
      fontSize: "18px",
      color: "#666",
    },
    errorContainer: {
      maxWidth: "600px",
      margin: "50px auto",
      padding: "20px",
      backgroundColor: "#f8d7da",
      color: "#721c24",
      border: "1px solid #f5c6cb",
      borderRadius: "4px",
      textAlign: "center" as const,
    },
  };

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    getStudentById(Number(id))
      .then((student) => {
        console.log("Loaded student data:", student);
        setFormData(student);
        setError("");
      })
      .catch((err) => {
        setError(`Failed to load student: ${err.message}`);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div style={styles.loadingContainer}>Loading student data...</div>;
  if (error) return <div style={styles.errorContainer}>{error}</div>;
  if (!formData) return <div style={styles.errorContainer}>No student data found</div>;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const keys = name.split(".");

    setFormData((prev) => {
      if (!prev) return prev;

      if (keys.length === 1) {
        return { ...prev, [name]: value };
      } else if (keys.length === 2) {
        const [parent, child] = keys;
        const parentData = prev[parent as keyof IStudentForm];
        if (typeof parentData === "object" && parentData !== null) {
          return {
            ...prev,
            [parent]: { ...parentData, [child]: value },
          };
        }
      } else if (keys.length === 3) {
        // Handle 3-level nested objects like PersonalDetails.CitizenshipInfo.CitizenshipNumber
        const [grandparent, parent, child] = keys;
        const grandparentData = prev[grandparent as keyof IStudentForm];
        if (typeof grandparentData === "object" && grandparentData !== null) {
          const parentData = (grandparentData as any)[parent];
          if (typeof parentData === "object" && parentData !== null) {
            return {
              ...prev,
              [grandparent]: {
                ...grandparentData,
                [parent]: { ...parentData, [child]: value },
              },
            };
          }
        }
      }
      return prev;
    });
  };

  const handleArrayChange = (arrayName: string, index: number, fieldName: string, value: string) => {
    setFormData((prev) => {
      if (!prev) return prev;
      const array = prev[arrayName as keyof IStudentForm] as any[];
      if (!array) return prev;
      
      const newArray = [...array];
      newArray[index] = { ...newArray[index], [fieldName]: value };
      return { ...prev, [arrayName]: newArray };
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name } = e.target;
    const fileList = e.target.files;
    
    if (fileList && fileList.length > 0) {
      const file = fileList[0];
      const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
      
      // Validate file size
      if (file.size > MAX_FILE_SIZE) {
        alert(`File "${file.name}" exceeds maximum size of 5 MB. Size: ${(file.size / 1024 / 1024).toFixed(2)} MB`);
        e.target.value = ''; // Clear the input
        return;
      }
      
      setFiles((prev) => ({
        ...prev,
        [name]: file,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !formData) return;

    try {
      await updateStudent(Number(id), formData, files);
      alert("Student updated successfully!");
      navigate("/students");
    } catch (err) {
      alert(`Failed to update student: ${err instanceof Error ? err.message : "Unknown error"}`);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>✏️ Edit Student</h1>
        <p style={styles.subtitle}>Student ID: {id}</p>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Personal Information */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>👤 Personal Information</h3>
          <div style={styles.formGroup}>
            <div>
              <label style={styles.label}>First Name</label>
              <input
                style={styles.input}
                type="text"
                name="FirstName"
                value={formData?.FirstName ?? ""}
                onChange={handleInputChange}
                required
              />
            </div>
            <div>
              <label style={styles.label}>Middle Name</label>
              <input
                style={styles.input}
                type="text"
                name="MiddleName"
                value={formData?.MiddleName ?? ""}
                onChange={handleInputChange}
              />
            </div>
          </div>
          <div style={styles.formGroup}>
            <div>
              <label style={styles.label}>Last Name</label>
              <input
                style={styles.input}
                type="text"
                name="LastName"
                value={formData?.LastName ?? ""}
                onChange={handleInputChange}
                required
              />
            </div>
            <div>
              <label style={styles.label}>Email</label>
              <input
                style={styles.input}
                type="email"
                name="Email"
                value={formData?.Email ?? ""}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>
          <div style={styles.formGroup}>
            <div>
              <label style={styles.label}>Gender</label>
              <select
                style={styles.input}
                name="Gender"
                value={formData.Gender}
                onChange={handleInputChange}
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
        </div>

        {/* Personal Details */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>📋 Personal Details</h3>
          <div style={styles.formGroup}>
            <div>
              <label style={styles.label}>Date of Birth</label>
              <input
                style={styles.input}
                type="date"
                name="PersonalDetails.DateOfBirth"
                value={formData.PersonalDetails?.DateOfBirth || ""}
                onChange={handleInputChange}
              />
            </div>
            <div>
              <label style={styles.label}>Place of Birth</label>
              <input
                style={styles.input}
                type="text"
                name="PersonalDetails.PlaceOfBirth"
                value={formData.PersonalDetails?.PlaceOfBirth || ""}
                onChange={handleInputChange}
              />
            </div>
          </div>
          <div style={styles.formGroup}>
            <div>
              <label style={styles.label}>Blood Group</label>
              <input
                style={styles.input}
                type="text"
                name="PersonalDetails.BloodGroup"
                value={formData.PersonalDetails?.BloodGroup || ""}
                onChange={handleInputChange}
              />
            </div>
            <div>
              <label style={styles.label}>Marital Status</label>
              <select
                style={styles.input}
                name="PersonalDetails.MaritalStatus"
                value={formData.PersonalDetails?.MaritalStatus || ""}
                onChange={handleInputChange}
              >
                <option value="Single">Single</option>
                <option value="Married">Married</option>
                <option value="Divorced">Divorced</option>
                <option value="Widowed">Widowed</option>
              </select>
            </div>
          </div>
          <div style={styles.formGroup}>
            <div>
              <label style={styles.label}>Religion</label>
              <input
                style={styles.input}
                type="text"
                name="PersonalDetails.Religion"
                value={formData.PersonalDetails?.Religion || ""}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </div>

        {/* Citizenship Info */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>🪪 Citizenship Information</h3>
          <div style={styles.formGroup}>
            <div>
              <label style={styles.label}>Nationality</label>
              <input
                style={styles.input}
                type="text"
                name="PersonalDetails.CitizenshipInfo.Nationality"
                value={formData.PersonalDetails?.CitizenshipInfo?.Nationality || ""}
                onChange={handleInputChange}
              />
            </div>
            <div>
              <label style={styles.label}>Citizenship Number</label>
              <input
                style={styles.input}
                type="text"
                name="PersonalDetails.CitizenshipInfo.CitizenshipNumber"
                value={formData.PersonalDetails?.CitizenshipInfo?.CitizenshipNumber || ""}
                onChange={handleInputChange}
              />
            </div>
          </div>
          <div style={styles.formGroup}>
            <div>
              <label style={styles.label}>Issue Date</label>
              <input
                style={styles.input}
                type="date"
                name="PersonalDetails.CitizenshipInfo.CitizenshipIssueDate"
                value={formData.PersonalDetails?.CitizenshipInfo?.CitizenshipIssueDate || ""}
                onChange={handleInputChange}
              />
            </div>
            <div>
              <label style={styles.label}>Issue District</label>
              <input
                style={styles.input}
                type="text"
                name="PersonalDetails.CitizenshipInfo.CitizenshipIssueDistrict"
                value={formData.PersonalDetails?.CitizenshipInfo?.CitizenshipIssueDistrict || ""}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>📱 Contact Information</h3>
          <div style={styles.formGroup}>
            <div>
              <label style={styles.label}>Primary Mobile</label>
              <input
                style={styles.input}
                type="tel"
                name="ContactInfo.PrimaryMobile"
                value={formData.ContactInfo?.PrimaryMobile || ""}
                onChange={handleInputChange}
              />
            </div>
            <div>
              <label style={styles.label}>Secondary Mobile</label>
              <input
                style={styles.input}
                type="tel"
                name="ContactInfo.SecondaryMobile"
                value={formData.ContactInfo?.SecondaryMobile || ""}
                onChange={handleInputChange}
              />
            </div>
          </div>
          <div style={styles.formGroup}>
            <div>
              <label style={styles.label}>Email</label>
              <input
                style={styles.input}
                type="email"
                name="ContactInfo.Email"
                value={formData.ContactInfo?.Email || ""}
                onChange={handleInputChange}
              />
            </div>
            <div>
              <label style={styles.label}>Alternate Email</label>
              <input
                style={styles.input}
                type="email"
                name="ContactInfo.AlternateEmail"
                value={formData.ContactInfo?.AlternateEmail || ""}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </div>

        {/* Addresses */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>📍 Addresses</h3>
          {formData.Addresses?.map((address, idx) => (
            <div key={idx} style={styles.arrayItem}>
              <h4 style={{ marginTop: 0 }}>Address {idx + 1}</h4>
              <div style={styles.formGroup}>
                <div>
                  <label style={styles.label}>Type</label>
                  <select
                    style={styles.input}
                    value={address.Type || ""}
                    onChange={(e) => handleArrayChange("Addresses", idx, "Type", e.target.value)}
                  >
                    <option value="Permanent">Permanent</option>
                    <option value="Temporary">Temporary</option>
                  </select>
                </div>
                <div>
                  <label style={styles.label}>Province</label>
                  <input
                    style={styles.input}
                    type="text"
                    value={address.Province || ""}
                    onChange={(e) => handleArrayChange("Addresses", idx, "Province", e.target.value)}
                  />
                </div>
              </div>
              <div style={styles.formGroup}>
                <div>
                  <label style={styles.label}>District</label>
                  <input
                    style={styles.input}
                    type="text"
                    value={address.District || ""}
                    onChange={(e) => handleArrayChange("Addresses", idx, "District", e.target.value)}
                  />
                </div>
                <div>
                  <label style={styles.label}>Municipality</label>
                  <input
                    style={styles.input}
                    type="text"
                    value={address.Municipality || ""}
                    onChange={(e) => handleArrayChange("Addresses", idx, "Municipality", e.target.value)}
                  />
                </div>
              </div>
              <div style={styles.formGroup}>
                <div>
                  <label style={styles.label}>Ward</label>
                  <input
                    style={styles.input}
                    type="text"
                    value={address.Ward || ""}
                    onChange={(e) => handleArrayChange("Addresses", idx, "Ward", e.target.value)}
                  />
                </div>
                <div>
                  <label style={styles.label}>Street</label>
                  <input
                    style={styles.input}
                    type="text"
                    value={address.Street || ""}
                    onChange={(e) => handleArrayChange("Addresses", idx, "Street", e.target.value)}
                  />
                </div>
              </div>
              <div style={styles.formGroup}>
                <div>
                  <label style={styles.label}>House Number</label>
                  <input
                    style={styles.input}
                    type="text"
                    value={address.HouseNumber || ""}
                    onChange={(e) => handleArrayChange("Addresses", idx, "HouseNumber", e.target.value)}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Guardians */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>👨‍👩‍👧 Guardians</h3>
          {formData.Guardians?.map((guardian, idx) => (
            <div key={idx} style={styles.arrayItem}>
              <h4 style={{ marginTop: 0 }}>Guardian {idx + 1}</h4>
              <div style={styles.formGroup}>
                <div>
                  <label style={styles.label}>Guardian Name</label>
                  <input
                    style={styles.input}
                    type="text"
                    value={guardian.GuardianName || ""}
                    onChange={(e) => handleArrayChange("Guardians", idx, "GuardianName", e.target.value)}
                  />
                </div>
                <div>
                  <label style={styles.label}>Guardian Mobile</label>
                  <input
                    style={styles.input}
                    type="tel"
                    value={guardian.GuardianMobile || ""}
                    onChange={(e) => handleArrayChange("Guardians", idx, "GuardianMobile", e.target.value)}
                  />
                </div>
              </div>
              <div style={styles.formGroup}>
                <div>
                  <label style={styles.label}>Guardian Type</label>
                  <select
                    style={styles.input}
                    value={guardian.GuardianType || ""}
                    onChange={(e) => handleArrayChange("Guardians", idx, "GuardianType", e.target.value)}
                  >
                    <option value="Father">Father</option>
                    <option value="Mother">Mother</option>
                    <option value="Guardian">Guardian</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label style={styles.label}>Occupation</label>
                  <input
                    style={styles.input}
                    type="text"
                    value={guardian.Occupation || ""}
                    onChange={(e) => handleArrayChange("Guardians", idx, "Occupation", e.target.value)}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Emergency Contact */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>🆘 Emergency Contact</h3>
          <div style={styles.formGroup}>
            <div>
              <label style={styles.label}>Contact Name</label>
              <input
                style={styles.input}
                type="text"
                name="EmergencyContact.ContactName"
                value={formData.EmergencyContact?.ContactName || ""}
                onChange={handleInputChange}
              />
            </div>
            <div>
              <label style={styles.label}>Relation</label>
              <input
                style={styles.input}
                type="text"
                name="EmergencyContact.Relation"
                value={formData.EmergencyContact?.Relation || ""}
                onChange={handleInputChange}
              />
            </div>
          </div>
          <div style={styles.formGroup}>
            <div>
              <label style={styles.label}>Contact Number</label>
              <input
                style={styles.input}
                type="tel"
                name="EmergencyContact.ContactNumber"
                value={formData.EmergencyContact?.ContactNumber || ""}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </div>

        {/* Enrollment Information */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>🎓 Enrollment Information</h3>
          <div style={styles.formGroup}>
            <div>
              <label style={styles.label}>Faculty</label>
              <input
                style={styles.input}
                type="text"
                name="Enrollment.Faculty"
                value={formData?.Enrollment?.Faculty ?? ""}
                onChange={handleInputChange}
              />
            </div>
            <div>
              <label style={styles.label}>Program</label>
              <select
                style={styles.input}
                name="Enrollment.Program"
                value={formData?.Enrollment?.Program ?? ""}
                onChange={handleInputChange}
              >
                <option value="">Select Program</option>
                <option value="Bachelor of Science">Bachelor of Science</option>
                <option value="Bachelor of Arts">Bachelor of Arts</option>
                <option value="Bachelor of Technology">Bachelor of Technology</option>
                <option value="Master of Science">Master of Science</option>
                <option value="Master of Arts">Master of Arts</option>
                <option value="Diploma">Diploma</option>
                <option value="Certificate">Certificate</option>
              </select>
            </div>
          </div>
          <div style={styles.formGroup}>
            <div>
              <label style={styles.label}>Course Level</label>
              <input
                style={styles.input}
                type="text"
                name="Enrollment.CourseLevel"
                value={formData?.Enrollment?.CourseLevel ?? ""}
                onChange={handleInputChange}
              />
            </div>
            <div>
              <label style={styles.label}>Academic Year</label>
              <input
                style={styles.input}
                type="text"
                name="Enrollment.AcademicYear"
                value={formData?.Enrollment?.AcademicYear ?? ""}
                onChange={handleInputChange}
              />
            </div>
          </div>
          <div style={styles.formGroup}>
            <div>
              <label style={styles.label}>Semester</label>
              <input
                style={styles.input}
                type="text"
                name="Enrollment.Semester"
                value={formData?.Enrollment?.Semester ?? ""}
                onChange={handleInputChange}
              />
            </div>
            <div>
              <label style={styles.label}>Section</label>
              <input
                style={styles.input}
                type="text"
                name="Enrollment.Section"
                value={formData?.Enrollment?.Section ?? ""}
                onChange={handleInputChange}
              />
            </div>
          </div>
          <div style={styles.formGroup}>
            <div>
              <label style={styles.label}>Roll Number</label>
              <input
                style={styles.input}
                type="text"
                name="Enrollment.RollNumber"
                value={formData?.Enrollment?.RollNumber ?? ""}
                onChange={handleInputChange}
              />
            </div>
            <div>
              <label style={styles.label}>Registration Number</label>
              <input
                style={styles.input}
                type="text"
                name="Enrollment.RegistrationNumber"
                value={formData?.Enrollment?.RegistrationNumber ?? ""}
                onChange={handleInputChange}
              />
            </div>
          </div>
          <div style={styles.formGroup}>
            <div>
              <label style={styles.label}>Enrollment Date</label>
              <input
                style={styles.input}
                type="date"
                name="Enrollment.EnrollDate"
                value={formData?.Enrollment?.EnrollDate ?? ""}
                onChange={handleInputChange}
              />
            </div>
            <div>
              <label style={styles.label}>Academic Status</label>
              <select
                style={styles.input}
                name="Enrollment.AcademicStatus"
                value={formData?.Enrollment?.AcademicStatus ?? ""}
                onChange={handleInputChange}
              >
                <option value="Active">Active</option>
                <option value="On Hold">On Hold</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Financial Information */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}> Financial Information</h3>
          <div style={styles.formGroup}>
            <div>
              <label style={styles.label}>Fee Category</label>
              <input
                style={styles.input}
                type="text"
                name="Financial.FeeCategory"
                value={formData.Financial?.FeeCategory || ""}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </div>

        {/* Disability Information */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>♿ Disability Information</h3>
          <div style={styles.formGroup}>
            <div>
              <label style={styles.label}>Status</label>
              <select
                style={styles.input}
                name="Disability.Status"
                value={formData.Disability?.Status || ""}
                onChange={handleInputChange}
              >
                <option value="None">None</option>
                <option value="Physical">Physical</option>
                <option value="Visual">Visual</option>
                <option value="Hearing">Hearing</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label style={styles.label}>Percentage</label>
              <input
                style={styles.input}
                type="number"
                name="Disability.Percentage"
                value={formData.Disability?.Percentage || ""}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </div>

        {/* Photo Upload */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>📸 Student Photo</h3>
          <div style={{...styles.formGroup, gridTemplateColumns: '1fr'}}>
            <div style={styles.fullWidth}>
              <label style={styles.label}>Upload Student Photo (PNG/JPG)</label>
              <input
                style={{...styles.input, padding: '8px'}}
                type="file"
                name="Photo"
                accept="image/png,image/jpeg"
                onChange={handleFileChange}
              />
              {formData.Financial?.Photo && (
                <div style={{marginTop: '10px', fontSize: '12px', color: '#666'}}>
                  <p>Current Photo: {formData.Financial.Photo}</p>
                  <img 
                    src={formData.Financial.Photo} 
                    alt="Student Photo" 
                    style={{maxWidth: '150px', maxHeight: '150px', borderRadius: '4px'}}
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Citizenship Documents */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>🏛️ Citizenship & Documents</h3>
          <div style={styles.formGroup}>
            <div>
              <label style={styles.label}>Citizenship Number</label>
              <input
                style={styles.input}
                type="text"
                name="PersonalDetails.CitizenshipInfo.CitizenshipNumber"
                value={formData?.PersonalDetails?.CitizenshipInfo?.CitizenshipNumber ?? ""}
                onChange={handleInputChange}
                required
              />
            </div>
            <div>
              <label style={styles.label}>Citizenship Issue Date</label>
              <input
                style={styles.input}
                type="date"
                name="PersonalDetails.CitizenshipInfo.CitizenshipIssueDate"
                value={formData?.PersonalDetails?.CitizenshipInfo?.CitizenshipIssueDate ?? ""}
                onChange={handleInputChange}
              />
            </div>
          </div>
          <div style={styles.formGroup}>
            <div>
              <label style={styles.label}>Citizenship District</label>
              <input
                style={styles.input}
                type="text"
                name="PersonalDetails.CitizenshipInfo.CitizenshipIssueDistrict"
                value={formData?.PersonalDetails?.CitizenshipInfo?.CitizenshipIssueDistrict ?? ""}
                onChange={handleInputChange}
                required
              />
            </div>
            <div>
              <label style={styles.label}>Nationality</label>
              <input
                style={styles.input}
                type="text"
                name="PersonalDetails.CitizenshipInfo.Nationality"
                value={formData?.PersonalDetails?.CitizenshipInfo?.Nationality ?? ""}
                onChange={handleInputChange}
              />
            </div>
          </div>
          
          {/* Document Uploads */}
          <div style={{marginTop: '20px', paddingTop: '20px', borderTop: '1px solid #dee2e6'}}>
            <h4 style={{color: '#007bff', fontSize: '16px', marginBottom: '15px'}}>📄 Document Files</h4>
            <div style={{...styles.formGroup, gridTemplateColumns: '1fr'}}>
              <div style={styles.fullWidth}>
                <label style={styles.label}>Upload Citizenship Certificate (PNG/JPG/PDF)</label>
                <input
                  style={{...styles.input, padding: '8px'}}
                  type="file"
                  name="CitizenshipDocument"
                  accept=".png,.jpg,.jpeg,.pdf"
                  onChange={handleFileChange}
                />
              </div>
            </div>

            <div style={{...styles.formGroup, gridTemplateColumns: '1fr'}}>
              <div style={styles.fullWidth}>
                <label style={styles.label}>Upload Marksheet/Academic Document (PNG/JPG/PDF)</label>
                <input
                  style={{...styles.input, padding: '8px'}}
                  type="file"
                  name="MarksheetDocument"
                  accept=".png,.jpg,.jpeg,.pdf"
                  onChange={handleFileChange}
                />
              </div>
            </div>

            <div style={{...styles.formGroup, gridTemplateColumns: '1fr'}}>
              <div style={styles.fullWidth}>
                <label style={styles.label}>Upload Other Documents (PNG/JPG/PDF)</label>
                <input
                  style={{...styles.input, padding: '8px'}}
                  type="file"
                  name="OtherDocument"
                  accept=".png,.jpg,.jpeg,.pdf"
                  onChange={handleFileChange}
                  multiple
                />
              </div>
            </div>

            {formData.Documents && formData.Documents.length > 0 && (
              <div style={{marginTop: '15px', padding: '10px', backgroundColor: '#f0f0f0', borderRadius: '4px'}}>
                <p style={{fontWeight: 'bold', marginBottom: '10px'}}>Existing Documents:</p>
                {formData.Documents.map((doc, idx) => (
                  <div key={idx} style={{marginBottom: '8px', padding: '8px', backgroundColor: 'white', borderRadius: '3px', borderLeft: '3px solid #007bff'}}>
                    <p style={{margin: '0 0 5px 0', fontSize: '13px', fontWeight: '500'}}>Type: {doc.Type || 'N/A'}</p>
                    <p style={{margin: '0', fontSize: '12px', color: '#666', wordBreak: 'break-all'}}>Path: {doc.FilePath || 'N/A'}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Other Information */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>ℹ️ Other Information</h3>
          <div style={styles.formGroup}>
            <div>
              <label style={styles.label}>Ethnicity</label>
              <input
                style={styles.input}
                type="text"
                name="EthnicityInfo.Name"
                value={formData.EthnicityInfo?.Name || ""}
                onChange={handleInputChange}
              />
            </div>
            <div>
              <label style={styles.label}>Transportation Method</label>
              <input
                style={styles.input}
                type="text"
                name="Transportation.Method"
                value={formData.Transportation?.Method || ""}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div style={styles.buttonGroup}>
          <button
            type="button"
            style={styles.cancelButton}
            onClick={() => navigate("/students")}
          >
            Cancel
          </button>
          <button type="submit" style={styles.submitButton}>
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditStudent;
