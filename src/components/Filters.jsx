import { useDispatch, useSelector } from "react-redux";
import { filterByPrice, clearFilters } from "../features/flights/flightsSlice";

const Filters = () => {
  const dispatch = useDispatch();
  const { minPrice, maxPrice, currentMin, currentMax } =
    useSelector((state) => state.flights);

  return (
    <div className="p-3 " style={{border:"1px solid lightGrey",borderRadius:"10px"}}>

      <h6>Price Filter</h6>

      <input
        type="range"
        min={minPrice}
        max={maxPrice}
        value={currentMin}
        onChange={(e) =>
          dispatch(filterByPrice({ min: Number(e.target.value), max: currentMax }))
        }
      />

      <input
        type="range"
        min={minPrice}
        max={maxPrice}
        value={currentMax}
        onChange={(e) =>
          dispatch(filterByPrice({ min: currentMin, max: Number(e.target.value) }))
        }
      />

      <p>
        ₹ {currentMin} - ₹ {currentMax}
      </p>

      <button
        className="btn btn-danger btn-sm"
        onClick={() => dispatch(clearFilters())}
        style={{fontFamily:"sans-serif"}}
      >
        Clear Filters
      </button>

    </div>
  );
};

export default Filters;
