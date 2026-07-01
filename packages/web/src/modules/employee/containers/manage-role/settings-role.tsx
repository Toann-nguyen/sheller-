import { mdiCircleSmall } from '@mdi/js';
import { Icon } from '@mdi/react';
import { PermissionsType } from 'core-model';
import { CreateRoleContextType, useCreateRoleContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckBox, CollapseExtend, IconBase } from 'web-components';

export const SettingsRole = observer(() => {
    const [t, i18n, ready] = useTranslation('manage-role');
    const { data } = useCreateRoleContext();


    const onCheckAll = (value) => {
        if (value)
            data.listSystem?.map((item) => {
                item.isChecked = true;
                item.data?.map((obj) => {
                    obj.isChecked = true;
                })
            })
        else
            data.listSystem?.map((item) => {
                item.isChecked = false;
                item.data?.map((obj) => {
                    obj.isChecked = false;
                })
            })
    }

    let isCheckAll = data.listSystem?.filter(x => x.isChecked === true && x.data?.filter(y => y.isChecked === true).length === x.data?.length).length === data.listSystem?.length;

    return (
        <div className='flex flex-col w-full h-full'>
            <div className='flex-none w-full'>
                <div className='flex flex-row items-center py-1 h-full border-b'>
                    <div style={{ width: '80%' }} className='flex justify-start px-3 text-llg text-black font-medium'>
                        {t("permission")}
                    </div>
                    <div style={{ width: '15%' }} className='flex justify-center flex-col items-center text-llg text-black font-medium'>
                        {t('execute')}
                        <CheckBox
                            checked={isCheckAll}
                            onChange={(value) => onCheckAll(value)}
                            primary
                        />
                    </div>
                    <div style={{ width: '5%' }}></div>
                </div>
            </div>
            {data.listSystem && data.listSystem.map((item, index) => <SettingSystem index={index} item={item} />)}
        </div>
    );
});

interface IProps {
    index: number;
    item: PermissionsType;
}
const SettingSystem = observer(({ index, item }: IProps) => {
    const [showMore, setShow] = useState<boolean>(false);
    const { data } = useCreateRoleContext() as CreateRoleContextType;
    const [t, i18n, ready] = useTranslation('manage-role');
    const [t2] = useTranslation('manage-role', { keyPrefix: 'permission_item' });
    const onSelectParent = (value) => {
        item.isChecked = value;
        item.data?.map((obj) => {
            obj.isChecked = value;
        })
    }

    const onSelectChildItem = (obj, value) => {
        obj.isChecked = value;
        let lstCheck = item.data?.filter(x => x.isChecked === true);
        if (lstCheck?.length === item.data?.length) {
            item.isChecked = true;
        } else {
            item.isChecked = false;
        }
    }


    const renderNameItem = (name) => {
        let nameSplit = name.split('.');
        if (nameSplit.length > 1) {
            return t2(nameSplit[nameSplit.length - 1]);
        }
        return name;
    }

    return (
        <div className='flex flex-col w-full'>
            <div className='flex-none w-full'>
                <button onClick={() => { setShow(!showMore) }}
                    className='flex flex-row items-center h-full w-full hover:bg-blue-100'>
                    <div
                        style={{ width: '80%', wordBreak: 'break-all' }}
                        className='flex px-3 line-clamp-1 flex-row items-center justify-start'
                    >
                        <span className='flex text-lmd text-black font-medium'>{item.group_name}</span>
                    </div>
                    <div style={{ width: '15%' }} className='flex justify-center text-lmd text-black font-medium'>
                        <CheckBox
                            primary
                            onChange={(value, _e) => {

                                onSelectParent(value)
                                _e.stopPropagation()
                            }}
                            checked={item.isChecked}
                        />
                    </div>
                    <div style={{ width: '5%' }} className='flex justify-end'>
                        {item.data && (
                            <button onClick={() => setShow(!showMore)}>
                                <IconBase icon={!showMore ? 'arrowright' : 'arrowdown'} size={24} />
                            </button>
                        )}
                    </div>
                </button>
            </div>
            <CollapseExtend isOpen={showMore && item.data !== undefined && item.data?.length > 0}>
                {item.data && item.data.map((obj, index) => (
                    <div key={index} className='flex-none w-full hover:bg-blue-100 bg-blue-50'>
                        <div className='flex flex-row items-center h-full border-b-[1px] border-gray-100'>
                            <div
                                style={{ width: '80%' }}
                                className='flex flex-row items-center pl-4'
                            >
                                <Icon path={mdiCircleSmall} size={1} />
                                <span className='flex text-lmd text-black font-medium'>{renderNameItem(obj.name)}</span>
                            </div>
                            <div
                                style={{ width: '15%' }}
                                className='flex justify-center text-lmd text-black font-medium'
                            >
                                <CheckBox
                                    primary
                                    checked={obj.isChecked}
                                    onChange={(value) => {

                                        onSelectChildItem(obj, value)
                                    }}
                                />
                            </div>
                            <div style={{ width: '5%' }} className='flex justify-center'></div>
                        </div>
                    </div>
                ))}
            </CollapseExtend>
        </div >
    );
});
