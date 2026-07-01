import { Dropdown } from "antd";
import { StatusSortrOrderProcess } from "core-assets";
import { ManagerDeviceRFIDContext, ManagerDeviceRFIDContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ButtonIcon, IconBase } from "web-components";

interface IProps {
}
export const SearchBarDeviceRFID = observer(({ }: IProps) => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "manager_device_rfid" });
    const { filter, onRefresh, pageSize, indexPage, onPrev, onNext, total } = useContext(ManagerDeviceRFIDContext) as ManagerDeviceRFIDContextType;
    const dataSort = [
        {
            key: '-' + StatusSortrOrderProcess.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusSortrOrderProcess.created_at,
            label: t('created_at_old') || ''
        },
    ];

    let pageSizeTemp = pageSize * indexPage;
    if (pageSize * indexPage >= total) {
        pageSizeTemp = total;
    }
    let showIndexTemp = 1;
    if (indexPage > 1) {
        showIndexTemp = indexPage * pageSize - pageSize;
    }

    return <div className="flex flex-col w-full rounded">
        <div className="flex flex-row h-[48px] px-3 w-full items-center justify-between border-b">
            <input className="w-2/5 h-[36px] border border-gray-300 rounded px-2 focus:outline-none"
                placeholder={t("search")!}
                value={filter.query}
                onChange={(e) => {
                    filter.query = e.target.value;
                    onRefresh();
                }}
            />
            <Dropdown
                menu={{
                    items: dataSort,
                    onClick: (item) => {
                        filter.sort = item.key;
                        onRefresh();
                    },
                    selectedKeys: [String(filter.sort)],
                }}
            >
                <div className="cursor-pointer flex flex-row items-center space-x-1">
                    <IconBase icon="sort-outline" size={16} />
                    <span>{dataSort.find(x => filter.sort === x.key)?.label}</span>
                    <IconBase icon="arrowdown" size={16} />
                </div>

            </Dropdown>
        </div>
        <div className="h-8 w-full bg-gray-50 flex flex-row items-center justify-end">
            <span className='text-xs mr-2 text-gray-800'>
                {showIndexTemp}-{pageSizeTemp} {t('of')} {total} {t("device")}
            </span>
            <ButtonIcon icon='arrowleft' onClick={onPrev} size='xs' className='bg-gray-50'
                disabled={indexPage === 1}
            />
            <ButtonIcon icon='arrowright' onClick={onNext} size='xs' className='bg-gray-50'
                disabled={pageSize * indexPage >= total}
            />
        </div>
    </div>
})