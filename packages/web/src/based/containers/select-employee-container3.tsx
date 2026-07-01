import { Dropdown, MenuProps, Radio, Spin } from 'antd';
import classNames from 'classnames';
import { CutSignOfVietNamese, formatMoney, getColorFromId } from 'core-common';
import { AllocateKPIModel } from 'core-model';
import { ASSIGN_ACTION, KPI_API, UserSelect } from 'core-server';
import { debounce } from 'debounce';
import { observer } from 'mobx-react';
import { useCallback, useEffect, useReducer, useState } from 'react';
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
    type: "contact" | "customer";
    assignAction?: ASSIGN_ACTION;
    assignActionType?: "assignOne";
    setAssignAction?: (value: ASSIGN_ACTION) => void;
    setEmployeeSelectedID?: (value: any) => void;
}
export const SelectEmployeeContainer3 = observer(<T, F>(props: IProps<T, F>) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'modal_assign' });
    const [status, setStatus] = useState<'all' | 'selected'>('all');
    const [listSelected, setList] = useState<UserSelect[]>([]);
    const [showInput, setShowInput] = useState<boolean>(false);
    const [method, setMethod] = useState<string>();
    const [assignActionBtn, setAssignActionBtn] = useState<ASSIGN_ACTION>();
    const [sort, setSort] = useState<'AZ' | 'ZA'>('AZ');
    const [empId] = useState<any>(undefined);
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [listUser, setListUser] = useState<AllocateKPIModel[]>([]);
    const [isFetching, setIsFetching] = useState<boolean>(false);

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
                className={classNames('h-[78px] flex flex-row items-center justify-between px-4 py-2.5 hover:bg-gray-50 border-b border-gray-100')}
            >
                <div className='flex flex-row w-full space-x-2'>
                    {item.avatar_image_id ?
                        <div className='flex w-10 h-10 flex-none items-center justify-center rounded-full '>
                            <ImageView id={item.avatar_image_id} className='w-10 h-10 rounded-full' />
                        </div>
                        :
                        <div style={{ backgroundColor: getColorFromId(item.id!) }}
                            className='flex w-10 h-10 flex-none text-[28px] text-white font-medium items-center justify-center rounded-full border-gray-200'>
                            <span>{item.fullname?.charAt(0).toLocaleUpperCase()}</span>
                        </div>

                    }

                    <div className='flex flex-col w-full items-start gap-1'>
                        <div
                            className='flex flex-row items-end w-full flex-wrap space-x-1 mb-[2px] line-clamp-1'
                            style={{ wordBreak: 'break-all' }}
                        >
                            <span className='text-lmd font-medium text-gray-900'>{item.fullname}</span>
                            <span className='text-lxs text-gray-700'>({item.username})</span>
                        </div>
                        <div className='flex flex-row items-center space-x-4'>
                            <div className='flex flex-row items-center space-x-1'>
                                <IconBase icon='target-outline' size={14.7} color={Colors.gray[600]} />
                                <span className='text-lmd text-gray-500'>{t("target")} ({formatMoney(item.kpi?.revenue_target || 0)})</span>
                            </div>
                            <div className='flex flex-row items-center space-x-1'>
                                <IconBase icon='pricing-outline' size={14.7} color={Colors.gray[500]} />
                                <span className='text-lmd text-gray-500'>{item?.count_revenue ? formatMoney(item?.count_revenue) + "+" : "0"}</span>
                            </div>
                        </div>
                        <div className='flex flex-row items-center space-x-1'>
                            <IconBase icon='profile-outline' size={14.7} color={Colors.gray[500]} />
                            {props.type == "contact" && <span className='text-lmd text-gray-500'>{t("assigned")}: {item?.count_contact_assign}</span>}
                            {props.type == "customer" && <span className='text-lmd text-gray-500'>{t("assigned")}: {item?.count_customer_assign}</span>}
                        </div>
                    </div>
                </div>
                {(method && method == "handle" && listSelected.includes(item)) &&
                    <div className="flex flex-row items-center mr-1">
                        <button className={classNames("flex border-y border-l border-gray-200 w-6 h-6 items-center justify-center hover:bg-gray-100",
                            { 'hover:text-blue-400': item?.qty_total ?? 0 > 0 })}
                            onClick={() => onMinusQtyAssign(item)}
                        >
                            <IconBase icon='minas-outline' size={"10px"} color='currentColor' />
                        </button>
                        <input type="text" className='max-w-[35px] h-6 border border-gray-200 px-1 text-center focus:outline-none' style={{ fontSize: "12px" }}
                            // onChange={(e) => onChangeQtyAssign(item, e.target.value)}
                            value={item?.qty_total}
                        />
                        <button className='flex border-y border-r border-gray-200  w-6 h-6 items-center justify-center hover:bg-gray-100 hover:text-blue-400'
                            onClick={() => onPlusQtyAssign(item)}
                        >
                            <IconBase icon='add-outline' size={"10px"} color='currentColor' />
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
    const debounceUpdate = useCallback(
        debounce((id: number, newQuantity: number) => {
            setList((prevItems) =>
                prevItems.map((item) =>
                    item.id === id ? { ...item, qty_total: newQuantity } : item
                )
            );
        }, 300),
        []
    );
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
        if (!isNaN(qty) && qty > 0) {
            debounceUpdate(Number(item.id), qty);
        }
        if (assignActionBtn === ASSIGN_ACTION.TRIAL) {
            setAssignActionBtn(ASSIGN_ACTION.TRIAL_AGAIN)
        }
        return;
    }
    const onMinusQtyAssign = (item: UserSelect) => {
        if (item?.qty_total! > 0) {
            item!.qty_total = Number(item!.qty_total) - 1;
        } else {
            item!.qty_total = 0;
        }
        if (assignActionBtn === ASSIGN_ACTION.TRIAL) {
            setAssignActionBtn(ASSIGN_ACTION.TRIAL_AGAIN)
        }
        forceUpdate();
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
        forceUpdate();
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
        // getDataFilterSort(listUser);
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

    const getDataFilterSort = (datas) => {
        let dataTemp = datas;
        if (searchTerm) {
            dataTemp = dataTemp
                .filter(x => x?.fullname?.toLowerCase().includes(searchTerm?.toLowerCase()) || CutSignOfVietNamese(x?.fullname?.toLowerCase()).includes(CutSignOfVietNamese(searchTerm?.toLowerCase())))
                .sort((a, b) => {
                    if (sort === "AZ") {
                        return a.fullname.localeCompare(b.fullname);
                    } else {
                        return b.fullname.localeCompare(a.fullname);
                    }
                })
        } else {
            dataTemp = dataTemp?.slice()?.sort((a, b) => {
                if (sort === "AZ") {
                    return a.fullname.localeCompare(b.fullname);
                } else {
                    return b.fullname.localeCompare(a.fullname);
                }
            })
        }
        return dataTemp
    }

    const fetchingDataSale = async () => {
        setIsFetching(true)
        let resApi = await KPI_API.getAllocateKPIForSale({
            page: 1,
            per_page: 1000,
            is_active: 1,
            count_contact_assign: 1,
            count_customer_assign: 1,
            count_revenue: 1
        })
        if (resApi.Data) {
            setListUser(resApi.Data.data)
        }
        setIsFetching(false)
    }


    useEffect(() => {
        fetchingDataSale()
        // Mặc định khi component mount sẽ sắp xếp từ a -> z
    }, []);


    return (
        <div className={classNames('relative w-full h-full flex flex-col ')}>
            <div className='flex-none h-10 bg-gray-50 w-full'>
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
                <div className='h-8 flex flex-row items-center justify-between border-b border-gray-100'>
                    {props.selectMulti ? (
                        <div className='h-full flex items-center flex-none w-[200px]'>
                            <div className='h-full w-full flex flex-row items-center '>
                                <button
                                    className={classNames(
                                        'h-full text-lmd px-4 py-2 min-w-[96px]',
                                        {
                                            'text-black border-b-[1px] border-b-blue-600': status == 'all'
                                        },
                                        {
                                            'text-gray-500 border-b-[1px] border-b-transparent': status != 'all'
                                        }
                                    )}
                                    onClick={() => {
                                        setStatus('all');
                                        getDataFilterSort(listUser);
                                    }}
                                >
                                    {t('all')} ({listUser.length})
                                </button>
                                <button
                                    className={classNames(
                                        'h-full text-lmd px-4 py-2 min-w-[102px]',
                                        {
                                            'text-black border-b-[1px] border-b-blue-600': status == 'selected'
                                        },
                                        {
                                            'text-gray-500 border-b-[1px] border-b-transparent': status != 'selected'
                                        }
                                    )}
                                    onClick={() => {
                                        setStatus('selected')
                                        getDataFilterSort(listSelected);
                                    }}
                                >
                                    {t('selected')} ({listSelected.length})
                                </button>
                            </div>
                        </div>
                    ) : (
                        <span className='w-[200px] flex-none text-gray-600 text-xs px-2'>
                            {t('_all')} {props.excludeId ? listUser.length - 1 : listUser.length}{' '} {t('_all_2')}
                        </span>
                    )}
                    <div className='h-8 flex flex-row w-full items-center justify-end space-x-2'>
                        <ButtonIcon
                            icon='search-outline'
                            size='xxs'
                            onClick={() => {
                                setSearchTerm('')
                                setShowInput(!showInput)
                            }}
                            color={Colors.gray[500]}
                        />
                        <Dropdown
                            menu={{
                                items,
                                selectable: true,
                                defaultSelectedKeys: [sort],
                                onClick: onSelectSort
                            }}
                        >
                            <div className='pr-3'>
                                <ButtonIcon icon='sort-down-outline' size='xxs' color={Colors.gray[500]} />
                            </div>
                        </Dropdown>
                    </div>
                </div>
                {showInput && <div className="h-12 px-3 py-2 border-b border-gray-100">
                    <input
                        placeholder={t('search') || "Search"}
                        className='w-[276px] flex bg-transparent focus:outline-none focus:ring-2 focus:ring-transparent px-3 h-8 rounded-[1px] border-[1px]'
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>}
                <div className='mt-1 h-full overflow-y-auto'>
                    {
                        isFetching &&
                        <div className='h-full flex flex-col items-center justify-center'>
                            <Spin />
                        </div>
                    }
                    {
                        !isFetching &&
                        <>
                            {status == 'all' && <>{getDataFilterSort(listUser)?.filter(x => x.id !== props.excludeId)?.map((item) => renderItem(item, method))}</>}
                            {status == 'selected' && <>{getDataFilterSort(listSelected)?.filter(x => x.id !== props.excludeId)?.map((item) => renderItem(item, method))}</>}
                        </>
                    }
                </div>
            </div>
        </div>
    );
});
