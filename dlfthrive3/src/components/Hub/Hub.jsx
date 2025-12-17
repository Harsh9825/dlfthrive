import React, { useState } from "react";
import "./Hub.css"; // Move your CSS here
import chennai from '../../assets/images/banner-chennai2.jpg'
import gurugaon from '../../assets/images/banner-gurugaon3.jpg'
let Hub = () => {
  const [activeTab, setActiveTab] = useState("#tab1");

  let tabs = [
    {
      id: "#tab1",
      name: "CyberCITY, Chennai ",
      title: <p>DLF THRIVE <br/>The huB, block 12,</p>,
      phone: <div><a href="tel:+91 8448285860">+91 84482 85860</a> | <a href="044-43966600">044-43966600</a></div>,
      time:<p class="tabs-nav_timing">Monday - Friday | 6:30 AM - 10:00 PM |</p>,
      time2:<p class="tabs-nav_timing">&nbsp;&nbsp; &nbsp; &nbsp; &nbsp;Saturday | 6:30 AM - 4:00 PM</p>,
      link: <p><a href="https://g.co/kgs/SVJx5N9">Take me to Thrive</a></p>,
      img: <img src={chennai} />
    },
    {
      id: "#tab2",
      name: "CyberPARK, Gurugram",
      title: <p>DLF THRIVE <br/>BLOCK A, FIRST FLOOR,</p>,
      phone: <p><a href="tel:+91 8448285864">+91 84482 85864</a> | <a href="0124-4152999">0124-4152999</a></p>,
      time:<p class="tabs-nav_timing">Monday - Friday | 6:30 AM - 10:00 PM |</p>,
      link: <a style href=''>Take me to Thrive</a>,
  
     img: <img src={gurugaon} />
    },
  ];
 

  return (
    <div className="hubs_section">
      <div className="title_wrap">
            <h2> Find us in the heart of <br/>corporate hubs</h2>
      </div>
    <div className="tab"> 
      <ul id="tab-nav">
        {tabs.map((tab) => (
          <li
            key={tab.id}
            className={activeTab === tab.id ? "active" : ""}
            onMouseEnter={() => setActiveTab(tab.id)} // hover behavior
          >
            <a href={tab.id}>
              <h4>{tab.name}</h4> 
            </a>
             <p>{tab.title}</p>
               {tab.phone} 
              <p>{tab.time}</p>
              <p>{tab.time2}</p>
              
          </li>
        ))}
      </ul>

      <div id="tab-content">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            id={tab.id.substring(1)} // remove the '#'
            className="tab-content"
            style={{ display: activeTab === tab.id ? "block" : "none" }}
          >
            <p>{tab.img}</p>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
};

export default Hub;
