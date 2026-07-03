import React from "react";
import "./Form.css";

const Form = () => {
  return (
    <form className="form">

      <div>
        <label >User name</label>
        <input type="text" placeholder="Enter name" />
      </div>

      <div>
        <label >Email</label>
        <input type="email" placeholder="Enter email" />
      </div>

      <div>
        <label >Password</label>
        <input type="password" placeholder="Enter password" />
      </div>
      <div>
        <label >Confirm password</label>
      <input type="conform" placeholder="Confirm password"/>
      </div>

      
      
    
      <div>
        <label>
          <input type="checkbox" />
          I agree to terms & conditions
        </label>
      </div>


      <div>
        <button type="submit">Submit</button>
      </div>

    </form>
  );
};

export default Form;
    
  
    
    
    
  