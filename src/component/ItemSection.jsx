import React from 'react'
import TodoItem from './TodoItem'
import useTodoStore from '../store/useTodoStore';

const ItemSection = () => {
    const { todos, filter } = useTodoStore();
    const filterTodos = todos.filter(todo => {
        if (filter === 'Active') return !todo.completed;
        if (filter === 'Completed') return todo.completed;
        return true;
    })
    return (
        <div className='flex flex-col gap-[8px] mb-[10px] min-h-[40px]' style={{ maxHeight: 260, overflowY: 'auto', width: '100%' }}>
                  {filterTodos.length === 0 && <p className="text-gray-500 text-center">No todos yet</p>}

            {filterTodos.map(todo => ( 
                <TodoItem key={todo.id} todo={todo}/>))}
        </div>
    )
}

export default ItemSection