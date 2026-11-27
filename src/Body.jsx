import { useState, useEffect } from "react";
import PackingList from './PackingList.jsx'
import Stats from './Stats.jsx'

export default function Body() {

    const [description, setDescription] = useState("");

    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem("todoTasks");
        if (savedTasks) {
            return JSON.parse(savedTasks);
        }
        return [
            { id: 1, description: "Learning java", packed: false },
            { id: 2, description: "Learning C++", packed: false },
            { id: 3, description: "learning React", packed: false }
        ];

    });
    useEffect(() => {
        localStorage.setItem("todoTasks", JSON.stringify(tasks));
    }, [tasks]);

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(task => task.packed).length;
    const percentage = totalTasks === 0 ? 0
        : Math.round((completedTasks / totalTasks) * 100);

    function handleSubmit(e) {
        e.preventDefault();

        if(!description.trim())return;
        const newTask = {
            id: Date.now(),
            description: description,
            packed: false
        };
        setTasks([...tasks, newTask]);
        setDescription("");

    }

    function handleToggleItem(id) {
        setTasks((tasks) =>
            tasks.map((item) =>
                item.id === id
                    ? { ...item, packed: !item.packed }
                    : item
            ));
    }

    function handleDeleteItem(id) {
        setTasks(tasks => tasks.filter(item => item.id !== id));
    }
    return (

        <>
            <form className="add-form" onSubmit={handleSubmit}>
                <h3>Add Your To-Do Here😋</h3>
                <input className="input" type="text" placeholder="Write TO-Do Here" value={description} onChange={(e) => setDescription(e.target.value)} />
                <button className="btn" type="submit" >Add</button>

            </form>
            <PackingList items={tasks}
                onToggleItem={handleToggleItem}
                onDeleteItem={handleDeleteItem} />

            <Stats totalTasks={totalTasks}
                completedTasks={completedTasks}
                percentage={percentage} />
        </>)
}
;