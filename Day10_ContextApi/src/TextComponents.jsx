import React from 'react'
import { useState } from 'react'
import Comp2 from './components/Comp2'
import Comp3 from './components/Comp3'
import Comp4 from './components/Comp4'
import NextedComponent from './components/NextedComponent'

const TextComponents = () => {
    
  return (
    <div>
      <h1>All Components</h1>
      <Comp2 >
        <NextedComponent/>
      </Comp2>
      

    </div>
  )
}

export default TextComponents
