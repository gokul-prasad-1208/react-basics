import { useState } from "react";
import ShowList from "./ShowList";

function AddList() {
  const [text, setText] = useState("")
  const [listArr, setlistArr] = useState([]);

  function handleAdd(text) {
    let newArr = listArr
    newArr.push(text)
    setlistArr(newArr)
    setText("")
    console.log(listArr)
    
  }

  return (

    <div className='mt-4 flex gap-5 flex-wrap'>
      <div className='grow-none'>
        <p className='font-medium text-xl'>Manage Activities</p>
        <input className='mt-2 border-2 border-gray-400 focus:outline-none' type='text' placeholder='Next Activity' value={text} onChange={(e) => setText(e.target.value)} />
        <button className='bg-black text-white p-0.5' onClick={() => handleAdd(text)}>Add</button>
      </div>
      <ShowList activityList={listArr} alteredList={setlistArr}/>
    </div>
  )
}
export default AddList