import { useState } from "react";

const Validation = () => {
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    confrimpassword: "",
    Gender: "",
    Age: "",
    Interset: [],
    birthdate: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[\W_]).{8,}$/;
  const isValidAge = (age) => {
    const num = parseInt(age);
    return num >= 18 && num <= 100;
  };

  const validateForm = () => {
    let newErrors = {};
    if (!formData.firstname.trim()) newErrors.firstname = "First Name is required";
    if (!formData.lastname.trim()) newErrors.lastname = "Last Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    else if (!isValidEmail(formData.email)) newErrors.email = "Invalid email format";
    if (!formData.password) newErrors.password = "Password is required";
    else if (!passwordRegex.test(formData.password)) newErrors.password = "Password must include uppercase, lowercase, number & symbol";
    if (!formData.confrimpassword) newErrors.confrimpassword = "Confirm password is required";
    else if (formData.confrimpassword !== formData.password) newErrors.confrimpassword = "Passwords do not match";
    if (!formData.Age) newErrors.Age = "Age is required";
    else if (!isValidAge(formData.Age)) newErrors.Age = "Age must be 18–100";
    if (!formData.Gender) newErrors.Gender = "Gender is required";
    if (formData.Interset.length === 0) newErrors.Interset = "Select at least one interest";
    if (!formData.birthdate) newErrors.birthdate = "Date of Birth is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      localStorage.setItem("userdata", JSON.stringify(formData));
      alert("Form submitted successfully!");
    } else {
      alert("Please fix the errors.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleBoxChange = (e) => {
    const { value, checked } = e.target;
    let updated = checked ? [...formData.Interset, value] : formData.Interset.filter((item) => item !== value);
    setFormData({ ...formData, Interset: updated });
  };
  return (
    <form onSubmit={handleSubmit} className="registration-form shadow-lg p-5 rounded mx-auto mt-5">
      <h2 className="text-center mb-4 fw-bold form-title">User Registration</h2>
      <div className="form-group mb-3">
        <label>First Name</label>
        <input type="text" name="firstname" value={formData.firstname} onChange={handleChange} className={`form-control ${errors.firstname ? "is-invalid" : ""}`} />
        {errors.firstname && <div className="invalid-feedback">{errors.firstname}</div>}
      </div>
      <div className="form-group mb-3">
        <label>Last Name</label>
        <input type="text" name="lastname" value={formData.lastname} onChange={handleChange} className={`form-control ${errors.lastname ? "is-invalid" : ""}`} />
        {errors.lastname && <div className="invalid-feedback">{errors.lastname}</div>}
      </div>

      {/* Email */}
      <div className="form-group mb-3">
        <label>Email</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} className={`form-control ${errors.email ? "is-invalid" : ""}`} />
        {errors.email && <div className="invalid-feedback">{errors.email}</div>}
      </div>

      {/* Password */}
      <div className="form-group mb-3">
        <label>Password</label>
        <div className="input-group">
          <input type={showPassword ? "text" : "password"} name="password" value={formData.password} onChange={handleChange} className={`form-control ${errors.password ? "is-invalid" : ""}`} />
          <button
            className="btn btn-outline-secondary"
            onClick={(e) => {
              e.preventDefault();
              setShowPassword(!showPassword);
            }}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
        {errors.password && <div className="invalid-feedback d-block">{errors.password}</div>}
      </div>

      {/* Confirm Password */}
      <div className="form-group mb-3">
        <label>Confirm Password</label>
        <input type="password" name="confrimpassword" value={formData.confrimpassword} onChange={handleChange} className={`form-control ${errors.confrimpassword ? "is-invalid" : ""}`} />
        {errors.confrimpassword && <div className="invalid-feedback">{errors.confrimpassword}</div>}
      </div>

      {/* Age */}
      <div className="form-group mb-3">
        <label>Age</label>
        <input type="number" name="Age" value={formData.Age} onChange={handleChange} className={`form-control ${errors.Age ? "is-invalid" : ""}`} />
        {errors.Age && <div className="invalid-feedback">{errors.Age}</div>}
      </div>

      {/* Gender */}
      <div className="form-group mb-3">
        <label>Gender</label>
        <select name="Gender" value={formData.Gender} onChange={handleChange} className={`form-select ${errors.Gender ? "is-invalid" : ""}`}>
          <option value="">Choose...</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        {errors.Gender && <div className="invalid-feedback">{errors.Gender}</div>}
      </div>

      {/* Interests */}
      <div className="form-group mb-3">
        <label>Interests</label>
        <div className="d-flex gap-3 mt-1">
          {["Coding", "Sports", "Reading"].map((interest) => (
            <div key={interest} className="form-check form-check-inline">
              <input type="checkbox" value={interest} checked={formData.Interset.includes(interest)} onChange={handleBoxChange} className="form-check-input" id={interest} />
              <label className="form-check-label" htmlFor={interest}>
                {interest}
              </label>
            </div>
          ))}
        </div>
        {errors.Interset && <div className="text-danger mt-1">{errors.Interset}</div>}
      </div>

      {/* Birthdate */}
      <div className="form-group mb-4">
        <label>Date of Birth</label>
        <input type="date" name="birthdate" value={formData.birthdate} onChange={handleChange} className={`form-control ${errors.birthdate ? "is-invalid" : ""}`} />
        {errors.birthdate && <div className="invalid-feedback">{errors.birthdate}</div>}
      </div>

      {/* Submit */}
      <button type="submit" className="btn btn-primary w-100 btn-lg">
        Submit
      </button>
    </form>
  );
};

export default Validation;
