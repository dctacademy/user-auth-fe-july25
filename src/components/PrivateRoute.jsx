import { useNavigate } from "react-router-dom"
import { useEffect } from "react";
export default function PrivateRoute(props){
    const navigate = useNavigate(); 
    useEffect(() => {
        if(!localStorage.getItem('token')) { // without logging in, if the user tries to access protected pages, he is redirected to login page
            return navigate("/login"); 
        } 
    }, [])
    if(!localStorage.getItem('token')){ // loading is called before the navigation, when the user is not logged in
        return <p>loading...</p>
    }
    return props.children;  // if the user is logged in, then the page is displayed
}