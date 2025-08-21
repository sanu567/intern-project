import { useNavigate } from "react-router-dom"



const Home = () => {
const navigate=useNavigate();
const user = JSON.parse(sessionStorage.getItem('loggedinuser'));

if(!user){
  navigate('/singin')
  return null;
}
  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Account Settings</h2>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <img
              src="https://th.bing.com/th/id/OIP.EAzMf4436BdR-LVn7u_TOAHaJ4?w=136&h=182&c=7&r=0&o=5&dpr=1.3&pid=1.7"
              alt="Profile"
              className="w-20 h-20 rounded-full object-cover"
            />
            <div className="absolute bottom-0 right-0 bg-purple-600 p-1 rounded-full">
              <svg
                className="w-4 h-4 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M4 13V16H7L17 6L14 3L4 13Z" />
              </svg>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold">{user.name}</h3>
            <p className="text-sm text-gray-600">{user.email}</p>
          </div>
        </div>
        <p className="mt-4 text-sm text-gray-700">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat.
        </p>
      </div>
    </div>
  )
}

export default Home
