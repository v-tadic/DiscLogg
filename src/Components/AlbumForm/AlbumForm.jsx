import { useState } from "react";
import { resizeImage } from '../../utils/resizeImage'
import styles from './AlbumForm.module.css'

function AlbumForm({ addAlbum }){
    const [name, setName] = useState('')
    const [artist, setArtist] = useState('')
    const [image, setImage] = useState(null)
    const [year, setYear] = useState('')

    async function handleSubmit(e) {
        e.preventDefault()
        if(!name || !artist || !image ) return;

        const imageData = await resizeImage(image)

        addAlbum({
            id:crypto.randomUUID(),
            name,
            artist,
            image: imageData,
            year: year
        })

        setName('')
        setArtist('')
        setImage(null)
        setYear('')
        e.target.reset()
    }

    return (
        <form className={styles.Form} onSubmit={handleSubmit}>  
            <input className={styles.Input} placeholder="Album Name" value={name} onChange={(e) => setName(e.target.value)}/>
            <input className={styles.Input} placeholder = "Artist" value={artist} onChange={(e) => setArtist(e.target.value)}/>
            <input className={styles.Input} type="text" placeholder="Year" value={year} onChange={(e) => setYear(e.target.value)}/>
            <input className={styles.file} type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])}/>
            <button className={styles.Button} type="submit">
                Add Album
            </button>
        </form>
    )
}

export default AlbumForm;