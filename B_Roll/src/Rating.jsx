import starImg from "./assets/star.png";
import halfStarImg from "./assets/half-star.png";
import "./Rating.css";

const Rating = ({rating}) => {
  const stars = Math.max(Math.min(Math.round(rating.stars*2)/2, 5), 0.5);
  let starsList = [];
  for (let i = 0; i < stars; i++) {
    starsList.push((stars-i >= 1)?1:0.5);
  }
  console.log(starsList);
  return (
    <div className='rating'>
      <h3>{rating.author}</h3>
      <div className="star-list">
        {starsList.map((star) => {
          return (
            <img className="star" src={(star == 1) ? starImg : halfStarImg} alt={(star == 1) ? "star" : "half star"}/>
          )
        })}
      </div>
    </div>
  )
}

export default Rating;