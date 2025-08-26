import StepperMobileBackground from './assets/bg-sidebar-mobile.svg';


const App = () => {

  return (
    <>
    <main>
      <section>
        {/* -------- Stepper ------- */}
        <div className="h-43 bg-no-repeat bg-cover  position: relative"
         style={{
          backgroundImage: `url(/src/assets/bg-sidebar-mobile.svg)`,
        }}>
          <div className="flex gap-4 justify-center pt-8">
          <div>
            <p className="body-md-bold text-white border border-white h-8 w-8 flex items-center justify-center bg-blue-200 rounded-full">1</p>
            <div className="hidden md:block">
              <p>STEP 1</p>
              <h4>YOUR INFO</h4>
            </div>
          </div>
          <div>
            <p className="body-md-bold text-white border border-white h-8 w-8 flex items-center justify-center  rounded-full">2</p>
            <div className="hidden md:block">
              <p>STEP 2</p>
              <h4>YOUR PLAN</h4>
            </div>
            </div>
            <div>
            <p className="body-md-bold text-white border border-white h-8 w-8 flex items-center justify-center  rounded-full">3</p>
            <div className="hidden md:block">
              <p>STEP 3</p>
              <h4>YOUR ADD-ONS</h4>
            </div>
            </div>
            <div>
            <p className="body-md-bold text-white border border-white h-8 w-8 flex items-center justify-center  rounded-full">4</p>
            <div className="hidden md:block">
              <p>STEP 4</p>
              <h4>SUMMARY</h4>
            </div>
            </div>
            </div>
        </div>
        {/* -------- Content ------- */}
        <div>
          {/* --- Form --- */}
          <div class="bg-white max-w-sm position: absolute top-25 left-4 right-4 pl-6 pr-4 pb-6 rounded-lg">
            <h1 className='mt-8 mb-3 text-blue-950 title-lg '>Personal info</h1>
            <p class="text-gray-500 mb-3">Please provide your name, email adress, and phone number</p>
            <label for="name" className='text-blue-950 body-md-regular'>Name</label>
            <br></br>
            <input id="name" type="name" className=" border border-gray-500 mb-3 p-2 w-75 rounded-sm" placeholder='e.g. Stephen King'></input>
           <br></br>
            <label for="email" className='text-blue-950 body-md-regular'>Email Address</label>
            <input id="email" type="email" className=" border border-gray-500 mb-3 p-2 w-75 rounded-sm" placeholder='e.g. stephenking@lorem.com '></input>
           <br></br>
            <label for="phone" className='text-blue-950 body-md-regular'>Phone Number</label>
            <input id="phone" type="phone" className=" border border-gray-500 mb-3 p-2 w-75 rounded-sm" placeholder='e.g. +1 234 567 890'></input>
          </div>
          {/* --- Footer --- */}
          <div></div>
        </div>
      </section>
    </main>
    </>
  )
}

export default App
