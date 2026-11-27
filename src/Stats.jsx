 export default function Stats({totalTasks,completedTasks,percentage}){
    return<footer>
        <em>💼You have {totalTasks} items in your list, and you already done {completedTasks} tasks ({percentage}%)</em>
    </footer>
}