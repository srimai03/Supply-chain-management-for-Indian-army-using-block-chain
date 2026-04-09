import React, { useContext, useEffect, useState } from "react";
import ConnectionContext from "../Connection/Connection";
import Navbar from "../Navbar";
import $ from "jquery";
import "datatables.net";
import { useUser } from "../ContextProvider";

export default function ReceivedRequests() {
  const { account, contract } = useContext(ConnectionContext);
  const [contractdata, setcontractdata] = useState([]);
  const rolename = useUser();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await contract.methods.getallhashes(rolename, 1).call();
        let findata = [];

        for (let i = 0; i < data.length; i++) {
          let temp = await contract.methods
            .getallreceivedrole(rolename, data[i])
            .call();
          findata.push(temp);
        }

        findata = findata.map((item) => {
          const quantities = Object.values(item.quantities)
            .map((qty) => parseInt(qty, 10))
            .join(", ");

          let action = null;
          if (item.status === "pending") {
            action = (
              <button
                className="btn btn-sm btn-success"
                onClick={() => handleSendToADSTS(item)}
              >
                <i className="bi bi-send"></i> Send to ADSTS
              </button>
            );
          } else if (item.status === "declined by adsts" && item.from !== "DGST") {
            action = (
              <button
                className="btn btn-sm btn-primary"
                onClick={() => handleSendToDGST(item)}
              >
                <i className="bi bi-arrow-up-right-circle"></i> Send to DGST
              </button>
            );
          }

          return {
            ...item,
            quantities,
            action,
          };
        });

        findata.reverse();

        setcontractdata(findata);
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, [contract, rolename]);

  const handleSendToDGST = async (data) => {
    const products = data.products;
    const quantities = data.quantities;

    try {
      await contract.methods
        .ddstsendtodgst(
          data.origin,
          data.hash,
          rolename,
          products,
          quantities,
          data.endtime
        )
        .send({ from: account });
      alert("Sent to DGST successfully!");
    } catch (err) {
      console.log(err);
    }
  };

  const handleSendToADSTS = async (data) => {
    const products = data.products;
    const quantities = data.quantities;

    try {
      await contract.methods
        .ddstsenttoadsts(
          data.from,
          rolename,
          data.origin,
          data.hash,
          products,
          quantities,
          data.endtime
        )
        .send({ from: account });
      alert("Sent to ADSTS successfully!");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container my-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold text-primary">
            <i className="bi bi-inbox"></i> Received Requests
          </h2>
        </div>

        <div className="card shadow-sm border-0 rounded-3">
          <div className="card-body">
            <div className="table-responsive">
              <table
                id="receiveddiv"
                className="table table-hover align-middle"
              >
                <thead className="table-primary text-center">
                  <tr>
                    <th>Req No</th>
                    <th>From</th>
                    <th>Origin</th>
                    <th>Products</th>
                    <th>Quantities</th>
                    <th>End Time</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody className="text-center">
                  {contractdata &&
                    contractdata.map(
                      (item, index) =>
                        item.action && (
                          <tr key={index}>
                            <td className="fw-semibold text-dark">{item.hash}</td>
                            <td>{item.from}</td>
                            <td>{item.origin}</td>
                            <td>
                              <span className="badge bg-light text-dark px-3 py-2">
                                {item.products}
                              </span>
                            </td>
                            <td>
                              <span className="badge bg-secondary px-3 py-2">
                                {item.quantities}
                              </span>
                            </td>
                            <td>{item.endtime}</td>
                            <td>{item.action}</td>
                          </tr>
                        )
                    )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
