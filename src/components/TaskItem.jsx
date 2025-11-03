function TaskItem(props) {

    const taskArr = props.taskArr
    const setTaskArr = props.setTaskArr

// Delete Functinality
    function handleDelete(clickedid) {
        const tempArr = taskArr.filter(function (item) {
            if (item.id === clickedid) {
                return false
            }
            else {
                return true
            }
        })
        setTaskArr(tempArr)
    }

    return (
        <div className="flex justify-between">
            <p> {props.index + 1}. {props.task}</p>
            <div className="space-x-5">
                <button className="bg-green-600 py-2 px-4 font-bold border rounded-md text-white" onClick={() => props.handleEdit(props.id)} >Edit</button>
                <button className="bg-red-600 py-2 px-4 font-bold border rounded-md text-white" onClick={() => handleDelete(props.id)}>Delete</button>
            </div>

        </div>
    )
}
export default TaskItem