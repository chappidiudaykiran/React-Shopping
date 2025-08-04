import React,{useState} from 'react'
import Header from './components/Header'
import Banner from './components/Banner'
import Collection from './components/Collection'
import Womencollection from './components/Womencollection'
import Footer from './components/Footer'
import {Gents,Ladies} from './data'
const MainPage = () =>{
    const[gentsFashion,setGentsFashion] = useState(Gents)
    const[ladiesFashion,setLadiesFashion] = useState(Ladies)
  return (
    <div>
        <Header/>
        <Banner/>
        <Collection gentsFashion={gentsFashion} />
        <Womencollection ladiesFashion={ladiesFashion} />
        <Footer/>
    </div>
  )
}

export default MainPage