const Card = ({ children, className }) => {
    return (
        <div className={`bg-white rounded-2xl shadow-sm overflow-hidden ${className}`}>
            {children}
        </div>
    );
};

export default Card;