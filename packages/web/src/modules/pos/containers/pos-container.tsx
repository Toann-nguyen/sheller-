import { CountingUnitQuantityModel, POSProductExtend, ResponseUseCase } from "core-model";
import { PosProductListingsProvider, usePOSOrderContext, usePosManagementContext } from "core-modules";
import { IProduct, IQuantityProduct, ProductAPI } from "core-server";
import { useCoreStores } from "core-store";
import { debounce } from "lodash";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Toast } from "web-components";
import { CheckoutPos } from "./content/checkout-pos/checkout-pos";
import { AutoProductPlayGround } from "./content/list-product-pos/auto-product-pos-playground";
import { ListProductPos } from "./content/list-product-pos/list-product-pos";
interface IProps {

}
export const POSContainer = observer(({ }: IProps) => {
    const { t, } = useTranslation("pos");
    const { data } = usePOSOrderContext();
    const contextManager = usePosManagementContext();
    const { sessionStore } = useCoreStores();
    const [barcode, setBarcode] = useState<string>();
    const refInputScan = useRef<any>(null);

    const addScanBarcode = async (barcode) => {
        let uc = new ResponseUseCase()
        uc.status = true;
        let param = {
            query: barcode
        }
        let res = await ProductAPI.listProduct(param);
        if (res.Status) {
            let item = res.Data.data.find(x => x.barcode === barcode);
            if (item) {
                addProductPOS([item])
            }
            else {
                uc.status = false;
                uc.message = "product_not_found"
            }
        } else {
            uc.status = false;
            uc.message = "product_not_found"
        }
        return uc;
    }

    const triggerFindProduct = async (value) => {
        let barcode = value
        if (barcode) {
            let uc = await addScanBarcode(barcode);
            if (!uc.status) {
                Toast(t(uc.message || ""), 'error');
            }
        }
        setBarcode(undefined);
        refInputScan.current.value = '';
        refInputScan.current.focus();
    };

    const returnAvailable = (item: IProduct) => {
        let availableSale: IQuantityProduct[] = []
        let listWarehouseAtPos = sessionStore.posAddress?.warehouse
        if (listWarehouseAtPos) {
            for (let i = 0; i < listWarehouseAtPos.length; i++) {
                let warehouse = listWarehouseAtPos[i]
                let qunatityData = item.qty?.find(x => x.warehouse_id == String(warehouse?.id))
                if (qunatityData) {
                    for (let i = 0; i < qunatityData.qty_detail.available.length; i++) {
                        let available = qunatityData.qty_detail.available[i]
                        if (availableSale.find(el => el.counting_unit_id == available.counting_unit_id)) {
                            let index = availableSale.findIndex(el => el.counting_unit_id == available.counting_unit_id)
                            availableSale[index].qty! += available.qty ? available.qty : 0
                        } else {
                            availableSale.push(available)
                        }
                    }
                }
            }
        }
        return availableSale
    }


    const addProductPOS = (products: IProduct[]) => {
        if (contextManager.data.activeTab === data.id) {
            let productsTemp = products.map((obj) => {
                let p = new POSProductExtend();
                console.log(obj, "object")
                Object.assign(p, obj);
                if (obj.counting_units) {
                    let qty = new CountingUnitQuantityModel();
                    qty.counting_unit_id = obj.counting_units[0].id;
                    qty.counting_unit_name = obj.counting_units[0].name;
                    qty.qty = 1;
                    let priceSettings = obj.price_settings?.filter(x => x.counting_unit_id === qty.counting_unit_id);
                    let checkPriceGroup = priceSettings?.find(x => x.customer_group_id === data.customer_group_id);
                    if (checkPriceGroup) {
                        qty.price = checkPriceGroup?.price || 0;
                    } else {
                        qty.price = priceSettings?.find(x => x.customer_group_id === 0)?.price || 0;
                    }
                    p.posQuantity = [qty];
                }
                else {
                    p.posQuantity = [];
                }
                p.storeAvailable = returnAvailable(obj);
                return p;
            })
            data.products = [...data.products, ...productsTemp];
        }
    }

    useEffect(() => {
        window.eventEmiter.on('addProductPOS', addProductPOS)
        return () => {
            window.eventEmiter.off('addProductPOS', addProductPOS)
        }
    }, [data.id])

    useEffect(() => {
        let timeoutFocus
        const handleKeyDown = (event) => {
            if (event.key === 'F10') {
                event.preventDefault(); // Prevent default behavior (e.g., opening developer tools)
                refInputScan.current.focus();
                timeoutFocus = setInterval(() => {
                    refInputScan.current.focus();
                }, 0)
            }
            if (event.keyCode == 13 || event.keyCode == 16 || event.keyCode == 17) {
                event.preventDefault();
                return;
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            clearInterval(timeoutFocus)
        };
    }, []);

    return <div className="flex flex-row h-full w-full" >
        <PosProductListingsProvider>
            {contextManager.data.selerMode == "manual" &&
                <ListProductPos />
            }
            {contextManager.data.selerMode == "auto" &&
                <AutoProductPlayGround />
            }
        </PosProductListingsProvider>
        <CheckoutPos />
        <input
            ref={refInputScan}
            autoFocus
            className=' absolute -left-[2000px] outline-none bg-red-50 -z-[50]'
            onChange={debounce((e) => {
                e.preventDefault();
                triggerFindProduct(e.target.value);
            }, 100, { leading: false })}
        />
    </div>
})