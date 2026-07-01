import { Modal } from "antd";
import { CreateContextWareHouseProvider, ManagementExportWarehousesProvider, useCreateExportWarehousesContext, useManagementExportWarehousesContext } from "core-modules";
import { PackageExport, PackageSelectToHandOver, PackageTransportModelExtend } from "core-server";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from 'react-i18next';
import { CreateExportBill } from "../../hand-over-to-shipping/create-export-bill";
import "./modal-hand-over-quick.css";

interface IProps {
    data: PackageSelectToHandOver[]
    isOpenModal: boolean
    onCloseModal: (value: boolean) => void
    onConfirm: (e: Event, value?: PackageSelectToHandOver) => void;
    onCancel: () => void
}

export const HandOverToShippingSModalScreen = observer(({ onConfirm, data, onCancel, onCloseModal, isOpenModal }: IProps) => {

    return (
        <ManagementExportWarehousesProvider>
            <CreateContextWareHouseProvider >
                <ModalHandOverQuick
                    data={data}
                    isOpenModal={isOpenModal}
                    onCloseModal={onCloseModal}
                    onConfirm={onConfirm}
                    onCancel={onCancel}
                />
            </CreateContextWareHouseProvider>
        </ManagementExportWarehousesProvider>
    );
});

export const ModalHandOverQuick = observer(({ onConfirm, data, onCancel, onCloseModal, isOpenModal }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'export_warehouse_mangament' });
    const { setCreateOrUpdate, isCreateOrUpdate } = useManagementExportWarehousesContext()
    const { data: dataContext } = useCreateExportWarehousesContext()
    useEffect(() => {
        setCreateOrUpdate(true)
    }, [])

    console.log(data, "data")

    useEffect(() => {
        if (Boolean(dataContext.id)) {
            data.forEach(element => {
                element.packageSelected.forEach(pack => {
                    let findShipingPartner = pack.transport_estimate_fees.find(shipingPartner => shipingPartner.ship_vendor_id == element.shippingPartner?.id)
                    if (findShipingPartner) {
                        dataContext.shipping_fee = dataContext.shipping_fee! + Number(findShipingPartner.total_fee)
                    }
                })
                dataContext.packages = element.packageSelected.map((pack: PackageTransportModelExtend) => {
                    let newPackage = { ...new PackageExport(), ...pack }
                    newPackage.code = pack.package_code ? pack.package_code : pack.code
                    newPackage.real_fee = pack.transport_estimate_fees.find(el => el.ship_vendor_id == element.shippingPartner?.id)?.total_fee
                    return newPackage
                })
                dataContext.ship_by_vendor_info = element.shippingPartner
                dataContext.ship_by_vendor_id = element.shippingPartner?.id
            });
        }
    }, [dataContext.id])

    return (
        <Modal
            className='ant-modal-hand-over-quick'
            style={{ top: "5vh", padding: 0, paddingLeft: "12%", paddingRight: "10%" }}
            bodyStyle={{ height: "auto", padding: 0 }}
            width={"100vw"}
            footer={null}
            open={isOpenModal}
            closable={false}
        >
            <div className="flex flex-col">
                <CreateExportBill
                    onCloseModal={onCloseModal}
                />
            </div>
        </Modal>

    );
})