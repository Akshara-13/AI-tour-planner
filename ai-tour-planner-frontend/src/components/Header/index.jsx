import {Link,useNavigate} from 'react-router-dom'

import Cookies from 'js-cookie';

function Header(){
     const navigate = useNavigate();

  const onClickLogout = () => {
    Cookies.remove('jwt_token');
    navigate('/login', { replace: true });
  };
    return(
        <nav class="bg-black pl-[10px] h-[10vh] items-center flex justify-between pr-[10px]">
            <Link to='/'>
             <h1 class="text-white text-[120%] lg:text-[150%] md:text-[190%] font-serif font-medium">AI Tour Planner</h1>
            </Link>
                <button onClick={onClickLogout} class=" text-[90%] lg:w-[10vw] md:text-[140%] font-Roboto bg-cyan-500 h-[50%] w-[20vw] text-white text-center lg:text-[120%] rounded-lg">Logout</button>
        </nav>
    )
}
export default Header