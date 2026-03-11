import React from 'react'
import { useTheme } from '../Context/ThemeContext';

const Home = () => {
    const { darkMode } = useTheme();
  return (
    <div className={`p-6 ${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-black'} h-full`}>
      <h2 className='text-2xl'>Welcome to My App</h2>
      <p>This is the home page of my app.</p>
    </div>
  )
}

export default Home
