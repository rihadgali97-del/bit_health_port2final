import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import doctorService from '../../services/doctorService';
import Loader from '../../components/ui/Loader';
import { FileText, Plus, Save, X, Calendar } from 'lucide-react';

const MedicalRecords = () => {
  const [searchParams] = useSearchParams();
  const studentId = searchParams.get('id'); // This is the DATABASE ID (Long), not the studentNumber string
  const studentNumber = searchParams.get('studentId'); // This is the visible ID (e.g. STU123)

  const navigate = useNavigate();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newRecord, setNewRecord] = useState({
    studentId: '', // Will be set from URL
    diagnosis: '',
    prescription: '',
    notes: ''
  });

  useEffect(() => {
    if (!studentId) {
      alert("No student selected");
      navigate('/doctor/patients');
      return;
    }
    fetchRecords();
    setNewRecord(prev => ({ ...prev, studentId: studentId }));
  }, [studentId]);

  const fetchRecords = async () => {
    try {
      setLoading(true);
      const data = await doctorService.getStudentRecords(studentId);
      setRecords(data || []);
    } catch (error) {
      console.error("Failed to fetch records:", error);
      // alert("Failed to fetch medical records");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewRecord(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newRecord.diagnosis || !newRecord.prescription) {
      alert("Please fill in Diagnosis and Prescription");
      return;
    }

    try {
      await doctorService.createMedicalRecord(newRecord);
      alert("Medical Record added successfully");
      setShowAddForm(false);
      setNewRecord({ studentId: studentId, diagnosis: '', prescription: '', notes: '' });
      fetchRecords(); // Refresh list
    } catch (error) {
      console.error("Failed to create record:", error);
      alert("Failed to create medical record");
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <button onClick={() => navigate('/doctor/patients')} className="btn btn-outline" style={{ marginBottom: '1rem' }}>
            &larr; Back to Patients
          </button>
          <h1>Medical Records</h1>
          <p>Patient: <span style={{ fontWeight: 'bold' }}>{studentNumber}</span></p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddForm(true)}>
          <Plus size={18} style={{ marginRight: '0.5rem' }} /> Add Record
        </button>
      </div>

      {/* Add Record Form Modal/Section */}
      {showAddForm && (
        <div className="card" style={{ marginBottom: '2rem', border: '1px solid var(--primary-color)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <h3>New Medical Record</h3>
            <button onClick={() => setShowAddForm(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
              <X size={20} />
            </button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Diagnosis</label>
              <input
                type="text"
                name="diagnosis"
                className="form-control"
                value={newRecord.diagnosis}
                onChange={handleInputChange}
                placeholder="e.g. Acute Bronchitis"
                required
              />
            </div>
            <div className="form-group">
              <label>Prescription</label>
              <textarea
                name="prescription"
                className="form-control"
                value={newRecord.prescription}
                onChange={handleInputChange}
                placeholder="e.g. Amoxicillin 500mg, 3x daily for 7 days"
                required
              />
            </div>
            <div className="form-group">
              <label>Notes (Optional)</label>
              <textarea
                name="notes"
                className="form-control"
                value={newRecord.notes}
                onChange={handleInputChange}
                placeholder="Additional observations..."
              />
            </div>
            <button type="submit" className="btn btn-primary">
              <Save size={18} style={{ marginRight: '0.5rem' }} /> Save Record
            </button>
          </form>
        </div>
      )}

      {/* Records List */}
      <h3 style={{ marginBottom: '1rem' }}>History</h3>
      {records.length === 0 ? (
        <p style={{ color: 'var(--text-tertiary)' }}>No medical records found for this patient.</p>
      ) : (
        <div style={{ display: 'grid', gap: '1rem' }}>
          {records.map(record => (
            <div key={record.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <h4 style={{ color: 'var(--primary-color)', margin: 0 }}>{record.diagnosis}</h4>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center' }}>
                  <Calendar size={14} style={{ marginRight: '0.3rem' }} />
                  {new Date(record.recordDate).toLocaleDateString()}
                </span>
              </div>
              <p><strong>Rx:</strong> {record.prescription}</p>
              {record.notes && <p style={{ fontStyle: 'italic', marginTop: '0.5rem', fontSize: '0.9rem' }}>"{record.notes}"</p>}
              <div style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>
                Dr. {record.doctorName}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MedicalRecords;
