const Bio = ({name, desc}) => {
  return (
    <section className='host-bio'>
        <h2>{name}</h2>
        <p>{desc}</p>
    </section>
  )
}

export default Bio;