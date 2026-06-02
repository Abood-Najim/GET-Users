import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'

export default function Users() {
  const getUsers = async () => {
    const response = await axios.get('https://ums12.runasp.net/api/users');
    return response.data;
  }

  const { data, isError, isLoading, error } = useQuery({
    queryKey: ['users'],
    queryFn: getUsers,
    staleTime: 1000 * 60 * 5, 
  });

  if (isLoading) return <h2>loading...</h2>
  if (isError) return <h2>error... {error.message}</h2>

  return (
    <div className="users-list">
      {console.log(data)}
      <table className="table table-bordered bg-white shadow-sm">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Image</th>
          </tr>
        </thead>
        <tbody>
          {data?.users?.map((user) => (
            <tr key={user.id} className="user">
              <td>{user.name}</td>
              <td>
                <img 
                  src={user.imageUrl || 'https://via.placeholder.com/100?text=No+Image'} 
                  width="100" 
                  className="img-thumbnail"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/100?text=No+Image'
                  }}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}