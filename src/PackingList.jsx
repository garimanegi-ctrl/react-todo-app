export default function PackingList({ items , onToggleItem, onDeleteItem}) {
    return (
        <div className="packing-container">
            {items.map((item) => (
                <div className="packing-list" key={item.id}>
                    <input type="checkbox" checked={item.packed} 
                    onChange={()=>onToggleItem(item.id)} />
                    <span className={item.packed?
                        "list completed":"list"}>{item.description}
                        </span>
                    <button  className="cross"onClick={()=>onDeleteItem(item.id)

                    }>❌</button>
                </div>
            ))}
        </div>
    )
}