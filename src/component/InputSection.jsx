import React from 'react'
import useTodoStore from '../store/useTodoStore'
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

const InputSection = () => {
    const { addTodo } = useTodoStore();
    const { register, handleSubmit, reset, formState: { errors } } = useForm();

    const onSubmit = (data) => {
        const trimmedValue = data.todo.trim();
        if (trimmedValue === "") return;
        addTodo(trimmedValue);
        toast.success("Todo added successfully");
        reset();
    }
    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-[10px] mt-[20px] mb-[20px]">
            <div className='flex gap-[10px]'>
                <input
                    {...register("todo", {
                        required: "Todo cannot be empty",
                        minLength: { value: 3, message: "Minimum 3 characters" },
                    })}
                    className='flex-1 p-[10px] rounded-md border border-[#ccc]' type="text" placeholder="Add a new todo..." autoComplete="off" />
                <button className='bg-[#444] text-white border-none py-[10px] px-[16px] rounded-md cursor-pointer active:scale-95'>Add</button>
            </div>
            {errors.todo && (
                <span className="text-red-500 text-[12px] mt-[2px]">
                    {errors.todo.message}
                </span>
            )}
        </form>
    )
}

export default InputSection