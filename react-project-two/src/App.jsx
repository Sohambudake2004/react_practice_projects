import UserCard from "./components/UserCard"


function App() {
  return (
    <div className="container">
      {/* <h1>Hello Jee</h1> */}

      {/* imported component like this */}
      <UserCard></UserCard> 
      <UserCard></UserCard>
      <UserCard></UserCard>
    </div>
  )
}

export default App