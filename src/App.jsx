import Header from "./components/Header"
import Card from "./components/Card"
import TaskContainer from "./components/TaskContainer"
function App() {
  const today = new Date()

  const Fulldate = today.toLocaleDateString("en-IN",
    {
      weekday: "long",
     
    }
  )
  const monthDay = today.toLocaleDateString("en-IN",
    {
      month: "long", year: "numeric",
      day:"numeric",

    }
    )
  return (
    <div className="bg-pink-300 p-16">
      <div className="bg-blue-100 p-10 border rounded-md" >
        <Header />
        <div className="flex  gap-7 my-5 flex-wrap">
          <Card bgcolor={"#8272DA"} title={"Today"} subtitle={Fulldate} />
          <Card bgcolor={"#FD6663"} title={"Month & Date"} subtitle={monthDay} />
        </div>
        <TaskContainer />
      </div>

    </div>


  )
}

export default App
