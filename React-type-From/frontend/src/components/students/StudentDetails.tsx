import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getStudentByIdWithRawJson } from "../../api/studentApi";
import type { IStudentForm } from "../../types/Student";

const StudentDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [student, setStudent] = useState<IStudentForm | null>(null);
  const [rawBackendJson, setRawBackendJson] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
    row: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "20px",
      marginBottom: "15px",
    },
    field: {
      marginBottom: "12px",
    },
    label: {
      display: "block",
      fontWeight: "600",
      color: "#555",
      fontSize: "13px",
      marginBottom: "5px",
      textTransform: "uppercase" as const,
    },
    value: {
      fontSize: "15px",
      color: "#333",
      padding: "8px",
      backgroundColor: "#f8f9fa",
      borderRadius: "4px",
      border: "1px solid #dee2e6",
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
      padding: "12px",
      marginBottom: "10px",
      borderRadius: "4px",
      border: "1px solid #dee2e6",
      borderLeft: "3px solid #007bff",
    },
    buttonGroup: {
      display: "flex",
      gap: "10px",
      justifyContent: "center",
      marginTop: "30px",
    },
    editButton: {
      padding: "12px 30px",
      backgroundColor: "#ffc107",
      color: "white",
      border: "none",
      borderRadius: "4px",
      fontSize: "16px",
      fontWeight: "bold",
      cursor: "pointer",
    },
    backButton: {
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
    badge: {
      display: "inline-block",
      padding: "4px 10px",
      backgroundColor: "#d4edda",
      color: "#155724",
      borderRadius: "4px",
      fontSize: "12px",
      fontWeight: "bold",
    },
    rawJsonSection: {
      backgroundColor: "#f5f5f5",
      padding: "20px",
      marginBottom: "20px",
      borderRadius: "6px",
      border: "1px solid #dee2e6",
      marginTop: "30px",
    },
    rawJsonTitle: {
      fontSize: "16px",
      fontWeight: "bold",
      color: "#333",
      marginBottom: "12px",
      textTransform: "uppercase" as const,
      borderBottom: "2px solid #dc3545",
      paddingBottom: "10px",
    },
    rawJsonContainer: {
      backgroundColor: "#282c34",
      color: "#abb2bf",
      padding: "15px",
      borderRadius: "4px",
      overflow: "auto",
      maxHeight: "600px",
      fontSize: "12px",
      fontFamily: "Monaco, 'Courier New', monospace",
      lineHeight: "1.4",
      border: "1px solid #555",
    },
  };

  useEffect(() => {
    if (!id) {
      setError("No student ID provided");
      setLoading(false);
      return;
    }
    const numId = Number(id);
    if (isNaN(numId) || numId <= 0) {
      setError(`Invalid student ID: ${id}. ID must be a positive number.`);
      setLoading(false);
      return;
    }
    setLoading(true);
    console.log("📍 StudentDetails: Loading student with ID:", id, "Converted to:", numId);
    getStudentByIdWithRawJson(numId)
      .then(({ transformed, raw }) => {
        console.log("✅ StudentDetails: Student loaded successfully");
        setStudent(transformed);
        setRawBackendJson(raw);
        setError("");
      })
      .catch((err) => {
        console.error("❌ StudentDetails: Failed to load student", err);
        setError(`Failed to load student: ${err.message}`);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div style={styles.loadingContainer}>Loading student details...</div>;
  if (error) return (
    <div>
      <div style={styles.errorContainer}>
        <h2>⚠️ Error</h2>
        <p>{error}</p>
        <p style={{ fontSize: "12px", color: "#666", marginTop: "10px" }}>
          Check the browser console (F12) for more details. Make sure the backend API is running.
        </p>
        <button 
          style={{ ...styles.backButton, marginTop: "15px" }}
          onClick={() => navigate("/students")}
        >
          ← Back to Students
        </button>
      </div>
    </div>
  );
  if (!student) return <div style={styles.errorContainer}>Student not found</div>;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>📋 Student Details</h1>
        <p style={styles.subtitle}>Student ID: {student.Id}</p>
      </div>

      {/* Personal Information */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>👤 Personal Information</h3>
        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>First Name</label>
            <div style={styles.value}>{student.FirstName}</div>
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Middle Name</label>
            <div style={styles.value}>{student.MiddleName || "N/A"}</div>
          </div>
        </div>
        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Last Name</label>
            <div style={styles.value}>{student.LastName}</div>
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <div style={styles.value}>{student.Email}</div>
          </div>
        </div>
        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Gender</label>
            <div style={styles.value}>{student.Gender}</div>
          </div>
        </div>
      </div>

      {/* Personal Details */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>📅 Personal Details</h3>
        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Date of Birth</label>
            <div style={styles.value}>{student.PersonalDetails?.DateOfBirth || "N/A"}</div>
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Place of Birth</label>
            <div style={styles.value}>{student.PersonalDetails?.PlaceOfBirth || "N/A"}</div>
          </div>
        </div>
        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Blood Group</label>
            <div style={styles.value}>{student.PersonalDetails?.BloodGroup || "N/A"}</div>
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Marital Status</label>
            <div style={styles.value}>{student.PersonalDetails?.MaritalStatus || "N/A"}</div>
          </div>
        </div>
        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Religion</label>
            <div style={styles.value}>{student.PersonalDetails?.Religion || "N/A"}</div>
          </div>
        </div>
      </div>

      {/* Citizenship Information */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>🏛️ Citizenship Information</h3>
        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Citizenship Number</label>
            <div style={styles.value}>{student.PersonalDetails?.CitizenshipInfo?.CitizenshipNumber || "N/A"}</div>
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Citizenship Issue Date</label>
            <div style={styles.value}>{student.PersonalDetails?.CitizenshipInfo?.CitizenshipIssueDate || "N/A"}</div>
          </div>
        </div>
        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Citizenship District</label>
            <div style={styles.value}>{student.PersonalDetails?.CitizenshipInfo?.CitizenshipIssueDistrict || "N/A"}</div>
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Nationality</label>
            <div style={styles.value}>{student.PersonalDetails?.CitizenshipInfo?.Nationality || "N/A"}</div>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>📱 Contact Information</h3>
        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Primary Mobile</label>
            <div style={styles.value}>{student.ContactInfo?.PrimaryMobile || "N/A"}</div>
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Secondary Mobile</label>
            <div style={styles.value}>{student.ContactInfo?.SecondaryMobile || "N/A"}</div>
          </div>
        </div>
        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <div style={styles.value}>{student.ContactInfo?.Email || "N/A"}</div>
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Alternate Email</label>
            <div style={styles.value}>{student.ContactInfo?.AlternateEmail || "N/A"}</div>
          </div>
        </div>
      </div>

      {/* Addresses */}
      {student.Addresses && student.Addresses.length > 0 && (
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>🏠 Addresses</h3>
          <div style={styles.arraySection}>
            {student.Addresses.map((addr, idx) => (
              <div key={idx} style={styles.arrayItem}>
                <div style={{ ...styles.row, marginBottom: "10px" }}>
                  <div style={styles.field}>
                    <label style={styles.label}>Type</label>
                    <div style={styles.value}>{addr.Type}</div>
                  </div>
                  <div style={styles.field}>
                    <label style={styles.label}>Province</label>
                    <div style={styles.value}>{addr.Province || "N/A"}</div>
                  </div>
                </div>
                <div style={styles.row}>
                  <div style={styles.field}>
                    <label style={styles.label}>District</label>
                    <div style={styles.value}>{addr.District || "N/A"}</div>
                  </div>
                  <div style={styles.field}>
                    <label style={styles.label}>Municipality</label>
                    <div style={styles.value}>{addr.Municipality || "N/A"}</div>
                  </div>
                </div>
                <div style={styles.row}>
                  <div style={styles.field}>
                    <label style={styles.label}>Ward</label>
                    <div style={styles.value}>{addr.Ward || "N/A"}</div>
                  </div>
                  <div style={styles.field}>
                    <label style={styles.label}>Street</label>
                    <div style={styles.value}>{addr.Street || "N/A"}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Enrollment Information */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>🎓 Enrollment Information</h3>
        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Faculty</label>
            <div style={styles.value}>{student.Enrollment?.Faculty || "N/A"}</div>
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Program</label>
            <div style={styles.value}>{student.Enrollment?.Program || "N/A"}</div>
          </div>
        </div>
        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Course Level</label>
            <div style={styles.value}>{student.Enrollment?.CourseLevel || "N/A"}</div>
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Academic Year</label>
            <div style={styles.value}>{student.Enrollment?.AcademicYear || "N/A"}</div>
          </div>
        </div>
        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Semester</label>
            <div style={styles.value}>{student.Enrollment?.Semester || "N/A"}</div>
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Section</label>
            <div style={styles.value}>{student.Enrollment?.Section || "N/A"}</div>
          </div>
        </div>
        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Roll Number</label>
            <div style={styles.value}>{student.Enrollment?.RollNumber || "N/A"}</div>
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Registration Number</label>
            <div style={styles.value}>{student.Enrollment?.RegistrationNumber || "N/A"}</div>
          </div>
        </div>
        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Enrollment Date</label>
            <div style={styles.value}>{student.Enrollment?.EnrollDate || "N/A"}</div>
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Academic Status</label>
            <div style={styles.value}>
              <span style={styles.badge}>{student.Enrollment?.AcademicStatus || "N/A"}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Guardians */}
      {student.Guardians && student.Guardians.length > 0 && (
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>👨‍👩‍👧 Guardians</h3>
          <div style={styles.arraySection}>
            {student.Guardians.map((guardian, idx) => (
              <div key={idx} style={styles.arrayItem}>
                <div style={styles.row}>
                  <div style={styles.field}>
                    <label style={styles.label}>Name</label>
                    <div style={styles.value}>{guardian.GuardianName || "N/A"}</div>
                  </div>
                  <div style={styles.field}>
                    <label style={styles.label}>Type</label>
                    <div style={styles.value}>{guardian.GuardianType || "N/A"}</div>
                  </div>
                </div>
                <div style={styles.row}>
                  <div style={styles.field}>
                    <label style={styles.label}>Mobile</label>
                    <div style={styles.value}>{guardian.GuardianMobile || "N/A"}</div>
                  </div>
                  <div style={styles.field}>
                    <label style={styles.label}>Occupation</label>
                    <div style={styles.value}>{guardian.Occupation || "N/A"}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Emergency Contact */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>🚨 Emergency Contact</h3>
        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Contact Name</label>
            <div style={styles.value}>{student.EmergencyContact?.ContactName || "N/A"}</div>
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Relation</label>
            <div style={styles.value}>{student.EmergencyContact?.Relation || "N/A"}</div>
          </div>
        </div>
        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Contact Number</label>
            <div style={styles.value}>{student.EmergencyContact?.ContactNumber || "N/A"}</div>
          </div>
        </div>
      </div>

      {/* Financial Information */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>💰 Financial Information</h3>
        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Fee Category</label>
            <div style={styles.value}>{student.Financial?.FeeCategory || "N/A"}</div>
          </div>
        </div>
      </div>

      {/* Disability Information */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>♿ Disability Information</h3>
        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Status</label>
            <div style={styles.value}>{student.Disability?.Status || "N/A"}</div>
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Percentage</label>
            <div style={styles.value}>{student.Disability?.Percentage || "N/A"}%</div>
          </div>
        </div>
      </div>

      {/* Other Information */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>ℹ️ Other Information</h3>
        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Ethnicity</label>
            <div style={styles.value}>{student.EthnicityInfo?.Name || "N/A"}</div>
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Transportation Method</label>
            <div style={styles.value}>{student.Transportation?.Method || "N/A"}</div>
          </div>
        </div>
      </div>

      {/* Raw Backend JSON */}
      {rawBackendJson && (
        <div style={styles.rawJsonSection}>
          <div style={styles.rawJsonTitle}>📋 Raw Backend JSON Response</div>
          <div style={styles.rawJsonContainer}>
            <pre>{JSON.stringify(rawBackendJson, null, 2)}</pre>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div style={styles.buttonGroup}>
        <button style={styles.backButton} onClick={() => navigate("/students")}>
          ← Back to List
        </button>
        <button
          style={styles.editButton}
          onClick={() => navigate(`/edit-student/${student.Id}`)}
        >
          ✏️ Edit Student
        </button>
      </div>
    </div>
  );
};

export default StudentDetails;
