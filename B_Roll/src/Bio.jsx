import Link from './Link.jsx'

const Bio = ({bio}) => {
  return (
    <section className='host-bio'>
        <h2>{bio.name}</h2>
        <p>{bio.desc}</p>
        <div id="link-list">
          {bio.links.map((link, index) => {
            return (
              <Link link={link} key={index}/>
            )
          })}
        </div>
    </section>
  )
}

export default Bio;