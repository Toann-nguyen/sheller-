import { Dropdown } from "antd";
import { useCreateExportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
interface IProps {
}
export const ToolbarPackageCheck = observer(({ }: IProps) => {
    const [t] = useTranslation("common");
    const { data } = useCreateExportWarehousesContext()

    const onToggleSelect = (newValue) => {
        data.packages.map((item) => {
            item.selected = newValue;
        })
    }

    let isSelect = false;
    let selectAll = false;

    if (data.packages?.filter(x => x.selected).length > 0 && data.packages?.filter(x => x.selected).length < data.packages?.length) {
        isSelect = true;
    }
    if (data.packages.filter(x => x.selected).length == data.packages?.length) {
        selectAll = true;
    }

    const onSelectOption3 = () => {
        data.packages = data.packages.map((item) => {
            if (item.selected) {
                item.quality = t("quality_good")!
            }
            return item
        })
    }

    const onSelectOption4 = () => {
        data.packages = data.packages.map((item) => {
            if (item.selected) {
                item.quality = t("quality_bad")!
            }
            return item
        })
    }

    const onReset = () => {
        data.packages = data.packages?.map((item => {
            item.quality = undefined;
            return item
        }))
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