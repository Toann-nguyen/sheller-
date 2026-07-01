import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import Icon from "@mdi/react";
import { Dropdown } from "antd";
import classNames from "classnames";
import { useCreateAutomaticOrderContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, InputEditing } from "web-components";
import { Payments } from "./condition/payments";
import { Shipping } from "./condition/shipping";
import { Sources } from "./condition/source";

export const InfoBasic = observer(() => {
    const [t, i18n, ready] = useTranslation('automatic-process-order')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const { data, onSubmit, onUpdate, onClear, initDataUpdate } = useCreateAutomaticOrderContext()
    const [condition, setCondition] = useState<number[]>([])
    const menuCondition = [
        {
            key: 1,
            label: t("condition_channel/sale")
        },
        {
            key: 2,
            label: t("condition_payment")
        },
        {
            key: 3,
            label: t("condition_shipping"),
        }

    ]
    const radioGroupData = [
        { value: 0, label: t("lock") },
        { value: 1, label: t("active") }
    ]
    const onSelectCondition = (key) => {
        setCondition([...condition, key]);
    }
    const removeCondition = (key) => {
        const updatedCondition = condition.filter(item => item !== key);
        setCondition(updatedCondition);
    }
    const renderDropdown = () => {
        return <div className="space-y-2 flex flex-col w-[240px] border shadow-lg bg-white">
            {menuCondition.map(temp => <button onClick={() => onSelectCondition(temp.key)}
                className={classNames("flex space-x-2 hover:bg-gray-100  p-1", "text-gray- ")} >
                <button> <IconBase icon={"add-outline"} size={"12px"} /></button>
                <span>{temp.label} </span>
            </button>)}
        </div>
    }



    return <div className=" w-1/2 p-3">
        <span className="font-medium p-2">1. {t("info")}</span>
        <div className="flex space-x-2 p-2">
            <span className="w-[70px] text-end ">{t("name")}: </span>
            <InputEditing
                value={data.name}
                className=" text-llg "
                placeholder={t("enter_name")!}
                onChange={(e) => data.name = e!}
            />
        </div>
        <div className="flex space-x-2 p-2">
            <span>{t("status")}: </span>
            {radioGroupData.map((item, index) =>
                <div>
                    <button onClick={() => data.is_active = item.value}
                        className="flex items-center space-x-1" key={index}>
                        <div className='w-6 h-6 flex flex-none justify-center items-center hover:bg-gray-200 active:bg-gray-200 active:border-gray-300 active:border rounded-full'>
                            {item.value !== data.is_active ?
                                <Icon path={mdiRadioboxBlank}
                                    size={"12px"} color={Colors.gray[800]}
                                />
                                :
                                <Icon path={mdiRadioboxMarked}
                                    size={"12px"} color={Colors.blue[600]}
                                />
                            }
                        </div>
                        <div className='flex space-x-1 items-center'>
                            <span className={item.value === data.is_active ? "text-black text-md" : "text-gray-900 text-md"}>{item.label}</span>
                        </div>
                    </button>
                </div>
            )}
        </div>
        <div className="flex justify-between py-3 items-center">
            <span className="font-medium p-2 ">3. {t("condition")}</span>
            <Dropdown
                overlayStyle={{ zIndex: 99999 }}
                placement='bottomRight'
                trigger={['click']}
                dropdownRender={() => renderDropdown()}
                open={isActiveDropdonw}
                onOpenChange={(value) => setActiveDropdonw(value)}
            >
                <button className="pr-10" onClick={() => setActiveDropdonw(!isActiveDropdonw)}>
                    <IconBase icon="add-outline" size={"14px"} color={Colors.blue[500]} />
                </button>
            </Dropdown>
        </div>
        <div className="w-full">
            {condition.includes(1) && (
                <Sources removeCondition={removeCondition} />
            )}
            {condition.includes(2) && (
                <Payments removeCondition={removeCondition} />
            )}
            {condition.includes(3) && (
                <Shipping removeCondition={removeCondition} />

            )}
            {condition.length === 0 && <div className="flex justify-center items-center text-gray-300">
                {t("not_condition")}
            </div>}
        </div>
    </div>

})