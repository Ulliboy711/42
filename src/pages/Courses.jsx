import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getCourses, deleteCourse } from '../lib/storage'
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

export default function Courses() {
	const { user } = useAuth()
	const isAdmin = user?.role === 'admin'
	const [courses, setCourses] = useState([])

	useEffect(() => {
		load()
	}, [])

	function load() {
		const saved = getCourses()
		const savedIds = new Set(saved.map(c => c.id))
		const seeds = SEED_COURSES.filter(c => !savedIds.has(c.id))
		setCourses([...saved, ...seeds])
	}

	function onDelete(e, id) {
		e.preventDefault()
		e.stopPropagation()
		if (!confirm("Kursni o'chirmoqchimisiz?")) return
		deleteCourse(id)
		load()
	}

	return (
		<div className='container'>
			<h2 className='sectionTitle'>Kurslar</h2>
			<div className='grid'>
				{courses.map(c => (
					<Link key={c.id} className='card cardLink' to={'/courses/' + c.id}>
						<div className='rowBetween' style={{ alignItems: 'flex-start' }}>
							<h3 className='cardTitle' style={{ margin: 0 }}>
								{c.title}
							</h3>
							{isAdmin && (
								<button
									className='btn outline'
									style={{ padding: '4px 12px', fontSize: 12 }}
									onClick={e => onDelete(e, c.id)}
								>
									🗑
								</button>
							)}
						</div>
						<p className='muted'>{c.level}</p>
						<p style={{ marginTop: 8 }}>{c.description}</p>
					</Link>
				))}
			</div>
			{courses.length === 0 && (
				<div className='card'>
					<p className='muted'>Hali kurs qoshilmagan.</p>
				</div>
			)}
		</div>
	)
}
