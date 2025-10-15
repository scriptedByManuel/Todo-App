import React from 'react'
import { create } from 'zustand'

const useTodoStore = create((set, get) => ({
    todos: [],

    // Actions
    addTodo: (text) => {
        const newTodo = {
            id: get().todos.length + 1,
            title: text,
            completed: false
        };
        set({ todos: [...get().todos, newTodo] });

    },
    toggleTodo: (id) => {
        set(state => ({ todos: state.todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo) }))
    },
    deleteTodo: (id) => {
        set(state => ({ todos: state.todos.filter(todo => todo.id !== id) }))
    },
    editTodo: (id, text) => {
        set(state => ({ todos: state.todos.map(todo => todo.id === id ? { ...todo, title: text } : todo) }))
    },

    // Filters
    filter: 'All',
    setFilter: (filter) => {
        set(state => ({ filter }))
    },

    // Derived values
    getCount: () => get().todos.length,
    getActiveCount: () => get().todos.filter(todo => !todo.completed).length,
    getCompletedCount: () => get().todos.filter(todo => todo.completed).length,

}))

export default useTodoStore