import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import Loader from '../../components/ui/Loader';

const Profile = () => {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editMode, setEditMode] = useState(false);
    const [formData, setFormData] = useState({});
    const [photo, setPhoto] = useState(null);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            setLoading(true);
            const response = await api.get('/users/profile');
            if (response.data.success) {
                setProfile(response.data.data);
                setFormData(response.data.data);
            }
        } catch (err) {
            console.error("Error fetching profile:", err);
            setError("Failed to load profile.");
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handlePhotoChange = (e) => {
        setPhoto(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        data.append('firstName', formData.firstName);
        data.append('lastName', formData.lastName);
        if (profile.role === 'DOCTOR') {
            data.append('specialization', formData.specialization);
        }
        if (profile.role === 'STUDENT') {
            data.append('department', formData.department);
            data.append('yearOfStudy', formData.yearOfStudy);
        }
        if (photo) {
            data.append('photo', photo);
        }

        try {
            const response = await api.put('/users/profile', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            if (response.data.success) {
                setProfile(response.data.data);
                setEditMode(false);
                setPhoto(null);
                alert("Profile updated successfully!");
            }
        } catch (err) {
            console.error("Error updating profile:", err);
            alert("Failed to update profile.");
        }
    };

    if (loading) return <Loader />;
    if (error) return <div className="alert alert-danger">{error}</div>;

    if (!profile) return <div>No profile data found.</div>;

    return (
        <div className="container" style={{ padding: '2rem', maxWidth: '800px' }}>
            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h2 style={{ margin: 0 }}>My Profile</h2>
                    {!editMode && <button className="btn btn-primary" onClick={() => setEditMode(true)}>Edit Profile</button>}
                </div>

                <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                    <div style={{
                        width: '150px',
                        height: '150px',
                        borderRadius: '50%',
                        backgroundColor: '#eee',
                        backgroundImage: profile.profilePicture ? `url(http://localhost:8080/uploads/${profile.profilePicture})` : 'none',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '3rem',
                        color: '#aaa',
                        border: '4px solid white',
                        boxShadow: 'var(--shadow-md)'
                    }}>
                        {!profile.profilePicture && (profile.firstName.charAt(0) + profile.lastName.charAt(0))}
                    </div>

                    <div style={{ flex: 1 }}>
                        {editMode ? (
                            <form onSubmit={handleSubmit}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                                    <div className="form-group">
                                        <label>First Name</label>
                                        <input type="text" name="firstName" className="input-field" value={formData.firstName} onChange={handleChange} required />
                                    </div>
                                    <div className="form-group">
                                        <label>Last Name</label>
                                        <input type="text" name="lastName" className="input-field" value={formData.lastName} onChange={handleChange} required />
                                    </div>
                                </div>

                                <div className="form-group" style={{ marginBottom: '1rem' }}>
                                    <label>Profile Picture</label>
                                    <input type="file" className="input-field" accept="image/*" onChange={handlePhotoChange} />
                                </div>

                                {profile.role === 'DOCTOR' && (
                                    <div className="form-group" style={{ marginBottom: '1rem' }}>
                                        <label>Specialization</label>
                                        <input type="text" name="specialization" className="input-field" value={formData.specialization} onChange={handleChange} />
                                    </div>
                                )}

                                {profile.role === 'STUDENT' && (
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                                        <div className="form-group">
                                            <label>Department</label>
                                            <input type="text" name="department" className="input-field" value={formData.department} onChange={handleChange} />
                                        </div>
                                        <div className="form-group">
                                            <label>Year of Study</label>
                                            <input type="number" name="yearOfStudy" className="input-field" value={formData.yearOfStudy} onChange={handleChange} min="1" max="7" />
                                        </div>
                                    </div>
                                )}

                                <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                                    <button type="submit" className="btn btn-primary">Save Changes</button>
                                    <button type="button" className="btn btn-outline" onClick={() => setEditMode(false)}>Cancel</button>
                                </div>
                            </form>
                        ) : (
                            <div>
                                <h3 style={{ marginBottom: '0.5rem' }}>{profile.firstName} {profile.lastName}</h3>
                                <div className="badge badge-secondary" style={{ marginBottom: '1.5rem', display: 'inline-block' }}>{profile.role}</div>

                                <div className="detail-group">
                                    <span className="detail-label">Email</span>
                                    <div className="detail-value">{profile.email}</div>
                                </div>

                                {profile.role === 'STUDENT' && (
                                    <>
                                        <div className="detail-group">
                                            <span className="detail-label">Student ID</span>
                                            <div className="detail-value">{profile.studentId}</div>
                                        </div>
                                        <div className="detail-group">
                                            <span className="detail-label">Department</span>
                                            <div className="detail-value">{profile.department} (Year {profile.yearOfStudy})</div>
                                        </div>
                                    </>
                                )}

                                {profile.role === 'DOCTOR' && (
                                    <>
                                        <div className="detail-group">
                                            <span className="detail-label">License Number</span>
                                            <div className="detail-value">{profile.licenseNumber}</div>
                                        </div>
                                        <div className="detail-group">
                                            <span className="detail-label">Specialization</span>
                                            <div className="detail-value">{profile.specialization}</div>
                                        </div>
                                    </>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
