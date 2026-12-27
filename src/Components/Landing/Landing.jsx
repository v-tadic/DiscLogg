import { Link } from 'react-router-dom'
import styles from './Landing.module.css'

function Landing(){
    return (
        <div className={styles.Landing}>
            <nav className={styles.Nav}>
                <Link to="/" className={styles.Logo}>Disc<span>Logg</span></Link>
                <Link to="/app" className={styles.NavLink}>Open app</Link>
            </nav>
            <main className={styles.Hero}>
                <div className={styles.Text}>
                    <p className={styles.Eyebrow}>For CDs, vinyl and cassettes</p>
                    <h1 className={styles.Heading}>Your record shelf, <span>logged.</span></h1>
                    <p className={styles.Subtext}>
                        DiscLogg is a simple place to keep track of the physical music you own.
                        Add an album, upload the cover and always know what is on your shelf.
                    </p>
                    <div className={styles.Buttons}>
                        <Link to="/app" className={styles.Primary}>Open your collection</Link>
                        <a href="https://github.com/v-tadic/DiscLogg" className={styles.Secondary}>View on GitHub</a>
                    </div>
                </div>
                <div className={styles.Visual}>
                    <div className={styles.Record}>
                        <div className={styles.Label}>
                            <div className={styles.Hole}></div>
                        </div>
                    </div>
                    <div className={styles.Sleeve}>
                        <p className={styles.SleeveTitle}>Side A</p>
                        <p className={styles.SleeveText}>Your collection, vol. 1</p>
                    </div>
                </div>
            </main>
            <section className={styles.Steps}>
                <div className={styles.Step}>
                    <p className={styles.StepNumber}>01</p>
                    <h2 className={styles.StepTitle}>Add</h2>
                    <p className={styles.StepText}>Name, artist, year and up to three photos: the front, the back and the disc itself.</p>
                </div>
                <div className={styles.Step}>
                    <p className={styles.StepNumber}>02</p>
                    <h2 className={styles.StepTitle}>Browse</h2>
                    <p className={styles.StepText}>Search your shelf, open any album for the details or let it pick something for tonight.</p>
                </div>
                <div className={styles.Step}>
                    <p className={styles.StepNumber}>03</p>
                    <h2 className={styles.StepTitle}>Keep</h2>
                    <p className={styles.StepText}>Everything is saved in your browser. No account and no sign up.</p>
                </div>
            </section>
        </div>
    )
}

export default Landing;