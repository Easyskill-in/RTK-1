import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { add, remove } from './Store/TaskSlice'
const App = () => {
  const [Task, SetTask] = useState("");

  const data = useSelector(state => state.Task)

  const dispatch = useDispatch()

  console.log("State : ", data)
  return (
    <div>
      <input type="text" onChange={(e) => {
        SetTask(e.target.value)
      }} />
      <button onClick={() => {
        dispatch(add({ id: Date.now(), Task }))
      }}>Submit</button>
      {data.map((value, index) => (
        <div key={value.id}>
          <h4 >{value.Task} and Id {value.id}</h4>
          <br />
          <hr />
          <button onClick={() => {
            dispatch(remove(value.id))
          }}>Remove</button>
        </div>

      ))}
    </div>
  )
}

export default App
