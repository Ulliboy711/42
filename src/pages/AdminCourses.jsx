import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { addCourse, getCourses, deleteCourse } from '../lib/storage'

export default function AdminCourses() {
	const nav = useNavigate()

	const [title, setTitle] = useState('')
	const [level, setLevel] = useState('8–9 sinf')
	const [description, setDescription] = useState('')
	const [courses, setCourses] = useState(getCourses())
	const [msg, setMsg] = useState('')

	const onSave = e => {
		e.preventDefault()
		if (!title.trim()) return alert('Kurs nomini yoz!')
		if (!description.trim()) return alert('Tavsif yoz!')

		const id = 'c-' + Date.now()
		addCourse({
			id,
			title: title.trim(),
			level: level.trim(),
			description: description.trim(),
		})
		setCourses(getCourses())
		setTitle('')
		setDescription('')
		setMsg("✅ Kurs qo'shildi!")
		setTimeout(() => setMsg(''), 3000)
	}

	const onDelete = id => {
		if (!confirm("Kursni o'chirmoqchimisiz?")) return
		deleteCourse(id)
		setCourses(getCourses())
	}

	return (
		<div className='container'>
			<h2 className='sectionTitle'>Admin • Kurs qo'shish</h2>

			<div className='card formCard'>
				<form className='form' onSubmit={onSave}>
					<div>
						<label>Kurs nomi</label>
						<input
							value={title}
							onChange={e => setTitle(e.target.value)}
							placeholder='masalan: Python Basics'
							required
						/>
					</div>
					<div>
						<label>Level</label>
						<input value={level} onChange={e => setLevel(e.target.value)} />
					</div>
					<div>
						<label>Tavsif</label>
						<textarea
							rows={3}
							value={description}
							onChange={e => setDescription(e.target.value)}
							placeholder='Kurs haqida qisqacha...'
							required
						/>
					</div>
					<button className='btn' type='submit'>
						Saqlash
					</button>
					{msg && <p className='ok'>{msg}</p>}
				</form>
			</div>

			{courses.length > 0 && (
				<>
					<h3 className='sectionTitle' style={{ marginTop: 28 }}>
						Qo'shilgan kurslar
					</h3>
					<div className='list'>
						{courses.map(c => (
							<div key={c.id} className='card rowBetween'>
								<div>
									<b>{c.title}</b>
									<p className='muted small'>
										{c.level} • {c.description}
									</p>
								</div>
								<button
									className='btn outline'
									style={{ padding: '6px 14px', fontSize: 13 }}
									onClick={() => onDelete(c.id)}
								>
									O'chirish
								</button>
							</div>
						))}
					</div>
				</>
			)}
		</div>
	)
}
