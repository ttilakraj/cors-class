import { useEffect, useState } from "react";
import "./App.css";
import Context from "./Context.jsx";
import UserDetails from "./UserDetails.jsx";
import WelcomePage from "./WelcomePage.jsx";
import UserData from "./UserData.json";
import axios from "axios";


function App() {
  const [data, setData] = useState(null);
  useEffect(() => {
    axios.get("http://localhost:4000/getemp")
      .then((jsonData) => setData(jsonData.data))
      .catch((error) => console.error("Error in fetching data:", error));
  }, []);
  if (!data) {
    return <h2>Loading...</h2>;
  }
  return (
    <>
      <Context>
        {/* <WelcomePage /> */}
        <UserDetails />
        <ul>
      {/* Map over the array of objects */}
      {data.map((data) => (
        // Key is important for list items
        <li key={data.emp_id}>
          {data.emp_name} - {data.email_id}
        </li>
      ))}
    </ul>
        {/* <h1>Name:{UserData.name}</h1>
        <h1>Email:{UserData.email}</h1>
        <h1>Phone:{UserData.phone}</h1>
        <h1>City:{UserData.address.city}</h1>
        <h1>State:{UserData.address.state}</h1>
        <h1>Country:{UserData.address.country}</h1>
        <h1>Zipcode:{UserData.address.zipcode}</h1>
        <h1>From API</h1>
        <h2>{data.firstName}</h2> */}
      </Context>
    </>
  );
}

export default App;
