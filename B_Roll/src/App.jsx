import { useState, useEffect } from 'react'
import Bio from './Bio.jsx'
import NextUp from './NextUp.jsx'
import EpisodeCard from './EpisodeCard.jsx'
import episodes from './episodes.json'
import nextUp from './nextUp.json'
import bios from './bios.json'
import BRollLight from './assets/B_Roll-light.png'
import BRollDark from './assets/B_Roll-dark.png'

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

class Episode {
  constructor(episode, tmdbRes) {
    this.number = episode.number;
    this.links = episode.links;
    this.ratings = episode.ratings;
    this.title = tmdbRes.title;
    this.year = tmdbRes.release_date.substring(0, 4);
    this.imgURL = base_url + file_size + tmdbRes.poster_path;
  }
}

function App() {
  const [allEpisodes, setAllEpisodes] = useState([]);
  const [nextUpMovie, setNextUpMovie] = useState(null);

  // On page load, query TMDB for film information and create the episode cards
  useEffect(() => {
    let isActive = true;

    async function fetchNextUpFromTMDB() {
      let tmdbConfigRes = undefined;
      while (tmdbConfigRes == undefined) {
        tmdbConfigRes = await fetch('https://api.themoviedb.org/3/configuration', options)
          .then(res => res.json())
          .then(res => {return res;})
          .catch(err => console.error(err));
      }
      base_url = tmdbConfigRes.images.secure_base_url;
      file_size = tmdbConfigRes.images.poster_sizes[POSTER_SIZE];

      const tmdbRes = await fetch(`https://api.themoviedb.org/3/movie/${nextUp.tmdbID}?language=en-US`, options)
        .then(res => res.json())
        .then(res => {return res; })
        .catch(err => console.error(err));

      setNextUpMovie({
        title: tmdbRes.title,
        year: tmdbRes.release_date.substring(0, 4),
        imgURL: base_url + file_size + tmdbRes.poster_path,
        overview: tmdbRes.overview
      });
    }
    async function fetchEpisodesFromTMDB() {
      await fetchNextUpFromTMDB();

      const fetchedEpisodes = await Promise.all(
        episodes.slice().reverse().map(async (episode) => {
          const tmdbRes = await fetch(`https://api.themoviedb.org/3/movie/${episode.tmdbID}?language=en-US`, options)
            .then(res => res.json())
            .then(res => {return res; })
            .catch(err => console.error(err));
          return new Episode(episode, tmdbRes);
        })
      );
      if (isActive) {
        setAllEpisodes(fetchedEpisodes);
      }
    }
    fetchEpisodesFromTMDB();

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <>
      <header>
        <img src={window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? BRollDark : BRollLight} id="b-roll-img" alt="B Roll"/>
        <p>Enjoy cinema? Love media critique? Hate larping Letterboxd reviewers? These three cinephiles have you covered. B Roll is a YouTube podcast hosted by three film lovers talking about movies, storytelling, and their nerdy lives. Each episode centers around a film that one of the hosts reccomends. They discuss their thoughts, ratings, and even a special "Who Hated It" segment. This involves finding poor reviews on Letterboxd and deciding whether they have the right take, or deserve to be executed. Scroll below to find information on the hosts, episodes, movies and more!</p>
      </header>
      <div id="bio-list">
        {bios.map((bio, index) => {
          return (
            <Bio bio={bio} key={index}/>
          )
        })}
      </div>
      <NextUp nextUpMovie={nextUpMovie} nextUpData={nextUp}/>
      <section id="episode-list">
        {allEpisodes.map((episode, index) => {
          return (
            <EpisodeCard episode={episode} key={index}/>
          )
        })}
      </section>
      <footer>
        <h2>Outdated information?</h2>
        <p>Checks out. All episode and rating information is manually entered by the site owner. As much as I'd love to use Letterboxd's API to automatically pull reviews, their API is closed source (plus Blake's lazy ass doesn't update his ratings there anyways). Movie details, such as images, titles, years, and descriptions are automatically pulled from the TMDB API.</p>
        <p>If you've found a discrepency or missing episode, let me know! You can contact me by discord (craftymint6) or by email (schaffner.colindavid@gmail.com).</p>
      </footer>
    </>
  )
}

export default App
