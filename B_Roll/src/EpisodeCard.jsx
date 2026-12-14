import Link from "./Link.jsx";
import Rating from "./Rating.jsx";
import "./EpisodeCard.css";

const EpisodeCard = ({episode}) => {
  return (
    <div className='episode'>
        <h3>Episode {episode.number}:</h3>
        <h2>{episode.title} ({episode.year})</h2>
        <img src={episode.imgURL}></img>
        <div id="link-list">
          {episode.links.map((link, index) => {
            return (
              <Link link={link} key={index}/>
            )
          })}
        </div>
        <div className="rating-list">
          {episode.ratings.map((rating, index) => {
            return (
              <Rating rating={rating} key={index}/>
            )
          })}
        </div>
    </div>
  )
}

export default EpisodeCard;