import React, { useEffect, useState } from "react";
import { getStudents, deleteStudent } from "../../api/studentApi";
import { useNavigate } from "react-router-dom";
import type { IStudentForm } from "../../types/Student";

const StudentList: React.FC = () => {
  const [students, setStudents] = useState<IStudentForm[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const data = await getStudents();
      console.log("Students fetched in StudentList:", data);
      setStudents(data);
    } catch (error) {
      console.error("Failed to fetch students:", error);
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("⚠️ Note: The backend doesn't support DELETE operations.\n\nThis will only remove the student from the UI temporarily.\nThe student will reappear when you refresh the page.\n\nDo you want to remove from the UI anyway?")) return;
    try {
      await deleteStudent(id);
      // Manually remove from local state since backend delete doesn't work
      setStudents(prevStudents => prevStudents.filter(s => s.Id !== id));
      alert("✅ Student removed from UI (Note: Not deleted from database - backend doesn't support delete)");
    } catch (error) {
      console.error("Delete error:", error);
      alert("❌ Failed to remove student from UI");
    }
  };

  const handleEdit = (id: number) => {
    navigate(`/edit-student/${id}`);
  };

  const handleView = (id: number) => {
    navigate(`/view-student/${id}`);
  };

  const handleAddStudent = () => {
    navigate("/");
  };

  const filteredStudents = students.filter(
    (s) =>
      `${s.FirstName} ${s.LastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.Email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const dashboardStyles = {
    container: {
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "30px 20px",
      fontFamily: "Arial, sans-serif",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "30px",
      borderBottom: "2px solid #007bff",
      paddingBottom: "15px",
    },
    title: {
      fontSize: "28px",
      fontWeight: "bold",
      color: "#333",
      margin: 0,
    },
    stats: {
      display: "flex",
      gap: "20px",
      marginBottom: "20px",
    },
    statBox: {
      backgroundColor: "#f8f9fa",
      padding: "15px 20px",
      borderRadius: "8px",
      border: "1px solid #dee2e6",
      flex: "1",
      textAlign: "center" as const,
    },
    statNumber: {
      fontSize: "24px",
      fontWeight: "bold",
      color: "#007bff",
    },
    statLabel: {
      fontSize: "14px",
      color: "#666",
      marginTop: "5px",
    },
    searchSection: {
      marginBottom: "20px",
    },
    searchInput: {
      width: "100%",
      padding: "12px 15px",
      fontSize: "14px",
      border: "1px solid #ddd",
      borderRadius: "6px",
      boxSizing: "border-box" as const,
      marginBottom: "15px",
    },
    buttonGroup: {
      display: "flex",
      gap: "10px",
    },
    addButton: {
      padding: "10px 20px",
      backgroundColor: "#28a745",
      color: "white",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      fontWeight: "bold",
      fontSize: "14px",
    },
    refreshButton: {
      padding: "10px 20px",
      backgroundColor: "#007bff",
      color: "white",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      fontWeight: "bold",
      fontSize: "14px",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse" as const,
      backgroundColor: "white",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      borderRadius: "8px",
      overflow: "hidden",
    },
    thead: {
      backgroundColor: "#007bff",
      color: "white",
    },
    th: {
      padding: "15px",
      textAlign: "left" as const,
      fontWeight: "600",
      fontSize: "14px",
    },
    tr: {
      borderBottom: "1px solid #dee2e6",
    },
    trHover: {
      backgroundColor: "#f8f9fa",
    },
    td: {
      padding: "15px",
      fontSize: "14px",
      color: "#333",
    },
    actionButtons: {
      display: "flex",
      gap: "8px",
    },
    editButton: {
      padding: "8px 15px",
      backgroundColor: "#ffc107",
      color: "white",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer",
      fontSize: "12px",
      fontWeight: "bold",
    },
    deleteButton: {
      padding: "8px 15px",
      backgroundColor: "#dc3545",
      color: "white",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer",
      fontSize: "12px",
      fontWeight: "bold",
    },
    emptyMessage: {
      textAlign: "center" as const,
      padding: "40px",
      color: "#999",
      fontSize: "16px",
    },
    loadingMessage: {
      textAlign: "center" as const,
      padding: "40px",
      color: "#666",
      fontSize: "16px",
    },
  };

  return (
    <div style={dashboardStyles.container}>
      {/* Header */}
      <div style={dashboardStyles.header}>
        <h1 style={dashboardStyles.title}>📊 Student Dashboard</h1>
      </div>

      {/* Statistics */}
      <div style={dashboardStyles.stats}>
        <div style={dashboardStyles.statBox}>
          <div style={dashboardStyles.statNumber}>{students.length}</div>
          <div style={dashboardStyles.statLabel}>Total Students</div>
        </div>
        <div style={dashboardStyles.statBox}>
          <div style={dashboardStyles.statNumber}>{filteredStudents.length}</div>
          <div style={dashboardStyles.statLabel}>Matching Results</div>
        </div>
      </div>

      {/* Search and Actions */}
      <div style={dashboardStyles.searchSection}>
        <input
          type="text"
          placeholder="🔍 Search by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={dashboardStyles.searchInput}
        />
        <div style={dashboardStyles.buttonGroup}>
          <button style={dashboardStyles.addButton} onClick={handleAddStudent}>
            ➕ Add New Student
          </button>
          <button style={dashboardStyles.refreshButton} onClick={fetchStudents}>
            🔄 Refresh
          </button>
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div style={dashboardStyles.loadingMessage}>Loading students...</div>
      ) : filteredStudents.length === 0 ? (
        <div style={dashboardStyles.emptyMessage}>
          {students.length === 0
            ? "No students found. Start by adding a new student!"
            : "No matching students found."}
        </div>
      ) : (
        <table style={dashboardStyles.table}>
          <thead style={dashboardStyles.thead}>
            <tr style={dashboardStyles.tr}>
              <th style={dashboardStyles.th}>ID</th>
              <th style={dashboardStyles.th}>Name</th>
              <th style={dashboardStyles.th}>Email</th>
              <th style={dashboardStyles.th}>Gender</th>
              <th style={dashboardStyles.th}>Program</th>
              <th style={dashboardStyles.th}>Status</th>
              <th style={dashboardStyles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student) => {
              const fullName = `${student.FirstName || ""} ${student.MiddleName || ""} ${student.LastName || ""}`.trim();
              console.log(`Student ${student.Id}:`, {
                firstName: student.FirstName,
                middleName: student.MiddleName,
                lastName: student.LastName,
                fullName,
                email: student.Email,
                program: student.Enrollment?.Program,
                enrollment: student.Enrollment
              });
              
              return (
              <tr key={student.Id} style={dashboardStyles.tr}>
                <td style={dashboardStyles.td}>{student.Id}</td>
                <td style={dashboardStyles.td}>
                  {fullName || "N/A"}
                </td>
                <td style={dashboardStyles.td}>{student.Email || "N/A"}</td>
                <td style={dashboardStyles.td}>{student.Gender || "N/A"}</td>
                <td style={dashboardStyles.td}>{student.Enrollment?.Program || "N/A"}</td>
                <td style={dashboardStyles.td}>
                  <span
                    style={{
                      padding: "4px 10px",
                      backgroundColor:
                        student.Enrollment?.AcademicStatus === "Active"
                          ? "#d4edda"
                          : "#fff3cd",
                      color:
                        student.Enrollment?.AcademicStatus === "Active"
                          ? "#155724"
                          : "#856404",
                      borderRadius: "4px",
                      fontSize: "12px",
                      fontWeight: "bold",
                    }}
                  >
                    {student.Enrollment?.AcademicStatus || "Inactive"}
                  </span>
                </td>
                <td style={dashboardStyles.td}>
                  <div style={dashboardStyles.actionButtons}>
                    <button
                      style={dashboardStyles.editButton}
                      onClick={() => student.Id !== undefined && handleView(student.Id)}
                      title="View Details"
                    >
                      👁️ View
                    </button>
                    <button
                      style={dashboardStyles.editButton}
                      onClick={() => student.Id !== undefined && handleEdit(student.Id)}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      style={dashboardStyles.deleteButton}
                      onClick={() =>
                        student.Id !== undefined && handleDelete(student.Id)
                      }
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </td>
              </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default StudentList;
