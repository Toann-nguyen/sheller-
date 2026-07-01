import classNames from 'classnames';
import { WarehouseModel } from 'core-model';
import { useListOWarehouseContext } from 'core-modules';
import { useState } from 'react';
import { IconBase } from 'web-components';

interface IProps {
    itemSelected?: number;
    callbackItemSelected: (item: WarehouseModel) => void;
}
export const DropdownWarehouse = ({ itemSelected, callbackItemSelected }: IProps) => {
    const { data } = useListOWarehouseContext()
    return (
        <div className='w-[319px] float-none bg-white px-3 py-2 min-h-[100px] rounded shadow-2xl max-h-[200px] overflow-y-auto'>
            {data.filter((x) => x.parent_id == null && x.id === null)
                .map((item, index) => (
                    <ItemWarehouse item={item} key={index} data={data}
                        itemSelected={itemSelected}
                        callbackItemSelected={(value) => callbackItemSelected(value)}
                    />
                ))}
        </div>
    );
};

interface ItemWarehouseProps {
    item: WarehouseModel;
    data: WarehouseModel[];
    itemSelected?: number;
    callbackItemSelected: (item: WarehouseModel) => void;
}
const ItemWarehouse = ({ item, data, itemSelected, callbackItemSelected }: ItemWarehouseProps) => {
    const [isShow, setShow] = useState(true);
    const toggle = () => {
        setShow(!isShow);
    };
    return (
        <div className='w-full '>
            <button
                className={classNames('flex flex-none items-center mb-2',
                    { 'bg-gray-100': itemSelected == item.id })}
                onClick={() => {
                    callbackItemSelected(item)
                }}
            >
                <div className='border rounded space-x-2 px-1'>
                    <IconBase icon='database' size={16} />
                    <span className='font-normal text-2lmd'>{item.name}</span>
                    {data.find((x) => x.parent_id == item.id) && (
                        <button onClick={(e) => {
                            toggle();
                            e.stopPropagation();
                        }}>
                            {isShow ? <IconBase icon='arrowdown' size={16} /> : <IconBase icon='arrowleft' size={16} />}
                        </button>
                    )}
                </div>
            </button>
            {isShow && (
                <div className='toggle w-full pl-5'>
                    {item.id === null &&
                        data
                            .filter((x) => !x.parent_id && x.id !== null)
                            .map((item, index) => (
                                <ItemWarehouse key={index} item={item} data={data} itemSelected={itemSelected} callbackItemSelected={callbackItemSelected} />
                            ))}

                    {item.id !== null && data
                        .filter((x) => x.parent_id == item.id)
                        .map((item, index) => (
                            <ItemWarehouse key={index} item={item} data={data} itemSelected={itemSelected} callbackItemSelected={callbackItemSelected} />
                        ))}
                </div>
            )}
        </div>
    );
};
