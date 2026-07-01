import { Dropdown } from 'antd';
import { CreateStaffContextType, useCreateStaffContext } from 'core-modules';
import { IconBase } from 'web-components';
import { cacheService } from '../../../../../core/src/based/services/CacheService';

interface IProps {
    label: string;
    placeholder: string;
    value: any;
    state: boolean;
    setState: (value: boolean) => void;
    type: string;
    error?: string;
}

export const DropDownLabel = (props: IProps) => {
    const { data } = useCreateStaffContext() as CreateStaffContextType;
    const user = cacheService.users
    const department = [
        {
            id: 1,
            fullname: 'Sale'
        },
        {
            id: 2,
            fullname: 'Product'
        }
    ];
    const position = [
        {
            id: 1,
            fullname: 'Quản lý'
        },
        {
            id: 2,
            fullname: 'Thu ngân'
        },
        {
            id: 3,
            fullname: 'Nhân viên'
        }
    ];
    let array: any[] = [];
    switch (props.type) {
        case 'department':
            array = department;
            break;
        case 'position':
            array = position;
            break;
        case 'lead':
            array = user;
            break;
    }

    const renderDropdown = () => {
        return (
            <div className='flex-none w-full bg-white h-[120px] border-[1px] border-gray-100 rounded'>
                <div className='flex flex-col h-full w-full rounded overflow-y-auto'>
                    {array.map((item, index) => (
                        <button
                            key={index}
                            className='flex-none h-7 w-full'
                            onClick={() => {
                                if (props.type == 'department') data.department = item;
                                if (props.type == 'position') data.position = item;
                                if (props.type == 'lead') data.direct_manager = item;
                                props.setState(false);
                            }}
                        >
                            <div className='flex w-full h-full hover:bg-gray-50 items-center px-3'>
                                <span>{item.fullname}</span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <div className='w-full flex flex-row space-x-2'>
            <div className=' w-[130px] flex flex-row justify-end flex-none '>
                <span className='font-normal'>{props.label}:</span>
            </div>
            <div className='w-full'>
                <Dropdown
                    dropdownRender={() => renderDropdown()}
                    open={props.state}
                    placement='bottom'
                    trigger={['click']}
                    arrow={{ pointAtCenter: true }}
                    onOpenChange={(value) => {
                        props.setState(value);
                    }}
                >
                    <div className='flex flex-row w-full items-center justify-between space-x-1 border-b-[1px] border-gray-100'>
                        <span className='font-normal text-md text-gray-500'>
                            {props.value ? props.value.fullname : props.placeholder}
                        </span>
                        <IconBase icon='arrowdown' size={16} />
                    </div>
                </Dropdown>
                {/* {props.error && <span className=' font-normal text-lsm text-red-300'>{props.error}</span>} */}
            </div>
        </div>
    );
};
