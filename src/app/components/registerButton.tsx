"use client"

import { useState } from 'react';
import { FaUserPlus } from 'react-icons/fa';

// ...

// ...

const RegisterButton = () => {
    const [modalOpen, setModalOpen] = useState(false);
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [role_id, setRole_id] = useState(1);
    const [code, setCode] = useState("");
    const [showCode, setShowCode] = useState(false);
    const [showError, setShowError] = useState(false);

    const handleButtonClick = () => {
        setModalOpen(true);
    };

    const handleCloseModal = () => {
        setModalOpen(false);
        setShowCode(false);
    };

    const handleRegister = async () => {
        // Perform the necessary logic for user registration
        // POST request to /api/register
        const res = await fetch('http://127.0.0.1:3000/api/user', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, email, role_id }),
        });

        // get the response
        const data = await res.json();
        setCode(data.code);
        if (data.code !== 'P2002') {
            setShowCode(true);
            setShowError(false);
        } else {
            setShowError(true);
        }
    };

    return (
        <>
            <button
                className="flex items-center bg-transparent border border-gray-500 text-gray-500 font-semibold py-2 px-4 rounded-full transition duration-300 hover:bg-gray-500 hover:text-white"
                onClick={handleButtonClick}
            >
                <FaUserPlus className="mr-2" />
                Register
            </button>

            {modalOpen && (
                <div className="fixed inset-0 flex items-center justify-center z-50">
                    <div className="absolute inset-0 bg-gray-900 opacity-50"></div>
                    <div className="bg-white p-4 rounded-lg z-10">
                        <h2 className="text-lg font-bold mb-2">Register</h2>
                        
                        {showCode  ? (
                            <div>
                                <p className="text-green-500 font-semibold mb-4">Registration Success!</p>
                                <p className="mb-4">User Code: {code}</p>
                            </div>
                        ) : (
                            <>
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700">Username</label>
                                    <input
                                        type="text"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 w-full"
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700">Email</label>
                                    <input
                                        type="text"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 w-full"
                                    />
                                </div>
                            </>
                        )}
                        {showError  ? (
                            <div>
                                <p className="text-red-500 font-semibold mb-4">Registration Failed!</p>
                                <p className="mb-4">Error Code: {code}</p>
                            </div>
                        ) : (
                            <>
                               
                            </>
                        )}
                        

                        <div className="flex justify-between">
                            <button
                                className="bg-gray-500 text-white px-4 py-2 rounded-full hover:bg-gray-600"
                                onClick={handleCloseModal}
                            >
                                {showCode ? "Close" : "Cancel"}
                            </button>
                            {!showCode && (
                                <button
                                    className="bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-600"
                                    onClick={handleRegister}
                                >
                                    Register
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default RegisterButton;
