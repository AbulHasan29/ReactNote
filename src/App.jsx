
import './App.css'
import Navbar from './component/navbar/navbar'
import Blogs from './component/Blogs/Blogs'

function App() {
 

  return (
    <>
     <Navbar></Navbar>
     

     <div className="fullcontainer flex">
      <div className="leftcontainer w-[70%] text-center">
          
          <Blogs></Blogs>
      </div>
      <div className="rightcontainer w-[30%] text-center">
           <h1>Reading Time:0</h1>
           <h1>bookMarked Count:0</h1>
      </div>
     </div>

    </>
  )
}

export default App
