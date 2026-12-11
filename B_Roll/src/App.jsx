import { useState, useEffect } from 'react'
import Bio from './Bio.jsx'
import EpisodeCard from './EpisodeCard.jsx'
import episodes from './episodes.json'
import './App.css'

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0NmJkNjhjMzZjMjI3MmQ1ZDYwMzc4YzAzZmViNDQ4MiIsIm5iZiI6MTc5Njk5OTM1My45Njk5OTk4LCJzdWIiOiI2YjFjMDhiOTEyOGMyNDUxNDU3NDlkMTYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.nG1iml9xlee6DYgtuXiEu5csqLq44AyT1adFVyaXaek'
  }
};
let base_url = "";
let file_size = "";
const POSTER_SIZE = 2;

fetch('https://api.themoviedb.org/3/configuration', options)
  .then(res => res.json())
  .then(res => console.log(res))
  .catch(err => console.error(err));

class Episode {
  constructor(episode, tmdbRes) {
    this.number = episode.number;
    this.title = tmdbRes.title;
    this.year = tmdbRes.release_date.substring(0, 4);
    this.imgURL = base_url + file_size + tmdbRes.poster_path;
  }
}

function App() {
  const [allEpisodes, setAllEpisodes] = useState([]);

  // On page load, query TMDB for film information and create the episode cards
  useEffect(() => {
    episodes.forEach((episode) => {
      async function fetchFromTMDB() {
        // Initialize img url parameters if haven't already
        if (base_url == "" || file_size == "") {
          const tmdbConfigRes = await fetch('https://api.themoviedb.org/3/configuration', options)
            .then(res => res.json())
            .then(res => {return res;})
            .catch(err => console.error(err));
          console.log(tmdbConfigRes);
          base_url = tmdbConfigRes.images.secure_base_url;
          file_size = tmdbConfigRes.images.poster_sizes[POSTER_SIZE];
        }
        const tmdbRes = await fetch(`https://api.themoviedb.org/3/movie/${episode.tmdbID}?language=en-US`, options)
          .then(res => res.json())
          .then(res => {return res; })
          .catch(err => console.error(err));
        setAllEpisodes([new Episode(episode, tmdbRes), ...allEpisodes]);
      }
      fetchFromTMDB();
    });
  }, []);

  return (
    <>
      <header>
        Enjoy cinema? Love media critique? Hate larping Letterboxd reviewers? These three cinephiles have you covered. B Roll is a YouTube podcast hosted by three film lovers talking about their favorite movie. Each episode centers around a film that one of the hosts reccomends. They discuss their thoughts, ratings, and even a special "Who Hated It" segment, in which they each find poor reviews on Letterboxd and decide whether they have the right take or deserve to be executed. Scroll below to find information on the hosts, episodes, movies and more!
      </header>
      <Bio
        key = "Tommy"
        name = "Tommy Stanton Jr."
        desc = "Creator of the podcast, Tommy is the 'wildcard' film reccomender, bringing a wide veriety of film reccomendations. He's been a YouTube content creator for over 5 years, and creates films with T&B Pictures."
      />
      <Bio
        key = "Dutch"
        name = "Dutch Kent"
        desc = "Avid film critic, Dutch is an enjoyer of slow cinema and foreign films. He cares greatly for the quality of a film project, never afraid to gas or clown what he deems good or bad. He currently creates and reviews films on Y&Y Films."
      />
      <Bio
        key = "Blake"
        name = "Blake Morgan"
        desc = "Loveable asshole, Blake has a decent veriety in films tastes, with a particular interest in Westerns. He's a longtime film partner of Tommy's, and works alingside him with T&B Pictures"
      />
      <div id="guess-list">
        {allEpisodes.map((episode) => {
          return (
            <EpisodeCard episode={episode} key={episode.number}/>
          )
        })}
      </div>
    </>
  )
}

export default App
