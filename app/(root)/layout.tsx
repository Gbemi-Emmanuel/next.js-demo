import React from 'react'

const Layout = ({ children }: {children: React.ReactNode}) => {
  return (
    <div>
        <h1 className='w-full mt-0 border-transparent bg-grey-300'>Page navbar</h1>
        {children}
    </div>
  )
}

export default Layout