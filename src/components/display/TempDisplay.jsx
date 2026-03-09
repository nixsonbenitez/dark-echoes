import "./EpisodesDisplay.css";


//App.jsx will call on EpisodesDisplay what this does is puts episodeData over an array 
//for each episode they are then displayed in an unlisted item and that is due to .map. The onClick 
//is an event listener in reacts language, so when the data is clicked it will grab the details for it to be displayed.

function EpisodesDisplay ({episodeData, setSelectedEpisodeFn}){
    return (
        <section className="EpisodesDisplay">
        
            <h2>Episodes</h2>
            <ul>
                {episodeData.map((episode) => (
                    <li key={episode.id} onClick={()=>setSelectedEpisodeFn(episode)}>
                        {episode.title}
                    </li>
                    
                ))}
            </ul>
           
        </section>
    )
}

export default EpisodesDisplay