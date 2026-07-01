import { Dropdown, Modal, Tooltip } from "antd";
import classNames from "classnames";
import { PosTabModel } from "core-model";
import { usePosManagementContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from 'mobx-react';
import { OverlayScrollbarsComponent } from "overlayscrollbars-react";
import { useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { AddProductPos } from "./add-product/add-product";
const { confirm } = Modal;

export const ManualMode = observer(() => {
    const divRef = useRef<HTMLDivElement>(null)
    const { t, i18n, ready } = useTranslation("pos")
    const { sessionStore } = useCoreStores();
    const { data, } = usePosManagementContext();
    const [isOpenProfile, setOpenProfile] = useState(false);
    const navigate = useNavigate();
    const [isOn, setIsOn] = useState(false);

    const onAddOrder = () => {
        let item = new PosTabModel()
        data.dataView = [...data.dataView, item];

        setTimeout(() => {
            data.activeTab = item.id;
        }, 300)
    }

    const onRemoveOrder = (id) => {
        confirm({
            title: t("warning"),
            content: t("you_sure_remove_order"),
            onOk() {
                data.dataView = data.dataView.filter(x => x.id !== id);
                data.activeTab = data.dataView[0].id;
            },
            onCancel() {
                console.log('Cancel');
            },
        });
    }

    const scanMode = [
        {
            icon: "pain-outline",
            id: "barcode",
            name: t("scan_barcode")
        },
        {
            icon: "barcodescanner-outline",
            id: "serial",
            name: t("span_serial")
        }
    ]

    const curentMode = useMemo(() => {
        return scanMode.find(el => el.id == data.scanCodeType)
    }, [data.scanCodeType])

    const dataSort = () => {
        return <div className="flex flex-col space-y-3 bg-white drop-shadow-md px-5 py-3">
            {scanMode.map((item, index) => (
                <button
                    onClick={() => {
                        if (item.id == "serial") {
                            return window.alert("Chức năng đang phát triển")
                        }
                        data.scanCodeType = item.id
                        setIsOn(false)
                    }}
                    key={index} className="space-x-1 text-start">
                    <IconBase icon={item.icon} size={"16px"} />
                    <span>{item.name}</span>
                </button>
            ))}
        </div>
    }
    return (
        <div className="flex flex-row items-center w-full overflow-x-auto overflow-y-hidden">
            <AddProductPos />
            <div className="flex justify-center items-center px-1">
                <Tooltip placement="bottom" title={t("exchange_qr")} overlayClassName="text-xs">
                    <Dropdown
                        placement="bottomRight"
                        trigger={['click']}
                        open={isOn}
                        dropdownRender={()=>dataSort()!}
                        onOpenChange={(value) => setIsOn(value)}
                    >
                        <button className='space-x-1 flex flex-row items-center'>
                            <span className='text-lmd font-medium space-x-1'>
                                <IconBase icon={curentMode?.icon ?? "pain-outline"} size={"20px"} color={Colors.white} />
                                <span className="">{curentMode?.name} (F10)</span>
                            </span>
                            <IconBase icon='arrowdown' size={'16px'} color={Colors.white} />
                        </button>
                    </Dropdown>
                </Tooltip>
            </div>
            <OverlayScrollbarsComponent defer
                options={{
                    overflow: { x: "scroll" }
                }}
            >
                <div className="flex flex-row w-full ">
                    {data.dataView.map((item, index) =>
                        <button
                            onClick={() => data!.activeTab = item.id}
                            className={classNames("flex-none flex flex-row items-center justify-center space-x-1",
                                { "w-[90px] h-[59px] bg-white text-green-500": data!.activeTab == item.id },
                                { "w-[90px] h-[48px] m-1 bg-green-200 rounded": data!.activeTab !== item.id }
                            )}>
                            <span>{t("order")} {index + 1}</span>
                            <button onClick={(e) => {
                                onRemoveOrder(item.id)
                                e.stopPropagation();
                            }}>
                                <IconBase icon="xclose-outline" size={16} color={"currentColor"} />
                            </button>
                        </button>
                    )}
                </div>
            </OverlayScrollbarsComponent>
            <button className="px-2" onClick={onAddOrder}>
                <IconBase icon="add-outline" color={Colors.white} size={"20px"} />
            </button>

        </div>
    )
})
