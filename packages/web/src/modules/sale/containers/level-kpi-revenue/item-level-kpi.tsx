import { Dropdown, Modal } from "antd";
import classNames from "classnames";
import { currencyFormat } from "core-common";
import { LevelKPIDetailModel } from "core-model";
import { useLevelKPIContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { IconBase, Toast } from "web-components";

interface IItemLevelProps {
    item: LevelKPIDetailModel;
    length: number;
}
export const ItemLevelKPI = observer(({ item, length }: IItemLevelProps) => {
    const [t] = useTranslation("kpi", { keyPrefix: "level_kpi" });
    let { data, deleteLevel, updateLevel } = useLevelKPIContext();
    const onDelete = async () => {
        const onOk = async () => {
            showLoading();
            let res = await deleteLevel(item.id!);
            hideLoading();
            if (res.status) {

            } else {
                Toast(res.message!, "error")
            }
        }
        Modal.confirm({
            title: t("warning") || "",
            icon: null,
            content: t("confirm_delete_level") || "",
            okText: t("confirm") || "",
            cancelText: t("cancel") || "",
            onOk: () => onOk(),
        });
    }

    const onUpdateLevel = async () => {
        showLoading()
        let res = await updateLevel(item);
        hideLoading()
        if (res.status) {

        } else {
            Toast(res.message!, "error")
        }
    }

    return <div className="flex flex-row items-center border-l font-medium group">
        <div className="w-44 h-10 flex-none flex flex-row items-center px-3 border-r border-b">
            <input className="focus:outline-none border-b hover:outline-none w-full text-left"
                placeholder=""
                onChange={(e) => item.level_name = e.target.value}
                value={item.level_name || ""}
                onBlur={() => {
                    onUpdateLevel()
                }}
            />
        </div>

        <div className="w-[162px] h-10 flex-none flex flex-row items-center px-3 border-r border-b">
            <Dropdown
                trigger={['click']}
                menu={{
                    items: data.targetRevenues.map(x => {
                        return {
                            key: x.id,
                            label: currencyFormat(x.target_mark),
                            onClick: () => {
                                item.target_mark_id = x.id;
                                onUpdateLevel()
                            }
                        }
                    })
                }}
            >
                {item.target_mark_id ?
                    <div className="cursor-pointer border-b w-full">
                        <span>{currencyFormat(data.targetRevenues.find(x => x.id === item.target_mark_id)?.target_mark)}</span>
                    </div>
                    :
                    <span className="cursor-pointer  border-b w-full text-gray-500 font-normal">{t('select_target')}</span>
                }

            </Dropdown>
        </div>
        <div className="w-44 h-10 px-3  flex-none flex flex-row items-center justify-center border-r border-b">
            <input
                className="focus:outline-none hover:outline-none w-10 text-center bg-white" placeholder="0"
                onChange={(e) => {
                    if (isNaN(Number(e.target.value))) {
                        item.commission = 0;
                    }
                    else {
                        if (Number(e.target.value) > 100) {
                            item.commission = 100;
                        } else {
                            item.commission = Number(e.target.value)
                        }
                    }
                }}
                disabled
                value={item.commission || ""}
            />
            <span>%</span>
        </div>
        {data.targetRevenues.map((target, index) =>
            <ItemTarget target={target} item={item} key={index} />
        )}
        <div className="px-3 w-44 flex items-center flex-none border-b border-r h-10">
            {length > 1 &&
                <button onClick={onDelete} className="text-gray-500 group-hover:visible invisible hover:text-red-400">
                    <IconBase icon="delete-outline" size={16} color={"currentColor"} />
                </button>
            }
        </div>
    </div>
})

interface IItemTargetProps {
    target: { id: number, target_mark: string };
    item: LevelKPIDetailModel;

}
const ItemTarget = observer(({ target, item }: IItemTargetProps) => {
    const [t] = useTranslation("kpi", { keyPrefix: "level_kpi" });
    let { updateLevel } = useLevelKPIContext();
    const [isValid, setIsValid] = useState(true);

    const onUpdateLevel = async () => {
        showLoading();
        let res = await updateLevel(item);
        hideLoading();
        if (res.status) {
            setIsValid(true);
        } else {
            Toast(res.message!, "error");
            setIsValid(false);
        }
    };

    function isDecimal(value) {
        return /^-?\d+(\.\d+)?$/.test(value);
    }

    const onChange = (value: string) => {
        let criteria = item.criteria_commission?.find(x => x.target_mark_id === target.id);
        let valueTemp = value !== "" && isDecimal(value) ? Number(value) : 0;

        if (!criteria) {
            item.criteria_commission = [...item.criteria_commission, { target_mark_id: target.id, commission: valueTemp }];
        } else {
            criteria.commission = valueTemp;
        }
    };

    return (
        <div className={classNames("border-b flex-none w-44 justify-center h-10 px-3 flex flex-row items-center border-r")}>
            <input
                type="number"
                step={0.01}
                className={classNames("appearance-none focus:outline-none border-b hover:outline-none w-10 text-center", {
                    "border-red-300": !isValid
                })}
                placeholder="0"
                onChange={(e) => {
                    onChange(e.target.value);
                }}
                value={item.criteria_commission.find(x => x.target_mark_id === target.id)?.commission || ""}
                onBlur={() => {
                    onUpdateLevel();
                }}
            />
            <span>%</span>
        </div>
    );
});