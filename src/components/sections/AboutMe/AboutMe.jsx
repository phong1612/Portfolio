import styles from './AboutMe.module.css'
import avatar from './asset/Avatar.jpeg'

import logo from './asset/linkedin-logo.webp'
import instagram from './asset/instagram.webp'
import email from './asset/gmail.webp'
import github from './asset/github.webp'
import resume from '../asset/Phong_Dinh_Resume.pdf'

export default function AboutMe({ onProjects }) {
    return (
        <article className={styles["aboutme-container"]}>
                <div className={styles['image-container']}>
                    <img src={avatar} alt="" />
                    <div className={styles["location-container"]}>
                        <h3>West Melbourne, Victoria, Australia</h3>
                    </div>
                    <div className={styles['contact-container']}>
                        <a href="https://www.linkedin.com/in/phongndinh/" target='_blank'>
                            <div className={styles['socialItems']}>
                                <img src={logo} alt="LinkedIn Avatar" />
                            </div>
                        </a>
                        <a href="https://www.instagram.com/_jason_.jpeg/" target='_blank'>
                            <div className={styles['socialItems']}>
                                <img src={instagram} alt="Instagram Avatar" />
                            </div>
                        </a>
                        <a href="https://github.com/phong1612" target='_blank'>
                            <div className={styles['socialItems']}>
                                <img src={github} alt="Instagram Avatar" />
                            </div>
                        </a>
                        <a href="mailto:dinhnhatphong1612@gmail.com" target='_blank'>
                            <div className={styles['socialItems']}>
                                <img src={email} alt="Instagram Avatar" />
                            </div>
                        </a>
                    </div>
                </div>
                <div className={styles["intro"]}>
                    <h1>
                    Hi, my name is Phong (Jason) Dinh.
                    </h1>
                    <h2 style={{ color: '#007bff' }}>Graduate AI / Software Engineer</h2>
                </div>
                <div className={styles['info-container']} >
                    <h3 style={{ family: 'Arial, sans-serif', fontSize: '1.2rem', lineHeight: '1.6' }}>Master of Artificial Intelligence, Monash University (Dec 2026).</h3>
                    <h3 style={{ family: 'Arial, sans-serif', fontSize: '1.2rem', lineHeight: '1.6' }}>I build LLM and RAG applications in Python and React — a local-first AI assistant (JARVIS) and a full-stack AI meal planner (Nutrition Coach AI). I'm now extending that into AI evaluation and security, and studying for CompTIA Security+ (exam target: late January 2027). Available to start immediately.</h3>
                </div>
                <div className={styles['call-action']}>
                    <button className={styles['projects-button']} type="button" onClick={onProjects}>
                        View my projects
                    </button>
                    <a className={styles['contact-button']} href="mailto:dinhnhatphong1612@gmail.com">
                        Contact me
                    </a>
                </div>
                <a className={styles['resume-link']} href={resume} download="Phong_Dinh_Resume.pdf">
                    Download resume (PDF)
                </a>
                <p className={styles['email-address']}>
                    Email: <a href="mailto:dinhnhatphong1612@gmail.com">dinhnhatphong1612@gmail.com</a>
                </p>
        </article>
    )
}