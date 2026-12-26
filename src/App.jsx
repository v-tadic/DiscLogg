import { useState } from 'react'
import AlbumComponent from './Components/Album/Album'
import AlbumList from './Components/AlbumList/AlbumList'
import AlbumForm from './Components/AlbumForm/AlbumForm'
import hybidTheoryCover from './assets/HybridTheory.jpg'
import meteoraCover from './assets/meteora.png'
import styles from './App.module.css'

function App() {
  const [albums, setAlbums] = useState([
    {
      id: 1,
      name: 'Hybrid Theory',
      artist: 'Linkin Park',
      image: hybidTheoryCover,
      year: 2000
    },
    {
      id: 2,
      name: 'Meteora',
      artist: 'Linkin Park',
      image: meteoraCover,
      year: 2003
    }
  ])

  function addAlbum(album) {
    setAlbums([...albums, album])
  }

  return (
    <div className={styles.App}>
      <h1 className={styles.Title}>Disc<span>Logg</span></h1>
      <AlbumForm addAlbum={addAlbum}/>
      <AlbumList albums={albums}/>
    </div>
  )
}

export default App