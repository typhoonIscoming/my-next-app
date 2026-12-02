'use client';

import { Lottie } from 'lottie-react';
import { ArrowUpRight } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { type CSSProperties, type PointerEvent, useState } from 'react';

import catAnimation from './cat-animation.json';
import styles from './content.module.css';

export default function Content() {
	const router = useRouter();
	const searchParams = useSearchParams();
	const from = searchParams.get('from') ?? '/dashboard';
	const error = searchParams.get('error');
	const [status, setStatus] = useState('');
	const [eyePosition, setEyePosition] = useState({ x: 0, y: 0 });

	const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
		const x = (event.clientX / window.innerWidth - 0.5) * 11;
		const y = (event.clientY / window.innerHeight - 0.5) * 8;
		setEyePosition({ x, y });
	};

	const login = (role: string) => {
		document.cookie = `auth=true; path=/; max-age=${60 * 60}`;
		document.cookie = `role=${role}; path=/; max-age=${60 * 60}`;
		setStatus(`已登录为 ${role === 'admin' ? '管理员' : '普通用户'}，正在跳转...`);
		router.push(from);
	};

	const logout = () => {
		document.cookie = 'auth=; path=/; max-age=0';
		document.cookie = 'role=; path=/; max-age=0';
		setStatus('已退出登录。');
	};

	return (
		<main
			className={styles.page}
			onPointerMove={handlePointerMove}
			style={
				{
					'--eye-x': `${eyePosition.x}px`,
					'--eye-y': `${eyePosition.y}px`,
				} as CSSProperties
			}
		>
			<div className={styles.shell}>
				<section className={styles.visual} aria-label="会追踪鼠标的猫咪动画">
					<div className={styles.visualGlow} />
					<div className={styles.cat}>
						<Lottie src={catAnimation} loop autoplay aria-hidden="true" />
						<div className={styles.pupils} aria-hidden="true">
							<span className={styles.pupil} />
							<span className={styles.pupil} />
						</div>
					</div>
				</section>

				<section className={styles.copy}>
					<p className={styles.eyebrow}>Welcome home</p>
					<h1 className={styles.title}>
						你好，
						<br />
						欢迎回来。
					</h1>
					<p className={styles.description}>
						选择你的身份进入工作台。移动鼠标试试，这只小猫会一直看着你。
					</p>

					<div className={styles.card}>
						<p className={styles.cardLabel}>选择登录方式</p>
						{error === 'permission' ? (
							<p className={styles.error}>
								当前用户没有访问该页面的权限，请使用管理员账号登录。
							</p>
						) : null}
						<div className={styles.buttons}>
							<button className={styles.button} onClick={() => login('user')}>
								登录为普通用户
								<ArrowUpRight
									className={styles.arrow}
									size={19}
									aria-hidden="true"
								/>
							</button>
							<button
								className={`${styles.button} ${styles.buttonSecondary}`}
								onClick={() => login('admin')}
							>
								登录为管理员
								<ArrowUpRight
									className={styles.arrow}
									size={19}
									aria-hidden="true"
								/>
							</button>
						</div>
						<button className={styles.logout} onClick={logout}>
							退出当前登录
						</button>
						{status ? <p className={styles.message}>{status}</p> : null}
					</div>
				</section>
			</div>
		</main>
	);
}
