import { PackageViewProductConctext, PackageViewProductProvider } from "core-modules";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";
import { ProductInPackage } from "./product-in-package";

interface IProps {
    onCloseModal: (value: boolean) => void;
    item?: any
}

export const ModalPackageDetail = (({ onCloseModal, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    return (
        <div className="flex flex-col">
            <div className='flex flex-row h-[52px] w-full justify-between px-2 border-b'>
                <div className='flex flex-row'>
                    <Barcode value={item?.code} width={1} height={28} displayValue={false} fontSize={10} marginLeft={0} />
                    <span className="text-lmd font-medium pt-2">{item?.code}</span>
                </div>
                <button onClick={() => {
                    onCloseModal(false)
                }}
                >
                    <IconBase icon='close-outline' size={20} color={Colors.black} />
                </button>
            </div>
            <div className="h-[413px] overflow-auto">
                {item.products && item.products.length > 0 && <PackageViewProductProvider data={item.products}>
                    <BaseListLocal
                        context={PackageViewProductConctext}
                        renderItem={(item, index) => <ProductInPackage item={item} key={index} />}
                        label={t('product') || ''}
                    />
                </PackageViewProductProvider>}

            </div>
            <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
                <ButtonBase label={t('cancel') || ''}
                    size='small'
                    onClick={() => {
                        onCloseModal(false)
                    }}
                />
                <ButtonBase
                    template='ActionBlue'
                    size='small'
                    label={t('complete') || ''}
                    iconLeft="complete"
                    onClick={() => {
                        onCloseModal(false)
                    }}
                />
            </div>
        </div>
    );
})