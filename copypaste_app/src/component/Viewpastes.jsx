import { useState ,useEffect } from 'react'
import React from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { useDispatch,useSelector } from 'react-redux';
import { addTopPastes } from '../redux/Pasteslice';
import { updateTopPastes } from '../redux/Pasteslice';

const Viewpastes = () => {

  const {id} = useParams()

  const allpaste = useSelector((state) => state.paste.pastes)

  const paste = allpaste.filter((p)=> p._id=== id)[0];
  return (
    <div>
      <div className='flex flex-row gap-7 place-content-between'>
        <input type="text" className='border border-solid rounded-2xl mt-2 w-[50%]  '
          placeholder='enter the paset'
          value={paste.title}
          disabled
          onChange={(e) => setTitle(e.target.value)}
        />

       


      </div>

      <div className=' mt-10'>
        <textarea className='rounded mt -2 min-w-[500px]'
          value={paste.content}
          disabled
          placeholder='enter the content'
          onChange={(e) => setValue(e.target.value)}
          rows={20}
        />
      </div>
    </div>
  )
}

export default Viewpastes