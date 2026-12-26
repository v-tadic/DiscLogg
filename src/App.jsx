import { useState } from 'react'
import AlbumComponent from './Components/Album/Album'
import AlbumList from './Components/AlbumList/AlbumList'
import AlbumForm from './Components/AlbumForm/AlbumForm'
import hybidTheoryCover from './assets/HybridTheory.jpg'
import meteoraCover from './assets/meteora.png'
import styles from './App.module.css'
import { useEffect } from 'react'

function App() {
  const[albums,setAlbums] = useState(() => {
    try{ 
      const albums = JSON.parse(localStorage.getItem('albums'))
      if(albums){
        return albums;
      } else {
        return [];
      }
    } catch(e){
      console.log(e)
    }
  })

  useEffect(() => {
    localStorage.setItem('albums', JSON.stringify(albums))
  }, [albums])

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