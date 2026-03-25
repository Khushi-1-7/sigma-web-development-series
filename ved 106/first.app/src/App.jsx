import Navbar from "./components/Navbar.jsx"
import Footer from "./components/Footer.jsx"
import Card from "./components/Card.jsx"
function App() {
 

  return (
    <>
    <Navbar/>
    <div className="cards">
      <Card title="Computer Science" description="An amazing feild to study" />
      <Card title="Artificial Intelligence" description="An amazing feild to study"/>
      <Card title="Machine learning" description="An amazing feild to study"/>
      <Card title="Electrical" description="An amazing feild to study"/>
    </div>
    

    <Footer/>
    
    </>
  )
}

export default App
