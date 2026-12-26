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
      return [];
    }
  })

  useEffect(() => {
    localStorage.setItem('albums', JSON.stringify(albums))
  }, [albums])

  function addAlbum(album) {
    setAlbums([...albums, album])
  }

  function deleteAlbum(id){
    setAlbums(albums.filter((album) => album.id !== id))
  }

  return (
    <div className={styles.App}>
      <h1 className={styles.Title}>Disc<span>Logg</span></h1>
      <h2 className={styles.NumberOfAlbums}>Number of albums: {albums.length}</h2>
      <AlbumForm addAlbum={addAlbum}/>
      <AlbumList albums={albums} deleteAlbum={deleteAlbum}/>
    </div>
  )
}

export default App