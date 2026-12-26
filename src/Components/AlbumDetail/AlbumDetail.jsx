import styles from './AlbumDetail.module.css'

function AlbumDetail({album, close}){
    return (
        <div className={styles.Overlay} onClick={close}>
            <div className={styles.Modal} onClick={(e) => e.stopPropagation()}>
                <button className={styles.Close} onClick={close}>X</button>
                <div className={styles.Images}>
                    {album.image && <img src={album.image} className={styles.Image}  alt="Front cover" />}
                    {album.backImage && <img src={album.backImage} className={styles.Image} alt='Back cover'/>}
                    {album.discImage && <img src={album.discImage} className={`${styles.Image} ${styles.Disc}`} alt='Disc'/>}

                </div>
                <h2 className={styles.Name}>{album.name}</h2>
                <p className={styles.Info}>{album.artist} · {album.year}</p>
                <p className={styles.Description}>{album.description}</p>
            </div>
        </div>
    )
}

export default AlbumDetail;