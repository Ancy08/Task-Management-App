import { useEffect, useState } from "react"

function TaskForm(props) {
    const taskArr = props.taskArr
    const setTaskArr = props.setTaskArr
    const editId = props.editId
    const setEditId = props.setEditId

    const [newtask, setNewtask] = useState("")
    function handleChange(event) {
        setNewtask(event.target.value)
    }
    // enabling selected task to be in input 
    useEffect(() => {
        if (editId !== null) {
            const found = taskArr.find(task => task.id === editId)
            setNewtask(found.task)
        }
    }, [editId, taskArr])
    function handleSubmit() {
        if (editId === null) {
            setTaskArr([...taskArr, { id: taskArr.length + 1, task: newtask }])
        }

        // Updating task
        else {
            const updateArr = taskArr.map(item =>
                item.id === editId ? { ...item, task: newtask } : item
            )
            setTaskArr(updateArr)
            setEditId(null)
        }
        setNewtask("")
    }


    return (
        <div className="flex flex-col gap-3">
            <h1 className="text-2xl font-semibold">Manage Task</h1>
            <div className=" mt-5 space-x-5">
                <input value={newtask} onChange={handleChange} className=" border rounded-md p-2 font-bold bg-gray-900 opacity-80 text-white" type="text" placeholder="Enter Your Task"></input>
                <button onClick={handleSubmit} className="border rounded-md p-2 font-bold bg-blue-700  text-white">{editId === null ? "Add" : "Update"}</button>
            </div>
        </div>
    )
}
export default TaskForm