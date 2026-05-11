import { SignUp } from '@clerk/nextjs'
import React from 'react'

const page = () => {
  return (
    <div className='pt-30 pb-20'>
      <SignUp />
    </div>
  )
}

export default page