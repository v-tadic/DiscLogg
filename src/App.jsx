import { useState } from 'react'
import AlbumComponent from './Components/Album/Album'
import AlbumList from './Components/AlbumList/AlbumList'
import AlbumForm from './Components/AlbumForm/AlbumForm'
import hybidTheoryCover from './assets/HybridTheory.jpg'
import meteoraCover from './assets/meteora.png'
import AlbumDetail from './Components/AlbumDetail/AlbumDetail'
import Stats from './Components/Stats/Stats'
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

  const [selectedId, setSelectedId] = useState(null)
  const selectedAlbum = albums.find((album) => album.id === selectedId)
  const [search, setSearch] = useState('')
  const filteredAlbums = albums.filter((album) => (album.name + album.artist).toLowerCase().includes(search.toLowerCase()))

  useEffect(() => {
    localStorage.setItem('albums', JSON.stringify(albums))
  }, [albums])

  function addAlbum(album) {
    setAlbums([...albums, album])
  }

  function deleteAlbum(id){
    setAlbums(albums.filter((album) => album.id !== id))
  }

  function randomAlbum(){
    if(albums.length === 0) return;
    setSelectedId(albums[Math.floor(Math.random() * albums.length)].id)
  }

  return (
    <div className={styles.App}>
      <h1 className={styles.Title}>Disc<span>Logg</span></h1>
      <h2 className={styles.NumberOfAlbums}>Number of albums: {albums.length}</h2>
      <Stats albums={albums}/>
      <AlbumForm addAlbum={addAlbum}/>
      <input className={styles.Search} placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)}/>
      <button className={styles.RandomButton} onClick={randomAlbum}>What should I listen to?</button>
            <AlbumList albums={filteredAlbums} deleteAlbum={deleteAlbum} openAlbum={setSelectedId}/>
      {selectedAlbum && <AlbumDetail album={selectedAlbum} close={() => setSelectedId(null)}/>}
    </div>
  )
}

export default App