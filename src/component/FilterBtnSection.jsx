import React from "react";
import useTodoStore from "../store/useTodoStore";
const FilterBtnSection = () => {
    const { filter, setFilter } = useTodoStore();
    const handleClick = (btn) => {
        setFilter(btn);
    }

    const buttons = ["All", "Active", "Completed"];

    return (
        <div className="flex justify-between mb-[20px]">
            {buttons.map((btn) => (
                <button
                    key={btn}
                    className={`flex-1 mx-[5px] p-[8px] rounded-lg cursor-pointer ${
                        filter === btn ? "bg-black text-white" : "bg-[#f5f5f5]"
                    }`}
                    onClick={() => handleClick(btn)}
                >
                    {btn}
                </button>
            ))}
        </div>
    );
};

export default FilterBtnSection;
