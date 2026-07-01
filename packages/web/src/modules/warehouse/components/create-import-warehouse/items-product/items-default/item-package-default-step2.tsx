import { Modal } from "antd"
import { useCreateImportWarehousesContext } from "core-modules"
import { PackageImportExtend } from "core-server"
import { observer } from "mobx-react"
import { useEffect, useState } from "react"
import Barcode from "react-barcode"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { CheckBox, IconBase } from "web-components"
import { ModalPackageDetail } from "web-container"
import { BaseClickRightMenuQuality } from "../click-right-menu-quality"

interface IProps {
    index: number
    item: PackageImportExtend
}

export const ItemPackageDefaultStep2 = observer(({ index, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateImportWarehousesContext()
    const [closeModal, setCloseModal] = useState(false);

    const [showAction, setShowAction] = useState<boolean>(false);
    const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });

    const hideMenu = () => {
        setShowAction(false)
    }

    useEffect(() => {
        window.eventEmiter.on('hide_menu', hideMenu)
        return () => {
            window.eventEmiter.off('hide_menu', hideMenu)
        }
    }, []);

    const handleContextMenu = (e) => {
        e.preventDefault();
        const posX = e.pageX;
        const posY = e.pageY;

        setMenuPosition({ x: posX, y: posY });
    };

    const onContextMenu = (e) => {
        e.preventDefault()
        window.eventEmiter.emit('hide_menu')
        setShowAction(true)
        handleContextMenu(e)
        e.stopPropagation()
    }
    return (
        <>
            <div onContextMenu={(e) => {
                onContextMenu(e)
            }}
                className="w-full border-b px-3 flex flex-row items-start">
                <CheckBox checked={item?.selected} onChange={() => item!.selected = !item?.selected} />
                <div className="flex flex-col">
                    <Barcode value={item?.code || ""} width={1} height={28} displayValue={true} textAlign="left" fontSize={10} marginLeft={0} />
                </div>
                <div className="flex py-2 flex-1 flex-col space-y-1">
                    <div className="flex flex-row space-x-2" >
                        <span className="text-lmd font-medium">{item?.code}</span>
                        <span onClick={() => { setCloseModal(true) }} className="text-blue-400 text-lxs cursor-pointer">{t("detail")}</span>
                    </div>
                    <div className="flex flex-row space-x-2" >
                        <span className="text-lmd font-normal">{t("order")}</span>
                        <span className="text-lmd font-normal">#{item?.order_info?.code}</span>
                    </div>
                </div>
                <div className="my-2 flex-[1.5] bg-blue-50 min-h-[42px] px-3">
                    <input
                        value={item?.quality || ""}
                        onChange={(e) => item.quality = e.target.value}
                        placeholder={t("quality") || ""}
                        className="border-b focus:outline-none bg-transparent w-full"
                    />
                    {item.erorrQuality && data.isCheckValidate && <span className=' font-normal text-lsm text-red-300'>{t(item.erorrQuality)}</span>}
                </div>
                <a className="flex-[0.3] flex row justify-center pt-2">
                    <IconBase icon="printer-outline" size={28} color={Colors.gray[500]} />
                </a>
                <Modal
                    closable={false}
                    open={closeModal}
                    footer={null}
                    onCancel={() => {
                        setCloseModal(false);
                    }}
                    className='ant-choose-template'
                >
                    <ModalPackageDetail onCloseModal={(value) => { setCloseModal(value) }} item={item} />
                </Modal>
            </div>
            {showAction && (
                <div
                    // className={` absolute top-[${menuPosition.y}px] left-[${menuPosition.x}px] z-[9999]`}
                    style={{
                        position: "fixed",
                        top: `${menuPosition.y - 50}px`,
                        left: `${menuPosition.x}px`,
                        zIndex: 2000
                    }}
                >
                    <BaseClickRightMenuQuality item={item} />
                </div>
            )}
        </>
    )
})