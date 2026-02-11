import { useState } from 'react'

import './App.css'
import BhartName from './assets/components/BhartName'
import ParaLine from './assets/components/ParaLine'
 import Time from './assets/components/Time'
import CounterReducer from './assets/components/CounterReducer'
import CoinCollector from './assets/components/CoinCollector'



function App() {


  return (
    <>

     <BhartName/>
     <ParaLine/>
     <Time/> 
     < CounterReducer/>
     <CoinCollector/>



    </>
  )
}

export default App
