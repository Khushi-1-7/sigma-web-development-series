import './App.css'
import { useForm } from "react-hook-form"



function App() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm();

  const delay = (d) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve()
      }, d * 1000);
    })
  }
  const onSubmit = async (data) => {
    await delay(4)

    let r = await fetch("http://localhost:3000/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    })
    let res = await r.text()
    console.log(data, res)
    /* if (data.username !== "shubham") {
      setError("myform", { message: "Your form is not in good order because username is invalid" })
    }
    if (data.username === "rohan") {
      setError("blocked", { message: "sorry this user is blocked" })
    } */
  }


  return (
    <>
      {isSubmitting && <div>Loading...</div>}
      <div className="container">
        <form action="" onSubmit={handleSubmit(onSubmit)}>
          <input {...register("username", { required: { value: true, message: "This field is required" }, minLength: { value: 3, message: "min length is 3" }, maxLength: { value: 12, message: "max length is 12" } })} placeholder='username' type="text" />
          {errors.username && <div className='red'>{errors.username.message}</div>}
          <br />
          <input {...register("password", { required: { value: true, message: "This field is required" }, minLength: { value: 7, message: "min length of password is 7" } })} placeholder='password' type="password" />
          {errors.password && <div className='red'>{errors.password.message}</div>}<br />

          <input disabled={isSubmitting} type="Submit" value="submit" />
          {/* {errors.myform && <div className='red'>{errors.myform.message}</div>}
          {errors.blocked && <div className='red'>{errors.blocked.message}</div>} */}

        </form>
      </div>

    </>
  )
}

export default App
