import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Admin() {
	const navigate = useNavigate()

	return (
		<div className='container'>
			<h2 className='sectionTitle'>Admin Panel</h2>

			<div className='grid'>
				{/* Kurs qo‘shish */}
				<div
					className='card cardLink'
					onClick={() => navigate('/admin/courses')}
				>
					<h3 className='cardTitle'>Kurs qo‘shish</h3>
					<p className='muted'>Yangi kurs yaratish</p>
				</div>

				{/* Dars qo‘shish */}
				<div
					className='card cardLink'
					onClick={() => navigate('/admin/lessons')}
				>
					<h3 className='cardTitle'>Dars qo‘shish</h3>
					<p className='muted'>Kurs ichiga dars qo‘shish</p>
				</div>

				{/* Topshiriq qo‘shish */}
				<div className='card cardLink' onClick={() => navigate('/admin/tasks')}>
					<h3 className='cardTitle'>Topshiriq qo‘shish</h3>
					<p className='muted'>O‘quvchilar uchun vazifa qo‘shish</p>
				</div>
			</div>
		</div>
	)
}
