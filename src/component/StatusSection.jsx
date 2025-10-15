import React from 'react'
import useTodoStore from '../store/useTodoStore'

const StatusSection = () => {
    const { getCount, getActiveCount, getCompletedCount} = useTodoStore();
    const totalCount = getCount();
    const activeCount = getActiveCount();
    const completedCount = getCompletedCount();
    return (
        <div className="flex justify-between mb-[15px]">
            <span className='font-[14px] bg-[#f0f0f0] py-[4px] px-[10px] rounded-xl'>Total: {totalCount}</span>
            <span className='font-[14px] bg-[#f0f0f0] py-[4px] px-[10px] rounded-xl bg-black text-white'>Active: {activeCount}</span>
            <span className='font-[14px] bg-[#f0f0f0] py-[4px] px-[10px] rounded-xl'>Completed: {completedCount}</span>
        </div>
    )
}

export default StatusSection