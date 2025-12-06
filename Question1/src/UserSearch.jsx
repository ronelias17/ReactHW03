import React, { useEffect, useState } from "react";

export default function UserSearch() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await response.json();
        if (data) {
          setUsers(data);
          setLoading(false);
        }
      } catch (error) {
        console.log("Error fetching data: ", error);
      }
    };
    fetchData();
  }, []);

  let usersString = users.filter((user) => {
      if (search === "") return true;
      return user.name.toLowerCase().includes(search.toLowerCase());
    })
    .map((user) => {
      return <li key={user.id}>{user.name}</li>;
    });

  return (
    <div>
      <input type="text" placeholder="Search User"
        value={search} onChange={(e) => { setSearch(e.target.value);}}></input>
      {loading ? ( <h3>Loading Users...</h3> ) : (
        <div>
          <h3>Users List</h3>
          <ul>{usersString}</ul>
        </div>
      )}
    </div>
  );
}
