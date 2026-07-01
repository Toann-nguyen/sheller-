import { Dropdown } from 'antd';
import { IBaseContextType } from 'core-context';
import { debounce } from 'debounce';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ButtonIcon, IconBase } from 'web-components';
import { IItemSort } from 'web-container';
interface IProps<T, F> {
    context: any;
    dataSort?: IItemSort[];
}
export const ListAdvanceSortGridList = <T, F>({ dataSort, context }: IProps<T, F>) => {
    const {
        isShowFilter,
        setShowFilter,
        setShowSetting,
        dataView,
        onRefresh,
        filter,
        setGrid,
        isGrid
    } = useContext(context) as IBaseContextType<T, F>;
    let isHidden = dataView.length > 0;
    const [t] = useTranslation("common");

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
                        placeholder={t("search")!}
                        onChange={debounce((value) => {
                            filter.query = value.target.value;
                            onRefresh()
                        }, 500)}
                    />
                </div>

                <div className='flex flex-row items-center'>
                    <ButtonIcon
                        icon='numberedlist-outline'
                        size='small'
                        onClick={() => {
                            setGrid(false);
                        }}
                        color={!isGrid ? Colors.blue[500] : Colors.gray[500]}
                    />
                    <ButtonIcon
                        icon='grid'
                        size='small'
                        onClick={() => {
                            setGrid(true);
                        }}
                        color={isGrid ? Colors.blue[500] : Colors.gray[500]}
                    />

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
                                {!isHidden && (
                                    <>
                                        <span className='text-lmd font-medium'>
                                            {dataSort?.find((x) => x.key === filter.sort)?.label}
                                        </span>
                                        <IconBase icon='arrowdown' size={'16px'} />
                                    </>
                                )}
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
};
