
import './App.css'//to include the path of file like ./ for folder / file name 
import Header from'./components/Header.jsx'
import Registration from './components/Registration.jsx'
import Footer from './components/Footer.jsx'
function App() {
  const y=[2024,2025,2026]
  const c={name:"KIET",location:"Ghaziabad",estdyear:1998};
  return (
    <div>
      <Header title="My first react app"/>
      <Header title="Let's explore"/>
      <Registration/>

<Footer year={y} company={c}/>
</div>
  )
}

 export default App
