import React, { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function getInitialTheme() {
	const saved = localStorage.getItem('scl_theme')
	if (saved === 'dark' || saved === 'light') return saved
	return 'dark'
}

export default function Navbar() {
	const auth = useAuth()
	const user = auth?.user
	const logout = auth?.logout // ✅ mana kerak edi

	const [theme, setTheme] = useState(getInitialTheme())

	useEffect(() => {
		document.documentElement.setAttribute('data-theme', theme)
		localStorage.setItem('scl_theme', theme)
	}, [theme])

	const toggleTheme = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'))

	return (
		<div className='nav'>
			<div className='container navInner'>
				<Link className='brand' to='/'>
					<span className='brandIcon'>{`</>`}</span>
					<span className='brandText'>School Code Lab</span>
				</Link>

				<div className='links'>
					<NavLink to='/courses'>Courses</NavLink>
					<NavLink to='/tasks'>Tasks</NavLink>
					{user && <NavLink to='/admin'>Admin</NavLink>}
				</div>

				<div className='right'>
					<button className='iconBtn' onClick={toggleTheme} title='Dark/Light'>
						{theme === 'dark' ? '☀️' : '🌙'}
					</button>

					{!user ? (
						<Link className='btn' to='/login'>
							Login
						</Link>
					) : (
						<button
							className='btn outline'
							onClick={() => logout?.()} // ✅ logout bo‘lsa ishlaydi, bo‘lmasa xato qilmaydi
						>
							Logout
						</button>
					)}
				</div>
			</div>
		</div>
	)
}
