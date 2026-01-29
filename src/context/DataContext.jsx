import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

// Initial Data to populate the app if empty
const INITIAL_DOCTORS = [
  {
    id: 1,
    name: 'Dr. Abebe Kebede',
    role: 'Senior General Practitioner',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    history: 'Dr. Abebe has over 15 years of experience in general medicine and has been serving the BiT community for the last 5 years. He specializes in preventive care and chronic disease management.'
  },
  {
    id: 2,
    name: 'Dr. Sara Tadesse',
    role: 'Pediatrician & Family Health',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    history: 'With a passion for family health, Dr. Sara leads our maternal and child health initiatives. She is a graduate of Addis Ababa University and has worked in major hospitals across Ethiopia.'
  },
  {
    id: 3,
    name: 'Dr. Yohannes Haile',
    role: 'Emergency Medicine Specialist',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    history: 'Dr. Yohannes heads our emergency department. His quick thinking and expertise in trauma care ensure that students and staff receive immediate and effective treatment during critical times.'
  },
  {
    id: 4,
    name: 'Dr. Martha Alemu',
    role: 'Clinical Psychologist',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    history: 'Dr. Martha provides mental health support and counseling. She specializes in stress management, anxiety, and academic pressure, helping students maintain a healthy work-life balance.'
  },
  {
    id: 5,
    name: 'Dr. Dawit Bekele',
    role: 'Dermatologist',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    history: 'Dr. Dawit is an expert in treating skin conditions and allergies. He offers consultations for both medical and cosmetic dermatology, ensuring the skin health of our community.'
  },
  {
    id: 6,
    name: 'Dr. Helen Mekonnen',
    role: 'Optometrist',
    image: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    history: 'Dr. Helen specializes in vision care and eye health. She conducts comprehensive eye exams and prescribes corrective lenses, helping students and staff maintain optimal vision for their studies and work.'
  }
];

export const DataProvider = ({ children }) => {
  const [doctors, setDoctors] = useState(() => {
    const saved = localStorage.getItem('bit_doctors');
    return saved ? JSON.parse(saved) : INITIAL_DOCTORS;
  });

  useEffect(() => {
    localStorage.setItem('bit_doctors', JSON.stringify(doctors));
  }, [doctors]);

  const addDoctor = (doctor) => {
    const newDoctor = { ...doctor, id: Date.now() };
    setDoctors([...doctors, newDoctor]);
  };

  const deleteDoctor = (id) => {
    setDoctors(doctors.filter(doc => doc.id !== id));
  };

  const updateDoctor = (id, updatedData) => {
    setDoctors(doctors.map(doc => doc.id === id ? { ...doc, ...updatedData } : doc));
  };

  return (
    <DataContext.Provider value={{ doctors, addDoctor, deleteDoctor, updateDoctor }}>
      {children}
    </DataContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
