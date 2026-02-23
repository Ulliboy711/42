import React, { useState } from 'react'
import { addTask, getTasks, deleteTask } from '../lib/storage'

export default function AdminTasks() {
	const [title, setTitle] = useState('')
	const [deadline, setDeadline] = useState('')
	const [description, setDescription] = useState('')
	const [msg, setMsg] = useState('')
	const [tasks, setTasks] = useState(getTasks())

	function save(e) {
		e.preventDefault()
		if (!title.trim()) return alert('Sarlavha yozing!')

		addTask({
			id: 't-' + Date.now(),
			title: title.trim(),
			deadline: deadline.trim(),
			description: description.trim(),
			createdAt: new Date().toISOString(),
		})

		setTasks(getTasks())
		setTitle('')
		setDeadline('')
		setDescription('')
		setMsg('OK')
		setTimeout(() => setMsg(''), 3000)
	}

	function onDelete(id) {
		if (!confirm("Topshiriqni o'chirmoqchimisiz?")) return
		deleteTask(id)
		setTasks(getTasks())
	}

	return (
		<div className='container'>
			<h2 className='sectionTitle'>Admin • Topshiriq qo'shish</h2>

			<div className='card formCard'>
				<form className='form' onSubmit={save}>
					<div>
						<label>Sarlavha</label>
						<input
							value={title}
							onChange={e => setTitle(e.target.value)}
							placeholder='masalan: Portfolio sahifa'
							required
						/>
					</div>

					<div>
						<label>Deadline</label>
						<input
							type='date'
							value={deadline}
							onChange={e => setDeadline(e.target.value)}
						/>
					</div>

					<div>
						<label>Tavsif</label>
						<textarea
							value={description}
							onChange={e => setDescription(e.target.value)}
							rows={5}
							placeholder='Topshiriq shartlari...'
						/>
					</div>

					<button className='btn' type='submit'>
						Saqlash
					</button>
					{msg && <p className='ok'>Topshiriq saqlandi!</p>}
				</form>
			</div>

			{tasks.length > 0 && (
				<>
					<h3 className='sectionTitle' style={{ marginTop: 28 }}>
						Barcha topshiriqlar
					</h3>
					<div className='list'>
						{tasks.map(t => (
							<div key={t.id} className='card rowBetween'>
								<div>
									<b>{t.title}</b>
									{t.deadline && (
										<p className='muted small'>Deadline: {t.deadline}</p>
									)}
									{t.description && (
										<p className='small' style={{ marginTop: 4 }}>
											{t.description}
										</p>
									)}
								</div>
								<button
									className='btn outline'
									style={{ padding: '6px 14px', fontSize: 13 }}
									onClick={() => onDelete(t.id)}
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
