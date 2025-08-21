import React from "react";
import img1 from "../../assets/img1.png";
import img2 from "../../assets/img2.png";
import img3 from "../../assets/img3.png";
import img4 from "../../assets/italy.avif";
import img5 from "../../assets/kuwit.avif";
import img6 from "../../assets/jordon.jpg";
import img7 from "../../assets/spain.jpg";
import img8 from "../../assets/egypt.jpg";
import img9 from "../../assets/Thailand.webp";

export default function Home() {
  return (
    <>
      <div>
        <div
          id="carouselExample"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          <div className="carousel-indicators">
            <button
              type="button"
              data-bs-target="#carouselExample"
              data-bs-slide-to="0"
              className="active"
            ></button>
            <button
              type="button"
              data-bs-target="#carouselExample"
              data-bs-slide-to="1"
            ></button>
            <button
              type="button"
              data-bs-target="#carouselExample"
              data-bs-slide-to="2"
            ></button>
          </div>

          <div className="carousel-inner">
            <div className="carousel-item active">
              <img
                src={img1}
                className="d-block w-100"
                alt="Slide 1"
                style={{ height: "500px", objectFit: "cover" }}
              />
              <div className="carousel-caption text-center">
                <h5 className="fw-bold fs-3 fs-md-2">Explore the World</h5>
                <p className="fs-6 fs-md-5">
                  Discover breathtaking destinations and create memories that
                  last a lifetime.
                </p>
                <button
                  className="btn btn-warning px-3 px-md-4 py-2 fw-bold shadow"
                  style={{ borderRadius: "30px" }}
                >
                  Book Now
                </button>
              </div>
            </div>

            <div className="carousel-item">
              <img
                src={img3}
                className="d-block w-100"
                alt="Slide 2"
                style={{ height: "500px", objectFit: "cover" }}
              />
              <div className="carousel-caption text-center">
                <h5 className="fw-bold fs-3 fs-md-2">
                  Your Dream Vacation Awaits
                </h5>
                <p className="fs-6 fs-md-5">
                  Let us take you beyond your imagination with tailored travel
                  experiences.
                </p>
                <button
                  className="btn btn-warning px-3 px-md-4 py-2 fw-bold shadow"
                  style={{ borderRadius: "30px" }}
                >
                  Explore More
                </button>
              </div>
            </div>

            <div className="carousel-item">
              <img
                src={img2}
                className="d-block w-100"
                alt="Slide 3"
                style={{ height: "500px", objectFit: "cover" }}
              />
              <div className="carousel-caption text-center">
                <h5 className="fw-bold fs-3 fs-md-2">Unforgettable Journeys</h5>
                <p className="fs-6 fs-md-5">
                  Travel with comfort, style, and endless adventure with our
                  expert team.
                </p>
                <button
                  className="btn btn-warning px-3 px-md-4 py-2 fw-bold shadow"
                  style={{ borderRadius: "30px" }}
                >
                  Get Started
                </button>
              </div>
            </div>
          </div>

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExample"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon"></span>
          </button>
        </div>
      </div>

      <div className="bg-white w-75 mt-5 mx-auto p-4 rounded shadow border border-2">
        <div className="text-center fw-bold fs-4 mb-3 text-primary">
          Flights <i className="fa-solid fa-plane"></i>
        </div>

        <div className="d-flex flex-wrap gap-3 justify-content-center align-items-center">
          <input
            className="form-control w-auto"
            type="text"
            placeholder="From"
            aria-label="From"
          />

          <i className="fa-solid fa-arrow-right text-primary fs-5"></i>

          <input
            className="form-control w-auto"
            type="text"
            placeholder="To"
            aria-label="To"
          />

          <input
            className="form-control w-auto"
            type="date"
            aria-label="Departure Date"
          />

          <input
            className="form-control w-auto"
            type="date"
            aria-label="Return Date"
          />

          <select className="form-select w-auto" aria-label="Passengers">
            <option selected>Passengers</option>
            <option value="1">1 Adult</option>
            <option value="2">2 Adults</option>
            <option value="3">3 Adults</option>
            <option value="4">Family</option>
          </select>

          <select className="form-select w-auto" aria-label="Class">
            <option selected>Class</option>
            <option value="economy">Economy</option>
            <option value="business">Business</option>
            <option value="first">First Class</option>
          </select>

          <button className="btn btn-primary fw-bold px-4 py-2 shadow-sm">
            <i className="fa-solid fa-magnifying-glass"></i> Search Flights
          </button>
        </div>
      </div>

      <h2 className="text-center fw-bold mt-5 text-primary">
        🌍 Popular Destinations
      </h2>
      <p className="text-center text-muted ">
        Discover the world’s most amazing places and plan your next
        unforgettable journey.
      </p>

      <div className="row row-cols-1 row-cols-md-3 g-4 mt-3 p-5">
        <div className="col">
          <div className="card h-100 shadow border-0">
            <img
              src={img4}
              className="card-img-top"
              alt="Italy"
              style={{ height: "200px", objectFit: "cover" }}
            />
            <div className="card-body text-center">
              <h5 className="card-title fw-bold">Italy</h5>
              <p className="card-text text-muted">
                Experience the romance of Venice, the history of Rome, and the
                beauty of Tuscany’s countryside.
              </p>
              <button className="btn btn-primary">View More</button>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card h-100 shadow border-0">
            <img
              src={img5}
              className="card-img-top"
              alt="Kuwait"
              style={{ height: "200px", objectFit: "cover" }}
            />
            <div className="card-body text-center">
              <h5 className="card-title fw-bold">Kuwait</h5>
              <p className="card-text text-muted">
                Discover modern cityscapes, rich traditions, and the stunning
                Arabian Gulf coastline.
              </p>
              <button className="btn btn-primary">View More</button>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card h-100 shadow border-0">
            <img
              src={img6}
              className="card-img-top"
              alt="Jordan"
              style={{ height: "200px", objectFit: "cover" }}
            />
            <div className="card-body text-center">
              <h5 className="card-title fw-bold">Jordan</h5>
              <p className="card-text text-muted">
                Explore Petra’s wonders, float in the Dead Sea, and enjoy
                Jordanian hospitality.
              </p>
              <button className="btn btn-primary">View More</button>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card h-100 shadow border-0">
            <img
              src={img7}
              className="card-img-top"
              alt="Spain"
              style={{ height: "200px", objectFit: "cover" }}
            />
            <div className="card-body text-center">
              <h5 className="card-title fw-bold">Spain</h5>
              <p className="card-text text-muted">
                From Barcelona’s art to Madrid’s culture and the beaches of
                Costa del Sol.
              </p>
              <button className="btn btn-primary">View More</button>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card h-100 shadow border-0">
            <img
              src={img8}
              className="card-img-top"
              alt="Egypt"
              style={{ height: "200px", objectFit: "cover" }}
            />
            <div className="card-body text-center">
              <h5 className="card-title fw-bold">Egypt</h5>
              <p className="card-text text-muted">
                Witness the Great Pyramids, sail the Nile, and explore ancient
                temples.
              </p>
              <button className="btn btn-primary">View More</button>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card h-100 shadow border-0">
            <img
              src={img9}
              className="card-img-top"
              alt="Thailand"
              style={{ height: "200px", objectFit: "cover" }}
            />
            <div className="card-body text-center">
              <h5 className="card-title fw-bold">Thailand</h5>
              <p className="card-text text-muted">
                Tropical beaches, vibrant cities, and cultural treasures await
                you.
              </p>
              <button className="btn btn-primary">View More</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
