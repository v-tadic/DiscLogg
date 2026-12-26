import { useState } from "react";
import { resizeImage } from '../../utils/resizeImage'
import styles from './AlbumForm.module.css'

function AlbumForm({ addAlbum }){
    const [name, setName] = useState('')
    const [artist, setArtist] = useState('')
    const [image, setImage] = useState(null)
    const [year, setYear] = useState('')
    const [description, setDescription] = useState('')
    const [backImage, setBackImage] = useState(null)
    const [discImage, setDiscImage] = useState(null)

    async function handleSubmit(e) {
        e.preventDefault()
        if(!name || !artist || !image ) return;

        addAlbum({
            id:crypto.randomUUID(),
            name,
            artist,
            year,
            description,
            image: await resizeImage(image),
            backImage: backImage ? await resizeImage(backImage) : null,
            discImage: discImage ? await resizeImage(discImage) : null
        })

        setName('')
        setArtist('')
        setImage(null)
        setYear('')
        setDescription('')
        setBackImage(null)
        setDiscImage(null)

        e.target.reset()
    }

    return (
       <form className={styles.Form} onSubmit={handleSubmit}>  
            <input className={styles.Input} placeholder="Album Name" value={name} onChange={(e) => setName(e.target.value)}/>
            <input className={styles.Input} placeholder = "Artist" value={artist} onChange={(e) => setArtist(e.target.value)}/>
            <input className={styles.Input} type="number" placeholder="Year" value={year} onChange={(e) => setYear(e.target.value)}/>
            <textarea className={`${styles.Input} ${styles.Description}`} placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)}/>
            <label className={styles.Label}>Cover <input className={styles.file} type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])}/></label>
            <label className={styles.Label}>Back <input className={styles.file} type="file" accept="image/*" onChange={(e) => setBackImage(e.target.files[0])}/></label>
            <label className={styles.Label}>Disc <input className={styles.file} type="file" accept="image/*" onChange={(e) => setDiscImage(e.target.files[0])}/></label>
            <button className={styles.Button} type="submit">
                Add Album
            </button>
        </form>
    )
}

export default AlbumForm;