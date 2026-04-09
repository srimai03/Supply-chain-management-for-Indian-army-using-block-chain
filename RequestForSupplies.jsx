import React, { useContext, useEffect, useState } from "react";
import Navbar from "../Navbar";
import $ from "jquery";
import "datatables.net";
import ConnectContext from "../Connection/Connection";
import "./Requestforsupplies.css";
import { nanoid } from "nanoid";
import { useUser } from "../ContextProvider";

export default function RequestForSupplies() {
  const { account, contract } = useContext(ConnectContext);
  const [formData, setFormData] = useState({
    product: "",
    quantity: "",
  });
  const [endTime, setEndTime] = useState("");
  const [modelOpen, setModelOpen] = useState(false);
  const [rowCount, setRowCount] = useState(0);

  const adstname = useUser();

  const finalSubmit = async (e) => {
    e.preventDefault();

    const data = $("#supplytable").DataTable().rows().data().toArray();

    let products = [];
    let quantities = [];
    for (let i = 0; i < data.length; i++) {
      products.push(data[i][0]);
      quantities.push(parseInt(data[i][1]));
    }

    let divno = 0;
    for (let i = 1; i < adstname.length; i++) {
      if (parseInt(adstname[i], 10)) {
        divno = divno * 10 + parseInt(adstname[i], 10);
      } else {
        break;
      }
    }
    let divname = "DIVISION" + String(divno);

    try {
      console.log(adstname, divname, products, quantities, endTime);
      await contract.methods
        .adstsend(nanoid(), adstname, divname, products, quantities, endTime)
        .send({ from: account });

      alert("Request Sent Successfully!");
      window.location.reload();
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    const table = $("#supplytable").DataTable({
      paging: false,
      searching: false,
      info: false,
      ordering: false,
    });

    table.on("draw", function () {
      setRowCount(table.rows().count());
    });

    return () => {
      table.destroy();
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    $("#supplytable")
      .DataTable()
      .row.add([formData.product, formData.quantity])
      .draw();

    setFormData({
      product: "",
      quantity: "",
    });
  };

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <div className="card shadow-lg border-0">
          <div className="card-body p-4">
            <h2 className="text-center mb-4 text-primary fw-bold">
              Request For Supplies
            </h2>

            {/* Form Section */}
            <form className="row g-3" onSubmit={handleSubmit}>
              <div className="col-md-6">
                <label htmlFor="dropdownprod" className="form-label fw-semibold">
                  Products
                </label>
                <select
                  id="dropdownprod"
                  className="form-select"
                  name="product"
                  value={formData.product}
                  onChange={(e) =>
                    setFormData({ ...formData, [e.target.name]: e.target.value })
                  }
                  required
                >
                  <option value="">Select a product</option>
                  <option value="Wheat">Wheat</option>
                  <option value="Rice">Rice</option>
                  <option value="Meals">Meals</option>
                  <option value="Dal">Dal</option>
                </select>
              </div>
              <div className="col-md-6">
                <label htmlFor="quantity" className="form-label fw-semibold">
                  Quantity
                </label>
                <input
                  id="quantity"
                  type="number"
                  className="form-control"
                  name="quantity"
                  value={formData.quantity}
                  onChange={(e) =>
                    setFormData({ ...formData, [e.target.name]: e.target.value })
                  }
                  required
                />
              </div>
              <div className="col-12 text-end">
                <button className="btn btn-success px-4" type="submit">
                  + Add Product
                </button>
              </div>
            </form>

            {/* Table Section */}
            <div className="table-responsive mt-4">
              <table
                id="supplytable"
                className="table table-striped table-bordered align-middle text-center"
              >
                <thead className="table-dark">
                  <tr>
                    <th>Product</th>
                    <th>Quantity</th>
                  </tr>
                </thead>
                <tbody></tbody>
              </table>
            </div>

            {/* Submit Button */}
            {rowCount > 0 && (
              <div className="text-center mt-3">
                <button
                  className="btn btn-primary btn-lg px-5"
                  onClick={() => setModelOpen(true)}
                >
                  Submit Request
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal */}
      {modelOpen && (
        <div
          className="modal fade show"
          style={{ display: "block", background: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content shadow-lg">
              <div className="modal-header">
                <h5 className="modal-title text-primary fw-bold">
                  Enter End Time
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setModelOpen(false)}
                ></button>
              </div>
              <div className="modal-body">
                <input
                  type="datetime-local"
                  className="form-control"
                  name="endtime"
                  onChange={(e) => setEndTime(e.target.value)}
                  required
                />
              </div>
              <div className="modal-footer">
                <button className="btn btn-success" onClick={finalSubmit}>
                  Submit
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => setModelOpen(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
