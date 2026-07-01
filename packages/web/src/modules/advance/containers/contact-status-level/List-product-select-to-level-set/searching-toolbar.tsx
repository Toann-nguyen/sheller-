import { Dropdown } from "antd";
import { ProductInLevelSetsContextType } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ButtonIcon, IconBase } from "web-components";

interface Iprops {
    context: any
}

export const SearchingToolBar = observer(({ context }: Iprops) => {
    const [t, i18n, ready] = useTranslation("contact-status-level");
    const { indexPage, pageSize, setPageSize, onRefresh, filter, total, onNext, onPrev } = useContext(context) as ProductInLevelSetsContextType
    let pageSizeTemp = pageSize * indexPage;
    if (pageSize * indexPage >= total) {
        pageSizeTemp = total;
    }
    let showIndexTemp = 1;
    if (indexPage > 1) {
        showIndexTemp = indexPage * pageSize - pageSize;
    }

    return (
        <div className='w-full h-auto flex-none flex flex-col'>
            <div className={
                'border border-gray-100 m-3 px-2 h-9 flex items-center rounded '
            }>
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
            <div className='h-[32px] min-w-[440px] flex-none px-3 flex justify-between items-center bg-gray-50 border-b border-gray-100'>
                <div className='flex flex-row space-x-1'>
                    <span className='text-xs text-gray-700'>{t('show')}:</span>
                    <Dropdown
                        trigger={["click"]}
                        menu={{
                            items: [
                                { key: 10, label: '10' },
                                { key: 25, label: '25' },
                                { key: 50, label: '50' },
                                { key: 100, label: '100' },
                            ],
                            selectable: true,
                            selectedKeys: [pageSize.toString()],
                            onClick: (item) => {
                                setPageSize(Number(item.key));
                                onRefresh();
                            }
                        }}>
                        <div className='px-1 flex flex-row items-center'>
                            <span className='text-xs text-black'>{pageSize}</span>
                            <IconBase icon='arrowdown' size={12} />
                        </div>
                    </Dropdown>
                    <span className='text-xs text-gray-700'>{t("product")}</span>
                </div>
                {total > 0 && (
                    <div className='flex flex-row items-center'>
                        <span className='text-xs mr-2 text-gray-800'>
                            {showIndexTemp}-{pageSizeTemp} {t('of')} {total} {t("product")}
                        </span>
                        <ButtonIcon icon='arrowleft' onClick={onPrev} size='xs' className='bg-gray-50'
                            disabled={indexPage === 1}
                        />
                        <ButtonIcon icon='arrowright' onClick={onNext} size='xs' className='bg-gray-50'
                            disabled={pageSize * indexPage >= total}
                        />
                    </div>
                )}
            </div>
        </div>
    )
})