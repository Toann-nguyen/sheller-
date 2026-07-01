import { PrintBarcodeProductsContextType } from "core-modules";
import { DEFAULT_IMPORT_PRICE, IProduct, ItemPrintProducts } from "core-server";
import { observer } from "mobx-react";
import { useContext, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import { useReactToPrint } from "react-to-print";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, IconBase, Toast } from "web-components";
import { ComponentToPrint } from "./setting-template/compoent-to-print";
import { LazyDownloadPDFButton } from "./setting-template/layout-download-button";
import { SelectTemplateSize } from "./setting-template/select-template-size";
import { SettingTemplate } from "./setting-template/setting-template";

interface IProps {
    context: any
}

export const AddProductPrint = observer(({ context }: IProps) => {
    const [t] = useTranslation('product', { keyPrefix: 'print_barcode_product' });
    const { dataPrint, addProductItem, onValidate } = useContext(context) as PrintBarcodeProductsContextType;
    const [dimensions, setDimensions] = useState({ width: 72, height: 22 });
    const [activePrint, setActivePrint] = useState(false);
    const [tem, setTem] = useState<any>([]);
    const componentRef = useRef<any>();
    const { state } = useLocation();

    const dataPayerSize = {
        1: { width: 72, height: 22 },
        2: { width: 74, height: 22 },
        3: { width: 105, height: 22 },
        4: { width: 210, height: 297 },
        5: { width: 210, height: 297 },
        6: { width: 180, height: 152 },
    }

    const prepareDataPrint = async () => {
        let view: any = [];
        dataPrint.products?.map((item, index) => {
            for (let i = 0; i < item.tem_qty!; i++) {
                let newItem = {
                    paperSize: dataPrint.type_paper,
                    barcode: item.product?.barcode,
                    showBarCodeText: dataPrint.is_barcode,
                    price: dataPrint.is_price ? item.price : null,
                    name: dataPrint.is_name ? item.product?.name : null,
                }
                view.push(newItem);
            }
        })
        setTem(view);
    }

    const onPrinting = useReactToPrint({
        pageStyle: `@media print {
            @page {
                size: ${dimensions.width}mm ${dimensions.height}mm;
              margin: 0;
            }
          }`,
        content: () => componentRef.current,
        onAfterPrint: () => {
            setActivePrint(false)
            hideLoading()
        }
    });

    const checkQuantityProduct = () => {
        let pass = false
        let sumQuantity = dataPrint.products?.reduce((accumulator, current) => {
            return accumulator + Number(current.tem_qty)
        }, 0)
        if (sumQuantity <= 1000) {
            pass = true
        }
        return pass
    }

    const handlePrint = async () => {
        try {
            let checkQuantity = checkQuantityProduct()
            if (checkQuantity) {
                showLoading()
                setActivePrint(true)
                await prepareDataPrint()
                onPrinting()
            } else {
                Toast(t("min_quantity_product_to_print"), "error")
            }
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        if (!state) return
        let dataPass = JSON.parse(state.data)
        if (dataPass.length > 0) {
            dataPass?.map((it: IProduct) => {
                let checkDuplicate = dataPrint.products.find(el => el.id == it.id)
                if (checkDuplicate) return
                let itemPrice = it?.price_settings?.find(x => x.customer_group_id === DEFAULT_IMPORT_PRICE.default);
                let newItem = new ItemPrintProducts()
                newItem.product = it;
                newItem.id = it.id;
                newItem.price = itemPrice?.price;
                dataPrint!.products = [...dataPrint?.products || [], newItem];
            })
        }
    }, [state])

    useEffect(() => {
        if (dataPrint.type_paper)
            setDimensions(dataPayerSize[dataPrint.type_paper])
    }, [dataPrint.type_paper])

    return (
        <div className="w-full h-full flex flex-col">
            {dataPrint?.products?.length === 0 && <div className="w-full flex flex-col flex-none">
                <div className="w-full h-[250px] border-b space-y-2 flex flex-col justify-center items-center">
                    <IconBase icon="product" size={80} color={Colors.gray[300]} />
                    <span className="text-lmd text-gray-300 mb-[6px]">{t('not_product_yet')}</span>
                    <ButtonBase label={t("add_product")!} template="ActionBlueOutline" size="xs"
                        onClick={() => { window.eventEmiter.emit("add_product_print_barcode") }}
                    />
                    {dataPrint?.err_product && <span className=' font-normal text-lsm text-red-300'>{t(dataPrint?.err_product)}</span>}
                </div>
            </div>
            }

            <div className="w-full h-full flex flex-row">
                <SettingTemplate />
                <SelectTemplateSize />
            </div>

            <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
                <LazyDownloadPDFButton />
                <ButtonBase
                    onClick={handlePrint}
                    label={t("print_barcode")!}
                    template='ActionBase'
                    size='xs'
                    iconLeft='printer-outline' />
            </div>
            {activePrint && <ComponentToPrint type={dataPrint.type_paper!} refObject={componentRef} dataPrintPreview={tem} />}
        </div>
    )
})