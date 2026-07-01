
import classNames from 'classnames';
import { GroupCodeKey, PermissionShortKey, checkPermission } from 'core-common';
import { PaymentMethodModel } from 'core-model';
import { PaymentMethodContextType } from 'core-modules';
import moment from 'moment';
import { useContext, useReducer, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ButtonBase, IconBase } from 'web-components';
interface IProps {
    item: PaymentMethodModel;
    context?: any;
}
export const ItemPaymentMethod = ({ item, context }: IProps) => {
    const divRef = useRef<HTMLDivElement>(null);
    const { dataView, setItemUpdate, dataSelect, setDataSelect, setCreate, onDelete, onRefresh, onUpdateActive } = useContext(
        context
    ) as PaymentMethodContextType;
    const [t, i18n, ready] = useTranslation("payments", { keyPrefix: "payment_method" })
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const updateActive = async () => {
        let value = item?.is_active === 1 ? 0 : 1;
        let res = await onUpdateActive(item.id, value);
        if (res.status) {
            item.is_active = value;
            forceUpdate();
        }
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
                        <div className='flex flex-row w-full h-full items-center space-x-0.5'>
                            <span className='pb-0.5'>  <IconBase icon='clock-outline' size={14} color={Colors.gray[700]} /></span>
                            <span className='text-gray-700 line-clamp-1' style={{ wordBreak: 'break-all' }}>
                                {t("created_at")}: {moment(item.created_at).format('DD/MM/YYYY')}
                            </span>
                        </div>
                    </div>

                </div>
                <div className='flex w-2/5 flex-row items-center'>
                    <div className='flex w-1/2  items-center justify-center invisible group2-hover:visible'>
                        {checkPermission(GroupCodeKey.payment_method)?.find(x => x === PermissionShortKey.update) &&
                            <ButtonBase
                                size='xs'
                                iconLeft='describe-outline'
                                label={t('edit') || ''}
                                onClick={() => {
                                    setCreate(true), setItemUpdate(item)
                                }}
                            />
                        }
                    </div>
                    <div className='flex w-1/2 items-center justify-between px-4'>
                        <div className='w-10 h-10 flex-none '>
                            <div className='flex w-full h-full items-center justify-center hover:bg-gray-50 rounded-full'>
                                {checkPermission(GroupCodeKey.payment_method)?.find(x => x === PermissionShortKey.update) &&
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
                        {checkPermission(GroupCodeKey.payment_method)?.find(x => x === PermissionShortKey.delete) &&
                            < button className='text-gray-300 hover:text-red-400' onClick={() => onDelete && onDelete(item)}>
                                <IconBase icon='delete-outline' size={16} color='currentColor' />
                            </button>
                        }
                    </div>
                </div>
            </div>
        </div >
    );
};
