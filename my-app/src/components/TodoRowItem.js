function TodoRowItem(props){

 
    return (
        
        <tr onClick={() => props.deleteTodo(props.rowNumber)}>
                <th scope="row">{props.rowNumber}</th>
                <td>{props.rowDesc}</td>
                <td>{props.rowAssign}</td>
                  
        </tr>
    )
}
export default TodoRowItem
