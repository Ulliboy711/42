// =============================================
// storage.js — To'liq Demo localStorage tizimi
// =============================================

// ─── COURSES ──────────────────────────────────
const COURSES_KEY = 'scl_courses'

export function getCourses() {
	try {
		const raw = localStorage.getItem(COURSES_KEY)
		return raw ? JSON.parse(raw) : []
	} catch {
		return []
	}
}

export function addCourse(course) {
	const list = getCourses()
	list.unshift(course)
	localStorage.setItem(COURSES_KEY, JSON.stringify(list))
}

export function deleteCourse(id) {
	const list = getCourses().filter(c => c.id !== id)
	localStorage.setItem(COURSES_KEY, JSON.stringify(list))
}

// ─── LESSONS ──────────────────────────────────
const LESSONS_KEY = 'scl_lessons'

export function getLessons() {
	try {
		const raw = localStorage.getItem(LESSONS_KEY)
		return raw ? JSON.parse(raw) : []
	} catch {
		return []
	}
}

export function getLessonsByCourse(courseId) {
	return getLessons()
		.filter(l => l.courseId === courseId)
		.sort((a, b) => a.order - b.order)
}

export function getLessonById(id) {
	return getLessons().find(l => l.id === id) || null
}

export function addLesson(lesson) {
	const list = getLessons()
	list.push(lesson)
	localStorage.setItem(LESSONS_KEY, JSON.stringify(list))
}

// ─── TASKS ────────────────────────────────────
const TASKS_KEY = 'scl_tasks'

export function getTasks() {
	try {
		const raw = localStorage.getItem(TASKS_KEY)
		return raw ? JSON.parse(raw) : []
	} catch {
		return []
	}
}

export function addTask(task) {
	const list = getTasks()
	list.unshift(task)
	localStorage.setItem(TASKS_KEY, JSON.stringify(list))
}

export function deleteTask(id) {
	const list = getTasks().filter(t => t.id !== id)
	localStorage.setItem(TASKS_KEY, JSON.stringify(list))
}

// ─── XP / USER PROGRESS ──────────────────────
const XP_KEY = 'scl_xp'
const COMPLETED_KEY = 'scl_completed'

export function getXP() {
	return parseInt(localStorage.getItem(XP_KEY) || '0', 10)
}

export function addXP(amount) {
	const current = getXP()
	localStorage.setItem(XP_KEY, String(current + amount))
}

export function getCompleted() {
	try {
		const raw = localStorage.getItem(COMPLETED_KEY)
		return raw ? JSON.parse(raw) : []
	} catch {
		return []
	}
}

export function completeLesson(lessonId, xp) {
	const done = getCompleted()
	if (done.includes(lessonId)) return false // allaqachon tugallangan
	done.push(lessonId)
	localStorage.setItem(COMPLETED_KEY, JSON.stringify(done))
	addXP(xp || 100)
	return true
}

export function isLessonCompleted(lessonId) {
	return getCompleted().includes(lessonId)
}

export function deleteLesson(id) {
	const list = getLessons().filter(l => l.id !== id)
	localStorage.setItem('scl_lessons', JSON.stringify(list))
}