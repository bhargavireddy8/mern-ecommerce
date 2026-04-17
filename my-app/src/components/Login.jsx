import React, { useState } from 'react'
import API from '../api/axios'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'  // ← add this

export default function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()
    const { login } = useAuth()  // ← add this

    function handleLogin(e) {
        e.preventDefault()
        API.post("/auth/login", { email, password })
            .then((res) => {
                if (res.status == 200) {
                    alert("Login successful")
                    login(res.data.token, res.data.user.role)  // ← replace localStorage lines with this
                    navigate("/")
                }
            })
            .catch(err => {
                console.log(err)
                if (err.status == 401) {
                    alert(err.response.data.message)
                    return
                }
            })
    }

    return (
        <div className='container'>
            <div className="row">
                <form onSubmit={handleLogin} className='col-12 col-md-6'>
                    <div className='mb-3'>
                        <h2>Login</h2>
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input type="email" className="form-control" placeholder='Enter Email' onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input type="password" className="form-control" placeholder='Enter Password' onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    <button className='btn btn-primary btn-lg'>Login</button>
                </form>
            </div>
        </div>
    )
}