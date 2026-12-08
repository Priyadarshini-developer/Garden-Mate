
import React, { useState } from 'react'
import { } from 'react-bootstrap'
import emailjs from '@emailjs/browser';
const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    pno: "",
    etype: "",
    pname: "",
    msg: ""
  });
  // Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };
  // Form Submit
  const [status, setStatus] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    emailjs.sendForm(
      "service_mguzz1x",
      "template_255e5xf",
      e.target,
      "EQH4YBr_7Vq6JLmEF"
    )
      .then(() => {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          pno: "",
          etype: "",
          pname: "",
          msg: ""
        });
        // after 5 sec automatically hidden a msg
        setTimeout(() => {
          setStatus("");
        }, 5000);
      })
      .catch((error) => {
        console.log(error);
        setStatus("error");

        setTimeout(() => {
          setStatus("");
        }, 5000);
      });
  };
  return (
    <>
      <style>{`
        .head span {
          color: #11a941;
        }
        .head {
          margin-top: 35px;
          margin-bottom: 10px;
        }
        .head h1 {
          font-size: 38px;
          font-weight: 700;
          color: #222;
          letter-spacing: 0.5px;
        }
        .head p {
          color: #777;
          font-size: 15px;
          margin-top: 10px;
        }
        .body {
          display: flex;
          justify-content: center;
          padding: 20px 15px;
        }
        .form {
          width: 100%;
          max-width: 750px;
          background: white;
          padding: 35px 40px;
          border-radius: 15px;
          box-shadow: 0 5px 25px rgba(0, 0, 0, 0.10);
          margin-top: 15px;
          margin-bottom: 40px;
          border: 1px solid #e8f3eb;
          transition: 0.3s ease;
        }
        .form:hover {
          box-shadow: 0 8px 30px rgba(17, 169, 65, 0.12);
        }
        .f1 h3 {
          text-align: center;
          margin-bottom: 30px;
          color: #11a941;
          font-size: 25px;
          font-weight: 700;
          position: relative;
        }
        .f1 h3::after {
          content: "";
          display: block;
          width: 55px;
          height: 3px;
          background: #11a941;
          margin: 10px auto 0;
          border-radius: 10px;
        }
        .f1 label {
          display: inline-block;
          width: 160px;
          font-weight: 600;
          margin-bottom: 18px;
          color: #333;
          font-size: 14px;
        }
        .f1 input,
        .f1 select,
        .f1 textarea {
          width: calc(100% - 180px);
          padding: 11px 13px;
          margin-bottom: 18px;
          border: 1px solid #d5ddd7;
          border-radius: 7px;
          box-sizing: border-box;
          font-size: 14px;
          outline: none;
          background: #fcfdfc;
          transition: 0.3s ease;
        }
        .f1 input:focus,
        .f1 select:focus,
        .f1 textarea:focus {
          border-color: #11a941;
          background: white;
          box-shadow: 0 0 0 3px rgba(17, 169, 65, 0.10);
        }
        .f1 input::placeholder,
        .f1 textarea::placeholder {
          color: #aaa;
          font-size: 13px;
        }
        .f1 textarea {
          vertical-align: top;
          min-height: 110px;
          resize: vertical;
        }
        .f1 select {
          cursor: pointer;
        }
        .f1 .btn {
          display: block;
          width: 100%;
          background: #11a941;
          color: white;
          padding: 12px;
          border: none;
          border-radius: 7px;
          font-size: 16px;
          font-weight: 600;
          margin-top: 10px;
          transition: 0.3s ease;
        }
        .f1 .btn:hover {
          background: #0d8934;
          color: white;
          transform: translateY(-2px);
          box-shadow: 0 5px 12px rgba(17, 169, 65, 0.2);
        }
        .f1 .btn:active {
          transform: scale(0.98);
        }
        .success-msg {
          margin-top: 18px;
          padding: 13px;
          background-color: #d1e7dd;
          color: #0f5132;
          border: 1px solid #badbcc;
          border-radius: 7px;
          text-align: center;
          font-weight: 500;
        }
        .error-msg {
          margin-top: 18px;
          padding: 13px;
          background-color: #f8d7da;
          color: #842029;
          border: 1px solid #f5c2c7;
          border-radius: 7px;
          text-align: center;
          font-weight: 500;
        }
      `}</style>
      <div className='container'>
        <div className='row'>
          <div className='head'>
            <h1 className='text-center'>Contact <span> Green Land</span></h1>
            <p className='text-center'>Have a question? We are happy to help you!</p>
          </div>
          <div className='body'>
            <div className='form'>
              <form className='f1' onSubmit={handleSubmit}>
                <h3>Plant Enquiry Form</h3>
                <label htmlFor='name'>Name</label>
                <input type='text' name='name' id='name' value={formData.name} onChange={handleChange} placeholder='Enter a name' required />
                <label htmlFor='email'>Email</label>
                <input type='email' name="email" id="email" value={formData.email} onChange={handleChange} placeholder='Enter a email' required />
                <label htmlFor='pno'>Phone No</label>
                <input type='tel' name="pno" id='pno' value={formData.pno} onChange={handleChange} placeholder='Enter a phone no' required />
                <label htmlFor='etype'>Enquiry Categories</label>
                <select name='etype' id='categories' value={formData.etype} onChange={handleChange} required >
                  <option value="">Select category</option>
                  <option value="Indoor Plant">Indoor Plant</option>
                  <option value="Outdoor Plant">Outdoor Plant</option>
                  <option value="Flower Plant">Flower Plant</option>
                  <option value="Pots">Pots</option>
                  <option value="Tools">Tools</option>
                </select>
                <label htmlFor='pname'>Product Name</label>
                <input type='text' name="pname" id='pname' value={formData.pname} onChange={handleChange} placeholder='Enter a product' required />
                <label htmlFor='msg'>Your Message</label>
                <textarea name='msg' id='msg' value={formData.msg} onChange={handleChange} placeholder='Enter a message' required />
                <button className='btn' type='submit'>Submit</button>
                {status === "success" && (
                  <div className="success-msg">
                    ✓ Enquiry sent successfully!
                  </div>
                )}
                {status === "error" && (
                  <div className="error-msg">
                    ✕ Failed to send enquiry. Please try again.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
export default Contact
