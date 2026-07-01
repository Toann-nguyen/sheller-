
import { Dropdown, Tooltip } from 'antd';
import classNames from 'classnames';
import { GroupCodeKey, PermissionShortKey, checkPermission, currencyFormat } from 'core-common';
import { ListAccountModel } from 'core-model';
import { ListAccountContextType } from 'core-modules';
import { useContext, useReducer, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase, ImageView } from 'web-components';
interface IProps {
    item: ListAccountModel;
    context?: any;
}
export const ItemListAccount = ({ item, context }: IProps) => {
    const { onUpdateDefault, onUpdateActive, onRefresh, dataView, setItemUpdate, dataSelect, setDataSelect, setCreate, onDelete } = useContext(
        context
    ) as ListAccountContextType;
    const [t, i18n, ready] = useTranslation('payments', { keyPrefix: "list_account" });
    const [isOpen, setIsOpen] = useState<boolean>(false)
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const onSelectItem = (item: any) => {
        if (dataSelect.find((x) => x === item)) {
            setDataSelect(dataSelect.filter((x) => x !== item));
        } else setDataSelect([...dataSelect, item]);
    };

    const updateDefault = async () => {
        await onUpdateDefault(item.id, 1);
        onRefresh()
    }

    const updateActive = async () => {
        let value = item?.is_active === 1 ? 0 : 1;
        let res = await onUpdateActive(item.id, value);
        if (res.status) {
            item.is_active = value;
            forceUpdate()
        }
    }


    const returnPaymentMethods = () => {
        const { payment_methods } = item;
        if (!payment_methods || payment_methods.length === 0) {
            return null;
        }
        const remainingMethods = payment_methods.slice(2);
        const displayedMethods = payment_methods.slice(0, 2);
        const titleTooltip = <span className='text-black'>{remainingMethods.map(temp => temp.text).join(', ')}</span>
        return (
            <div className='text-lmd text-black flex flex-row items-start justify-center space-x-1 w-full flex-wrap'>

                {displayedMethods.map((temp, index) => (
                    <div className='flex flex-row' key={temp.text}>
                        {temp.text}
                        {index < displayedMethods.length - 1 && ','}
                    </div>
                ))}

                {remainingMethods.length > 0 && (
                    <Tooltip placement="bottomRight" color='white' title={titleTooltip}>
                        <button className='text-blue-400 text-lmd'>
                            ({remainingMethods.length} more)
                        </button>
                    </Tooltip>
                )}
            </div>
        );
    }

    const renderDropdown = () => {
        return <div className='text-start flex flex-col bg-white w-[143px] shadow-[0_4px_16px_rgba(0,0,0,0.13)]'>
            <button className=' hover:bg-gray-200 p-2 text-start space-x-2' onClick={() => {
                console.log('item', item)
                setCreate(true), setItemUpdate(item)
            }}>
                <IconBase icon={"edit-outline"} size={14} />
                <span>{t("edit")} </span>
            </button>
            <button className=' hover:bg-gray-200 p-2 text-start  '>
                {item.is_default == 1 ?
                    <button className='space-x-2 text-gray-300' >
                        <span className='pb-2'><IconBase icon={"diamond-outline"} size={14} color={Colors.gray[300]} /> </span>  <span className=' text-lmd'>{t('default_account_item')}</span>
                    </button>
                    :
                    <button onClick={updateDefault} className='space-x-2' >
                        <span className='pb-2'><IconBase icon={"diamond-outline"} size={14} color={Colors.gray[500]} /> </span>  <span className=' text-lmd'>{t('default_account_item')}</span>
                    </button>
                }
            </button>
            {/* <button className='text-gray-700 hover:text-red-400 space-x-2 text-start p-2' onClick={() => onDelete && onDelete(item)}>
                <IconBase icon='delete-outline' size={14} color='currentColor' />
                <span>{t("delete")}</span>
            </button> */}
        </div>
    }
    return (
        <div
            className={classNames(' flex flex-row group2 pl-3 w-full hover:border-b')}
        >
            <div className='flex w-full relative flex-row py-3 items-center'>
                {/* <CheckBox
                    checked={!!dataSelect.find((x) => x === item)!}
                    onChange={() => onSelectItem(item)}
                /> */}
                {item?.bank_logo ?
                    <ImageView src={item?.bank_logo}
                        className='w-[100px] aspect-[24/9] object-cover flex-none border border-gray-100 rounded-sm mr-2'
                    /> :
                    <img src={"https://logowik.com/content/uploads/images/bank3801.jpg"}
                        className='w-[100px] aspect-[24/9] object-contain flex-none border border-gray-100 rounded-sm mr-2'
                    />
                }

                <div className='w-1/3 flex flex-col gap-1'>
                    <div className='space-x-2'>
                        <span className='text-llg font-medium text-black'>{item.number}</span>
                        {item.is_default == 1 && <button className='text-blue-500 bg-blue-50 px-2 py-0.5 rounded-full'>{t("default")}</button>}
                    </div>

                    <div className='flex flex-row w-full h-full items-center space-x-1'>
                        <span className='line-clamp-1 text-lmd'>
                            {item.bank_name}
                        </span>
                    </div>
                </div>
                <div className='w-1/4 flex flex-col justify-center items-center '>
                    <span className='text-lmd text-black'>{item.owner} </span>{' '}
                </div>

                <div className='w-1/5 flex flex-col justify-center '>
                    <span className='text-lmd text-black'>{item.account_type?.text} </span>{' '}
                </div>
                <div className='w-1/4 flex flex-row justify-center items-center'>
                    {returnPaymentMethods()}
                </div>
                <div className='w-1/4 flex flex-row items-center justify-end text-lmd font-medium text-gray-700'>
                    {currencyFormat(item.amount)}
                </div>
                <div className='flex w-1/4 flex-row items-center justify-end'>
                    <div className='flex w-1/2 items-center justify-between px-4'>

                        <div className='w-10 h-10 flex-none '>
                            <div className='flex w-full h-full items-center justify-center hover:bg-gray-50 rounded-full'>
                                <button onClick={updateActive}
                                    disabled={!checkPermission(GroupCodeKey.moneyaccount)?.find(x => x === PermissionShortKey.update)}
                                >
                                    {item?.is_active === 1 ?
                                        <IconBase icon='switchon' size={'20px'} color={Colors.blue[600]} />
                                        :
                                        <IconBase icon='switchoff' size={'20px'} color={Colors.gray[200]} />
                                    }
                                </button>
                            </div>
                        </div>
                        {checkPermission(GroupCodeKey.moneyaccount)?.find(x => x === PermissionShortKey.update) &&
                            <Dropdown
                                dropdownRender={() => renderDropdown()}
                                open={isOpen}
                                placement='bottomLeft'
                                trigger={['click']}
                                arrow={{ pointAtCenter: true }}
                                onOpenChange={(value) => {
                                    setIsOpen(value);
                                }}
                            >
                                <button onClick={() => setIsOpen(true)}>
                                    <IconBase icon='more-2' size={14} />
                                </button>
                            </Dropdown>
                        }
                    </div>
                </div>
            </div>
        </div>
    );
};
