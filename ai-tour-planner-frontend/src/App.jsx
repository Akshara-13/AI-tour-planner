import {BrowserRouter,Routes,Route} from 'react-router-dom'

import Home from './components/Home'

import Login from './components/LoginForm'

import Plans from './components/Plans'

import ProtectedRoute from './Protectedroute'


function App(){
    return(
      <BrowserRouter>
      <Routes>
         <Route path='/' element={<ProtectedRoute>
          <Home/>
        </ProtectedRoute>} />
         <Route path='/plans' element={<ProtectedRoute>
          <Plans/>
        </ProtectedRoute>} />
        <Route path='/login' element={<Login/>}/>
      </Routes>
      </BrowserRouter>
      
    )
}
export default App