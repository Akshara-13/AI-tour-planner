import {Component} from 'react'
import Cookies from 'js-cookie'
import {useNavigate,Navigate} from 'react-router-dom'

const withRouter = (Component) => {
  return (props) => {
    const navigate = useNavigate();
    return <Component {...props} navigate={navigate} />;
  };
};

class LoginForm extends Component {
  state = {
    username: '',
    password: '',
    showSubmitError: false,
    errorMsg: '',
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onSubmitSuccess = jwtToken => {
    Cookies.set('jwt_token', jwtToken, {
      expires: 30,
    })
    const {navigate}=this.props
    navigate('/',{replace:true});
  }

  onSubmitFailure = errorMsg => {
    this.setState({showSubmitError: true, errorMsg})
  }

  submitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const url = 'http://localhost:5000/login'
    const options = {
      method:'POST',
      headers:{
        "Content-Type":"application/json"
      },
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    console.log(data)
    if (response.ok === true) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  renderPasswordField = () => {
    const {password} = this.state

    return (
      <div className='flex flex-col h-[100%] m-0'>
        <label className="font-bold text-[130%] md:text-[150%] lg:text-[120%] xl-text-[150%]" htmlFor="password">
          PASSWORD
        </label>
        <input
          type="password"
          id="password"
          className="pl-[1vw] text-[130%] md:text-[180%] lg:text-[120%] border-black border-[2px] md:h-[4vh] lg:h-auto"
          value={password}
          onChange={this.onChangePassword}
          placeholder="Password"
        />
      </div>
    )
  }

  renderUsernameField = () => {
    const {username} = this.state

    return (
      <div className='flex flex-col h-[100%]'>
        <label className="font-bold text-[130%] md:text-[150%] lg:text-[120%] xl-text-[150%]" htmlFor="username">
          USERNAME
        </label>
        <input
          type="text"
          id="username"
          className="pl-[1vw] text-[130%] md:text-[180%] lg:text-[120%] border-black border-[2px] md:h-[4vh] lg:h-auto"
          value={username}
          onChange={this.onChangeUsername}
          placeholder="Username"
        />
      </div>
    )
  }

  render() {
    const {showSubmitError, errorMsg} = this.state
    const jwtToken = Cookies.get('jwt_token')

    if (jwtToken !== undefined) {
      return <Navigate to="/" />
    }

    return (
      <div className='h-[100vh] w-[100vw] bg-[url("https://res.cloudinary.com/dfoczg2fo/image/upload/v1782136670/FreeVector-Travel-Background_vasq9j.jpg")] bg-cover flex items-center justify-center'>
       
        <form className="rounded-md bg-white p-[2%]  flex flex-col justify-between h-[28vh] w-[80vw] md:w-[60vw] md:h-[25vh] lg:w-[40vw] lg:h-auto xl:h-[38%]" onSubmit={this.submitForm}>
          
          <div className="">{this.renderUsernameField()}</div>
          <div className="">{this.renderPasswordField()}</div>
          <button type="submit" className="mt-[1vh] text-[90%] lg:w-[13vw] lg:text-[150%] md:text-[140%] font-Roboto bg-cyan-500 h-[5vh] w-[20vw] text-white text-center lg:text-[100%] rounded-lg xl:h-[7vh] lg:h-auto">
            Login
          </button>
          {showSubmitError && <p className="color-red">*{errorMsg}</p>}
        </form>
      </div>
    )
  }
}

export default withRouter(LoginForm)
