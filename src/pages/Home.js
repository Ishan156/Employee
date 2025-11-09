import React, { useEffect, useState } from "react";

function Home() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (isMounted) {
          setUsers(data);
          setError("");
        }
      })
      .catch((err) => {
        if (isMounted) setError("Failed to load users. " + err.message);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div>
      <h2 className="mb-4">Employee Dashboard</h2>

      {loading && (
        <div className="d-flex align-items-center">
          <strong>Loading users...</strong>
          <div
            className="spinner-border ms-3 text-primary"
            role="status"
            aria-hidden="true"
            style={{ width: "1.25rem", height: "1.25rem" }}
          />
        </div>
      )}

      {error && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && (
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead className="table-primary">
              <tr>
                <th style={{ width: "80px" }}>ID</th>
                <th>Name</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="text-muted small">
            Data loaded from https://jsonplaceholder.typicode.com/users
          </p>
        </div>
      )}
    </div>
  );
}

export default Home;