import {Component} from 'react'
import Header from "../Header"
class Plans extends Component{
    state={destination:'',duration:1,budget:'low',interests:[],tripList:[]}
    onChangeDestination=event=>{
            this.setState({destination:event.target.value})
    }
    onChangeDuration=event=>{
        this.setState({duration:event.target.value})
    }
    onChangeBudget=event=>{
        this.setState({budget:event.target.value})
    }
    onChangeIntrest=event=>{
        this.setState(prevState=>({interests:[...prevState.interests,event.target.value]}))
    }
    getList=async()=>{
        const {destination,duration,budget,interests}=this.state
        const url="http://localhost:5000/api/itinerary"
        const tripDetails={destination,duration,budget,interests}
         const options = {
      method:'POST',
      headers:{
        "Content-Type":"application/json"
      },
      body: JSON.stringify(tripDetails),
    }
    console.log('isloading')
        const response=await fetch(url,options)
        const data=await response.json()
        console.log(response,data)
    }
    onSubmitForm=()=>{
        this.getList()
    }
    render(){
        const {destination,duration,interests}=this.state
        return(
        <div class="h-[100vh] w-[100vw] bg-gray-100">
            <Header/>
            <div className='h-[90vh] w-[100vw] flex flex-col items-center justify-center pt-[5vh] overflow-y-auto'>
                <h1 className='font-bold font-serif lg:text-[280%] text-[200%]'>Add Details</h1>
                <form type="submit" onSubmit={this.onSubmitForm} className="rounded-md bg-white p-[2%] w-[80vw] flex flex-col justify-between h-[45vh] md:h-[40vh]  lg:w-[40vw] xl:h-[60vh]">
                 <label className='font-bold text-[130%] md:text-[150%] lg:text-[130%] xl-text-[150%]' htmlFor="destination">Destination</label>   
                <input id="destination" type="text" value={destination} onChange={this.onChangeDestination} placeholder="Destination" className='pl-[1vw] text-[130%] border-black border-[2px] h-[6vh] md:h-[5vh] lg:h-[3vh] xl:h-[7vh]'/>
                <label className='font-bold text-[130%] md:text-[150%] lg:text-[130%] xl-text-[150%] ' htmlFor="duration">Duration</label>
                <input id="duration" type="number" value={duration} onChange={this.onChangeDuration} placeholder="Duration" className='pl-[1vw] text-[130%] border-black border-[2px] h-[6vh] md:h-[5vh] lg:h-[3vh] xl:h-[7vh]'/>
                <label className='font-bold text-[130%] md:text-[150%] lg:text-[130%] xl-text-[150%]' htmlFor="interests">Interests</label>   
                <input id="interests" type="text" value={interests} onChange={this.onChangeIntrest} placeholder='Interests' className='pl-[1vw] text-[130%] border-black border-[2px] h-[6vh] md:h-[5vh] lg:h-[3vh] xl:h-[7vh]'/>
                <label className='font-bold text-[130%] md:text-[150%] lg:text-[130%] xl-text-[150%]' htmlFor="budget">Budget</label>
                <select name="budget" id="budget" onChange={this.onChangeBudget} className='h-[6vh] pl-[1vw] border-black border-[2px] text-[130%] md:h-[5vh] md:text-[150%] lg:h-[3vh] xl:h-[7vh]'>
                <option value="low" selected>Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                </select>
                <button className='mt-[2vh] text-[90%] lg:w-[13vw] lg:text-[150%] md:text-[140%] font-Roboto bg-cyan-500 h-[5vh] w-[20vw] text-white text-center lg:text-[100%] rounded-lg xl:h-[10vh] lg:h-[3vh]'>Generate</button>
                </form>
                
            </div>
        </div>
        )
    }
}
export default Plans
