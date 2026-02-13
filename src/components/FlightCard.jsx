const FlightCard = ({ flight }) => {
  const leg = flight.leg[0];
  const flightInfo = leg.flights[0];

  return (
    <div className="card mb-3 shadow-sm" >
      <div className="card-body d-flex justify-content-between">

        <div>
          <h6>{flightInfo.fr} → {flightInfo.to}</h6>
          <p>{flightInfo.dt} - {flightInfo.at}</p>
        </div>

        <div>
          <p>Airline: {flightInfo.al}</p>
          <p>Duration: {Math.floor(flightInfo.ft / 60)} mins</p>
        </div>

        <div>
          <h5>₹ {flight.farepr}</h5>
        </div>

      </div>
    </div>
  );
};

export default FlightCard;
