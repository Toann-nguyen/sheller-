import classNames from "classnames";
import { ExportWarehouseModelExtend, PackageImportExtend } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Toast } from "web-components";
import { DropDownPackageRefund } from "./dropdown-package-refund";
import { ItemPackageDefaultStep1 } from "./items-default/item-package-default-step1";

interface IProps {
    index: number;
    item: ExportWarehouseModelExtend;
    context?: any;
}

export const PackageRefExportBillAtRollbackStep1 = observer(({ index, item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    const onSelectRefundProduct = (value: PackageImportExtend) => {
        if (item.packages?.find(x => x.id == value.id)) {
            return Toast(t("package_already_exist"), "warning");
        }
        item.packages = [...item.packages || [], value]
    }

    return (
        <div className={classNames('w-full flex flex-col', { 'mt-1': index == 0 })}>
            <div className="flex flex-row justify-between items-center border-b px-3 h-12 flex-none bg-gray-50">
                <div className="flex-none flex flex-col py-2 ">
                    <span className="font-medium">{item.code}</span>
                    <span className="text-gray-700 text-xs">{t("created_at_order")}: {moment(item.created_at).format('HH:mm DD/MM/YYYY')}</span>
                </div>
                <div className="flex flex-row items-center">
                    <span className="font-medium text-lmd">{t("refund")}: {item?.packages?.length}/</span>
                    <DropDownPackageRefund
                        label={t("package")}
                        data={item.rollback_item_refund}
                        onSelect={(value) => {
                            onSelectRefundProduct(value)
                        }}
                    />
                </div>
            </div>
            <div className="flex flex-col space-y-1">
                {item.packages?.map((obj, i) =>
                    <ItemPackageDefaultStep1
                        hasDeleteButton={true}
                        key={i}
                        index={i}
                        item={obj}
                        parent={item} />
                )}
            </div>
        </div >
    );
})
