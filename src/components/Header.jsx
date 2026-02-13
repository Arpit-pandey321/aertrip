import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { searchFlights } from "../features/flights/flightsSlice";
import "bootstrap/dist/css/bootstrap.min.css";
import "../App.css";

const Header = () => {
  const dispatch = useDispatch();

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [nonStopOnly, setNonStopOnly] = useState(false);

  const handleSearch = () => {
    dispatch(
      searchFlights({
        from,
        to,
        nonStopOnly,
      }),
    );
  };

  const handleSwap = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  return (
    <>
      <div className="top">
        <nav className="navbar-data">
          <div className="container-fluid">
            <div className="navbar-top">
              <div className="logo-data">
                <img
                  src="https://d2mccptxtk231d.cloudfront.net/v2_d_app/1026/dist/63ad1d749799315fc5a9.svg"
                  alt="Logo"
                  className="logo"
                />
              </div>

              <div className="nav-links">
                <a href="#aerin">AERIN</a>
                <a href="#flight" className="active" style={{}}>
                  FLIGHT
                </a>
                <a href="#hotel">HOTEL</a>
              </div>

              <div className="user-section">
                <span className="currency">₹</span>
                <a href="#trips">TRIPS</a>
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpT_ljsPtUre6DcAfZvx-obUMoXfNR8U3x-Q&s"
                  alt="User"
                  className="user-avatar"
                />
              </div>
            </div>
          </div>
        </nav>

        <div
          className="search-section container"
          style={{ borderRadius: "10px" }}
        >
          <div className="search-inputs">
            <div className="input-data">
              <input
                type="text"
                placeholder="From (e.g. HYD)"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
              />

              <button className="swap-btn" onClick={handleSwap}>
                ⇄
              </button>

              <input
                type="text"
                placeholder="To (e.g. MAA)"
                value={to}
                onChange={(e) => setTo(e.target.value)}
              />
            </div>

            <input type="date" className="small-input" />

            <input type="text" className="small-input" placeholder="One way" />

            <input type="text" className="small-input" placeholder="1 Adult" />

            <button className="btn-search" onClick={handleSearch}>
              SEARCH
            </button>
          </div>

          <div className="search-options mt-3 mb-0">
            <label>
              <input type="radio" name="trip" defaultChecked /> Regular / Multi
              City
            </label>

            <label>
              <input type="radio" name="trip" /> Class:
              <strong> Economy</strong>
            </label>

            <label>
              <input
                type="checkbox"
                checked={nonStopOnly}
                onChange={(e) => setNonStopOnly(e.target.checked)}
              />
              Non-stop flights only
            </label>

            <label>
              <input type="checkbox" /> Recent searches
            </label>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
