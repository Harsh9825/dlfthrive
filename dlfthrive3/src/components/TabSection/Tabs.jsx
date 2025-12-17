import React, { useState } from "react";
import "./Tabs.css"; // Move your CSS here
import testtwos from '../../assets/images/banner-testtwos.jpg'
import testthree from '../../assets/images/banner-testthree-5.jpg'
import testfour from '../../assets/images/banner-testfour.jpg'
import testfive from '../../assets/images/banner-testfive.jpg'
let Tabs = () => {
  const [activeTab, setActiveTab] = useState("#tab1");

  let tabs = [
    {
      id: "#tab1",
      name: "Locations",
      title: "Discover convenient and accessible wellness centers in corporate buildings",
      img: <img src={testtwos} className="tab-img" />
    },
    {
      id: "#tab2",
      name: "State of the Art Equipment",
      title: "Experience world-renowned fitness gear from torque and technogym",
     img: <img src={testthree} className="tab-img" />
    },
    {
      id: "#tab3",
      name: "Offerings",
      title: "Unlock accessible luxury, your pathway to wellness excellence",
      img: <img src={testfour} className="tab-img" />
    },
    {
      id: "#tab4",
      name: "Pricing",
      title: "Tailored membership options for everyone: Elevate your wellness journey",
      img: <img src={testfive} className="tab-img" />
    },
  ];

  return (
    <div className="tabs" id="tabs">
      <ul id="tabs-nav">
        {tabs.map((tab) => (
          <li
            key={tab.id}
            className={activeTab === tab.id ? "active" : ""}
            onMouseEnter={() => setActiveTab(tab.id)} // hover behavior
          >
            <a href={tab.id}>
              <h4>{tab.name}</h4>
              <p>{tab.title}</p>
            </a>
          </li>
        ))}
      </ul>

      <div id="tabs-content">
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
  );
};

export default Tabs;
