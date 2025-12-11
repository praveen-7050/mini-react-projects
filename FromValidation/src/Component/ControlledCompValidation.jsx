import React, { useState } from "react";

const ControlledCompValidation = () => {
    const [formData,setFromData] = useState({
        username:'',
        password:'',
        email:''
    })
    
    const [error,setError]=useState({})
    const validation = ()=>{
        let errors ={}
        if(!formData.username.trim()){
            errors.username = "username is required"
        }
         if (!formData.password.trim()) {
           errors.password = "password is required";
         }
          if (!formData.email.trim()) {
            errors.email = "email is required";
          }else if (/^\S+@\S+\.\S+$/.test(formData.email)) {
            errors.email = "special charachters Missing";
          }
          setError(errors)
          return Object.keys(errors).length === 0
    }
    const handlechange = (e) => {
        const {name,value}=e.target;
        setFromData({ ...formData, [name]: value });
  };
  const handlesumbit = (e) => {
    e.preventDefault();
       if (validation()) {
         console.log("Form submitted:", formData);
         alert("Success! 🚀");
       }
  };
  return (
    <>
      <form className="container my-5" onSubmit={handlesumbit}>
        <input type="text" name="username" onChange={handlechange} value={formData.username} className="form-control w-50" placeholder="username" />
        {error.username && <span className="text-danger">{error.username}</span>}
        <br />
        <input type="password" name="password" onChange={handlechange} value={formData.password} className="form-control w-50" placeholder="password" />
        {error.password && <span className="text-danger">{error.password}</span>}
        <br />
        <input type="email" name="email" onChange={handlechange} value={formData.email} className="form-control w-50" placeholder="Email" />
        {error.email && <span className="text-danger">{error.email}</span>}
        <br />
        <button className="btn btn-success" type="submit">
          Submit
        </button>
      </form>
    </>
  );
};

export default ControlledCompValidation;
