import { ExportWarehouseModelExtend } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ItemPackageDefaultStep2 } from "./items-default/item-package-default-step2";

interface IProps {
    index: number;
    item: ExportWarehouseModelExtend;
    context?: any;
}

export const PackageRefExportBillAtRollbackStep2 = observer(({ index, item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    return (
        <div className={'w-full flex flex-col group2'}>
            <div className="flex flex-row justify-between items-center border-b px-3 h-12 flex-none">
                <div className="flex-none flex flex-col py-2 ">
                    <span className="font-medium">{item.code}</span>
                    <span className="text-gray-700 text-xs">{t("created_at_order")}: {moment(item.created_at).format('HH:mm DD/MM/YYYY')}</span>
                </div>
            </div>
            <div className="flex flex-col space-y-1">
                {item.packages?.map((obj, i) =>
                    <ItemPackageDefaultStep2
                        key={i}
                        index={i}
                        item={obj}
                    />
                )}
            </div>
        </div >
    );
})
