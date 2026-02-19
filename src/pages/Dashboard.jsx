import { useSelector } from "react-redux"
export default function Dashboard(){
    const username = useSelector((state) => {
        return state.auth.user.username; 
    }); 
    return (
        <div>
            <h2>Dashboard</h2>
            <p>Welcome { username } </p>
        </div>
    )
}