import { StatusSortrOrderProcess } from "core-assets";
import { RFIDModel } from "core-model";
import { RFIDContext, RFIDProvider, WarehouseSaleOrdersContextType } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemRFID } from "src/modules/warehouse/components/rfid/list/item-rfid";
import { RFIDListTitle } from "src/modules/warehouse/components/rfid/list/rfid-list-title";
import { RFIDFilterDefault } from "./rfid-filter-default";
interface IProps {
    type: number;
}
export const RFIDList = observer(({ type }: IProps) => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "list" });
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
        <RFIDProvider type={type}>
            <BaseList2<RFIDModel, WarehouseSaleOrdersContextType>
                filterDefault={<RFIDFilterDefault />}
                header={null}
                renderItem={(item, index) => <ItemRFID item={item} />}
                renderTitle={<RFIDListTitle />}
                context={RFIDContext}
                label={t('tag').toLocaleLowerCase() || ''}
                dataSort={dataSort}
            />
        </RFIDProvider>
    );
})