import { IOrder, IOrderV3, ISaleOrderItem } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase, ImageView } from "web-components";

interface IProps {
    productItem?: ISaleOrderItem[];
    onCloseModal: (value: boolean) => void;
    item: IOrder | IOrderV3
}

export const ModalProductsOrder = observer(({ onCloseModal,  productItem, item }: IProps) => {
    const [t] = useTranslation("process_order", { keyPrefix: "modal_products_order" })
    return (
        <div className='flex flex-col justify-between' onClick={(e) => e.stopPropagation()}>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('title')} #{item.code} ({productItem?.length || "0"} {t('product')})</span>
                    <button onClick={() => {
                        onCloseModal(false)
                    }}
                    >
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className='w-full h-[400px] flex flex-col flex-none overflow-y-auto text-gray-700 texxt-lmd'>
                {productItem && productItem.map((product, i) =>
                    <div key={i} className="flex flex-row space-x-3 px-4 py-2 border-b-[1px] border-gray-100 items-center">
                        <div className="w-full flex flex-row space-x-2">
                            <ImageView id={product?.image_ids?.[0]} className="w-[72px] h-[40px] flex-none object-cover" />
                            <div className="flex flex-col gap-0.5">
                                <span className="font-medium text-lmd">{product.name}</span>
                                <span className="text-lxs">{t('sku')}: {product.sku}</span>
                                <span className="text-lxs">{t('barcode')}: {product.barcode}</span>
                            </div>
                        </div>
                        <div className="w-[134px] px-4 py-2 flex-none flex flex-col  justify-center gap-0.5">
                            <span className="text-lxs text-gray-500">{t('unit')}</span>
                            <div className="text-lmd text-gray-900 flex-col flex">{product.quantity?.map((x, index) =>
                                <span key={index}>
                                    {x.counting_unit_name}
                                </span>)}
                            </div>
                        </div>
                        <div className="w-[134px] px-4 py-2 flex-none flex flex-col  justify-center gap-0.5">
                            <span className="text-lxs text-gray-500">{t('qty')}</span>
                            <div className="text-lmd text-gray-900 flex-col flex">{product.quantity?.map((x, index) =>
                                <span className="" key={index}>
                                    {x.qty_ordered}
                                </span>)}
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
                <ButtonBase
                    template='ActionBlue'
                    size='xs'
                    label={t('close') || ''}
                    iconLeft="close-outline"
                    onClick={() => {
                        onCloseModal(false)
                    }}
                />
            </div>
        </div>
    )
})
