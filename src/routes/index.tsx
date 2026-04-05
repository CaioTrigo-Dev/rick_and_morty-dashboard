import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "../pages/Home";
import Character from "../pages/Character";

export default function AppRouter(){
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />}/>

                <Route path="/character/:id" element={<Character />} />
            </Routes>
        </BrowserRouter>
    )
}
