import { useState } from "react";
import "./style.css";

function App() {

  const [cropData, setCropData] = useState({
    cropName: "",
    location: "",
    date: "",
    details: ""
  });

  const [savedData, setSavedData] = useState([]);

  const handleChange = (e) => {

    setCropData({
      ...cropData,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    const newData = {
      ...cropData,
      batchId: "SH" + Math.floor(Math.random() * 100000)
    };

    setSavedData([...savedData, newData]);

    alert("Crop Data Saved Successfully!");

    setCropData({
      cropName: "",
      location: "",
      date: "",
      details: ""
    });

  };

  const chartData = [
    {
      crop: "Wheat",
      safety: 90
    },
    {
      crop: "Rice",
      safety: 60
    },
    {
      crop: "Tomato",
      safety: 80
    }
  ];

  return (

    <div>

      {/* Navbar */}

      <nav className="navbar">

        <h1>SafeHarvest</h1>

        <ul>
          <li>Home</li>
          <li>Features</li>
          <li>Monitoring</li>
          <li>Dashboard</li>
        </ul>

      </nav>

      {/* Hero */}

      <section className="hero">

        <div className="hero-content">

          <h2>
            Food Safety Monitoring System
          </h2>

          <p>
            Monitor crops, manage harvest records,
            and improve food safety digitally.
          </p>

          <button>
            Get Started
          </button>

        </div>

      </section>

      {/* Features */}

      <section className="features">

        <h2>Features</h2>

        <div className="cards">

          <div className="card">

            <h3>Crop Monitoring</h3>

            <p>
              Track crop conditions and harvesting records.
            </p>

          </div>

          <div className="card">

            <h3>Traceability</h3>

            <p>
              Track food from farm to market.
            </p>

          </div>

          <div className="card">

            <h3>Safety Alerts</h3>

            <p>
              Receive contamination and storage alerts.
            </p>

          </div>

        </div>

      </section>

      {/* Monitoring */}

      <section className="monitoring">

        <h2>Crop Monitoring</h2>

        <div className="monitor-cards">

          <div className="monitor-card">

            <h3>Wheat</h3>

            <p>
              <strong>Status:</strong> Healthy
            </p>

            <p>
              <strong>Safety:</strong>

              <span className="safe">
                Safe
              </span>

            </p>

          </div>

          <div className="monitor-card">

            <h3>Rice</h3>

            <p>
              <strong>Status:</strong> Medium Risk
            </p>

            <p>
              <strong>Safety:</strong>

              <span className="medium">
                Medium
              </span>

            </p>

          </div>

          <div className="monitor-card">

            <h3>Tomato</h3>

            <p>
              <strong>Status:</strong> Dangerous
            </p>

            <p>
              <strong>Safety:</strong>

              <span className="danger">
                Danger
              </span>

            </p>

          </div>

        </div>

      </section>

      {/* Weather */}

      <section className="weather-section">

        <div className="weather-card">

          <h3>Weather Monitoring</h3>

          <p>Temperature: 32°C</p>

          <p>Humidity: 68%</p>

          <p>Status: Good for Harvesting</p>

        </div>

      </section>

      {/* AI */}

      <section className="ai-section">

        <div className="ai-card">

          <h3>AI Recommendation</h3>

          <p>
            Recommended Crop: Wheat
          </p>

          <p>
            Reason:
            Suitable weather and soil conditions.
          </p>

        </div>

      </section>

      {/* Disease */}

      <section className="disease-section">

        <div className="disease-card">

          <h3>Disease Prediction</h3>

          <p>
            No disease risk detected.
          </p>

        </div>

      </section>

      {/* Dashboard */}

      <section className="dashboard">

        <h2>Add Crop Details</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="cropName"
            placeholder="Crop Name"
            value={cropData.cropName}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="location"
            placeholder="Field Location"
            value={cropData.location}
            onChange={handleChange}
            required
          />

          <input
            type="date"
            name="date"
            value={cropData.date}
            onChange={handleChange}
            required
          />

          <textarea
            name="details"
            placeholder="Storage / Pesticide Details"
            value={cropData.details}
            onChange={handleChange}
          ></textarea>

          <button type="submit">
            Save Data
          </button>

        </form>

        {/* Saved Records */}

        <div className="saved-section">

          <h2>Saved Crop Records</h2>

          {savedData.map((item, index) => (

            <div className="saved-card" key={index}>

              <h3>{item.cropName}</h3>

              <p>
                <strong>Batch ID:</strong>
                {item.batchId}
              </p>

              <p>
                <strong>Location:</strong>
                {item.location}
              </p>

              <p>
                <strong>Date:</strong>
                {item.date}
              </p>

              <p>
                <strong>Details:</strong>
                {item.details}
              </p>

            </div>

          ))}

        </div>

      </section>

    </div>

  );
}

export default App;