import { Modal } from "antd";
import { useCreateProductContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ModalChooseTemplateAttribute } from "../../containers/create-product/modal-choose-template-attribute/modal-choose-template-attribute";
import "../../containers/create-product/modal-choose-template-attribute/modal-choose-template-attribute.css";
import "../../containers/create-product/modal-create-attribute/modal-create-attribute.css";
import { ItemProductAttribute } from "./item-product-attribute";

interface IProps {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

export const DetailInforProduct = observer(() => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'create_product' });
    const { data, onCreateAttributeSet, initDataAttribute } = useCreateProductContext();
    const [closeModal, onCloseModal] = useState<boolean>(false)

    // const addItemAttribute = (item) => {
    //     let newIT = new ItemAttributeCreateProduct();
    //     newIT.label = item?.name;
    //     newIT.type = item?.type;
    //     newIT.flag_id = item?.id;
    //     newIT.is_visible_on_default = item?.is_visible_on_default;
    //     data.attributes = [...data?.attributes!, newIT];
    // }

    // const onCreateTemplate = async () => {
    //     let res = await onCreateAttributeSet();
    //     if (res.status) {
    //         Toast(res.message, 'success')
    //         data.name_template = undefined;
    //     } else {
    //         Toast(res.message, 'error')
    //     }
    // }

    return (
        <div className="w-full flex flex-col space-y-2 pb-3">
            <div className="w-full flex flex-row justify-between items-center px-4 py-3 bg-gray-25">
                <span>{data?.attribute_set?.name}</span>
                <button className="" onClick={() => onCloseModal(true)}>
                    <span className="text-lxs text-blue-300">{t('use_template')}</span>
                </button>
            </div>
            <div className="flex flex-wrap px-3 space-y-1">
                {data?.attributes?.map((item, i) =>
                    <ItemProductAttribute key={i} item={item} disabled={false} />
                )}
            </div>

            {/* {!data.is_attribute_template &&
                <div className="w-2/4">
                    <DropdownAttributeListContainer
                        onSelect={(item) => addItemAttribute(item)}
                        excludeIds={data?.attributes?.map(x => x?.flag_id)}
                    />
                </div>
            } */}

            <Modal
                closable={false}
                open={closeModal}
                footer={null}
                onCancel={() => {
                    onCloseModal(false);
                }}
                className='ant-choose-template'
            >
                <ModalChooseTemplateAttribute onCloseModal={(value) => onCloseModal(value)} />
            </Modal>
        </div>
    );
})