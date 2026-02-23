import React, { useEffect, useState } from 'react'
import { getTasks } from '../lib/storage'

const DEMO_TASKS = [
	{
		id: 'demo-1',
		title: 'Portfolio sahifa',
		deadline: 'Yakshanba',
		description:
			"HTML/CSS bilan shaxsiy portfolio sahifangizni yarating. Ism, bio, loyihalar bo'limi bo'lsin.",
	},
	{
		id: 'demo-2',
		title: 'JS Quiz App',
		deadline: 'Juma',
		description:
			"5 ta savolli quiz app yasang. DOM va events ishlatilsin, natija oxirida ko'rinsin.",
	},
]

export default function Tasks() {
	const [tasks, setTasks] = useState([])

	useEffect(() => {
		const saved = getTasks()
		// Admin qo'shganlar + demo tasklar
		const savedIds = new Set(saved.map(t => t.id))
		const demos = DEMO_TASKS.filter(t => !savedIds.has(t.id))
		setTasks([...saved, ...demos])
	}, [])

	function formatDeadline(d) {
		if (!d) return ''
		// ISO sana bo'lsa: 2026-03-01 → chiroyli ko'rinish
		if (d.includes('-')) {
			try {
				return new Date(d).toLocaleDateString('uz-UZ', {
					day: 'numeric',
					month: 'long',
					year: 'numeric',
				})
			} catch {}
		}
		return d
	}

	return (
		<div className='container'>
			<h2 className='sectionTitle'>Topshiriqlar</h2>

			{tasks.length === 0 ? (
				<div className='card'>
					<p className='muted'>Hali topshiriq qo'shilmagan.</p>
				</div>
			) : (
				<div className='list'>
					{tasks.map(t => (
						<div key={t.id} className='card'>
							<div className='rowBetween'>
								<b style={{ fontSize: 17 }}>{t.title}</b>
								{t.deadline && (
									<span className='tag'>⏰ {formatDeadline(t.deadline)}</span>
								)}
							</div>
							{t.description && (
								<p
									style={{
										whiteSpace: 'pre-wrap',
										marginTop: 10,
										lineHeight: 1.6,
									}}
								>
									{t.description}
								</p>
							)}
						</div>
					))}
				</div>
			)}
		</div>
	)
}
