import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useState } from 'react';
import { removeFromPastes } from '../redux/Pasteslice';
import { updateTopPastes } from '../redux/Pasteslice';
import { Link } from 'react-router-dom'; 
const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");

 
  const filtered = pastes.filter(
    (paste) => paste.title.toLowerCase().includes(search.toLowerCase())
  );
  

  function deletepaste(pasteid)
  {
      dispatch(removeFromPastes(pasteid))
  }

  return (
    <div>
      <div>
        <input 
        className=' p-2 rounded-2xl min-w-[600px] mt-5'
          type="text" 
          placeholder=' search the paste'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div  className='flex flex-col gap-5 mt-5 content-center'>
        
        {filtered.length > 0 ? (
          filtered.map((paste) =>(
           <div key={paste?._id} className=' border text-center '>
             <div> 
              {paste.title}
            </div>

              <div>
                {paste.content}
              </div>

              <div className='flex flex-row place-content-evenly'>
                <button>
                 <Link to={`/?pasteid=${paste?._id}`}> 
    edit
  </Link>
                </button>
                 <button>
                  <a href={`/pastes/${paste?._id}`}>view</a>
                  </button>
                  <button onClick={()=>deletepaste(paste?._id)}>delete</button>
                   <button>copy</button>

              </div>
           </div>
          ))
        ) : (
          <p>No matching pastes found.</p>
        )}
      </div>
    </div>
  );
};

export default Paste;