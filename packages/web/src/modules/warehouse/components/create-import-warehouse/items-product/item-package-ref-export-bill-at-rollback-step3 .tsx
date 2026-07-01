import classNames from "classnames";
import { ExportWarehouseModelExtend } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ItemPackageDefaultStep3 } from "./items-default/item-package-default-step3";

interface IProps {
    index: number;
    item: ExportWarehouseModelExtend;
    context?: any;
}

export const PackageRefExportBillAtRollbackStep3 = observer(({ index, item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    return (
        <div className={classNames('w-full flex flex-col', { 'mt-1': index == 0 })}>
            <div className="flex flex-row justify-between items-center border-b px-3 h-12 flex-none">
                <div className="flex-none flex flex-col py-2 ">
                    <span className="font-medium">{item.code}</span>
                    <span className="text-gray-700 text-xs">{t("created_at_order")}: {moment(item.created_at).format('HH:mm DD/MM/YYYY')}</span>
                </div>
            </div>
            <div className="flex flex-col space-y-1">
                {item.packages?.map((obj, i) =>
                    <ItemPackageDefaultStep3
                        key={i}
                        index={i}
                        item={obj}
                    />
                )}
            </div>
        </div >
    );
})
