import React, { useState, useEffect } from "react";
import axios from "axios";

const UserProfile = () => {
  // SVG Icons (same as before)
  const SaveIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
      <polyline points="17 21 17 13 7 13 7 21"></polyline>
      <polyline points="7 3 7 8 15 8"></polyline>
    </svg>
  );
  const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  );
  const EditIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
    </svg>
  );
  const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  );
  const CameraIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
      <circle cx="12" cy="13" r="4"></circle>
    </svg>
  );
  const BookIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
    </svg>
  );
  const LocationIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
      <circle cx="12" cy="10" r="3"></circle>
    </svg>
  );

  const initialUser = {
    name: "",
    place: "",
    age: "",
    email: "",
    education: "",
    contactDetails: "",
    phone: "",
    profileImage: "",
    favoriteGenres: "",
    readingLevel: ""
  };

  const [user, setUser] = useState(initialUser);
  const [isEditing, setIsEditing] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [previewImage, setPreviewImage] = useState("");

  useEffect(() => {
    const loadUserData = async () => {
      try {
        const storedUser = JSON.parse(localStorage.getItem("user")) || initialUser;
        setUser(storedUser);
        if (storedUser.profileImage) setPreviewImage(storedUser.profileImage);
        const hasData = Object.values(storedUser).some(val => val && val !== "");
        setIsEditing(!hasData);
      } catch (error) {
        console.error(error);
      }
    };
    loadUserData();
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("Image size should be less than 5MB");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setUser({ ...user, profileImage: base64String });
        setPreviewImage(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      // Save locally
      localStorage.setItem("user", JSON.stringify(user));

      // Save to backend
      if (user.email) {
        await axios.put(`http://localhost:5000/api/user/${user.email}`, user);
      }

      setIsEditing(false);
      alert("Profile updated successfully!");
      window.dispatchEvent(new Event("authChanged"));
    } catch (error) {
      alert("Error saving profile. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const fields = [
    { label: "Full Name", type: "text", key: "name", placeholder: "John Doe", icon: "👤" },
    { label: "Location", type: "text", key: "place", placeholder: "New York, USA", icon: "📍" },
    { label: "Age", type: "number", key: "age", placeholder: "28", icon: "🎂" },
    { label: "Email", type: "email", key: "email", placeholder: "john@example.com", icon: "✉️" },
    { label: "Education", type: "text", key: "education", placeholder: "Bachelor's Degree", icon: "🎓" },
    { label: "Favorite Book Genres", type: "text", key: "favoriteGenres", placeholder: "Fiction, Science, History", icon: "📚" },
    { label: "Reading Level", type: "text", key: "readingLevel", placeholder: "Beginner, Intermediate, Advanced", icon: "📖" },
    { label: "Contact Details", type: "text", key: "contactDetails", placeholder: "Additional contact information", icon: "📞" },
    { label: "Phone Number", type: "tel", key: "phone", placeholder: "+1 (555) 123-4567", icon: "📱" },
  ];

  return (
    <div className="min-h-screen w-full bg-cover bg-center bg-fixed flex items-center justify-center p-4" style={{backgroundImage: `url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=2070&q=80')`}}>
      {/* ...rest of your JSX remains exactly the same... */}
      {/* Only change is handleSave now sends data to backend */}
    </div>
  );
};

export default UserProfile;
