import { useState, useEffect } from "react"
import axios from "axios"
import Person from "./components/Person"

const App = () => {

  const [persons, setPersons] = useState([])

  useEffect(() => {

    console.log("Fetching notes from server")

    axios
      .get("http://localhost:3001/persons")
      .then(response => {

        console.log("Data received")

        setPersons(response.data)

      })

  }, [])

  return (
    <div>

      <h1>Persons</h1>

      <ul>
        {persons.map(person => (
          <Person key={person.id} person={person} />
        ))}
      </ul>

    </div>
  )

}

export default App