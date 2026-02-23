import React, { useEffect, useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { getCourses, getLessonsByCourse, deleteLesson } from '../lib/storage'
import { useAuth } from '../context/AuthContext'

const SEED_COURSES = [
	{
		id: 'html-css',
		title: 'HTML + CSS',
		level: '8-9 sinf',
		description: 'Asosiy layout, responsive dizayn, mini-proyektlar',
	},
	{
		id: 'js',
		title: 'JavaScript',
		level: '8-9 sinf',
		description: 'DOM, events, funksiyalar, mini apps',
	},
	{
		id: 'react',
		title: 'React',
		level: '9 sinf',
		description: 'Components, props, state, hooks',
	},
]

export default function Course() {
	const { courseId } = useParams()
	const { user } = useAuth()
	const isAdmin = user?.role === 'admin'
	const navigate = useNavigate()

	const [course, setCourse] = useState(null)
	const [lessons, setLessons] = useState([])

	useEffect(() => {
		const allCourses = [...getCourses(), ...SEED_COURSES]
		const found = allCourses.find(c => c.id === courseId)
		setCourse(found || null)
		setLessons(getLessonsByCourse(courseId))
	}, [courseId])

	function onDeleteLesson(e, id) {
		e.preventDefault()
		e.stopPropagation()
		if (!confirm("Darsni o'chirmoqchimisiz?")) return
		deleteLesson(id)
		setLessons(getLessonsByCourse(courseId))
	}

	if (!course)
		return (
			<div className='container'>
				<div className='card'>
					<p>Kurs topilmadi.</p>
					<Link
						className='btn'
						to='/courses'
						style={{ marginTop: 12, display: 'inline-block' }}
					>
						Kurslarga qaytish
					</Link>
				</div>
			</div>
		)

	return (
		<div className='container'>
			<div className='card'>
				<h2>{course.title}</h2>
				<p className='muted'>{course.level}</p>
				<p style={{ marginTop: 8 }}>{course.description}</p>
			</div>

			<h3 className='sectionTitle'>Darslar</h3>

			{lessons.length === 0 ? (
				<div className='card'>
					<p className='muted'>Hali dars qoshilmagan.</p>
				</div>
			) : (
				<div className='list'>
					{lessons.map(l => (
						<Link
							key={l.id}
							className='card cardLink'
							to={'/courses/' + courseId + '/' + l.id}
						>
							<div className='rowBetween'>
								<div>
									<b>
										{l.order}. {l.title}
									</b>
									{l.short && (
										<p className='muted' style={{ marginTop: 4 }}>
											{l.short}
										</p>
									)}
								</div>
								<div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
									<span className='tag'>{l.xp || 100} XP</span>
									{isAdmin && (
										<button
											className='btn outline'
											style={{ padding: '4px 12px', fontSize: 12 }}
											onClick={e => onDeleteLesson(e, l.id)}
										>
											🗑
										</button>
									)}
								</div>
							</div>
						</Link>
					))}
				</div>
			)}
		</div>
	)
}
