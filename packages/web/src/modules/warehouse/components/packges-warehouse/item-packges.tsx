import { Modal } from "antd";
import { PACKGE_STATUS, PackageModel } from "core-model";
import { observer } from "mobx-react";
import { useState } from "react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
import { ModalPackageDetail } from "web-container";

interface Iprops {
    context: any
    item: PackageModel
}

export const ItemPackge = observer(({ context, item }: Iprops) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'package_lists' });
    const [closeModal, setCloseModal] = useState(false)

    return (
        <>
            <div
                onClick={() => setCloseModal(true)}
                className="w-full flex flex-row py-2 px-3 space-x-2 items-center hover:shadow-md cursor-pointer">
                <Barcode value={item?.code || ""} width={1} height={40} displayValue={false} margin={0} />
                <div className="flex flex-1 flex-col space-y-1.5">
                    <span className="text-lmd font-medium">{item.code}</span>
                    <span className="text-lmd">{t("order")}: #{item.order_info?.code}</span>
                </div>
                <div className="flex flex-1 flex-col space-y-1">
                    <span className="text-lmd font-medium">{item.template_name}</span>
                    <span className="text-lmd">{item.specification_name ? `${item.specification_name} ,` : ""} {item.material_name} {item.long ? `${Number(item.long)} x` : ""} {item.width ? `${Number(item.width)} x` : ""}{Number(item.height)} {item.height && "(mm)"}</span>
                </div>
                <div className="flex-1 text-center">
                    <span className="text-lmd">{item.weight ? `${Number(item.weight)} (g)` : ""}</span>
                </div>
                <div className="flex-1 text-center">
                    <>
                        {item.status === PACKGE_STATUS.STATUS_UNPACK &&
                            <span className='text-green-400 text-lmd'>{item.status_title}</span>
                        }
                        {item.status === PACKGE_STATUS.STATUS_IN_PROGRESS &&
                            <span className='text-orange-400 text-lmd'>{item.status_title}</span>
                        }
                        {item.status === PACKGE_STATUS.STATUS_FINISHED &&
                            <span className='text-blue-600 text-lmd'>{item.status_title}</span>
                        }
                        {item.status === PACKGE_STATUS.STATUS_CANCELED &&
                            <span className='text-red-400 text-lmd'>{item.status_title}</span>
                        }
                        {item.status === PACKGE_STATUS.STATUS_DRAFT &&
                            <span className='text-gray-700 text-lmd'>{item.status_title}</span>
                        }
                    </>
                </div>
                <div className="w-8">
                    <IconBase size={14} icon={"printer-outline"} />
                </div>
            </div>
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
        </>
    )
})