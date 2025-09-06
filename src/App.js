import {useState} from "react";
import "./App.css";
function App(){
  const[formData,setformData]=useState({
    username: "",
    email:"",
    password:"",
  })
  const[errors,setErrors]=useState({});

  //HandleChange

  const HandleChange = (e) => {
    const{name,value}=e.target;
    setformData({...formData,[name]:value})
  }

  //Validate Form
  const validate = () => {
    let newErrors = {}
    if(!formData.username){
      newErrors.username="Name is Required"
    }
    if(!formData.email){
      newErrors.email="Email is Required"
    }
    else if(!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/).test(formData.email)){
      newErrors.email="Enter a valid Email"
    }
    if(!formData.password){
      newErrors.password="password is Required";
    }
    else if(formData.password.length < 6){
      newErrors.password = "Must include more than 6 characters";
    }
    else if(!/[A-Z]/.test(formData.password)){
      newErrors.password="must include atleast one capital character";
    }
    else if(!/[0-9]/.test(formData.password)){
      newErrors.password="must include atleast one number";
    }
  setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  //HandleSubmit
  const handleSubmit = (e) => {
    e.preventDefault();
    if(validate()){
      alert("Form Submitted Successfully");
      console.log(formData);
      setformData({
        username:"",
        email:"",
        password:""
      })
    }
  }
  return(
    <div className ="form-wrapper" >
      <form className="form-container" onSubmit={handleSubmit}>
        <h2>Register</h2>
        <div className="form-grouping">
          <label htmlFor="username">Username</label>
          <input type="text"
                  name="username"
                  value={formData.username}
                  id="username"
                  placeholder="Enter your name"
                  onChange={HandleChange}/>
          {errors.username && <p className="error">{errors.username}</p>}
        </div>
        <div className="form-grouping">
          <label htmlFor="email">Email</label>
          <input type="text"
                  name="email"
                  value={formData.email}
                  id="email"
                  placeholder="Enter your email"
                  onChange={HandleChange}/>
          {errors.email && <p className="error">{errors.email}</p>}
        </div>
        <div className="form-grouping">
          <label htmlFor="password">Password</label>
          <input type="password"
                  name="password"
                  value={formData.password}
                  id="password"
                  placeholder="Enter your password"
                  onChange={HandleChange}/>
          {errors.password && <p className="error">{errors.password}</p>}
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default App;