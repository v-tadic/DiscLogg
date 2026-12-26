import { useState } from "react";
import AlbumComponent from '../Album/Album'
import styles from './AlbumList.module.css'

function AlbumList({albums, deleteAlbum, openAlbum}){

    if(albums.length === 0){
        return <p className={styles.Empty}>No albums in your list</p>
    }

    return (
      <>
        <div id="AlbumList" className={styles.List}>
            {albums.map((album) => (
            <AlbumComponent
                key={album.id}
                id={album.id}
                image={album.image}
                AlbumName={album.name}
                Artist={album.artist}
                year={album.year}
                deleteAlbum={deleteAlbum}
                openAlbum={openAlbum}
            />
            ))}
        </div>
      </>
    )
}

export default AlbumList;