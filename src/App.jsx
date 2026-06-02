import React from 'react'
import Users from './components/Users'

export default function App() {
  return (
    <section className="table pb-5 pt-5">
      <div className="container">
        <h2 className="mb-4">Users List</h2>
        <Users />
      </div>
    </section>
  )
}