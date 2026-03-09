import {useState} from "react";
import {episodeList} from "./data.js"
import EpisodesDisplay from "./components/display/TempDisplay.jsx"


//This is me helping me building an understanding, but the useState is Reacts
//verson of render in vanilla javascript it would be render(); This also rerenders when the state changes
function App() {
  const[selectedEpisode, setSelectedEpisode] = useState(null)


//This function says if a user hasn't choosen an episode display this
//there is no button here because there is no CTA
function EpisodeDetails(){
  if(!selectedEpisode) {
    return(
    <section className ="details">
      <h2>Season 1</h2>
      <p>Select an Episode to enter the Dark Echos</p>
    </section>
    );
  }

//the return below will pull the data and display them in the order they are id, title, description
//including the button watch now as that is the CTA for the
  return (<section className="details">
    {/* this is where the data will be coming from*/}
    <h2>Episode {selectedEpisode.id}</h2>
    <h3>{selectedEpisode.title}</h3>
     <p>{selectedEpisode.description}</p>
     <button className="watch">Watch Now</button>
</section>
);
}
//This below will call the function EpisodeDisplays which is in the display folder, the reason we
// do this is because when you have multiple repearing elements you dont want to DRY.
// So we built a function that will call on the function TempDisplay
return(<>
  <header>
    <h1>Dark Echos</h1>
  </header>
  <main>
    <EpisodesDisplay episodeData = {episodeList} setSelectedEpisodeFn = {setSelectedEpisode}/>
    <EpisodeDetails/>
  </main>
</>
);
}
export default App;