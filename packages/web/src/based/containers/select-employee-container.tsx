import { Dropdown, MenuProps, Radio } from 'antd';
import classNames from 'classnames';
import { getColorFromId } from 'core-common';
import { ASSIGN_ACTION, UserSelect } from 'core-server';
import { cacheService } from 'core-service';
import { observer } from 'mobx-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ButtonIcon, CheckBox, IconBase, Toast } from '../components/common';
import { ImageView } from '../components/custom';

interface IProps<T, F> {
    selectMulti?: boolean;
    excludeId?: number;
    employeeSelectedID?: number;
    title: string;
    callbackSelectedList?: (list: UserSelect[]) => void;
    method?: string;
    assignAction?: ASSIGN_ACTION;
    assignActionType?: "assignOne";
    setAssignAction?: (value: ASSIGN_ACTION) => void;
    setEmployeeSelectedID?: (value: any) => void;
}
export const SelectEmployeeContainer2 = observer(<T, F>(props: IProps<T, F>) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'modal_assign' });
    const [status, setStatus] = useState<'all' | 'selected'>('all');
    const [listSelected, setList] = useState<UserSelect[]>([]);
    const [showInput, setShowInput] = useState<boolean>(false);
    const [method, setMethod] = useState<string>();
    const [assignActionBtn, setAssignActionBtn] = useState<ASSIGN_ACTION>();
    const [sort, setSort] = useState<'more_less' | 'less_more' | 'new_old' | 'old_new' | 'AZ' | 'ZA'>('more_less');
    const [empId] = useState<any>(undefined);
    const [styles, setStyle] = useState<any>({
        transform: `translateX(-100%)`,
        opacity: 0,
        transition: 'opacity .25s, transform .25s'
    });
    const onSubmit = () => {
        let s: any;
        if (!showInput) {
            s = {
                transform: `translate(0%)`,
                opacity: 1,
                transition: 'opacity .25s, transform .25s'
            };
        } else {
            s = {
                transform: `translate(-100%)`,
                opacity: 0,
                transition: 'opacity .25s, transform .25s'
            };
        }
        setShowInput(!showInput);
        setStyle(s);
    };
    useEffect(() => {
        if (!props.employeeSelectedID) return;
        setList(listSelected.filter((x) => x.id != props.employeeSelectedID));
    }, [props.employeeSelectedID]);
    useEffect(() => {
        if (!props.method) return;
        setMethod(props.method);
        setList([])
    }, [props.method]);

    useEffect(() => {
        if (!props.assignAction) return;
        setAssignActionBtn(props.assignAction);
    }, [props.assignAction]);
    const renderItem = (item: UserSelect, method, selected?: boolean) => {
        return (
            <div
                key={item.id}
                className={classNames('flex flex-row items-center justify-between px-4 py-[6px] hover:bg-gray-50')}
            >
                <div className='flex flex-row w-full space-x-2'>
                    {item.avatar_image_id ?
                        <div className='flex w-10 h-10 flex-none items-center justify-center rounded-full '>
                            <ImageView id={item.avatar_image_id} className='w-10 h-10 rounded-full' />
                        </div>
                        :
                        <div style={{ backgroundColor:  getColorFromId(item.id!) }}
                            className='flex w-10 h-10 flex-none text-[28px] text-white font-medium items-center justify-center rounded-full border-gray-200'>
                            <span>{item.fullname?.charAt(0).toLocaleUpperCase()}</span>
                        </div>

                    }

                    <div className='flex flex-col w-full items-start'>
                        <div
                            className='flex flex-row items-end w-full space-x-1 mb-[2px] line-clamp-1'
                            style={{ wordBreak: 'break-all' }}
                        >
                            <span className='text-llg font-medium text-black'>{item.fullname}</span>
                            <span className='text-xs text-black'>({item.username})</span>
                        </div>
                        <div className='flex flex-row items-center space-x-2'>
                            <div className='flex flex-row items-center space-x-1'>
                                <IconBase icon='target-outline' size={12} color={Colors.gray[600]} />
                                <span className='text-xs text-gray-600'>Chỉ tiêu (200/400)</span>
                            </div>
                            <div className='flex flex-row items-center space-x-1'>
                                <IconBase icon='pricing-outline' size={12} color={Colors.gray[600]} />
                                <span className='text-xs text-gray-600'>10M+</span>
                            </div>
                            <div className='flex flex-row items-center space-x-1'>
                                <IconBase icon='profile-outline' size={12} color={Colors.gray[600]} />
                                <span className='text-xs text-gray-600'>Đã giao: 5</span>
                            </div>
                        </div>
                    </div>
                </div>
                {(method && method == "handle" && listSelected.includes(item)) &&
                    <div className="flex flex-row items-center mr-1">
                        <button className='flex border border-gray-200 w-[16px] h-[16px] items-center justify-center'
                            onClick={() => onMinusQtyAssign(item)}
                        >
                            <IconBase icon='minas-outline' size={"8px"} />
                        </button>
                        <input type="text" className='max-w-[35px] h-[16px] border border-gray-200 px-1 text-center focus:outline-none' style={{ fontSize: "12px" }}
                            onChange={(e) => onChangeQtyAssign(item, e.target.value)}
                            value={item?.qty_total || '1'}
                        />
                        <button className='flex border border-gray-200 w-[16px] h-[16px] items-center justify-center'
                            onClick={() => onPlusQtyAssign(item)}
                        >
                            <IconBase icon='add-outline' size={"8px"} />
                        </button>
                    </div>
                }
                {selected ?
                    <button onClick={() => onSelect(item)}>
                        <IconBase icon='delete-outline' size={16} color={Colors.gray[500]} />
                    </button>
                    :
                    <>
                        {props.assignActionType === "assignOne" ?
                            <Radio
                                checked={listSelected.includes(item)}
                                onChange={() => onSelect(item)}
                            />
                            :
                            <CheckBox
                                checked={listSelected.includes(item)}
                                primary
                                onChange={() => onSelect(item)}
                                size='xs'
                            />
                        }
                    </>
                }
            </div>
        );
    };
    const onSelect = (item: UserSelect) => {
        if (props.selectMulti) {
            if (listSelected.includes(item)) {
                setList(listSelected.filter((x) => x != item));
            } else {
                item.qty_total = 1;
                setList([...listSelected, item]);
            }
        } else setList([item]);
    };
    const onChangeQtyAssign = (item: UserSelect, qty) => {
        if (isNaN(qty)) {
            Toast(t('enter_number'), "error")
            return false;
        }
        if (!qty && qty > 0) {
            item.qty_total = qty;
        }
        if (assignActionBtn === ASSIGN_ACTION.TRIAL) {
            setAssignActionBtn(ASSIGN_ACTION.TRIAL_AGAIN)
        }
        return;
    };
    const onMinusQtyAssign = (item: UserSelect) => {
        if (item?.qty_total! > 0) {
            item!.qty_total = Number(item!.qty_total) - 1;
        } else {
            item!.qty_total = 0;
        }
        if (assignActionBtn === ASSIGN_ACTION.TRIAL) {
            setAssignActionBtn(ASSIGN_ACTION.TRIAL_AGAIN)
        }
        return;
    };
    const onPlusQtyAssign = (item: UserSelect) => {
        if (!item?.qty_total) {
            item!.qty_total = 0;
        }
        item!.qty_total = Number(item!.qty_total) + 1;
        if (assignActionBtn === ASSIGN_ACTION.TRIAL) {
            setAssignActionBtn(ASSIGN_ACTION.TRIAL_AGAIN)
        }
        return;
    };
    useEffect(() => {
        props.callbackSelectedList && props.callbackSelectedList(listSelected);
    }, [listSelected]);
    useEffect(() => {
        props.setAssignAction && props.setAssignAction(assignActionBtn!);
    }, [assignActionBtn]);
    useEffect(() => {
        props.setEmployeeSelectedID && props.setEmployeeSelectedID(undefined);
    }, [empId]);
    const items: MenuProps['items'] = [
        {
            key: 'more_less',
            label: t('more_less')
        },
        {
            key: 'less_more',
            label: t('less_more')
        },
        {
            key: 'new_old',
            label: t('new_old')
        },
        {
            key: 'old_new',
            label: t('old_new')
        },
        {
            key: 'AZ',
            label: t('AZ')
        },
        {
            key: 'ZA',
            label: t('ZA')
        }
    ];
    const onSelectSort = (item) => {
        setSort(item.key);
    };
    const itemsDate: MenuProps['items'] = [
        {
            key: 'week',
            label: t('week')
        },
        {
            key: 'month',
            label: t('month')
        },
        {
            key: 'quarter',
            label: t('quarter')
        },
        {
            key: 'year',
            label: t('year')
        },
        {
            key: 'all',
            label: t('all')
        }
    ];
    const onSelectStatus = (item) => {
        setStatus(item.key);
    };
    return (
        <div className={classNames('relative w-full h-full flex flex-col ')}>
            <div className='flex-none h-8 bg-blue-50 w-full'>
                <div className='flex w-full h-full justify-between items-center px-4'>
                    <span className='text-lmd text-black font-medium'>{props.title}</span>
                    {/* <Dropdown
                        menu={{
                            items: itemsDate,
                            selectable: true,
                            defaultSelectedKeys: [status],
                            onClick: onSelectStatus
                        }}
                    >
                        <div className='flex flex-row items-center justify-between space-x-1'>
                            <IconBase icon='detail-3' size={12} color={Colors.gray[700]} />
                            <span className='text-xs text-gray-700'>{t(status)}</span>
                            <IconBase icon='arrowdown' size={12} />
                        </div>
                    </Dropdown> */}
                </div>
            </div>
            <div
                className={classNames('relative flex flex-col w-full h-full')}
                style={{ minHeight: 0 }}
            >
                <div className='flex flex-row px-4 items-center justify-between'>
                    {props.selectMulti ? (
                        <div className='flex-none w-[200px]'>
                            <div className='flex flex-row items-center space-x-2 w-full '>
                                <button
                                    className={classNames(
                                        'text-xs',
                                        {
                                            'text-black border-b-[1px] border-b-blue-600': status == 'all'
                                        },
                                        {
                                            'text-gray-500 border-b-[1px] border-b-transparent': status != 'all'
                                        }
                                    )}
                                    onClick={() => setStatus('all')}
                                >
                                    {t('all')} ({cacheService.users.length})
                                </button>
                                <button
                                    className={classNames(
                                        'text-xs',
                                        {
                                            'text-black border-b-[1px] border-b-blue-600': status == 'selected'
                                        },
                                        {
                                            'text-gray-500 border-b-[1px] border-b-transparent': status != 'selected'
                                        }
                                    )}
                                    onClick={() => setStatus('selected')}
                                >
                                    {t('selected')} ({listSelected.length})
                                </button>
                            </div>
                        </div>
                    ) : (
                        <span className='w-[200px] text-gray-600 text-xs'>
                            {t('_all')} {props.excludeId ? cacheService.users.length - 1 : cacheService.users.length}{' '} {t('_all_2')}
                        </span>
                    )}
                    <div className='flex flex-row w-full items-center justify-end space-x-2'>
                        <span
                            style={{
                                overflow: 'hidden',
                                display: 'inline-block',
                                verticalAlign: 'middle',
                                width: '40%'
                            }}
                        >
                            <input
                                placeholder='Tim kiem'
                                style={styles}
                                className='w-full flex bg-transparent focus:outline-none focus:ring-2 focus:ring-transparent px-3 h-7 rounded-md border-[1px]'
                            />
                        </span>
                        <ButtonIcon icon='search-outline' size='xxs' onClick={onSubmit} />
                        <Dropdown
                            menu={{
                                items,
                                selectable: true,
                                defaultSelectedKeys: [sort],
                                onClick: onSelectSort
                            }}
                        >
                            <div>
                                <ButtonIcon icon='sort-down-outline' size='xxs' />
                            </div>
                        </Dropdown>
                        <ButtonIcon icon='filter' size='xxs' />
                    </div>
                </div>
                {props.selectMulti && (
                    <span className='text-gray-600 px-4 text-xs mt-2'>
                        {t('_all')} {cacheService.users.length} {t('_all_2')}
                    </span>
                )}
                <div className='mt-1 overflow-y-auto pb-1'>
                    {status == 'all' && <>{cacheService.users.filter(x => x.id !== props.excludeId).map((item) => renderItem(item, method))}</>}
                    {status == 'selected' && listSelected.map((item) => renderItem(item, method, true))}
                </div>
            </div>
        </div>
    );
});
