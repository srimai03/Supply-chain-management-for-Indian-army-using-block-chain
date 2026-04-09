import React, { useContext, useEffect, useState } from "react";
import Navbar from "../Navbar";
import ConnectionContext from "../Connection/Connection";
import "./StatusOfReceived.css";
import { useUser } from "../ContextProvider";

export default function StatusOfReceived() {
  const user = useUser();
  const { contract } = useContext(ConnectionContext);
  const [contractData, setContractData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await contract.methods.getallhashes(user, 1).call();

        let findata = [];
        for (let i = 0; i < data.length; i++) {
          let temp = await contract.methods.getallreceivedrole(user, data[i]).call();
          findata.push(temp);
        }

        const updatedData = [];
        for (let item of findata) {
          if (item.status !== "pending" && item.status !== "accepted") {
            try {
              let d = await contract.methods.check(item.from, item.hash).call();
              updatedData.push({
                ...item,
                status: d
                  ? "declined by all adsts under divisions"
                  : item.status,
              });
            } catch (err) {
              console.log(err);
              updatedData.push(item);
            }
          } else {
            updatedData.push(item);
          }
        }
        updatedData.reverse();
        setContractData(updatedData);
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, [contract, user]);

  // function to return bootstrap badge color
  const getStatusBadge = (status) => {
    switch (status.toLowerCase()) {
      case "accepted":
        return "success";
      case "pending":
        return "warning";
      case "declined":
      case "declined by all adsts under divisions":
        return "danger";
      default:
        return "secondary";
    }
  };

  return (
    <>
      <Navbar />
      <div className="container py-4">
        <h2 className="text-center mb-4 fw-bold text-primary">
          📋 Status Of Received
        </h2>

        {contractData.length === 0 ? (
          <div className="text-center mt-5">
            <div className="alert alert-info shadow-sm">
              No records found.
            </div>
          </div>
        ) : (
          <div className="row g-4">
            {contractData.map((item, index) => (
              <div className="col-md-6 col-lg-4" key={index}>
                <div className="card shadow-lg border-0 h-100">
                  <div className="card-header bg-primary text-white">
                    <h6 className="mb-0">Hash: {item.hash}</h6>
                  </div>
                  <div className="card-body">
                    <p><strong>From:</strong> {item.from}</p>
                    <p><strong>Origin:</strong> {item.origin}</p>
                    <p><strong>Products:</strong> {Object.values(item.products).join(", ")}</p>
                    <p><strong>Quantities:</strong> {Object.values(item.quantities).join(", ")}</p>
                    <p><strong>End Date:</strong> {item.endtime}</p>
                    <p>
                      <strong>Status:</strong>{" "}
                      <span className={`badge bg-${getStatusBadge(item.status)}`}>
                        {item.status}
                      </span>
                    </p>
                  </div>
                  <div className="card-footer text-muted small text-end">
                    Updated just now
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
