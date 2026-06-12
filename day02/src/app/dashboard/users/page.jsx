import AddUser from "@/components/AddUser";
import { userService } from "@/lib/UserService";

export default async function UserPage(){
    const users= await userService.getUsers();

    return (
        <div className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow mt-8">
            <div className="p-6 bg-gray-50 border border-gray-200 rounded-2xl shadow-sm">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Adding new User (using server action in userService)</h2>
        
        
        <AddUser />
      </div>
      <div className="border-b border-gray-100 pb-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Users From Jsonplaceholder...</h1>
        <p className="text-sm text-gray-500 mt-1">Fetching Data From Server Side....</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-500">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Company</th>
              <th className="px-4 py-3">City</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50/80 transition">
                <td className="px-4 py-3 font-medium text-gray-900">{user.name}</td>
                <td className="px-4 py-3 font-mono text-xs">{user.email}</td>
                <td className="px-4 py-3 text-gray-600">{user.company.name}</td>
                <td className="px-4 py-3 text-blue-600">{user.address.city}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>



      </div>
    )
}