import React from "react";
import Select, { components } from "react-select";
import { ChevronsUpDown } from "lucide-react";
import ReactCountryFlag from "react-country-flag";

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
            className="flex items-center bg-white px-4 py-2 hover:bg-yellow-500 transition w-full justify-between cursor-pointer shadow-[0_4px_6px_rgba(0,0,0,0.1)]"
        >
            {children}
        </div>
    );
};


// Custom Option to display flag and label
const CustomOption = (props) => {
    const { data } = props;
    
    return (
        <components.Option {...props}>
            <div className="flex items-center gap-2">
                <ReactCountryFlag
                    countryCode={data.countryCode}
                    svg
                    style={{ width: "1.25rem", height: "1.25rem" }}
                    title={data.label}
                />
                <span>{data.label}</span>
            </div>
        </components.Option>
    );
};

// Custom SingleValue to display flag and label in the control
const CustomSingleValue = (props) => {
    const { data } = props;
    return (
        <components.SingleValue {...props}>
            <div className="flex items-center gap-2">
                <ReactCountryFlag
                    countryCode={data.countryCode}
                    svg
                    style={{ width: "1.25rem", height: "1.25rem" }}
                    title={data.label}
                />
                <span>{data.label}</span>
            </div>
        </components.SingleValue>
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

const ChildSelect = ({
    className,
    options = [],
    placeholder = "Select an option",
    value,
    onChange,
}) => {
    // Find the selected option object based on the value
    const selectedOption = options.find((option) => option.value === value) || null;

    return (
        <Select
            className={`${className} oswald-text`}
            options={options}
            isSearchable={false}
            placeholder={placeholder}
            components={{
                Control: CustomControl,
                DropdownIndicator,
                Option: CustomOption,
                SingleValue: CustomSingleValue, // Add custom SingleValue component
            }}
            styles={customStyles}
            value={selectedOption}
            onChange={(selected) => onChange(selected ? selected.value : null)} // Pass only the value to the parent
        />
    );
};

export default ChildSelect;