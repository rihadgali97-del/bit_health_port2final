import React, { useState, useEffect } from 'react';
import medicalRecordService from '../../services/medicalRecordService';
import Loader from '../../components/ui/Loader';
import { FileText, Calendar, User, Activity } from 'lucide-react';

const MedicalHistory = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    try {
      setLoading(true);
      const response = await medicalRecordService.getMyRecords();
      setRecords(response.data.content || []);
    } catch (err) {
      console.error("Error fetching records:", err);
      setError("Failed to load medical history.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="container" style={{ padding: '2rem' }}>
      <h2>Medical History</h2>
      <p className="text-secondary">Your comprehensive medical timeline.</p>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="timeline" style={{ position: 'relative', marginTop: '2rem', paddingLeft: '2rem' }}>
        <div style={{ position: 'absolute', left: '0', top: '0', bottom: '0', width: '2px', backgroundColor: 'var(--border-color)' }}></div>

        {records.map(record => (
          <div key={record.id} className="card" style={{ marginBottom: '2rem', position: 'relative' }}>
            <div style={{
              position: 'absolute',
              left: '-2.6rem',
              top: '1.5rem',
              width: '1.2rem',
              height: '1.2rem',
              borderRadius: '50%',
              backgroundColor: 'var(--primary-color)',
              border: '3px solid white',
              boxShadow: '0 0 0 1px var(--border-color)'
            }}></div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
              <div>
                <h4 style={{ margin: 0, color: 'var(--primary-color)' }}>
                  {record.diagnosis}
                </h4>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Calendar size={14} /> {new Date(record.recordDate).toLocaleDateString()}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <User size={14} /> {record.doctorName}
                  </span>
                </div>
              </div>
            </div>

            <div className="record-details">
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ fontWeight: '600', fontSize: '0.85rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Prescription / Treatment</label>
                <div style={{ marginTop: '0.25rem', padding: '0.75rem', backgroundColor: 'var(--background-color)', borderRadius: 'var(--radius-md)' }}>
                  {record.prescription}
                </div>
              </div>

              {record.notes && (
                <div>
                  <label style={{ fontWeight: '600', fontSize: '0.85rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Notes</label>
                  <p style={{ marginTop: '0.25rem' }}>{record.notes}</p>
                </div>
              )}
            </div>
          </div>
        ))}

        {records.length === 0 && !loading && !error && (
          <p style={{ color: 'var(--text-secondary)' }}>No medical records found.</p>
        )}
      </div>
    </div>
  );
};

export default MedicalHistory;
