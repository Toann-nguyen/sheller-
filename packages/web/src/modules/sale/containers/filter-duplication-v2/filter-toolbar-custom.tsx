import { Dropdown, Tooltip } from "antd";
import { DuplicationContactContextType } from "core-modules";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ButtonIcon, IconBase } from "web-components";

interface IProps<T, F> {
    label?: string;
    context?: any;
    deleteMulti?: boolean;
    printBarcode?: boolean;
}
export const FilterToolbarSortingDupplicateCustom = <T, F>({ label, context, deleteMulti, printBarcode }: IProps<T, F>) => {
    const { indexPage, pageSize, setPageSize, onRefresh, filter, total, onNext, onPrev, data, dataSelect, setDataSelect, onDelete } = useContext(
        context
    ) as DuplicationContactContextType
    const [t, i18n, ready] = useTranslation('common');

    let pageSizeTemp = pageSize * indexPage;
    if (pageSize * indexPage >= total) {
        pageSizeTemp = total;
    }
    let showIndexTemp = 1;
    if (indexPage > 1) {
        showIndexTemp = indexPage * pageSize - pageSize;
    }

    return (
        <div className='h-[32px] min-w-[440px] flex-none px-3 flex justify-between items-center bg-gray-50 border-b border-gray-100'>
            <div className='flex flex-row space-x-1 items-center'>
                <Tooltip title={t("refresh")}>
                    <span>
                        <ButtonIcon
                            onClick={onRefresh}
                            icon='refresh-outline'
                            size='xs'
                        />
                    </span>
                </Tooltip>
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
                <span className='text-xs text-gray-700'>{label ? label : ''}</span>
            </div>
            {total > 0 && (
                <div className='flex flex-row items-center'>
                    <span className='text-xs mr-2 text-gray-800'>
                        {showIndexTemp}-{pageSizeTemp} {t('of')} {total} {label ? label : ''}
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
    );
};