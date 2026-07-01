import { Dropdown, MenuProps } from 'antd';
import { SwitchboardContextType } from 'core-modules';
import { ISwitchboardCreate } from 'core-server';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { IconBase } from 'web-components';
interface IProps {
    item: ISwitchboardCreate;
    context?: any;
}
export const ItemSwitchboard = ({ item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('switchboard');
    const { setItemUpdate, setCreate } = useContext(context) as SwitchboardContextType;
    const onUpdate = () => {
        setItemUpdate(item)
        setCreate(true)
    }
    const items: MenuProps['items'] = [
        {
            icon: <IconBase icon='diamond-outline' size={"16px"} />,
            key: '1',
            label: t('default')
        },
        {
            icon: <IconBase icon='edit-outline' size={"16px"} />,
            key: '2',
            label: t('edit')
        },
        {
            icon: <IconBase icon='delete-outline' size={"16px"} />,
            key: '3',
            label: t('delete')
        },
    ];
    return (
        <div className=' flex flex-row  hover:bg-gray-50 w-full justify-center items-center '>
            <div className='w-1/3 flex flex-col p-3 space-y-1.5 '>
                <div className='w-full flex flex-row text-llg space-x-1 '>
                    <span className='font-medium'>086</span>
                    <span className='text-blue-400'>(1 more)</span>
                </div>
                <div className='w-full flex flex-row  space-x-1 items-center '>
                    <IconBase size={14} icon="clock-outline" />
                    <span className=''>Ngày tạo: 27/10/2023</span>
                </div>
            </div>
            <div className='w-1/5 flex justify-center items-center '>
                <div className='w-[76px] h-[44px] border' />
            </div>
            <div className='w-1/5 flex justify-center items-center '>
                5/5 tài khoản
            </div>
            <div className='w-1/5 flex justify-center items-center'>
                <button className='text-blue-500 px-2 py-1 bg-blue-50 rounded-full'> {t("df")}</button>
            </div>
            <div className='w-1/12  flex justify-end p-3'>
                <Dropdown
                    trigger={["click"]}
                    menu={{
                        items: items,
                    }}
                >
                    <button onClick={(e) => e.preventDefault()}>
                        <IconBase size={16} icon="more-2" />
                    </button>
                </Dropdown>
            </div>
        </div>
    );
};
