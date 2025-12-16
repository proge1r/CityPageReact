function CityContent(props) {
  return (
    <section className="city-content">
      <h2 className="title">{props.title}</h2>

      <p className="text-about">{props.text}</p>

      {props.image && (
        <img className="image" src={props.image} alt={props.title} />
      )}
    </section>
  );
}

export default CityContent;
