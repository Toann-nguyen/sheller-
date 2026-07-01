import { Dropdown } from 'antd';
import { IBaseContextType } from 'core-context';
import { IOrder } from 'core-server';
import { debounce } from 'debounce';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonIcon, IconBase } from 'web-components';
import { IItemSort } from 'web-container';
import '../processing/modal-assign-order/modal-multi/modal-multi-assign-order.css';
interface IProps<T, F> {
    context: any;
    dataSort?: IItemSort[];
}
export const OrderAdvanceSort = <T, F>({ dataSort, context }: IProps<T, F>) => {
    const [t, i18n, ready] = useTranslation('process_order', { keyPrefix: 'list' });
    const [tItem,] = useTranslation('process_order', { keyPrefix: 'item_order' });
    const {
        isShowFilter,
        setShowFilter,
        onRefresh,
        filter,
        dataSelect,
    } = useContext(context) as IBaseContextType<IOrder, F>;

    return (
        <>
            <div className='h-auto min-w-[440px] w-full flex-none flex flex-row space-x-1 justify-between'>
                <div
                    className={
                        'border border-gray-100 px-3 w-1/2 my-[6px] ml-3 h-9 flex group-focus-within:border-blue-600 items-center rounded '
                    }
                >
                    <IconBase icon='search-outline' size={'16px'} />
                    <input
                        className='w-full text-md ml-2 bg-transparent outline-none border-0'
                        placeholder={'Tìm kiếm'}
                        onChange={debounce((value) => {
                            if (value.target.value.length > 2) {
                                filter.query = value.target.value;
                                onRefresh()
                            }
                            if (!value.target.value) {
                                filter.query = undefined
                                onRefresh()
                            }
                        }, 1000)}
                    />
                </div>

                <div className='flex flex-row items-center'>
                    {dataSort && (
                        <Dropdown
                            trigger={['click']}
                            menu={{
                                items: dataSort as any,
                                selectable: true,
                                defaultSelectedKeys: [dataSort[0]?.key],
                                onClick: (item) => {
                                    filter.sort = item.key;
                                    onRefresh();
                                }
                            }}
                        >
                            <button className='space-x-1 flex flex-row items-center'>
                                <ButtonIcon icon='sort-outline' size='small' />
                                <span className='text-lmd font-medium'>
                                    {dataSort?.find((x) => x.key === filter.sort)?.label}
                                </span>
                                <IconBase icon='arrowdown' size={'16px'} />
                            </button>
                        </Dropdown>
                    )}
                    <ButtonIcon
                        icon={isShowFilter ? 'filter' : 'filter-outline'}
                        size='small'
                        onClick={() => {
                            setShowFilter(!isShowFilter);
                        }}
                    />
                </div>
            </div>
        </>
    );
}
