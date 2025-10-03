import { useState ,useEffect } from 'react'
import React from 'react'
import { useSearchParams } from 'react-router-dom'
import { useDispatch,useSelector } from 'react-redux';
import { addTopPastes } from '../redux/Pasteslice';
import { updateTopPastes } from '../redux/Pasteslice';

const Home = () => {

   const allpaste = useSelector((state) => state.paste.pastes);

  const [title, setTitle] = useState("")
  const [value, setValue] = useState("")
  const [parames, setParames] = useSearchParams()
  const pasteid = parames.get("pasteid")

  const dispatch = useDispatch()


useEffect(() => {
  if (pasteid) {
    const paste = allpaste.find((p) => p._id === pasteid);
    
    if (paste) {
      setTitle(paste.title);
      setValue(paste.content);
    }
  } else {
    setTitle('');
    setValue('');
  }
  // This tells React to re-run the effect if pasteid OR allpaste changes.
}, [pasteid, allpaste]);




  function createpaste()
  {
          const paste= {
            title : title,
            content : value,
            _id : pasteid ||
            Date.now().toString(36),
            createdAt:new Date().toISOString(),

          }


          if(pasteid)
          {
              dispatch(updateTopPastes(paste))

          }
          else{
                dispatch(addTopPastes(paste))
                console.log("add")
          }

          setParames({})
          setTitle('')
          setValue('')

         
  }
  return (
    <div>
      <div className='flex flex-row gap-7 place-content-between'>
        <input type="text" className='border border-solid rounded-2xl mt-2 w-[50%]  '
          placeholder='enter the paset'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button onClick={createpaste}>
          {
            pasteid ? "update my paste" : " create paste"
          }
        </button>


      </div>

      <div className=' mt-10'>
        <textarea className='rounded mt -2 min-w-[500px]'
          value={value}
          placeholder='enter the content'
          onChange={(e) => setValue(e.target.value)}
          rows={20}
        />
      </div>
    </div>
  )
}

export default Home