import Header from "./components/Header";
import FlightList from "./components/FlightList";
import Filters from "./components/Filters";
import SortOptions from "./components/SortOptions";

function App() {
  return (
    <>
      <Header />

      <div className="container mt-4">
        <div className="row">

          <div className="col-md-3">
            <Filters />
          </div>

          <div className="col-md-9">
            <SortOptions />
            <FlightList />
          </div>

        </div>
      </div>
    </>
  );
}

export default App;
