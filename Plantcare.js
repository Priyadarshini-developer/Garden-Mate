import React from 'react'

const Plantcare = () => {
  const careTips = [
    {
      icon: "bi bi-droplet-fill",
      title: "Watering",
      text: "Water your plants when the soil feels dry.",
    },
    {
      icon: "bi bi-sun-fill",
      title: "Sunlight",
      text: "Give your plants the right amount of sunlight.",
    },
    {
      icon: "bi bi-tree-fill",
      title: "Healthy Soil",
      text: "Use good soil for healthy plant growth.",
    },
  ];
  return (
    <>
      <style>{`
        .container1{
          display:flex;
          flex-direction:column;
          gap:7px;
          align-items:center;
          justify-content:center; 
          padding:97px; 
          background-color:#e6fbed;
        }
        .container1 span{
            color:#11a941;
        }
       .btn{
        background-color:#11a941;
       }
      .care-grid{
        display:flex;
        flex-direction:row;
        gap:20px;
        text-align:center;
      }
      .care-card{
        display:flex;
        flex-direction:column;
        gap:20px;
        background: white;
        border-radius: 18px;
        box-shadow: 0 5px 20px whitesmoke;
      }
      .care-card i{
        font-size:45px;
      }
      .care-tips {
        padding: 110px;
      }     
      .care-tips h2 {
        color: #285c3a;
        text-align: center;
      }     
      .care-card {
        background: white;
        padding: 20px;
        margin: 10px;
        border-radius: 10px;
        box-shadow: 0 2px 8px #ddd;
      }
      .care-card:hover {
        transform: translateY(-5px);
      }
      .care-card h3 {
        color: #285c3a;
      }
      .bi-droplet-fill {
        color: skyblue;
      }     
      .bi-sun-fill {
        color: yellow;
      }
      .bi-tree-fill {
        color: green;
      }
      .end {
        padding:30px;
        background-color: #e6fbed;
        text-align: center;
        
      }
      .container2 i {
        color:#11a941;
        font-size: 40px;
        margin-bottom: 10px;
      }   
      .container2 h4 {
        font-size: 20px;
        line-height: 1.6;
        font-weight: 500;
      }
    `}</style>
      <section className='s1-pc'>
        <div className='container1'>
          <h6>Grow With Low</h6>
          <h1>Keep Your Plants<br /><span>Happy</span> and <span>Healthy</span> <i className='bi bi-leaf'></i></h1>
          <p>Simple care tips to help your plants grow beautifully every day</p>
          <button className='btn' onClick={() => document.getElementById("care").scrollIntoView({ behavior: "smooth" })}>Explore Care Tips</button>
        </div>
      </section>
      <section className="care-tips " id='care'>
        <h2 className='text-center'>Plant Care Basics</h2>
        <p className="text-center">A little care makes a big difference.</p>
        <div className="care-grid">
          {careTips.map((tip) => (
            <div className="care-card" key={tip.title}>
              <i className={`${tip.icon} care-icon`}></i>
              <h3>{tip.title}</h3>
              <p>{tip.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className='end'>
        <div className='container2'>
          <i className='bi bi-flower2'></i>
          <h4>Small steps, big frowth!<br />observe your plants regularly and<br />give them the care they need</h4>
        </div>
      </section>
    </>
  )
}

export default Plantcare
