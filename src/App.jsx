import Song from './assets/[iSongs.info] 05 - Oka Praanam.mp3';
import image from './assets/img.jpg'
function App() {
 

  return (
    <>
    <img src={image}  />
    <img src={image} width={300} height={300}></img>
     <audio src={Song} controls></audio>
     <video src="" controls width="100px" height="100px"></video>
      <track src="subs_en.vtt" kind="subtitles" srclang="en" label="English"></track>
      <iframe width="560" height="315" src="" 
        title="YouTube video" frameborder="0" allowfullscreen>
</iframe>

    </>
    
  )
}

export default App
