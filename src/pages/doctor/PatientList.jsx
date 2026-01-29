import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import doctorService from '../../services/doctorService';
import Loader from '../../components/ui/Loader';
import { User, FileText, Activity } from 'lucide-react';

const PatientList = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      setLoading(true);
      const data = await doctorService.getPatients();
      setPatients(data || []);
    } catch (error) {
      console.error("Failed to fetch patients:", error);
      alert("Failed to load patients");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1>My Patients</h1>
      <p>List of students you have treated.</p>

      {patients.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem', marginTop: '2rem' }}>
          <User size={48} color="var(--text-tertiary)" style={{ marginBottom: '1rem' }} />
          <h3>No patients found</h3>
          <p>Patients will appear here once you have completed an appointment with them.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '1rem', marginTop: '2rem' }}>
          {patients.map(student => (
            <div key={student.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <User size={20} color="var(--primary-color)" /> {student.firstName} {student.lastName}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  Student ID: {student.studentId} | Dept: {student.department}
                </p>
              </div>
              <button
                className="btn btn-outline-primary"
                onClick={() => navigate(`/doctor/records?studentId=${student.studentId}&id=${student.id}`)}
              >
                <FileText size={18} style={{ marginRight: '0.5rem' }} /> Medical Records
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PatientList;
