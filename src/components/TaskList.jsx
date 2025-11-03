import { useState } from "react"
import TaskItem from "./TaskItem"

function TaskList(props) {
   const taskArr = props.taskArr
   const setTaskArr = props.setTaskArr

//    pagination 
const[currentPage, setCurrentPage] = useState(1)
const taskPerPage = 10

const startIndex = (currentPage-1) *taskPerPage
const endIndex = startIndex + taskPerPage
const currentTask = taskArr.slice(startIndex,endIndex)

const totalPages = Math.ceil(taskArr.length/taskPerPage) 
    return (
        <div className="bg-[#BDB4EA] border rounded-md p-5 flex-grow">
            <div>
                <h1 className="text-2xl font-semibold">Added Task</h1>
                
                {taskArr.length === 0?<p>You haven't added anything yet</p>:""}
                <div className=" mt-2">
                    {
                        currentTask.map(function (item,index) {
                          return <TaskItem key={item.id} id={item.id} taskArr={taskArr} setTaskArr={setTaskArr} index={index+startIndex} handleEdit={props.handleEdit} task={item.task}/>
                        })
                    }
                </div>

            </div>
            <div className="mt-2 space-x-4">
                <button className="border rounded-md p-2 font-bold bg-gray-700  text-white" disabled={currentPage === 1} onClick={() =>setCurrentPage(currentPage - 1)}>Prev</button>
                <button className="border rounded-md p-2 font-bold bg-gray-700  text-white" disabled = {currentPage === totalPages} onClick={() =>setCurrentPage(currentPage+1)}>Next</button>
            </div>

        </div>
    )
}
export default TaskList