import { Modal } from "antd";
import { AddressModel } from "core-model";
import { useDetailOrderContext } from "core-modules";
import { observer } from "mobx-react";
import { forwardRef, useCallback, useImperativeHandle, useState } from "react";
import { CreateAddress } from "./create-address";
import { ListAddress } from "./list-address";
import "./select-address-modal.css";
interface IProps {
}

export const SelectAddressModal = observer(forwardRef(({ }: IProps, ref) => {
    const [isOpen, setOpen] = useState<boolean>(false);
    const [type, setType] = useState<"list" | "create">("list")
    const [updateItem, setUpdateItem] = useState<AddressModel>();
    const { data, getDataAddress } = useDetailOrderContext();
    const close = useCallback(() => {
        setOpen(false)
    }, [])

    const open = useCallback(() => {
        setOpen(true);
        getDataAddress()
    }, [])

    useImperativeHandle(ref, () => ({
        close,
        open
    }))


    return <Modal open={isOpen}
        footer={null}
        className="ant-detail-product"
        closable={false}
    >

        <>
            {type === "list" &&
                <ListAddress close={close} onCreate={() => setType("create")} setUpdateItem={(value) => setUpdateItem(value)} />
            }
            {type === "create" &&
                <CreateAddress close={close}
                    onList={() => {
                        setType("list")
                        setUpdateItem(undefined)
                    }} updateItem={updateItem} />
            }
        </>

    </Modal>
}))

