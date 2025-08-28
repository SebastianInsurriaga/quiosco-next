import React from 'react'

export default function Heading({children} : {children : React.ReactNode}) {
  return (
    <h1 className="text-2xl mt-10 mb-10">{children}</h1>
  )
}
