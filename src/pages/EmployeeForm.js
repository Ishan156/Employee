import React, { useState } from "react";

function EmployeeForm() {
  const initial = {
    name: "",
    designation: "",
    location: "",
    salary: ""
  };
  const [form, setForm] = useState(initial);
  const [submitted, setSubmitted] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // For this demo we just show the entered data. In a real app you'd POST to an API.
    setSubmitted({ ...form });
    setForm(initial);
  }

  return (
    <div>
      <h2 className="mb-4">Employee Form</h2>
      <form onSubmit={handleSubmit} className="card p-3">
        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Name
          </label>
          <input
            required
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="form-control"
            placeholder="Full name"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="designation" className="form-label">
            Designation
          </label>
          <input
            id="designation"
            name="designation"
            value={form.designation}
            onChange={handleChange}
            className="form-control"
            placeholder="e.g., Software Engineer"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="location" className="form-label">
            Location
          </label>
          <input
            id="location"
            name="location"
            value={form.location}
            onChange={handleChange}
            className="form-control"
            placeholder="City or office"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="salary" className="form-label">
            Salary
          </label>
          <input
            id="salary"
            name="salary"
            value={form.salary}
            onChange={handleChange}
            className="form-control"
            placeholder="Numeric value"
            type="number"
            min="0"
          />
        </div>

        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-primary">
            Submit
          </button>
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() => setForm(initial)}
          >
            Reset
          </button>
        </div>
      </form>

      {submitted && (
        <div className="alert alert-success mt-4">
          <h6 className="mb-2">Form submitted (demo)</h6>
          <div>
            <strong>Name:</strong> {submitted.name}
          </div>
          <div>
            <strong>Designation:</strong> {submitted.designation}
          </div>
          <div>
            <strong>Location:</strong> {submitted.location}
          </div>
          <div>
            <strong>Salary:</strong> {submitted.salary}
          </div>
        </div>
      )}
    </div>
  );
}

export default EmployeeForm;