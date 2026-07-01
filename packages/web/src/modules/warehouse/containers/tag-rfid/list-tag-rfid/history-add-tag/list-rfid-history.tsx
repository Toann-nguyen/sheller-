import { StatusSortrOrderProcess } from "core-assets";
import { RFIDHistoryAddModel } from "core-model";
import { FilterRFIDHistoryAddType, RFIDHistoryAddContext, RFIDHistoryAddProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemRFIDHistory } from "src/modules/warehouse/components/rfid/list/item-history-add";
// import { RFIDFilterDefault } from "./rfid-filter-default";
interface IProps {
    type: number;
    close: () => void;
}
export const RFIDListHistory = observer(({ type, close }: IProps) => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "history_add_tag" });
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
        <RFIDHistoryAddProvider type={type}>
            <BaseList2<RFIDHistoryAddModel, FilterRFIDHistoryAddType>
                header={null}
                renderItem={(item, index) => <ItemRFIDHistory item={item} close={close} />}
                context={RFIDHistoryAddContext}
                label={t('history').toLocaleLowerCase() || ''}
                dataSort={dataSort}
            />
        </RFIDHistoryAddProvider>
    );
})