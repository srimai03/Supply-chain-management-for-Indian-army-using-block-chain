import React, { useContext, useEffect, useState } from 'react';
import ConnectionContext from '../Connection/Connection';
import { useUser } from '../ContextProvider';
import Navbar from '../Navbar';
import "./trackorder.css";


export default function TrackOrder() {
    const rolename = useUser();
    const { contract } = useContext(ConnectionContext);
    const [trackOrders, setTrackOrders] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await contract.methods.getallhashes(rolename, 0).call();
                let orders = [];
                for (let i = 0; i < data.length; i++) {
                    const ref = await contract.methods.getalladstsrole(rolename, data[i]).call();
                    const trackData = {
                        hash: ref.hash,
                        from: ref.from,
                        origin: ref.origin,
                        endtime: ref.endtime,
                        products: ref.products.join(", "),
                        quantities: ref.quantities.join(", "),
                        checkpoints: []
                    };
                    let trackOrderData = await contract.methods.gettrackorder(rolename, ref.hash).call();
                    trackData.checkpoints = trackOrderData;
                    orders.push(trackData);
                }

                for (let i = 0; i < orders.length; i++) {
                    let dup = orders[i].checkpoints;
                    let dup2 = [];
                    for (let j = 0; j < dup.length; j++) {
                        if (dup[j].split(" ")[0] === "accepted") {
                            dup2.push(dup[j]);
                            break;
                        }
                        dup2.push(dup[j]);
                    }
                    let dup3 = [];
                    for (let j = 0; j < dup2.length; j++) {
                        if (j === 0) {
                            dup3.push(dup2[j]);
                        } else {
                            if (dup3[dup3.length - 1] !== dup2[j]) {
                                dup3.push(dup2[j]);
                            }
                        }
                    }
                    orders[i].checkpoints = dup3;
                }
                setTrackOrders(orders);
            } catch (err) {
                console.error(err);
            }
        };
        fetchData();
    }, [contract, rolename]);

    return (
        <>
            <Navbar />
            <div className="container py-4">
                <h1 className="mb-4 text-center fw-bold text-primary">📦 Track Orders</h1>
                <div className="row g-4">
                    {trackOrders.map((order, index) => (
                        <div key={index} className="col-md-12">
                            <div className="card shadow-lg border-0 mb-4">
                                <div className="card-body">
                                    <h5 className="card-title text-truncate">Hash: {order.hash}</h5>
                                    <p><strong>Products:</strong> {order.products}</p>
                                    <p><strong>Quantities:</strong> {order.quantities}</p>
                                    <p><strong>End Date:</strong> {order.endtime}</p>

                                    <h6 className="mt-4 mb-3">Checkpoints</h6>
                                    <div className="d-flex justify-content-between align-items-center flex-wrap timeline-container">
                                        {order.checkpoints.map((checkpoint, idx) => (
                                            <div key={idx} className="timeline-step text-center">
                                                <div className={`timeline-circle ${idx === order.checkpoints.length - 1 ? "bg-success" : "bg-primary"}`}>
                                                    {idx + 1}
                                                </div>
                                                <div className="small mt-2 fw-semibold">{checkpoint}</div>
                                                {idx < order.checkpoints.length - 1 && (
                                                    <div className="timeline-arrow">➝</div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}
