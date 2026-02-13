import { createSlice } from "@reduxjs/toolkit";
import flightsData from "../../data/flightData.json";

const flightsList = flightsData?.data?.flights?.[0]?.results?.j || [];

const priceList = flightsList.map((flight) => flight.farepr);

const minPrice = priceList.length ? Math.min(...priceList) : 0;

const maxPrice = priceList.length ? Math.max(...priceList) : 10000;

const initialState = {
  flights: flightsList,
  filteredFlights: flightsList,

  sortBy: "priceLow",

  minPrice,
  maxPrice,
  currentMin: minPrice,
  currentMax: maxPrice,

  from: "",
  to: "",
  nonStopOnly: false,
};

const flightsSlice = createSlice({
  name: "flights",
  initialState,
  reducers: {
    searchFlights: (state, action) => {
      const { from, to, nonStopOnly } = action.payload;

      const fromValue = from.trim().toUpperCase();
      const toValue = to.trim().toUpperCase();

      state.from = fromValue;
      state.to = toValue;
      state.nonStopOnly = nonStopOnly;

      let results = state.flights;

      results = results.filter((flight) => {
        const flightDetails = flight.leg[0].flights[0];

        const matchesFrom = !fromValue || flightDetails.fr === fromValue;

        const matchesTo = !toValue || flightDetails.to === toValue;

        const matchesNonStop = !nonStopOnly || flightDetails.stp === "0";

        return matchesFrom && matchesTo && matchesNonStop;
      });

      state.filteredFlights = results;
    },

    sortFlights: (state, action) => {
      state.sortBy = action.payload;

      const sortedFlights = [...state.filteredFlights];

      if (action.payload === "priceLow") {
        sortedFlights.sort((a, b) => a.farepr - b.farepr);
      }

      if (action.payload === "duration") {
        sortedFlights.sort(
          (a, b) => a.leg[0].flights[0].ft - b.leg[0].flights[0].ft,
        );
      }

      if (action.payload === "depart") {
        sortedFlights.sort((a, b) =>
          a.leg[0].flights[0].dt.localeCompare(b.leg[0].flights[0].dt),
        );
      }

      if (action.payload === "arrival") {
        sortedFlights.sort((a, b) =>
          a.leg[0].flights[0].at.localeCompare(b.leg[0].flights[0].at),
        );
      }

      state.filteredFlights = sortedFlights;
    },

    filterByPrice: (state, action) => {
      const { min, max } = action.payload;

      state.currentMin = min;
      state.currentMax = max;

      state.filteredFlights = state.flights.filter(
        (flight) => flight.farepr >= min && flight.farepr <= max,
      );
    },

    clearFilters: (state) => {
      state.currentMin = state.minPrice;
      state.currentMax = state.maxPrice;

      state.sortBy = "priceLow";
      state.from = "";
      state.to = "";
      state.nonStopOnly = false;

      state.filteredFlights = state.flights;
    },
  },
});

export const { searchFlights, sortFlights, filterByPrice, clearFilters } =
  flightsSlice.actions;

export default flightsSlice.reducer;
