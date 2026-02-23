import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'

import Home from './pages/Home'
import Login from './pages/Login'
import Courses from './pages/Courses'
import Course from './pages/Course'
import Lesson from './pages/Lesson'
import Tasks from './pages/Tasks'

import Admin from './pages/Admin'
import AdminCourses from './pages/AdminCourses'
import AdminLessons from './pages/AdminLessons'
import AdminTasks from './pages/AdminTasks'

export default function App() {
	return (
		<>
			<Navbar />

			<Routes>
				<Route path='/' element={<Home />} />
				<Route path='/login' element={<Login />} />

				<Route path='/courses' element={<Courses />} />
				<Route path='/courses/:courseId' element={<Course />} />
				<Route path='/courses/:courseId/:lessonId' element={<Lesson />} />

				<Route path='/tasks' element={<Tasks />} />

				{/* Admin */}
				<Route
					path='/admin'
					element={
						<ProtectedRoute>
							<Admin />
						</ProtectedRoute>
					}
				/>
				<Route
					path='/admin/courses'
					element={
						<ProtectedRoute>
							<AdminCourses />
						</ProtectedRoute>
					}
				/>
				<Route
					path='/admin/lessons'
					element={
						<ProtectedRoute>
							<AdminLessons />
						</ProtectedRoute>
					}
				/>
				<Route
					path='/admin/tasks'
					element={
						<ProtectedRoute>
							<AdminTasks />
						</ProtectedRoute>
					}
				/>
			</Routes>
		</>
	)
}
