import "./Link.css"
import youtubeImg from "./assets/youtube.png"
import letterboxdImg from "./assets/letterboxd.png"

const URL_TYPES = [
  {
    keyword: "youtube",
    img: youtubeImg
  },
  {
    keyword: "letterboxd",
    img: letterboxdImg
  }
];

function getURLType(url) {
  let foundURLType = null;
  URL_TYPES.forEach((urlType) => {
    if (url.toLowerCase().includes(urlType.keyword)) {
      foundURLType = urlType;
    }
  })
  return foundURLType;
}

const Link = ({link}) => {
  const urlType = getURLType(link.url);
  if (urlType == null) {
    console.error(`${link.name} link (${link.ur}) did not have a matching url type.`);
    return;
  }
  return (
    <div className='link'>
      <a href={link.url} target="_blank">
        <img src={urlType.img} alt={urlType.keyword} href={link.url} className="link-img"/>
        {link.name}
      </a>
    </div>
  )
}

export default Link;