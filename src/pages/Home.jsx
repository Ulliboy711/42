import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
	return (
		<div className='container'>
			<div className='hero'>
				<div>
					<h1 className='hTitle'>School Code Lab</h1>
					<p className='hSub'>
						8–9 sinf uchun zamonaviy IT Club. Peer-to-peer learning,<br /> real
						loyihalar, XP tizim.
					</p>

					<div className='heroActions'>
						<Link className='btn' to='/courses'>
							Boshlash
						</Link>
						<Link className='btn outline' to='/tasks'>
							Topshiriqlar
						</Link>
					</div>
				</div>

				<div className='heroCard'>
					<h3>Jadval</h3>
					<p className='muted'>Dushanba • Chorshanba • Juma</p>
					<p style={{ marginTop: 6, fontWeight: 900 }}>15:00 – 16:30</p>

					<div className='kpis'>
						<div className='kpi'>
							<b>10–15</b>
							<span>Kompyuter</span>
						</div>
						<div className='kpi'>
							<b>8–9</b>
							<span>Sinf</span>
						</div>
						<div className='kpi'>
							<b>3+</b>
							<span>Kurs yo‘nalish</span>
						</div>
						<div className='kpi'>
							<b>FREE</b>
							<span>Bepul</span>
						</div>
					</div>

					<hr />
					<span className='tag'>⚡ Coding • Challenges • XP</span>
				</div>
			</div>
		</div>
	)
}
