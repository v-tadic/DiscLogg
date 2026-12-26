import styles from './Stats.module.css'

function Stats({albums}){
    if(albums.length === 0) return null;

    const artists = {}
    albums.forEach((album) => {
        artists[album.artist] = (artists[album.artist] || 0) + 1
    })

    const topArtist = Object.keys(artists).sort((a, b) => artists[b] - artists[a])[0]

    const years = albums.filter((album) => album.year).map((album) => Number(album.year))
    const oldest = years.length ? Math.min(...years) : '-'
    const newest = years.length ? Math.max(...years) : '-'
    const decades = {}
    years.forEach((year) => {
        const decade = Math.floor(year/10)*10
        decades[decade] = (decades[decade] || 0) + 1
    })

    const maxCount = Math.max(...Object.values(decades), 1)

    return (
        <div className={styles.Stats}>
            <div className={styles.Boxes}>
                <div className={styles.Box}>
                    <p className={styles.Number}>{albums.length}</p>
                    <p className={styles.Label}>Albums</p>
                </div>
                <div className={styles.Box}>
                    <p className={styles.Number}>{Object.keys(artists).length}</p>
                    <p className={styles.Label}>Artists</p>
                </div>
                <div className={styles.Box}>
                    <p className={styles.Number}>{oldest}</p>
                    <p className={styles.Label}>Oldest</p>
                </div>
                <div className={styles.Box}>
                    <p className={styles.Number}>{newest}</p>
                    <p className={styles.Label}>Newest</p>
                </div>
            </div>
            <p className={styles.Top}>Most collected artist: <span>{topArtist}</span></p>
            <div className={styles.Decades}>
                {Object.keys(decades).sort().map((decade) => (
                    <div key={decade} className={styles.Row}>
                        <p className={styles.Decade}>{decade}s</p>
                        <div className={styles.Track}>
                            <div className={styles.Bar} style={{width: `${decades[decade] / maxCount * 100}%`}}></div>
                        </div>
                        <p className={styles.Label}>{decades[decade]}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Stats;