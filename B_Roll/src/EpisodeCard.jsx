import Link from "./Link.jsx";
import Rating from "./Rating.jsx";
import "./EpisodeCard.css";
import {motion} from 'motion/react'

const EpisodeCard = ({episode}) => {
  return (
    <motion.div className='episode'
    initial={{ opacity: 0, scale: 0.5 }}
    whileInView={{ opacity: 1, scale: 1}}
    viewport={{ amount: 0.2, once: true }}>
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
    </motion.div>
  )
}

export default EpisodeCard;