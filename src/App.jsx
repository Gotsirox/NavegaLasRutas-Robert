import { useState } from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'


import Footer from './components/Footer/Footer'
import Navbar from './components/Navbar/Navbar'
import Sidebar from './components/Sidebar/Sidebar'
import Itemlistcontainer from './components/Itemlistcontainer/Itemlistcontainer'
import Itemdetailcontainer from './components/Itemdetailcontainer/Itemdetailcontainer'


function App() {

  return (
    <>
      <main className='h-screen grid grid-rows-[auto_1fr_auto] '>
        <Navbar />
        <section className='grid grid-cols-[200px_1fr] gap-4 p-4 overflow-hidden'>
          <Sidebar />
          <div className='h-full overflow-y-auto pr-2 '>
            <Routes>
              <Route path="/" element={<Itemlistcontainer text="All Products" />} />
              <Route path="/categories/:categoryId" element={<Itemlistcontainer />} />
              <Route path="/item/:itemId" element={<Itemdetailcontainer />} />
              <Route path="*" element={<h1 className='text-2xl font-bold text-center'>404 - Página no encontrada</h1>} />
            </Routes>
          </div>
        </section>
        <Footer />
      </main>
    </>
  )
}

export default App
