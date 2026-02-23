import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext()

const ADMIN_CREDENTIALS = {
	email: 'admin@scl.uz',
	password: 'admin123',
}

const USER_KEY = 'scl_user'

export function AuthProvider({ children }) {
	const [user, setUser] = useState(null)
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		// Sahifa yangilanganda saqlanganini oladi
		try {
			const saved = localStorage.getItem(USER_KEY)
			if (saved) setUser(JSON.parse(saved))
		} catch {}
		setLoading(false)
	}, [])

	const login = (email, password) => {
		if (
			email === ADMIN_CREDENTIALS.email &&
			password === ADMIN_CREDENTIALS.password
		) {
			const userData = { role: 'admin', name: 'Admin', email }
			setUser(userData)
			localStorage.setItem(USER_KEY, JSON.stringify(userData))
			return { success: true }
		}
		return { success: false, error: "Email yoki parol noto'g'ri!" }
	}

	const logout = () => {
		setUser(null)
		localStorage.removeItem(USER_KEY)
	}

	return (
		<AuthContext.Provider value={{ user, loading, login, logout }}>
			{children}
		</AuthContext.Provider>
	)
}

export function useAuth() {
	return useContext(AuthContext)
}
