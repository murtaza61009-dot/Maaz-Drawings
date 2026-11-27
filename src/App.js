import './App.css';

function App() {
  return (
    <div className="App bg-[#FFF8ED]">
      <div className="landing min-h-screen">
        <div className="nav bg-white w-full flex px-12 py-2 items-center">
          <div className="left w-[50%]">
            <img src="web-logo.png" className='w-[20%]' alt="" />
          </div>
          <div className="right w-[50%] flex justify-end">
            <ul className='flex gap-12'>
              <li><a href="#" className='hover:text-amber-800'>Home</a></li>
              <li><a href="#" className='hover:text-amber-800'>Gallery</a></li>
              <li><a href="#" className='hover:text-amber-800'>Profile</a></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
