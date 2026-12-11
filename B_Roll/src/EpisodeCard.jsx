const EpisodeCard = ({episode}) => {
  return (
    <div className='episode'>
        <h3>Episode {episode.number}:</h3>
        <h2>{episode.title} ({episode.year})</h2>
        <img src={episode.imgURL}></img>
        <p>i am a movie</p>
    </div>
  )
}

export default EpisodeCard;