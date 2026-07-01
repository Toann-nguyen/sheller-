import { StatusSortrOrderProcess } from "core-assets";
import { RFIDHistoryAddModel } from "core-model";
import { RFIDHistoryAllocationContext, RFIDHistoryAllocationContextType, RFIDHistoryAllocationProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemRFIDHistoryAllocation } from "src/modules/warehouse/components/rfid/list/item-history-allocation";
// import { RFIDFilterDefault } from "./rfid-filter-default";
interface IProps {
    type: number;
    close: () => void;
}
export const AllocationRFIDListHistory = observer(({ type, close }: IProps) => {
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
        <RFIDHistoryAllocationProvider type={type}>
            <BaseList2<RFIDHistoryAddModel, RFIDHistoryAllocationContextType>
                header={null}
                renderItem={(item, index) => <ItemRFIDHistoryAllocation item={item} close={close} />}
                context={RFIDHistoryAllocationContext}
                label={t('history').toLocaleLowerCase() || ''}
                dataSort={dataSort}
            />
        </RFIDHistoryAllocationProvider>
    );
})