import { useState } from "react";
import styles from './Album.module.css'

function AlbumComponent({image, AlbumName, Artist, year}){
    return (
        <div className={styles.Card}>
            <img src={image} id="AlbumCoverImage" className={styles.Image}></img>
            <h2 id="AlbumName" className={styles.AlbumName}>{AlbumName}</h2>
            <p id="AlbumArtist" className={styles.AlbumArtist}>{Artist}</p>
            <p className={styles.AlbumArtist}>{year}</p>
        </div>
    )
}

export default AlbumComponent;