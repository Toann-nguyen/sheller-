import { IOrder, ISaleOrderItem } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

interface IProps {
    onCloseModal: (value: boolean) => void;
    onOpenDeny: (value: boolean) => void;
    productItem?: ISaleOrderItem[];
    item: IOrder
}

export const ModalProductsOrder = observer(({ onCloseModal, productItem, item }: IProps) => {
    const [t] = useTranslation("process_order", { keyPrefix: "modal_products_order" })

    return (
        <div className='flex flex-col justify-between' onClick={(e) => e.stopPropagation()}>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('title')} #{item.code}</span>
                    <button onClick={() => {
                        onCloseModal(false)
                    }}
                    >
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className="w-full px-4 py-2 border-b-[1px] border-gray-100">
                <span className="text-lxs text-gray-500">{t('all')} {productItem?.length || "0"} {t('product')}</span>
            </div>
            <div className='w-full h-[400px] flex flex-col flex-none overflow-y-auto'>
                {productItem && productItem.map((product, i) =>
                    <div key={i} className="flex flex-row space-x-3 px-4 py-2 border-b-[1px] border-gray-100 items-center">
                        <div className="w-[360px] flex flex-none flex-row space-x-2">
                            <img src="" />
                            <div className="flex flex-col">
                                <span className="font-medium text-lmd text-gray-900">{product.name}</span>
                                <span className="text-lxs">{t('sku')}: {product.sku}</span>
                                <span className="text-lxs">{t('barcode')}: {product.barcode}</span>
                            </div>
                        </div>
                        {/* <div className="flex-1 flex flex-col">
                            <span className="text-lxs text-gray-500">{t('unit')}</span>
                            <div className="text-lmd text-gray-900 flex flex-col">
                                {product.counting_units!.map(x => <span>{x.name} </span>) || t("no_counting_unit_name")}
                            </div>
                        </div> */}
                        <div className="flex-1 flex flex-col items-center justify-center">
                            <span className="text-lxs text-gray-500">{t('qty')}</span>
                            <div className="text-lmd text-gray-900 flex-col flex">{product.quantity?.map((x, index) =>
                                <span key={index}>
                                    {x.qty_ordered} {x.counting_unit_name}
                                </span>)}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
})