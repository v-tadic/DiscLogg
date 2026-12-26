import { useState } from "react";
import styles from './Album.module.css'
import trashIcon from '../../assets/DeleteIcon.png'

function AlbumComponent({id, image, AlbumName, Artist, year, deleteAlbum, openAlbum}){
    return (
        <div className={styles.Card} onClick={() => openAlbum(id)}>
            <img src={image} id="AlbumCoverImage" className={styles.Image} alt="Image of album cover"></img>
            <h2 id="AlbumName" className={styles.AlbumName}>{AlbumName}</h2>
            <p id="AlbumArtist" className={styles.AlbumArtist}>{Artist}</p>
            <div className={styles.BottomPart}>
                <p className={styles.AlbumArtist}>{year}</p>
                <img src={trashIcon} className={styles.TrashIcon} onClick={(e) => {e.stopPropagation(); deleteAlbum(id)}} alt="Trash Icon"></img>
            </div>
        </div>
    )
}

export default AlbumComponent;