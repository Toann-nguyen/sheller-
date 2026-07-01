import { Modal } from "antd";
import { AddressModel } from "core-model";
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
    const close = useCallback(() => {
        setOpen(false)
    }, [])

    const open = useCallback(() => {
        setOpen(true)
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
        {type === "list" &&
            <ListAddress close={() => setOpen(false)} onCreate={() => setType("create")} setUpdateItem={(value) => setUpdateItem(value)} />
        }
        {type === "create" &&
            <CreateAddress close={() => setOpen(false)}
                onList={() => {
                    setType("list")
                    setUpdateItem(undefined)
                }} updateItem={updateItem} />
        }
    </Modal>
}))

