import TodoRowItem from "./TodoRowItem"

function TodoTable(props){
    return(
        <table className="table table-hover">
                    <thead>
              <tr>
                <th scope='col'>#</th>
                <th scope='col'>Desc</th>
                <th scope='col'>Assignment</th>
              </tr>
            </thead>
            <tbody>
                {props.todos.map(todo => (
                    <TodoRowItem
                        key={todo.rowNumber}
                        rowNumber={todo.rowNumber}
                        rowDesc={todo.rowDesc}
                        rowAssign={todo.rowAssign}
                        deleteTodo={props.deleteTodo}
                    />
                ))}
            </tbody>
        </table>
    )
}

export default TodoTable