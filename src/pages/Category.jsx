import { Pencil, Trash } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import axios from 'axios';
import Modals from '../components/Modals';

function Category() {
  const [Categorys, setCategories] = useState([])
  const [open, setopen]=useState(false)
  const getAllCategory=async ()=>{
    try{
       const res=await axios.get(`${import.meta.env.VITE_BASE_API}/api/category/all`,{
        headers:{
          Authorization: localStorage.getItem("token")
        }
      }
    );
    if(res.data.success){
        setCategories(res.data.category)
      }

    }catch(error){
      console.log(error);
      
    }
  };
   useEffect(()=>{
        getAllCategory();
    },[]);
    console.log(Categorys)
 
  
  return (
   <>
    <div className='p-3'>
      <div className='flex justify-between items-center'>
        <div className='font-bold'>All Category</div>
        <div><button className='px-2 py-1 font-bold bg-blue-400' onClick={() => setopen(true)}>+Add New</button></div>
      </div>
      <div className='mt-5'>
        <table width="100%" className='border'>
          <thead>
            <tr className='bg-slate-200'>
              <th className='border-l'>Action </th> 
              <th className='border-l'>Image</th>
              <th className='border-l'>Name</th>
            </tr>
          </thead>
          <tbody>
           {Categorys?.map((c)=>(<tr key={c._id} className='border-b p-2'>
              <td className='flex gap-1 p-2'>
                <span><Pencil className='text-sx bg-blue-100 p-1'/>{""}</span>
                <span><Trash className='text-sx bg-red-100 p-1'/>{""}</span>
              </td>
              <td className='border-l p-2'>
                <img
                src={`${import.meta.env.VITE_BASE_API}/${c.image?.url}`}
                alt='image' className='w-10 h-10 rounded-full'/>
              </td>
              <td className='border-l p-2'>{c.name}</td>
            </tr>))}
          </tbody>
        </table>
      </div>
      <Modals isOpen={open} onClose={()=>setopen(false)}>
         <h1 className='text-2xl font-bold'>Add New Category</h1>
         <div className='mt-3'>
          <input type="file" className='w-full outline-0 border rounded px-4 py-1 mt-2' />
          <label>Enter Category Name</label>
          <input type="text" className='w-full outline-0 border rounded px-4 py-1 mt-2'/>
          <div className='flex justify-end'>
           <button className='py-1 px-3 font-bold text-white bg-blue-400 rounded mt-3'>Save</button>
           </div>
         </div>
      </Modals>
    </div>
    </>
  )
}

export default Category