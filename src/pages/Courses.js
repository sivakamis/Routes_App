import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Courses = () => {
  return (
    <div>
      <h1>Youre In Courses Page</h1>
      <div>
        <h2>Nested Pages</h2>
        <Link style={{padding:"8px"}} to="/courses/search">Search</Link>
        <Link style={{padding:"8px"}} to="/courses/list">List</Link>
      </div>
      <Outlet/>
    </div>
  )
}

export default Courses
