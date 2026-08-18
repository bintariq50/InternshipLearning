import UserCard from "../components/reuseable/UserCard";
import { useState } from "react";
export default function Home() {
    const [age, setAge] = useState(0);
    const [name, setName] = useState("");
    const [user, setUser] = useState({});
    const [users, setUsers] = useState([]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const newUser = { name, age };
        setUser({ ...newUser });
        setUsers([...users, newUser]);
        setName("");
        setAge(0);
    }
    return (
        <>
            {/* {users.map((user) => <UserCard name={user.name} email={user.email} role={user.role} />)} */}
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} />
                <br />
                <input type="number" placeholder="Enter your age" value={age} onChange={(e) => setAge(e.target.value)} />
                <button type="submit">Submit</button>
            </form>
            {users.length > 0 && (
                <>
                    <h3>All Users</h3>
                    {users.map((user) => <UserCard name={user.name} age={user.age} />)}
                </>
            )}

        </>
    )
}