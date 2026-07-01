import 'react-resizable/css/styles.css';

export const Project = () => {
    const categories = [
        {
            id: 1,
            name: 'Category A',
            data: [
                {
                    id: 1,
                    subject: 'Task 1',
                    project: 'Project A',
                    supported: 'Support A',
                    assigned: 'User A',
                    start_date: '2024-04-01',
                    end_date: '2024-04-10'
                },
                {
                    id: 2,
                    subject: 'Task 1',
                    project: 'Project A',
                    supported: 'Support A',
                    assigned: 'User A',
                    start_date: '2024-04-01',
                    end_date: '2024-04-10'
                },
                {
                    id: 3,
                    subject: 'Task 1',
                    project: 'Project A',
                    supported: 'Support A',
                    assigned: 'User A',
                    start_date: '2024-04-01',
                    end_date: '2024-04-10'
                },
                {
                    id: 4,
                    subject: 'Task 1',
                    project: 'Project A',
                    supported: 'Support A',
                    assigned: 'User A',
                    start_date: '2024-04-01',
                    end_date: '2024-04-10'
                },
                // Add more tasks if needed
            ]
        },
        // Add more categories if needed
    ];

    const fields = ['Subject', 'Project', 'Supported', 'Assigned', 'Start Date', 'End Date'];

    return (
        <div className="container mx-auto p-4">
            <DataList categories={categories} />
        </div>

    );
};

const Header = ({ fields }) => {
    return (
        <div className="flex bg-white shadow-md sticky top-0 z-10">
            <div className="w-[500px] border-r border-gray-300 px-4 py-2 sticky left-0 bg-white">
                {fields[0]}
            </div>
            <div className="flex-1 flex">
                {fields.slice(1).map((field, index) => (
                    <div key={index} className="w-[500px] border-r border-gray-300 px-4 py-2">
                        {field}
                    </div>
                ))}
            </div>
        </div>
    );
};

const Task = ({ task }) => {
    return (
        <div className="flex border-b border-gray-300">
            <div className="w-[500px] px-4 py-2">{task.subject}</div>
            <div className="flex-1 flex">
                <div className="w-[500px] px-4 py-2">{task.project}</div>
                <div className="w-[500px] px-4 py-2">{task.supported}</div>
                <div className="w-[500px] px-4 py-2">{task.assigned}</div>
                <div className="w-[500px] px-4 py-2">{task.start_date}</div>
                <div className="w-[500px] px-4 py-2">{task.end_date}</div>
            </div>
        </div>
    );
};

const Category = ({ category }) => {
    return (
        <div>
            <div className="font-bold bg-gray-200 px-4 py-2">{category.name}</div>
            {category.data.map(task => (
                <Task key={task.id} task={task} />
            ))}
        </div>
    );
};

const DataList = ({ categories }) => {
    return (
        <div className="overflow-x-auto">
            <Header fields={['Subject', 'Project', 'Supported', 'Assigned', 'Start Date', 'End Date']} />
            <div>
                {categories.map(category => (
                    <Category key={category.id} category={category} />
                ))}
            </div>
        </div>
    );
};