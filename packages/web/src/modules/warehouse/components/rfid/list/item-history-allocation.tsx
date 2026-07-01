import { Dropdown } from "antd";
import { useManagementRFIDContext } from "core-modules";
import { AllocationOption, AllocationStatus } from "core/src/based/servers/params/allocation-rfid.param";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ButtonIcon } from "web-components";
interface IProps {
    item: any;
    close: () => void;
}
export const ItemRFIDHistoryAllocation = observer(({ item, close }: IProps) => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "history_allocation" });
    const [t2] = useTranslation("tag-rfid", { keyPrefix: "allocation" });
    const { setItemUpdate, setAllocation } = useManagementRFIDContext();
    const onUpdate = () => {
        setItemUpdate(item);
        setAllocation(true);
        close()
    }

    return <div className="flex flex-row h-12 w-full flex-none text-gray-700 items-center pr-3">
        <div className="w-[20%] h-full px-3 flex flex-row items-center">
            <span className="font-medium">{item.code}</span>
        </div>
        <div className="w-[20%] h-full px-3 flex flex-row items-center">
            <span>{item.created_by_name}</span>
        </div>
        <div className="w-[20%] h-full px-3 flex flex-row items-center flex-none">
            {item.type === AllocationOption.RFID &&
                <span>{t2("option_rfid")}</span>
            }
            {item.type === AllocationOption.PRODUCT &&
                <span>{t2("option_product")}</span>
            }
        </div>
        <div className="w-[20%] h-full px-3 flex flex-row items-center">
            <span>{moment(item.created_at).format("DD/MM/YYYY")}</span>
        </div>
        <div className="w-[20%] h-full px-3 flex flex-row items-center ">
            {item.status === AllocationStatus.NEW && <span>{t('new')}</span>}
            {item.status === AllocationStatus.INPROGESS && <span>{t('check')}</span>}
            {item.status === AllocationStatus.COMPLETED && <span>{t('done')}</span>}
            {item.status === AllocationStatus.CANCEL && <span>{t('cancel')}</span>}
            {item.status === AllocationStatus.DRAFT && <span>{t('darft')}</span>}
        </div>
        <Dropdown
            menu={{
                items: [
                    {
                        key: "0",
                        label: t('update'),
                        onClick: () => { onUpdate() }
                    },
                    {
                        key: "1",
                        label: t('reject'),
                        onClick: () => { }
                    },
                ]
            }}
            placement="bottomRight"
            trigger={["click"]}
        >
            <ButtonIcon icon="more-2" size="xs" />
        </Dropdown>
    </div>
})