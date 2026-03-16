import UserCard from "./components/UserCard"
import "./App.css"
import lovepic from "./assets/lovepic.png";
import Maharana from "./assets/Maharana.png";
import Prithviraj from "./assets/Prithviraj.png";


function App() {
  return (
    <div className="container">
      {/* props for data transfer */}
      <UserCard name="Love Rana" desc="desc1" image={lovepic} style={{"border-radius":"10px"}}/>
      <UserCard name="Maharana Pratap" desc="desc2" image={Maharana} style={{"border-radius":"10px"}}/>
      <UserCard name="PrithviRaj Chauhan" desc="desc3" image={Prithviraj} style={{"border-radius":"10px"}}/>
    </div>
  )
}

export default App