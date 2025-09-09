import React from "react";
import Select, { components } from "react-select";
import { ChevronsUpDown } from "lucide-react";

// Custom Dropdown Indicator
const DropdownIndicator = (props) => {
    return (
        <components.DropdownIndicator {...props}>
            <ChevronsUpDown className="text-yellow-700" size={20} />
        </components.DropdownIndicator>
    );
};

// Custom Control with Tailwind styling
const CustomControl = ({ children, innerRef, innerProps }) => {
    return (
        <div
            ref={innerRef}
            {...innerProps}
            className="flex items-center bg-white px-4 py-2 rounded-xl shadow-sm hover:bg-yellow-500 transition w-full justify-between cursor-pointer"
        >
            {children}
        </div>
    );
};

// Custom styles
const customStyles = {
    control: () => ({}), // handled via component
    dropdownIndicator: () => ({}),
    indicatorSeparator: () => ({ display: "none" }),
    menu: (base) => ({
        ...base,
        borderRadius: "0.5rem",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        overflow: "hidden",
        zIndex: 20,
    }),
    option: (base, { isFocused }) => ({
        ...base,
        backgroundColor: isFocused ? "#eab308" : "white",
        color: "black",
        padding: "0.5rem 1rem",
        cursor: "pointer",
    }),
};

const Select2 = ({ 
    className, 
    options = [],
    placeholder = "Select an option",
}) => {
    
    return (
        <Select
            className={`${className} oswald-text`}
            options={options}
            isSearchable={false}
            placeholder={placeholder}
            components={{
                Control: CustomControl,
                DropdownIndicator,
            }}
            styles={customStyles}
        />
    )
}

export default Select2;
