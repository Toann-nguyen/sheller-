import { Modal } from "antd";
import { currencyFormat } from "core-common";
import { WarehouseOrderProductsContext, WarehouseOrderProductsProvider, useCreateOrderWarehouseContext } from "core-modules";
import { ORDER_WAREHOUSE_STATUS } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ModalSuggestProducts } from "src/modules/warehouse/components/create-order/modal-suggest-products/modal-suggest-products";
import { AddProductContainer } from "./order-products/add-product-container";
import { ItemCreateProduct } from "./order-products/item-create-product";
import { ToolbarProduct } from "./order-products/toolbar-product";

interface IProps {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

export const CreateProductListContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_order' });
    const { data } = useCreateOrderWarehouseContext();
    const [closeModal, onCloseModal] = useState(false)

    return (
        <WarehouseOrderProductsProvider data={data.products}>
            <>
                <div className="h-[40px] border-t px-2 flex flex-row justify-end items-center">
                    <span onClick={() => {
                        onCloseModal(true)
                    }}
                        className="text-lmd text-blue-400 underline cursor-pointer">{t("suggest_import")}</span>
                </div>
                <BaseListLocal
                    context={WarehouseOrderProductsContext}
                    renderToolbar={data.status != ORDER_WAREHOUSE_STATUS.STATUS_FINISHED && <ToolbarProduct context={WarehouseOrderProductsContext} />}
                    renderItem={(item, index) => <ItemCreateProduct key={index} index={index} item={item} context={WarehouseOrderProductsContext} />}
                    createItem={
                        <AddProductContainer context={WarehouseOrderProductsContext} />
                    }
                    label={t('label_product') || ''}
                />
                {data?.products?.length > 0 &&
                    <div className="w-full flex flex-row justify-end space-x-6 pr-9 pt-3 pb-[14px] border-b border-gray-100">
                        <div className="flex flex-col items-end">
                            <span className="text-black">{t('subtotal')}</span>
                            <span className="text-black">{t("tax")}</span>
                            <span className="font-medium text-black">{t('total')}</span>
                        </div>
                        <div className="flex flex-col items-end">
                            <span className="text-gray-900">{currencyFormat(Math.round(data?.totalAmount))}</span>
                            <span className="text-black">{currencyFormat(Math.round(data?.totalTaxes))}</span>
                            <span className="font-medium text-black">{currencyFormat(Math.round(data?.totalAllProduct))}</span>
                        </div>
                    </div>
                }
            </>
            <Modal
                closable={false}
                open={closeModal}
                footer={null}
                onCancel={() => {
                    onCloseModal(false);
                }}
                className='ant-purchase-order'
            >
                <ModalSuggestProducts onCloseModal={value => onCloseModal(value)} />
            </Modal>
        </WarehouseOrderProductsProvider>
    );
})