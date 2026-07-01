import { Dropdown } from "antd";
import { InventoryReportContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ButtonIcon, IconBase } from "web-components";
import { DropdownSelectWarehouse } from "web-container";

interface IProps {
    context: any;
}

export const FilterToolbarInventoryReport = observer(({ context }: IProps) => {
    const { t, } = useTranslation("inventory-report");
    const { filter, total, pageSize, onRefresh, setPageSize, indexPage, onNext, onPrev } = useContext(context) as InventoryReportContextType

    let pageSizeTemp = pageSize * indexPage;
    if (pageSize * indexPage >= total) {
        pageSizeTemp = total;
    }
    let showIndexTemp = 1;
    if (indexPage > 1) {
        showIndexTemp = indexPage * pageSize - pageSize;
    }

    return (
        <div className="w-full">
            <div className="flex items-center flex-row space-x-2 py-1 px-3">
                <span className="text-lmd">{t("warehouse")}: </span>
                <DropdownSelectWarehouse
                    onSelect={warehouse => {
                        filter!.warehosueId = warehouse.id
                    }}
                    warehouseId={filter!.warehosueId}
                    clear={() => {
                        filter.warehosueId = undefined
                    }}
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
            </div>
        </div>
    )
})