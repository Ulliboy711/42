import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
	getLessonById,
	completeLesson,
	isLessonCompleted,
	getXP,
} from '../lib/storage'

export default function Lesson() {
	const { courseId, lessonId } = useParams()
	const [lesson, setLesson] = useState(null)
	const [completed, setCompleted] = useState(false)
	const [totalXP, setTotalXP] = useState(0)
	const [showXP, setShowXP] = useState(false)

	useEffect(() => {
		const l = getLessonById(lessonId)
		setLesson(l)
		setCompleted(isLessonCompleted(lessonId))
		setTotalXP(getXP())
	}, [lessonId])

	function handleComplete() {
		const gained = completeLesson(lessonId, lesson?.xp || 100)
		if (gained) {
			setCompleted(true)
			setTotalXP(getXP())
			setShowXP(true)
			setTimeout(() => setShowXP(false), 3000)
		}
	}

	if (!lesson) {
		return (
			<div className='container'>
				<div className='card'>
					<p>Dars topilmadi.</p>
					<Link
						className='btn'
						to={`/courses/${courseId}`}
						style={{ marginTop: 12, display: 'inline-block' }}
					>
						← Kursga qaytish
					</Link>
				</div>
			</div>
		)
	}

	return (
		<div className='container'>
			{/* XP toast */}
			{showXP && (
				<div className='xpToast'>
					⚡ +{lesson.xp || 100} XP qo'shildi! Jami: {totalXP} XP
				</div>
			)}

			<div className='card'>
				<div className='rowBetween'>
					<h2>{lesson.title}</h2>
					<span className='tag'>{lesson.xp || 100} XP</span>
				</div>

				{lesson.videoUrl && (
					<p style={{ marginTop: 10 }}>
						📹 Video:{' '}
						<a
							href={lesson.videoUrl}
							target='_blank'
							rel='noreferrer'
							style={{ color: 'var(--green2)' }}
						>
							Ko'rish
						</a>
					</p>
				)}

				{lesson.content && (
					<>
						<h3 style={{ marginTop: 20 }}>Dars matni</h3>
						<p style={{ whiteSpace: 'pre-wrap', lineHeight: 1.7 }}>
							{lesson.content}
						</p>
					</>
				)}

				{lesson.homework && (
					<>
						<h3 style={{ marginTop: 20 }}>🏠 Uyga vazifa</h3>
						<div className='homeworkBox'>
							<p style={{ whiteSpace: 'pre-wrap' }}>{lesson.homework}</p>
						</div>
					</>
				)}

				<div
					style={{
						marginTop: 24,
						display: 'flex',
						gap: 12,
						alignItems: 'center',
						flexWrap: 'wrap',
					}}
				>
					{!completed ? (
						<button className='btn' onClick={handleComplete}>
							✅ Darsni tugatdim (+{lesson.xp || 100} XP)
						</button>
					) : (
						<span
							className='tag'
							style={{ fontSize: 14, padding: '10px 18px' }}
						>
							✅ Tugallangan • Jami XP: {totalXP}
						</span>
					)}

					<Link className='btn outline' to={`/courses/${courseId}`}>
						← Kursga qaytish
					</Link>
				</div>
			</div>
		</div>
	)
}
