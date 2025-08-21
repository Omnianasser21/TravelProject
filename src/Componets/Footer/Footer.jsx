import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Footer() {
  return (
    <footer className=" text-white text-center py-4">
      <h3 className="mb-3">Travilo Tourism</h3>

   
      <p
        className="mx-auto mb-3 w-50 fw-2"
      >
        We offer the best travel deals and tourism packages inside and outside
        Egypt, with over 20 years of experience in the tourism industry.
      </p>

      <div className="mb-3">
        <iframe
          src="https://www.google.com/maps/embed?pb=PUT_YOUR_REAL_EMBED_LINK_HERE"
          width="500"
          height="180"
          className="border-0 rounded"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Company Location"
        ></iframe>
      </div>

      <div className="mb-2">
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noreferrer"
          className="text-white mx-2 fs-4"
        >
          <i className="fab fa-facebook"></i>
        </a>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          className="text-white mx-2 fs-4"
        >
          <i className="fab fa-instagram"></i>
        </a>
        <a
          href="https://twitter.com"
          target="_blank"
          rel="noreferrer"
          className="text-white mx-2 fs-4"
        >
          <i className="fab fa-twitter"></i>
        </a>
      </div>

      <p className="mb-0" style={{ fontSize: "13px" }}>
        © 2025 Travilo Tourism - All Rights Reserved
      </p>
    </footer>
  );
}
