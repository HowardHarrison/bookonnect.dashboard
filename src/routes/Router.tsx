import { Route, Routes } from "react-router-dom"
import { LogIn } from "../pages/auth/LogIn"
import { LogOut } from "../pages/auth/LogOut"

export const Router = () => {
    return(
        <>
        <Routes>
            <Route path='/log-in' element={<LogIn/>} />
            <Route path='/log-out' element={<LogOut/>} />
        </Routes>
        </>
    )
}