import axios from 'axios';
import React, { useState } from 'react'
import Modal from '../components/Modals';
import { Pencil, Trash } from 'lucide-react';
import { useEffect } from 'react';

const Product = () => {
  const [products, setProducts] = useState([])
  const [open, setOpen] = useState(false)
  const getAllProduct = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_BASE_API}/api/product/all`, {
        headers: { Authorization: localStorage.getItem("token") }
      }); 
      console.log(res);
      
      if ((res.data.success)) {
        setProducts(res.data.products)
      } 
      
      
      
    } catch (error) {
      console.log(error)
    }
  } 
  useEffect(() => {
    getAllProduct();
  }, [])

  const handleSubmit = async () => {

    try {
      const res = await axios.post(`${import.meta.env.VITE_BASE_API}/api/user/signup`, formData)
      if (res.data.success) {
        setUsers([...users, res.data.user])
        setOpen(false)
        setFormData({ name: "", email: "", mobile: "" })
      }
    } catch (error) {
      console.log(error);
    }
  };
  const handleEdit = (user) => {
    setEditUser(user)
    setFormData({ name: user.name, email: user.email, mobile: user.mobile })
    setOpen(true)
  }
  const handleUpdate = async () => {
    try {
      const res = await axios.put(`${import.meta.env.VITE_BASE_API}/api/user/update/${editUser._id}`, formData)
      if (res.data.success) {
        const updatedUsers = users.map((user) => user._id === editUser._id ? res.data.user : user)
        setUsers(updatedUsers)
        setEditUser(null)
        setFormData({ name: "", email: "", mobile: "" })
        setOpen(false)
      }
    } catch (error) {
      console.log(error);
    }
  }
  const handleDelete = async (id) => {
     const confirmDelete = window.confirm("Are you sure?");
       if (!confirmDelete) 
       return;
    try {
      const res = await axios.delete(`${import.meta.env.VITE_BASE_API}/api/user/delete/${id}`)
      if (res.data.success) {
        const filteredUsers = users.filter((user) => user._id !== id)
        setUsers(filteredUsers)
      }
    } catch (error) {
      console.log(error);
    }
  }
  
  return (
    <div>
      <div className='flex justify-between items-center'>
        <div className='font-bold'>All Products</div>
        <div className='px-2 py-1 ' ><button onClick={() => setOpen(true)}>+Add New</button></div>
      </div>
      <div>
        <table width="100%" className='border'>
          <thead>
            <tr className='border-b-2 border-gray-300'>
              <th className='border-l'>Action</th>
              <th className='border-l'>Image</th>
              <th className='border-l'>Name</th>
              <th className='border-l'>Price</th>
              <th className='border-l'>Description</th>
              <th className='border-l'>MRP</th>
              <th className='border-l'>Stock</th>
              <th className='border-l'>Category</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product._id} className="border-b">
                <td className='flex gap-1 p-4'>
                  <span className='text-sx bg-blue-50 p-1'><Pencil /></span>
                  <span className='text-sx bg-blue-50 p-1'><Trash /></span>
                </td>
                <td className='border-l p-2'>{product.image?.url ? <img src={`${import.meta.env.VITE_BASE_API}${product.image?.url}`} alt="" /> : 'No Image'}</td>
                <td className='border-l p-2'>{product.name}</td>
                <td className='border-l p-2'>${product.price.toFixed(2)}</td>
                <td className='border-l p-2'>{product.description}</td>
                <td className='border-l p-2'>{product.mrp.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
      <Modal isOpen={open} onClose={() => setOpen(false)}>
        <h1 className='text-2xl font-bold '>Add New Product</h1>
        <div className='mt-3 '></div>
        <input type="file" className='w-full outline-0 border rounded  px-4 py-1 mt-2 ' />
        <label>Enter product name</label>
        <input type="text" className='w-full outline-0 border rounded  px-4 py-1 mt-2 ' />
        <div className='flex justify-end'>
          <button className='px-3 font-bold text-white bg-blue-400 rounded mt-3 '>Save</button>
        </div>

      </Modal>
    </div>
  )
  
}

export default Product