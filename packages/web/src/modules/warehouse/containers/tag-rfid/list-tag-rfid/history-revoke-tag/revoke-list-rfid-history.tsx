import { StatusSortrOrderProcess } from "core-assets";
import { RFIDHistoryRevokeContext, RFIDHistoryRevokeProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemRFIDHistoryRevoke } from "src/modules/warehouse/components/rfid/list/item-history-revoke";
// import { RFIDFilterDefault } from "./rfid-filter-default";
interface IProps {
    close: () => void;
}
export const RevokeRFIDListHistory = observer(({ close }: IProps) => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "history_allocation" });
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
    return (
        <RFIDHistoryRevokeProvider >
            <BaseList2<any, any>
                header={null}
                renderItem={(item, index) => <ItemRFIDHistoryRevoke item={item} close={close} />}
                context={RFIDHistoryRevokeContext}
                label={t('history').toLocaleLowerCase() || ''}
                dataSort={dataSort}
            />
        </RFIDHistoryRevokeProvider>
    );
})