
import classNames from 'classnames';
import { GroupCodeKey, PermissionShortKey, checkPermission } from 'core-common';
import { AccountTypeModel } from 'core-model';
import { AccountTypeContextType } from 'core-modules';
import moment from 'moment';
import { useContext, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ButtonBase, IconBase } from 'web-components';

interface IProps {
    item: AccountTypeModel;
    context?: any;
}
export const ItemAccountType = ({ item, context }: IProps) => {
    const divRef = useRef<HTMLDivElement>(null);
    const { dataView, setItemUpdate, dataSelect, setDataSelect, setCreate, onDelete, onUpdateActive, onRefresh } = useContext(
        context
    ) as AccountTypeContextType;
    const [t, i18n, ready] = useTranslation('shipping');
    const onSelectItem = (item: any) => {
        if (dataSelect.find((x) => x === item)) {
            setDataSelect(dataSelect.filter((x) => x !== item));
        } else setDataSelect([...dataSelect, item]);
    };
    const updateActive = async () => {
        let value = item?.is_active === 1 ? 0 : 1;
        await onUpdateActive(item.id, value);
        onRefresh()
    }
    return (
        <div
            ref={divRef}
            className={classNames(' flex flex-row group2 pl-3 w-full')}
        >
            <div className='flex w-full relative flex-row pt-[10px] pb-2'>
                <div className='w-3/5 flex flex-row'>
                    <div className='w-1/2 flex flex-col'>
                        <span className='text-llg font-medium text-black'>{item.name}</span>{' '}
                        <div className='flex flex-row w-full h-full items-center space-x-1'>
                            <IconBase icon='clock-outline' size={12} color={Colors.black} />
                            <span className='text-gray-500 line-clamp-1' style={{ wordBreak: 'break-all' }}>
                                {moment(item.created_at).format('DD/MM/YYYY')}
                            </span>
                        </div>
                    </div>

                </div>
                <div className='flex w-2/5 flex-row items-center'>
                    <div className='flex w-1/2  items-center justify-center invisible group2-hover:visible'>
                        <ButtonBase
                            iconLeft='describe-outline'
                            label={t('edit') || ''}
                            onClick={() => {
                                setCreate(true), setItemUpdate(item)
                            }}
                        />
                    </div>
                    <div className='flex w-1/2 items-center justify-between px-4'>
                        <div className='w-10 h-10 flex-none '>
                            <div className='flex w-full h-full items-center justify-center hover:bg-gray-50 rounded-full'>
                                {checkPermission(GroupCodeKey.moneyaccount_type)?.find(x => x === PermissionShortKey.update) &&
                                    <button onClick={updateActive}>
                                        {item?.is_active === 1 ?
                                            <IconBase icon='switchon' size={'20px'} color={Colors.blue[600]} />
                                            :
                                            <IconBase icon='switchoff' size={'20px'} color={Colors.gray[200]} />
                                        }
                                    </button>
                                }
                            </div>
                        </div>
                        {checkPermission(GroupCodeKey.moneyaccount_type)?.find(x => x === PermissionShortKey.delete) &&
                            <button className='text-gray-200 hover:text-red-400' onClick={() => onDelete && onDelete(item)}>
                                <IconBase icon='delete-outline' size={20} color='currentColor' />
                            </button>
                        }
                    </div>
                </div>
            </div>
        </div >
    );
};
