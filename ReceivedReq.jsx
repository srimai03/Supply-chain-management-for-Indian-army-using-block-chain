import React, { useContext, useEffect, useState } from 'react';
import Navbar from '../Navbar';
import ConnectionContext from '../Connection/Connection';
import { useUser } from '../ContextProvider';

import "./receivedreq.css";

export default function ReceivedReq() {
    const { account, contract } = useContext(ConnectionContext);
    const [contractData, setContractData] = useState([]);
    const rolename = useUser();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await contract.methods.getallhashes(rolename, 1).call();

                let findata = [];
                for (let i = 0; i < data.length; i++) {
                    let temp = await contract.methods.getallreceivedrole(rolename, data[i]).call();
                    findata.push(temp);
                }

                findata = await Promise.all(findata.map(async (item) => {
                    const quantities = Object.values(item.quantities)
                        .map(qty => parseInt(qty, 10))
                        .join(", ");

                    let action = null;

                    if (item.status !== "pending" && item.status !== "accepted") {
                        try {
                           
                            let d = await contract.methods.check(item.from, item.hash).call();
                            if (d) {
                                action = (
                                    <button className="btn btn-success btn-sm shadow-sm" onClick={() => handleAccept(item)}>
                                        <i className="bi bi-check-circle me-1"></i> Accept
                                    </button>
                                );
                            }
                        } catch (err) {
                            console.log(err);
                        }
                    } else if (item.status !== "accepted") {
                        action = (
                            <button className="btn btn-dark btn-sm shadow-sm" onClick={() => handleSendToDivisions(item)}>
                                <i className="bi bi-send me-1"></i> Send to Divisions
                            </button>
                        );
                    }

                    return { ...item, quantities, action };
                }));

                findata.reverse();
                setContractData(findata);
            } catch (err) {
                console.log(err);
            }
        };

        fetchData();
    }, [contract, account, rolename]);

    const handleAccept = async (data) => {
        try {
            await contract.methods.dgstaccept(data.hash, data.origin).send({ from: account });
        } catch (err) {
            console.log(err);
        }
    };

    const handleSendToDivisions = async (data) => {
        try {
            await contract.methods.dgstsentodivisions(
                data.from,
                data.hash,
                data.origin,
                Object.values(data.products),
                Object.values(data.quantities),
                data.endtime
            ).send({ from: account });
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <>
            <Navbar />
            <div className="container py-4">
                <div className="card shadow-lg border-0 rounded-4">
                    <div className="card-header bg-dark text-white text-center rounded-top-4">
                        <h3 className="mb-0">
                            <i className="bi bi-inboxes-fill me-2"></i> Received Requests
                        </h3>
                    </div>
                    <div className="card-body p-4">
                        <div className="table-responsive">
                            <table className="table table-hover align-middle text-center">
                                <thead className="table-dark">
                                    <tr>
                                        <th>Hash</th>
                                        <th>From</th>
                                        <th>Origin</th>
                                        <th>Products</th>
                                        <th>Quantities</th>
                                        <th>End time</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {contractData.length > 0 ? (
                                        contractData.map((item, index) =>
                                            (item.action) && (
                                                <tr key={index} className="table-light">
                                                    <td><span className="badge bg-secondary">{item.hash.slice(0, 10)}...</span></td>
                                                    <td>{item.from}</td>
                                                    <td>{item.origin}</td>
                                                    <td><span className="text-primary fw-semibold">{Object.values(item.products).join(", ")}</span></td>
                                                    <td><span className="fw-bold">{item.quantities}</span></td>
                                                    <td><span className="badge bg-warning text-dark">{item.endtime}</span></td>
                                                    <td>{item.action}</td>
                                                </tr>
                                            )
                                        )
                                    ) : (
                                        <tr>
                                            <td colSpan="7" className="text-muted py-4">
                                                <i className="bi bi-inbox me-2"></i>No received requests yet.
                                            </td>
                                        </tr>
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
