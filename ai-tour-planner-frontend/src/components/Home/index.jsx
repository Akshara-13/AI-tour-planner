import {Link} from 'react-router-dom'

import Header from '../Header'

function Home(){
    return(
        <div class="h-[100vh] w-[100vw]">
            <Header/>
            <div class="bg-pink-300 h-[90vh] w-[100vw] flex flex-col items-center justify-center pt-[5vh]">
            <h1 class="text-white text-[130%] font-bold font-serif md:text-[280%] mb-[1vh]">Your AI travel planner </h1>
            <p class="text-white text-[120%] italic font-roboto md:text-[220%] mb-[1vh]">Plan your perfect trip in just a few clicks!</p>
            <p class="text-white text-[120%] text-center italic font-roboto md:text-[180%] mb-[1vh]"> Get your detailed schedule for your chosen travel destination </p>
            <Link to='/plans'>
            <button class="text-[90%] font-bold lg:w-[15vw] md:text-[140%] font-Roboto bg-cyan-500 h-[130%] w-[25vw] text-white text-center lg:text-[120%] rounded-lg">Get Started</button>
            </Link>
            </div>
        </div>
    )
}
export default Home