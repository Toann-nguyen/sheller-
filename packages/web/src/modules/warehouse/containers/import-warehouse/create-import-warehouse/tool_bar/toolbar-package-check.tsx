import { Dropdown } from "antd";
import { WarehouseImportProductsContextType } from "core-modules";
import { PackageImportExtend } from "core-server";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";

interface IProps {
    context?: any
}

export const ToobarPackageCheck = observer(({ context }: IProps) => {
    const [t] = useTranslation("common");
    const { data } = useContext(context) as WarehouseImportProductsContextType

    const onToggleSelect = (newValue) => {
        data.map((item) => {
            item.packages?.map((x) => {
                x.selected = newValue;
            })
        })
    }

    let isSelect = false;
    let selectAll = false;
    let packages: PackageImportExtend[] = [];
    data?.forEach((item) => {
        packages = packages.concat(item.packages || []);
    })
    if (packages.filter(x => x.selected).length > 0 && packages.filter(x => x.selected).length < packages.length) {
        isSelect = true;
    }
    if (packages.filter(x => x.selected).length == packages.length) {
        selectAll = true;
    }

    const onSelectOption3 = () => {
        data?.map((item) => {
            item.packages?.map((x => {
                if (x?.selected) {
                    x.quality = t("quality_good")!
                }
            }))
        })
    }

    const onSelectOption4 = () => {
        data?.map((item) => {
            item.packages?.map((x => {
                if (x?.selected) {
                    x.quality = t("quality_bad")!
                }
            }))
        })
    }

    const onReset = () => {
        data?.map((item) => {
            item.packages?.map((x => {
                x.quality = undefined;
            }))
        })
    }

    return <div className="px-3 h-10 flex-none border-b flex flex-row justify-between">
        <div className="flex flex-row space-x-2 text-xs items-center">
            {!selectAll &&
                <button
                    onClick={() => onToggleSelect(true)}
                >
                    <span className=" text-blue-400">{t('select_all')}</span>
                </button>
            }
            {(isSelect) &&
                <span>{t("or").toLocaleLowerCase()}</span>
            }
            {(selectAll || isSelect) &&
                <button
                    onClick={() => onToggleSelect(false)}
                >
                    <span className=" text-blue-400">{t('unselect_all')}</span>
                </button>
            }
        </div>
        {(selectAll || isSelect) &&
            <Dropdown
                menu={{
                    items: [
                        {
                            key: "2",
                            label: t("quality_good"),
                            onClick: () => onSelectOption3()
                        },
                        {
                            key: "3",
                            label: t("quality_bad"),
                            onClick: () => onSelectOption4()
                        },
                        {
                            key: "4",
                            label: t("reset_value"),
                            onClick: () => onReset()
                        }
                    ]
                }}
            >
                <button>
                    <span className=" text-blue-400 text-xs underline">{t('fast_select_value')}</span>
                </button>
            </Dropdown>
        }
    </div>
})