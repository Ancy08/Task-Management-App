import TaskForm from "./TaskForm"
import TaskList from "./TaskList"
import { useState } from "react"
function TaskContainer() {
    const [taskArr, setTaskArr] = useState([])


    // edit functionality
    const [editId, setEditId] = useState(null)
    function handleEdit(id) {
        setEditId(id)
    }

    return (
        <div className="flex gap-6 flex-wrap">
            <TaskForm editId={editId} setEditId={setEditId} taskArr={taskArr} setTaskArr={setTaskArr} />
            <TaskList taskArr={taskArr} setTaskArr={setTaskArr} handleEdit={handleEdit} />

        </div>
    )
}
export default TaskContainer