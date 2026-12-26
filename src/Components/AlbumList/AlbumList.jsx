import { useState } from "react";
import AlbumComponent from '../Album/Album'
import styles from './AlbumList.module.css'

function AlbumList({albums}){
    return (
      <>
        <div id="AlbumList" className={styles.List}>
            {albums.map((album) => (
            <AlbumComponent
                key={album.id}
                image={album.image}
                AlbumName={album.name}
                Artist={album.artist}
                year={album.year}
            />
            ))}
        </div>
      </>
    )
}

export default AlbumList;