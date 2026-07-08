import React, { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react';
const App = () => {
  const [data, setdata] = useState([]);
  const [index, setindex] = useState(1);
  const databtn = async () => {
    console.log("data a gaya")
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=15`)
    console.log(response.data)
    setdata(response.data)
  }
  let getData = <div className="col-span-full flex flex-col items-center justify-center py-32 gap-4">
    <div className="w-10 h-10 border-4 border-gray-200 border-t-black rounded-full animate-spin"></div>
    <p className="text-gray-400 text-sm tracking-widest uppercase">Loading</p>
  </div>
  if (data.length > 0) {
    getData = data.map(function (elem, idx) {
      return <div key={idx} className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl ring-1 ring-gray-200 hover:ring-gray-300 transition-all duration-500">
        <div className="overflow-hidden aspect-4/5">
          <a href={elem.url} target="_blank" rel="noreferrer">
            <img src={elem.download_url} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
          </a>
        </div>
        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 via-black/30 to-transparent px-4 pt-10 pb-4 translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
          <h1 className="text-white text-sm font-semibold tracking-wide truncate">{elem.author}</h1>
        </div>
      </div>
    })
  }
  useEffect(function(){
   databtn()
  
  },[index])
  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 to-white">
     <header className="sticky top-0 z-10 bg-black/95 backdrop-blur border-b border-gray-800 py-8 px-6">
       <h1 className="text-3xl md:text-4xl font-extrabold text-white text-center tracking-tight">
         The <span className="text-gray-400">Gallery</span>
       </h1>
       <p className="text-center text-gray-500 text-xs md:text-sm mt-2 tracking-widest uppercase">Curated Photography</p>
     </header>
     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
       <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
         {getData}
       </div>
     </div>
     <div className="flex items-center justify-center gap-8 py-10 border-t border-gray-100">
      <button className="px-6 py-2.5 rounded-full border-2 border-black text-black font-semibold text-sm tracking-wide hover:bg-black hover:text-white active:scale-95 transition-all duration-300 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-black disabled:cursor-not-allowed" onClick={()=>{
           if(index>1){
            
           setindex(index-1)
           setdata([])
           }
      }} >← Prev</button>
      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-black text-white font-bold text-sm">{index}</div>
      <button className="px-6 py-2.5 rounded-full bg-black text-white font-semibold text-sm tracking-wide hover:bg-gray-800 active:scale-95 transition-all duration-300"
      onClick={()=>{
        setdata([])
        setindex(index+1)
      }} >Next →</button>
     </div>
     
    </div>
  )
}

export default App