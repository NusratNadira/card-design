import React from 'react'
import Link from "next/link"
const page = () => {
  return (
    <div>
        <h1>Page title</h1>
        <Link href={'/list/about'}></Link>
    </div>
  )
}

export default page