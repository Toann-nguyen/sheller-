import { Tabs } from "antd";
import classNames from "classnames";
import { CONTRACTS_TYPE } from "core-model";
import { useProcessingDetailOrderV3Context } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, IconBase } from "web-components";
import { ListReferenceContracts } from "./list-reference-contract";
import './style-contract.css';

interface IProps {
    onCloseModal: (v: boolean) => void;
    onSelect?: (item: any[]) => void
}

export const SelectReferenceContractModal = observer(({ onCloseModal, onSelect }: IProps) => {
    const [t, i18n, ready] = useTranslation("sale-order-detail");
    const { data, onUpdateTaxShippingAddress, onRefresh } = useProcessingDetailOrderV3Context()
    const [activeIndex, setActiveIndex] = useState<number>(0);
    const dataTab = [
        {
            id: CONTRACTS_TYPE.ALL,
            name: t("all"),
        },
        {
            id: CONTRACTS_TYPE.BUY,
            name: t("contract_buy"),
        },
        {
            id: CONTRACTS_TYPE.SELL,
            name: t("contract_sell"),
        },
        {
            id: CONTRACTS_TYPE.RULE,
            name: t("contract_rule"),
        },
        {
            id: CONTRACTS_TYPE.ADDENDUM,
            name: t("other"),
        },
    ]
    const renderTab = (type) => {
        return <ListReferenceContracts
            type={type} />
    }
    const onSaveSelect = async () => {
        onSelect && onSelect(data?.selected_contracts!);
    };

    return <div className=" relative w-full h-full flex flex-col bg-white ">
        <div className="h-[52px] border-b p-4 flex flex-row justify-between items-center">
            <span className=" font-medium text-llg">{t("select_reference_contract")}</span>
            <button onClick={() => onCloseModal(false)}>
                <IconBase icon="close-outline" size={"20px"} />
            </button>
        </div>
        <div className={"w-full h-full flex flex-col overflow-y-auto"}>
            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: 0, paddingBottom: 0, height: 32 }}
                onChange={(index) => setActiveIndex(Number(index))}
                tabBarGutter={0}
            >
                {dataTab.map((item, index) =>
                    <Tabs.TabPane
                        tab={
                            <div className={classNames('flex flex-row items-center space-x-1 px-3 ', { "border-b-1 rounded border-blue-600": activeIndex === index })}>
                                <span className={classNames('font-normal', { "text-blue-600": activeIndex === index })}>{item.name}</span>
                            </div>
                        }
                        key={String(index)}
                        className="w-full h-full"
                    >
                        <div className="w-full h-full">
                            {renderTab(item.id)}
                        </div>
                    </Tabs.TabPane>
                )}
            </Tabs>
        </div>
        <div className="w-full  bg-white gap-x-3 flex flex-row justify-end border-t py-2.5 px-3">
            <ButtonBase
                onClick={() => onCloseModal(false)}
                label={t("cancle")!} size="xs" />
            <ButtonBase
                onClick={() => onSaveSelect()}
                template="ActionBlue"
                label={t("confirm")!} size="xs" iconLeft="done-outline" />
        </div>
    </div>
})