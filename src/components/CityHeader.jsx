function CityHeader(props){
  return (
  <div className = "city-header">
    <h1 className = "title">The {props.city}</h1>
    <p>
      The city <b>{props.city}</b> was founded in <b>{props.year}.</b>
    </p>
    </div>
  );
}

export default CityHeader;