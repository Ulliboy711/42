import React, { useState } from 'react'
import {
	addLesson,
	getCourses,
	getLessons,
	getLessonsByCourse,
} from '../lib/storage'

// Seed kurslar (agar localStorage bo'sh bo'lsa)
const SEED_COURSES = [
	{ id: 'html-css', title: 'HTML + CSS' },
	{ id: 'js', title: 'JavaScript' },
	{ id: 'react', title: 'React' },
]

export default function AdminLessons() {
	const allCourses = [...getCourses(), ...SEED_COURSES]
	// Duplikatlarni olib tashlash
	const uniqueCourses = allCourses.filter(
		(c, i, arr) => arr.findIndex(x => x.id === c.id) === i,
	)

	const [courseId, setCourseId] = useState(uniqueCourses[0]?.id || '')
	const [title, setTitle] = useState('')
	const [order, setOrder] = useState(1)
	const [xp, setXp] = useState(100)
	const [short, setShort] = useState('')
	const [videoUrl, setVideoUrl] = useState('')
	const [content, setContent] = useState('')
	const [homework, setHomework] = useState('')
	const [msg, setMsg] = useState('')
	const [lessons, setLessons] = useState(getLessons())

	function save(e) {
		e.preventDefault()
		if (!courseId) return alert('Kurs tanlang!')
		if (!title.trim()) return alert('Dars sarlavhasini yozing!')

		const id = 'l-' + Date.now()
		addLesson({
			id,
			courseId,
			title: title.trim(),
			order: Number(order),
			xp: Number(xp),
			short: short.trim(),
			videoUrl: videoUrl.trim(),
			content: content.trim(),
			homework: homework.trim(),
			createdAt: new Date().toISOString(),
		})

		setLessons(getLessons())
		setTitle('')
		setShort('')
		setVideoUrl('')
		setContent('')
		setHomework('')
		setOrder(o => Number(o) + 1)
		setMsg("✅ Dars qo'shildi!")
		setTimeout(() => setMsg(''), 3000)
	}

	const courseLessons = lessons
		.filter(l => l.courseId === courseId)
		.sort((a, b) => a.order - b.order)

	return (
		<div className='container'>
			<h2 className='sectionTitle'>Admin • Dars qo'shish</h2>

			<div className='card formCard'>
				<form className='form' onSubmit={save}>
					<div>
						<label>Kurs tanla</label>
						<select
							value={courseId}
							onChange={e => setCourseId(e.target.value)}
							required
						>
							{uniqueCourses.map(c => (
								<option key={c.id} value={c.id}>
									{c.title}
								</option>
							))}
						</select>
					</div>

					<div>
						<label>Dars sarlavhasi</label>
						<input
							value={title}
							onChange={e => setTitle(e.target.value)}
							placeholder='masalan: HTML ga kirish'
							required
						/>
					</div>

					<div
						style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}
					>
						<div>
							<label>Tartib (order)</label>
							<input
								type='number'
								min={1}
								value={order}
								onChange={e => setOrder(e.target.value)}
							/>
						</div>
						<div>
							<label>XP ball</label>
							<input
								type='number'
								min={0}
								value={xp}
								onChange={e => setXp(e.target.value)}
							/>
						</div>
					</div>

					<div>
						<label>Qisqa izoh</label>
						<input
							value={short}
							onChange={e => setShort(e.target.value)}
							placeholder='Dars haqida 1 jumla'
						/>
					</div>

					<div>
						<label>Video link (ixtiyoriy)</label>
						<input
							value={videoUrl}
							onChange={e => setVideoUrl(e.target.value)}
							placeholder='https://youtube.com/...'
						/>
					</div>

					<div>
						<label>Kontent (dars matni)</label>
						<textarea
							value={content}
							onChange={e => setContent(e.target.value)}
							rows={6}
							placeholder='Dars tarkibi...'
						/>
					</div>

					<div>
						<label>Uyga vazifa</label>
						<textarea
							value={homework}
							onChange={e => setHomework(e.target.value)}
							rows={4}
							placeholder="O'quvchilarga topshiriq..."
						/>
					</div>

					<button className='btn' type='submit'>
						Saqlash
					</button>
					{msg && <p className='ok'>{msg}</p>}
				</form>
			</div>

			{courseLessons.length > 0 && (
				<>
					<h3 className='sectionTitle' style={{ marginTop: 28 }}>
						Bu kursdagi darslar
					</h3>
					<div className='list'>
						{courseLessons.map(l => (
							<div key={l.id} className='card rowBetween'>
								<div>
									<b>
										{l.order}. {l.title}
									</b>
									<p className='muted small'>
										{l.xp} XP • {l.short}
									</p>
								</div>
								<span className='tag'>✅</span>
							</div>
						))}
					</div>
				</>
			)}
		</div>
	)
}
