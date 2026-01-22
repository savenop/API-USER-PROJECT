import React, { useEffect, useState } from 'react'
import axios from 'axios'



const App = () => {

  const [card, setcard] = useState([])
  const [num, setnum] = useState('')
  const [gender, setgender] = useState('')
  const [isfollow, setisfollow] = useState('false')
  

  async function getData () {
    let res = await axios.get(`https://randomuser.me/api/?results=${num}&gender=${gender}`)

    setcard(res.data.results)
  }

  function renderuser (e, idx) {
    return (
      <div id='done' key={idx} className='h-70 min-w-70 border-1 rounded-3xl border-[#1e1e1e] relative'>
        <img src={e.picture.large} className='h-20 w-auto rounded-3xl m-3' />
        <h2 className='flex items-center gap-2 mt-3 ml-3'>{e.name.title} {e.name.first} {e.name.last} <img className='h-5' src="checklist.png" alt="" /></h2>
        <h2 className='text-[11px] ml-3 text-[#7f7f7f]'>@{e.login.username}</h2>
        <div className='flex items-center gap-1 mt-3 w-fit ml-3 p-1 pr-3 rounded-2xl border-1 border-[#373737] bg-[#161616]/50'>
          <svg className=' ' xmlns="http://www.w3.org/2000/svg" height="18px" viewBox="0 -960 960 960" width="18px" fill="#e3e3e3"><path d="M480-480q33 0 56.5-23.5T560-560q0-33-23.5-56.5T480-640q-33 0-56.5 23.5T400-560q0 33 23.5 56.5T480-480Zm0 294q122-112 181-203.5T720-552q0-109-69.5-178.5T480-800q-101 0-170.5 69.5T240-552q0 71 59 162.5T480-186Zm0 106Q319-217 239.5-334.5T160-552q0-150 96.5-239T480-880q127 0 223.5 89T800-552q0 100-79.5 217.5T480-80Zm0-480Z"/></svg>
          <h4 className='text-[10px]'>{e.location.city},{e.location.country}</h4>
        </div>

        <button onClick={()=>{setisfollow(!isfollow)}} id='done' className='ml-3 absolute bottom-5 flex  w-63 justify-center text-[#606060af] items-center gap-1 px-4 pr-3 py-1 rounded-3xl font-medium bg-[#111111e8] active:translate-y-[1px]'> {isfollow? "Follow":"Following"}
        {isfollow?(<svg xmlns="http://www.w3.org/2000/svg" height="18px" viewBox="0 -960 960 960" width="24px" fill="#606060af"><path d="M720-400v-120H600v-80h120v-120h80v120h120v80H800v120h-80Zm-360-80q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47ZM40-160v-112q0-34 17.5-62.5T104-378q62-31 126-46.5T360-440q66 0 130 15.5T616-378q29 15 46.5 43.5T680-272v112H40Zm80-80h480v-32q0-11-5.5-20T580-306q-54-27-109-40.5T360-360q-56 0-111 13.5T140-306q-9 5-14.5 14t-5.5 20v32Zm240-320q33 0 56.5-23.5T440-640q0-33-23.5-56.5T360-720q-33 0-56.5 23.5T280-640q0 33 23.5 56.5T360-560Zm0-80Zm0 400Z"/></svg>)
        :(<svg xmlns="http://www.w3.org/2000/svg" height="18px" viewBox="0 -960 960 960" width="24px" fill="#606060af"><path d="M180-475q-42 0-71-29t-29-71q0-42 29-71t71-29q42 0 71 29t29 71q0 42-29 71t-71 29Zm180-160q-42 0-71-29t-29-71q0-42 29-71t71-29q42 0 71 29t29 71q0 42-29 71t-71 29Zm240 0q-42 0-71-29t-29-71q0-42 29-71t71-29q42 0 71 29t29 71q0 42-29 71t-71 29Zm180 160q-42 0-71-29t-29-71q0-42 29-71t71-29q42 0 71 29t29 71q0 42-29 71t-71 29ZM266-75q-45 0-75.5-34.5T160-191q0-52 35.5-91t70.5-77q29-31 50-67.5t50-68.5q22-26 51-43t63-17q34 0 63 16t51 42q28 32 49.5 69t50.5 69q35 38 70.5 77t35.5 91q0 47-30.5 81.5T694-75q-54 0-107-9t-107-9q-54 0-107 9t-107 9Z"/></svg>)}        
        </button>
      </div>
    )
  }

  //name, phone, email, login.gender, login.username, dob.age, login.password, location.country .city

  // useEffect(function(){
  //   getData()
  // }, [])



  return (
    <div className=" min-h-screen h-auto w-auto bg-black text-white font-sans font-semibold flex gap-5 flex-wrap pl-3 pt-40 py-10">
      <div className='absolute top-10 ml-3 flex gap-5 items-center'>
        <input type="text" value={num} onChange={(e)=> setnum(Number(e.target.value))} placeholder='Number of Friend' className='text-[#676767] pl-5 px-4 py-2 focus:outline-[#313131] border-2 border-[#1e1e1e] rounded-4xl'/>
        {/* <input type="text" placeholder='Country' className='px-4 py-2 pl-5 focus:outline-[#313131] border-2 border-[#1e1e1e] rounded-4xl'/> */}
        <select value={gender} onChange={(e) => setgender(e.target.value)} className='flex justify-center items-center appearance-none text-[#4c4c4c] border-2 border-[#1e1e1e] focus:outline-1 outline-[#1e1e1e] rounded-3xl px-2 py-2' >
        <option value="">Both</option>
        <option value="female">Female</option>
        <option value="male">Male</option>
        </select>
        <div>
          <button onClick={getData} id='done' className='absolute top-15 left-0 flex items-center justify-center text-[#606060af] items-center px-7 py-2 rounded-3xl font-medium bg-[#111111e8] active:translate-y-[1px]'>Search</button>
        </div>
      </div>
      {card.map(renderuser)}

    </div>



  )
}

export default App