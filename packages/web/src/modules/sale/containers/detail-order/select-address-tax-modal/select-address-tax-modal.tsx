import { Modal } from "antd";
import { TaxAddressModel } from "core-model";
import { useDetailOrderContext } from "core-modules";
import { observer } from "mobx-react";
import { forwardRef, useCallback, useImperativeHandle, useState } from "react";
import { CreateTaxAddress } from "./create-tax-address";
import { ListAddressTax } from "./list-address-tax";
import "./select-address-tax-modal.css";
interface IProps {
}

export const SelectAddressTaxModal = observer(forwardRef(({ }: IProps, ref) => {
    const [isOpen, setOpen] = useState<boolean>(false);
    const [type, setType] = useState<"list" | "create">("list")
    const [updateItem, setUpdateItem] = useState<TaxAddressModel>();
    const { data, getDataTaxAddress } = useDetailOrderContext();
    const close = useCallback(() => {
        setOpen(false)
    }, [])

    const open = useCallback(() => {
        setOpen(true)
        getDataTaxAddress()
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
            <ListAddressTax close={close}
                onCreate={() => setType("create")}
                setUpdateItem={(value) => setUpdateItem(value)}
            />
        }
        {type === "create" &&
            <CreateTaxAddress close={close}
                onList={() => {
                    setType("list")
                    setUpdateItem(undefined)
                }}
                updateItem={updateItem}
            />
        }
    </Modal>
}))

