import { useEffect, useState } from "react"
import DenseAppBar from "./components/navbar.jsx"
import './App.css'

const App = () => {

  const [Data , setData] = useState([])
  const [Page , setPage] = useState(1)
  const [Limit , setLimit] = useState(25)
  

const  Datahandler = (data) => {
  setData(data)
}
  

const handleNextPage = () => {
  setPage(Page + 1)
}

const handlePreviousPage = () => {
  setPage(Page - 1)
}

const handleLimitChange = (Value) => {
  setLimit(Value)
}



useEffect(() => {
   const fetchapi = async() => {
    
  const Api = await fetch(`https://picsum.photos/v2/list?page=${Page}&limit=${Limit}`)

  const data = await Api.json("")

  Datahandler(data)

 }
 
 fetchapi()

},[Page, Limit])
  
 

  return (
    <div  style={{height: '100vh', width : '100% ', display:'flex' , flexDirection:'column' ,justifyContent:'space-between'}}>
    <DenseAppBar  NextHandler={handleNextPage} PreviousHandler={handlePreviousPage} LimitHandler={handleLimitChange}/>

    

    <div style={{display:'flex' , flexWrap:'wrap' , justifyContent:'center' , gap:'20px' , padding:'20px'}}>

     {Data.map((item , index) => (

        <div className="card" id={`card-${index}`} style={{width: '300px'}}>
        <img src={item.download_url} alt="Avatar" style={{width: '100%'}} />
        <div className="container">
        <h4><b>{item.author}</b></h4> 
        <p>{item.title}</p> 
        </div>
      </div>
      ))}

    </div>
    </div>


  )
}


export default App 
