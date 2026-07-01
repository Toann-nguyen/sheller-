import { Modal } from "antd";
import classNames from "classnames";
import { currencyFormat } from "core-common";
import { useLevelKPIContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { IconBase, Toast } from "web-components";
import { ItemLevelKPI } from "./item-level-kpi";
interface IProps {
}

export const LevelKPIRevenueContainer = observer(({ }: IProps) => {
    const [t] = useTranslation("kpi", { keyPrefix: "level_kpi" });
    let { data, addLevel, addRevenueTarget, updateRevenueTarget, deleteRevenueTarget } = useLevelKPIContext();
    const [isAdd, setAdd] = useState<boolean>(false);

    const onBlurRevenue = async (e) => {
        if (!isNaN(e.target.value)) {
            showLoading()
            let res = await addRevenueTarget(e.target.value);
            hideLoading()
            if (res.status) {
                setAdd(false);
            } else {
                Toast(res.message!, "error")
            }

        }
    }

    const onUpdateRevenueTarget = async (id: number, value: number) => {
        showLoading()
        let res = await updateRevenueTarget(id, value);
        hideLoading()
        if (res.status) {
            setAdd(false);
        } else {
            Toast(res.message!, "error")
        }
    }

    const onDeleteRevenueTarget = async (id: number) => {
        const onOk = async () => {
            showLoading()
            let res = await deleteRevenueTarget(id);
            hideLoading()
            if (res.status) {
                setAdd(false);
            } else {
                Toast(res.message!, "error")
            }
        }
        Modal.confirm({
            title: t("warning") || "",
            icon: null,
            content: t("confirm_delete_target") || "",
            okText: t("confirm") || "",
            cancelText: t("cancel") || "",
            onOk: () => onOk(),
        });
    }

    return <div className="w-full h-full flex flex-col overflow-y-auto overflow-x-auto">
        <div className="flex flex-row items-center border-l font-medium">
            <div className="w-44 h-10 flex-none flex flex-row items-center px-3 border-r border-y">
                <span>Level</span>
            </div>
            <div className="w-[162px] h-10  flex-none flex flex-row items-center px-3 border-r border-y">
                <span>{t('target_revenue')}</span>
            </div>
            <div className="w-44 h-10 px-3  flex-none flex flex-row items-center justify-center border-r border-y">
                <span>{t('discount')}</span>
            </div>
            {data.targetRevenues.map((item, index) =>
                <InputEditLevel value={item.target_mark} key={index}
                    onChange={(value) => { item.target_mark = value }}
                    onDelete={() => {
                        onDeleteRevenueTarget(item.id)
                    }}
                    onBlur={() => {
                        onUpdateRevenueTarget(item.id, Number(item.target_mark))
                    }}
                />
            )}
            {isAdd ?
                <div className="px-3 w-44 flex items-center flex-none border-y border-r h-10">
                    <input className="focus:outline-none border-b hover:outline-none w-full text-center"
                        placeholder="0"
                        onBlur={onBlurRevenue}
                    />
                </div>
                :
                <button
                    onClick={() => setAdd(true)}
                    className="px-3 w-44 flex items-center flex-none border-y border-r h-10">
                    <IconBase icon="add-outline" size={16} color={Colors.blue[400]} />
                </button>
            }

        </div>
        {data.listLevels.map((item, index) =>
            <ItemLevelKPI key={index} item={item} length={data.listLevels.length} />
        )}
        <div
            onClick={async () => {
                showLoading()
                await addLevel()
                hideLoading()
            }}
            className="h-10 px-3 flex flex-row items-center space-x-1 cursor-pointer">
            <IconBase icon="add-outline" size={16} color={Colors.blue[400]} />
            <span className="text-blue-400">{t("add_level")}</span>
        </div>
    </div>
})

const InputEditLevel = ({ value, onChange, onDelete, onBlur }) => {
    const [isEdit, setEdit] = useState(false);
    if (isEdit) {
        return <div className={classNames(" border-y flex-none w-44 justify-center h-10 px-3 flex flex-row items-center border-r")}>
            <input className="focus:outline-none border-b hover:outline-none w-2/3 text-center"
                placeholder="0"
                autoFocus
                onChange={(e) => onChange(e.target.value)}
                value={value || ""}
                onBlur={() => {
                    setEdit(false);
                    onBlur()
                }}
            />
        </div>
    }
    return <div onClick={() => setEdit(true)}
        className={classNames("cursor-pointer group relative border-y flex-none w-44 justify-center h-10 px-3 flex flex-row items-center border-r")}>
        <span>{currencyFormat(value)}</span>
        <div onClick={(e) => {
            onDelete()
            e.stopPropagation()
        }}
            className="cursor-pointer absolute right-2 group-hover:visible invisible text-gray-500 hover:text-red-400">
            <IconBase icon="delete-outline" size={16} color={"currentColor"} />
        </div>
    </div>
}
