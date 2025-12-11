import React, { useEffect, useState } from "react";

const Clothes = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchdata = async () => {
      try {
        setLoading(true);
        const res = await fetch("https://dummyjson.com/products");
        if (!res.ok) throw new Error("Network Issue");

        const result = await res.json();
        setData(result.products);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchdata();
  }, []);

  if (loading) return <p className="text-center mt-5 d-flex justify-content-center  display-5 fw-bold text-success">Loading...</p>;
  if (error) return <p className="text-center mt-5 d-flex justify-content-center  display-5 fw-bold text-danger">Error: {error}</p>;

  return (
    <div className="container mt-4 d-flex flex-wrap gap-4">
      {data.map((item) => (
        <div className="card shadow-sm" style={{ width: "18rem", borderRadius: "12px" }} key={item.id}>
          <img className="card-img-top" src={item.thumbnail} alt={item.title} style={{ height: "200px", objectFit: "cover" }} />
          <div className="card-body">
            <h5 className="card-title fw-bold">{item.title}</h5>
            <p className="card-text text-muted" style={{ fontSize: "0.9rem" }}>
              {item.description.slice(0, 60)}...
            </p>
            <div className="d-flex justify-content-between align-items-center">
              <span className="fw-bold text-dark">${item.price}</span>
              <span className="badge bg-success">⭐ {item.rating}</span>
            </div>
            <div class="d-grid mt-3 gap-2">
              <button class="btn btn-success fw-semibold" type="button">
                Buy Now
              </button>
              <button class="btn btn-danger fw-semibold" type="button">
                ADD TO CART
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Clothes;
