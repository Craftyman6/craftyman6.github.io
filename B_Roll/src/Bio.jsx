import Link from './Link.jsx'

const Bio = ({bio}) => {
  return (
    <section className='host-bio'>
        <h2>{bio.name}</h2>
        <p>{bio.desc}</p>
        <div id="link-list">
          {bio.links.map((link) => {
            return (
              <Link link={link} key={link.name}/>
            )
          })}
        </div>
    </section>
  )
}

export default Bio;