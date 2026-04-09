import React, { useEffect } from "react";
import Navbar from "../Navbar";
import "./Home.css";
import { useNavigate } from "react-router-dom";
import { useUser } from "../ContextProvider";

export default function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    const ref = localStorage.getItem("refreshed");
    if (!ref) {
      localStorage.setItem("refreshed", true);
      window.location.reload();
    }
  }, []);

  function AddDivisionsorUni() {
    navigate("/DGST/AddDiviOrUni");
  }
  function sendReq() {
    navigate("");
  }
  function receivedreq() {
    navigate("/DGST/ReceivedReq");
  }
  function statusofreceived() {
    navigate("/DGST/StatusOfReceived");
  }

  return (
    <>
      <Navbar />

      <div className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold text-dark">DGST Dashboard</h2>
          <p className="text-muted">Manage requests and divisions seamlessly</p>
        </div>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="card shadow-lg border-0 h-100">
              <div className="card-body text-center">
                <h5 className="card-title fw-bold">📥 Received Requests</h5>
                <p className="card-text text-muted">
                  View all incoming supply requests from units/divisions.
                </p>
                <button
                  onClick={receivedreq}
                  className="btn btn-primary w-100"
                >
                  Open
                </button>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-lg border-0 h-100">
              <div className="card-body text-center">
                <h5 className="card-title fw-bold">📊 Status of Requests</h5>
                <p className="card-text text-muted">
                  Track the approval and processing status of received requests.
                </p>
                <button
                  onClick={statusofreceived}
                  className="btn btn-success w-100"
                >
                  Track
                </button>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-lg border-0 h-100">
              <div className="card-body text-center">
                <h5 className="card-title fw-bold">🏢 Manage Divisions/Units</h5>
                <p className="card-text text-muted">
                  Add or update divisions and units to keep records organized.
                </p>
                <button
                  onClick={AddDivisionsorUni}
                  className="btn btn-dark w-100"
                >
                  Manage
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
