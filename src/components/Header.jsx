import { NavLink, useNavigate } from 'react-router-dom'

function Header() {
  const nav=useNavigate()
  return (
    <div className='bg-green-500 h-18 rounded-4xl ml-2.5 mr-2.5 mt-0  p-3 pr-32 pb-0.5 flex justify-end  gap-5'>
      <NavLink to='/' className={'text-white text-2xl'} >Home</NavLink>
      <NavLink to='/about'  className={'text-white text-2xl' } >About</NavLink>
      <NavLink to='/contact' className={'text-white text-2xl'} >Contact</NavLink>
    </div>
  )
}

export default Header
