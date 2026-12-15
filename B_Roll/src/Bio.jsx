import Link from './Link.jsx'
import {motion} from 'motion/react'

const Bio = ({bio}) => {
  return (
    <motion.section
      className='host-bio'
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1}}
      viewport={{ amount: 1, once: true }}>
      <h2>{bio.name}</h2>
      <p>{bio.desc}</p>
      <div id="link-list">
        {bio.links.map((link, index) => {
          return (
            <Link link={link} key={index}/>
          )
        })}
      </div>
    </motion.section>
  )
}

export default Bio;