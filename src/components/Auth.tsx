import { useState } from "react";
import { useNavigate, Link } from 'react-router-dom'
import api from '../utils/api.ts'
function Auth: React.FC = () => {
    const navigate = useNavigate()
    const [username, setUsername] = ('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await api.login({ email, password });
            if (response.code === 200) {
                navigate('/boards');
            }
        } catch (err: any) {
            setError(error.response?.data?.messaage || "Ошибка!")
        }
    }
    return (
        <>
            <div className="auth-container">
                <form id="login-form" onSubmit={handleSubmit}>
                    <label htmlFor="login-email">Email</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    <label htmlFor="login-password">Password</label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    <button >Авторизоваться</button>
                </form>
            </div>
        </>
    )
}

export default Auth