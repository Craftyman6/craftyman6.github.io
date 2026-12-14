import './NextUp.css';
import {motion} from 'motion/react'

const NextUp = ({nextUpMovie, nextUpData}) => {
  if (nextUpMovie) {
    return (
      <motion.section className='next-up'
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1}}
      viewport={{ amount: 0.2, once: true }}>
        <div id="nextUpText">
          <h2>Next Up</h2>
          <h3>Episode {nextUpData.episode}:</h3>
          <p>Wanna get a head start on the next B Roll episode? Start by watching its next movie! Each episode's movie is revealed by one of the hosts the episode prior, giving the viewers a head start.</p>
        </div>
        <img src={nextUpMovie.imgURL} id="nextUpImg" alt={nextUpMovie.title}/>
        <div id="nextUpMovieDesc">
          <h2>{nextUpMovie.title} ({nextUpMovie.year})</h2>
          <h3>{nextUpData.reccomender}'s rec</h3>
          <p>{nextUpMovie.overview}</p>
        </div>
      </motion.section>
    )
  }
}

export default NextUp;