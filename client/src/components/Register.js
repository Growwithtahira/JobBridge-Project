import React, { useState } from 'react';
import axios from 'axios';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });

    const { name, email, password } = formData;

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        const newUser = { name, email, password };

        try {
            // YEH LINE CHANGE KI GAYI HAI TESTING KE LIYE
            // Hum ab direct backend URL par request bhej rahe hain
            const res = await axios.post('http://localhost:5000/api/register', newUser);
            
            console.log(res.data);
            alert('Registration Successful!');

        } catch (err) {
            // Updated Error Handling Block
            if (err.response) {
                // Backend ne error message bheja hai
                alert('Error: ' + err.response.data.msg);
                console.error("Backend Error:", err.response.data);

            } else if (err.request) {
                // Frontend ne request bheji, par backend se koi jawab nahi aaya
                alert('Error: No response from server. Is the backend running?');
                console.error("Network Error:", err.request);

            } else {
                // Request set up karne mein hi koi galti ho gayi
                alert('Error: ' + err.message);
                console.error('Client Error:', err.message);
            }
        }
    };

    return (
        <form onSubmit={onSubmit}>
            <h2>Register</h2>
            <div>
                <input 
                    type="text" 
                    placeholder="Name" 
                    name="name" 
                    value={name} 
                    onChange={onChange} 
                    required 
                />
            </div>
            <div>
                <input 
                    type="email" 
                    placeholder="Email" 
                    name="email" 
                    value={email} 
                    onChange={onChange} 
                    required 
                />
            </div>
            <div>
                <input 
                    type="password" 
                    placeholder="Password" 
                    name="password" 
                    value={password} 
                    onChange={onChange} 
                    required 
                />
            </div>
            <button type="submit">Register</button>
        </form>
    );
};

export default Register;