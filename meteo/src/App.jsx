import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import MyNavbar from './components/MyNavbar'
import Meteo from './components/Meteo'
import {useState} from 'react'

function App() {
 const [searchCity,setSearchCity]=useState('');

  return (
    <>
<MyNavbar onSearch={setSearchCity}/>
<Meteo searchCity={searchCity}/>
    </>
  )
}

export default App
