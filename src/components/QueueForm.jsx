import React, { useState } from 'react'
import {FaUserPlus} from "react-icons/fa"

const QueueForm = ({onAdd}) => {
  const [name, setName] = useState('');
  const [service,setService] = useState('');

  const handleSubmit = (e) => {
  e.preventDefault();

  if (!name.trim() || !service.trim()) {
    return; 
  }
  onAdd({ name, service });
  setName('');
  setService('');
};

  return (
    <div className='queue-form-div'>
        <form action="" className='queue-form' onSubmit={(e)=>handleSubmit(e)}>
          <h2>Add to queue</h2>
          <div className='form-group'>
            <input type="text" placeholder='Customer name' value={name} onChange={(e)=> setName(e.target.value)}/>
          </div>
          <div className='form-group'>
            <select className='form-group' name="" id="" value={service} onChange={(e)=> setService(e.target.value)}>
              <option value="">Select Service</option>
              <option value="consultaion">consultaion</option>
              <option value="support">support</option>
              <option value="payment">payment</option>
            </select>
          </div>
          <button type='submit'> <FaUserPlus/> Add Customer</button>
        </form>
    </div>
  )
}

export default QueueForm