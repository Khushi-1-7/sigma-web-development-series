import { useState } from 'react'

function App() {
  const [form, setForm] = useState({ name: "", phone: "" })

  const handleClick = () => {
    alert("Hey I am clicked")
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  return (
    <>
      <div className="button">
        <button onClick={handleClick}>Click me</button>
      </div>

      <input
        type="text"
        name="name"
        value={form.name}
        onChange={handleChange}
      />

      <input
        type="text"
        name="phone"
        value={form.phone}
        onChange={handleChange}
      />
    </>
  )
}

export default App