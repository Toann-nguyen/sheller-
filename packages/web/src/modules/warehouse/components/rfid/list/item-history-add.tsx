import { Dropdown } from "antd";
import { RFIDHistoryAddModel, RFIDHistoryStatus } from "core-model";
import { useManagementRFIDContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ButtonIcon } from "web-components";
interface IProps {
    item: RFIDHistoryAddModel;
    close: () => void;
}
export const ItemRFIDHistory = observer(({ item, close }: IProps) => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "history_add_tag" });
    const { setItemUpdate, setCreateOrUpdate } = useManagementRFIDContext();
    const onUpdate = () => {
        setItemUpdate(item);
        setCreateOrUpdate(true);
        close()
    }
    return <div className="flex flex-row h-12 w-full flex-none text-gray-700 items-center pr-3">
        <div className="w-[40%] h-full px-3 flex flex-row items-center">
            <span className="font-medium">{item.code}</span>
        </div>
        <div className="w-[15%] h-full px-3 flex flex-row items-center">
            <span>{item.created_by_name}</span>
        </div>
        <div className="w-[15%] h-full px-3 flex flex-row items-center">
            <span></span>
        </div>
        <div className="w-[15%] h-full px-3 flex flex-row items-center">
            <span>{moment(item.created_at).format("DD/MM/YYYY")}</span>
        </div>
        <div className="w-[15%] h-full px-3 flex flex-row items-center ">
            {item.status === RFIDHistoryStatus.STATUS_NEW && <span>{t('new')}</span>}
            {item.status === RFIDHistoryStatus.STATUS_IN_PROGRESS && <span>{t('check')}</span>}
            {item.status === RFIDHistoryStatus.STATUS_COMPLETED && <span>{t('done')}</span>}
            {item.status === RFIDHistoryStatus.STATUS_CANCELED && <span>{t('cancel')}</span>}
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