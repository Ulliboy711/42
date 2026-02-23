import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
	const [email, setEmail] = useState('')
	const [pass, setPass] = useState('')
	const [err, setErr] = useState('')
	const [loading, setLoading] = useState(false)

	const { login } = useAuth()
	const nav = useNavigate()

	function onSubmit(e) {
		e.preventDefault()
		setErr('')
		setLoading(true)
		const result = login(email, pass)
		if (result.success) {
			nav('/admin')
		} else {
			setErr(result.error)
		}
		setLoading(false)
	}

	return (
		<div
			style={{
				minHeight: '80vh',
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
			}}
		>
			<div className='loginBox'>
				{/* Logo */}
				<div style={{ textAlign: 'center', marginBottom: 28 }}>
					<div className='loginIcon'>{`</>`}</div>
					<h2 className='loginTitle'>Admin Login</h2>
					<p className='muted' style={{ marginTop: 6, fontSize: 13 }}>
						Demo: <b>admin@scl.uz</b> / <b>admin123</b>
					</p>
				</div>

				<form onSubmit={onSubmit} className='form'>
					<div>
						<label>Email</label>
						<input
							type='email'
							value={email}
							onChange={e => setEmail(e.target.value)}
							placeholder='admin@scl.uz'
							required
						/>
					</div>

					<div>
						<label>Parol</label>
						<input
							type='password'
							value={pass}
							onChange={e => setPass(e.target.value)}
							placeholder='••••••••'
							required
						/>
					</div>

					{err && <div className='error'>{err}</div>}

					<button
						className='btn'
						type='submit'
						disabled={loading}
						style={{ width: '100%', justifyContent: 'center', marginTop: 4 }}
					>
						{loading ? 'Kirilmoqda...' : 'Kirish →'}
					</button>
				</form>
			</div>
		</div>
	)
}
