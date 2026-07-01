import { Dropdown, Modal } from "antd";
import { useCreateContractssContext } from "core-modules";
import { TYPE_CONTENT_CONTRACT } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase, RadioGroup } from "web-components";
import { ListProductsContentsContracts } from "./contract-content/list-products-contents";
import { ModalSetupRowContent } from "./modal-setup-content/modal-setup-row-content";

export const ContentContractsTab = observer(() => {
    const [t,] = useTranslation("contracts");
    const { data, changePriceDefault } = useCreateContractssContext();
    const [closeModal, onCloseModal] = useState<boolean>(false);
    const { cacheStore } = useCoreStores();
    const [defaultCustomerType, setDefaultCustomerType] = useState<number>(data.customer_group_id ? data.customer_group_id : cacheStore?.listCustomerTypes[0]?.id!)

    const dataCustomerGroup = cacheStore?.listCustomerTypes.map((item) => {
        return {
            key: item.id!,
            label: item.name!
        }
    })

    const dataRadio = [
        { label: t("product_need_buy"), value: TYPE_CONTENT_CONTRACT.PRODUCT_NEED_BUY, },
        { label: t("acccor_to_order"), value: TYPE_CONTENT_CONTRACT.ACCOR_TO_ORDER, }
    ]

    return <div className=" w-full">
        <div className=" flex flex-row px-3 py-2.5 justify-between">
            <RadioGroup
                primary
                data={dataRadio}
                value={data.type_content_contract}
                onChange={(value) => {
                    if (value == TYPE_CONTENT_CONTRACT.ACCOR_TO_ORDER) {
                        return window.alert("Chức năng đang phát triển")
                    }
                    data.type_content_contract = value
                }}
            />
            {data.type_content_contract == TYPE_CONTENT_CONTRACT.PRODUCT_NEED_BUY &&
                <div className="flex flex-row space-x-2">
                    <Dropdown
                        menu={{
                            items: dataCustomerGroup,
                            selectable: true,
                            onClick: (item) => {
                                setDefaultCustomerType(Number(item.key))
                                changePriceDefault(Number(item.key))
                            }
                        }}
                    >
                        <button className="flex flex-row space-x-2 items-center">
                            <IconBase icon='pricing-outline' size={16} />
                            <span>{dataCustomerGroup.find(el => el?.key == defaultCustomerType)?.label}</span>
                            <IconBase icon='arrowdown' size={16} />
                        </button>
                    </Dropdown>
                    {/* <button onClick={() => onCloseModal(true)}
                        className="  text-blue-400 space-x-1">
                        <IconBase icon="settings-outline" color={"currentColor"} size={"14px"} />
                        <span>{t("set_row")}</span>
                    </button> */}
                </div>
            }
        </div>
        {data.type_content_contract == TYPE_CONTENT_CONTRACT.PRODUCT_NEED_BUY
            && <ListProductsContentsContracts />
        }

        <Modal
            closable={false}
            open={closeModal}
            footer={null}
            onCancel={() => {
                onCloseModal(false);
            }}
            className='ant-contracts-setup'
        >
            <ModalSetupRowContent onCloseModal={(value) => onCloseModal(value)} />
        </Modal>
    </div >

})