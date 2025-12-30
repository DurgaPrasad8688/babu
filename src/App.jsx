import React from "react"
import "./index.css"
import Kfcfile from "./Kfcfile"
import Cards from "./components/Cards"
// import { offerData } from "./components/Cards"
import { offerData } from "./components/Cardsdetails"

class App extends React.Component{
  render(){
    return <>
    <Kfcfile/>
    <div className="row">
      {offerData.map((data)=>{
      return <>
       <Cards src={data.bannerImage} title={data.badgeText} pp={data.title} link={data.detailsLink} offer={data.ctaText}></Cards>
      </>
    })}
    </div>
    </>
  }
}

export default App
