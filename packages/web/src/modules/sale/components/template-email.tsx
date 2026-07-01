const TemplateEmail = ({ item, onAddItem }) => {
    return (
        <button
            onClick={() => onAddItem(item)}
            className='w-full flex justify-start py-2 px-3 focus:bg-gray-50'
        >
            <span className='font-normal text-md'>{item.name}</span>
        </button>
    );
};

export default TemplateEmail;
