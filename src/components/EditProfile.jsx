import React, { useState, useEffect, useRef } from 'react';
import { updateProfilePicture, updatePassword, getStudentIdByLogin, getPicture } from '../api/api'; // Import your API methods
import Navbar from '../utils/Navbar';
import './EditProfile.css'; // Import the CSS file

const EditProfile = () => {
    const [studentId, setStudentId] = useState(null);
    const [profilePicture, setProfilePicture] = useState(null); // File state instead of URL
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [pic, setPic] = useState(null);

    // Reference for the file input to reset its value
    const fileInputRef = useRef(null);

    // Fetch the student ID when the component loads
    useEffect(() => {
        const fetchStudentId = async () => {
            try {
                const id = await getStudentIdByLogin(localStorage.getItem('login'));
                console.log(id);
                
                setStudentId(+id); // Convert the ID to a number
            } catch (error) {
                console.error('Error fetching student ID:', error);
                alert('Failed to fetch student ID.');
            }
        };

        fetchStudentId();
    }, []);

    useEffect(() => {
        const fetchProfilePicture = async () => {
            try {
                const id = await getStudentIdByLogin(localStorage.getItem("login"));
                const response = await getPicture(+id);
                console.log("API Response:", response);
                
                setPic(response);
            } catch (error) {
                console.error("Error fetching profile picture:", error);
            }
        };
    
        fetchProfilePicture();
    }, []);

    const handleProfilePictureUpdate = async (e) => {
        e.preventDefault();
    
        if (!profilePicture) {
            alert('Please select a valid profile picture file.');
            return;
        }
    
        const formData = new FormData();
        formData.append("file", profilePicture);
    
        try {
            const response = await updateProfilePicture(studentId, formData); // Send FormData
            alert('Profile picture updated successfully!');
            window.location.reload();


            // Clear the profile picture input
            setProfilePicture(null);  // Clear the state
            fileInputRef.current.value = ''; // Clear the file input using ref

            // Update profile picture displayed in the component
            const updatedProfilePicturePath = `http://localhost:8081${response.fileUrl.replace(/\\/g, '/')}`;
            setPic(updatedProfilePicturePath); // Set the new picture URL
    
        } catch (error) {
            console.error('Error updating profile picture:', error);
            alert('Failed to update profile picture.');
        }
    };

    const handlePasswordUpdate = async (e) => {
        e.preventDefault();

        if (!oldPassword || !newPassword) {
            alert('Please fill in both password fields.');
            return;
        }

        try {
            await updatePassword(studentId, oldPassword, newPassword);
            console.log("old password:", oldPassword, "new password:", newPassword);
            
            alert('Password updated successfully!');

            // Clear the password fields
            setOldPassword('');  // Clear old password
            setNewPassword('');  // Clear new password
        } catch (error) {
            console.error('Error updating password:', error);
            alert('Failed to update password.');
        }
    };

    // Assuming profilePicturePath looks like: "/uploaded-files/{fileName}"
    const profilePictur =
        pic
            ? `http://localhost:8081${pic.replace(/\\/g, '/')}`  // Replace backslashes with forward slashes for the URL
            : "https://placehold.co/400"; // Fallback to a default image if not set

    return (
        <div className="edit-profile-container">
            <Navbar />
            <h2 style={{ textAlign: 'center' }}>Edit Profile</h2>
            {/* Display the Profile Picture in a Circle */}
            <div className="profile-picture-container">
                <div 
                    className="profile-picture" 
                    style={{ backgroundImage: `url(${profilePictur})` }} // Dynamically set the image URL
                ></div>
            </div>

            {/* Update Profile Picture Form */}
            <div className="form-container">
                <form onSubmit={handleProfilePictureUpdate} className='edit-profile-form'>
                    <label className='edit-profile-label'>
                        Profile Picture:
                        <input
                            ref={fileInputRef}  // Assign the ref to the file input
                            type="file"
                            onChange={(e) => setProfilePicture(e.target.files[0])} // Set the file
                        />
                    </label>
                    <button type="submit" disabled={!studentId} >
                        Update Profile Picture
                    </button>
                </form>

                {/* Update Password Form */}
                <form onSubmit={handlePasswordUpdate}>
                    <label className='edit-profile-label'>
                        Old Password:
                        <input
                            type="password"
                            value={oldPassword}
                            onChange={(e) => setOldPassword(e.target.value)}
                            placeholder="Enter old password"
                        />
                    </label>
                    <label className='edit-profile-label'>
                        New Password:
                        <input
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            placeholder="Enter new password"
                        />
                    </label>
                    <button type="submit" disabled={!studentId}>
                        Update Password
                    </button>
                </form>
            </div>
        </div>
    );
};

export default EditProfile;