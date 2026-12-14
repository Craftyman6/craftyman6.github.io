import Rating from "./Rating.jsx";
import "./EpisodeCard.css";

const EpisodeCard = ({episode}) => {
  return (
    <div className='episode'>
        <h3>Episode {episode.number}:</h3>
        <h2>{episode.title} ({episode.year})</h2>
        <img src={episode.imgURL}></img>
        <div className="rating-list">
          {episode.ratings.map((rating) => {
            return (
              <Rating rating={rating} key={rating.author}/>
            )
          })}
        </div>
    </div>
  )
}

export default EpisodeCard;