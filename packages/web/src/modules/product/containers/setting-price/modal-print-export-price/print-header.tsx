import classNames from "classnames";
import { useWarehosuePrintBillContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

interface IProps {
    totalItems?: number;
}

export const PrintHeader = observer(({ totalItems }: IProps) => {
    const { dataPrint } = useWarehosuePrintBillContext()
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'print_export_price' });

    return (
        <div className={classNames('w-full h-[84px] flex-none flex flex-row items-center justify-between pl-8',
            { "bg-green-500": dataPrint.is_profresinal },
        )}>
            <span className={classNames(
                "font-semibold text-xl  uppercase",
                { "text-black": !dataPrint.is_profresinal },
                { "text-white": dataPrint.is_profresinal },
            )}>{t("title")}</span>
            {<div className={classNames('min-w-[148px] h-full flex flex-col items-center justify-center text-black',
                { "bg-green-600 text-white": dataPrint.is_profresinal },
            )}>
                <span className="text-lsm">{t('total')}</span>
                <span className="font-medium text-llg ">{totalItems ?? 0}</span>
            </div>}
        </div>
    )
})
