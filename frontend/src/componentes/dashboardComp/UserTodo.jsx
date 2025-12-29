import React from 'react'

const UserTodo = () => {
  return (
    <div className='usertodo-wrapper text-black  pt-[100px]'>
      <div className='usertodo-container'>
        <div className='user-container'>
            <div className='img-container'></div>
            <div>username</div>
            <div>numbers of todo</div>
        </div>
        <table className='table'>
            <thead>
                <tr>
                    <th>Day</th>
                    <th>Activity</th>
                    <th>Language</th>
                    <th>Routine</th>
                    <th>Options</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>02-20-2025</td>
                    <td>java | css</td>
                    <td>hi</td>
                    <td>hi</td>
                    <td className='flex'>
                      <div className='bg-blue-600 rounded  px-4 py-2 cursor-pointer  transform transition-transform duration-300 ease-in-out hover:scale-[1.1]'>Edit</div>
                      <div className='bg-red-400 rounded px-4 py-2 ml-4 cursor-pointer transform transition-transform duration-300 ease-in-out hover:scale-[1.1]'>Delete</div>
                    </td>
                </tr>
                                <tr>
                    <td>02-20-2025</td>
                    <td>java | css</td>
                    <td>hi</td>
                    <td>hi</td>
                </tr>
            </tbody>
        </table>
      </div>
    </div>
  )
}

export default UserTodo
