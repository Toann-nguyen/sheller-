import { Modal } from "antd";
import classNames from "classnames";
import { CURRENCY_MONEY } from 'core-assets';
import { currencyFormat } from "core-common";
import { CreateOrderProductData, ProductOrderModel } from "core-model";
import { ProductDetailUseCase, useCretateOrderProductContext, useManagerStateOrderContext } from "core-modules";
import { ICountingUnit, IProduct } from "core-server";
import HTMLReactParser from "html-react-parser";
import { observer } from "mobx-react";
import { forwardRef, useCallback, useImperativeHandle, useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, IconBase, SlideViewImage, Toast } from "web-components";
import "./detail-product-modal.css";
interface IProps {
    item: IProduct;
}

export const DetailProductModal = observer(forwardRef(({ item }: IProps, ref) => {
    const [t] = useTranslation('detail-product', { keyPrefix: "detail-product-modal" })
    const { priceTarget, setType, addToCard } = useManagerStateOrderContext();
    const { setProductsOrder, data } = useCretateOrderProductContext();
    const [isOpen, setOpen] = useState<boolean>(false);
    const [detail, setDetail] = useState<IProduct>();
    const [quantity, setQuantity] = useState<number>(1);
    const [priceConfig, setPriceConfig] = useState<(number | undefined)[]>([]);
    const [unit, setUnit] = useState<ICountingUnit>();
    const [error, setError] = useState<string>()

    const close = useCallback(() => {
        setOpen(false)
    }, [])

    const open = useCallback(() => {
        setOpen(true)
        getDetail();
    }, [])

    useImperativeHandle(ref, () => ({
        close,
        open
    }))

    const getDetail = useCallback(async () => {
        try {
            showLoading();
            const uc = new ProductDetailUseCase(item.id);
            let res = await uc.process();
            if (res) {
                let configurable_attribute: (number | undefined)[] = [];
                if (res?.configurable_attributes && res?.configurable_attributes.length > 0) {
                    for (let index = 0; index < res?.configurable_attributes.length; index++) {
                        configurable_attribute.push(undefined);
                    }
                }
                setPriceConfig(configurable_attribute);
                setDetail(res);
            }
            hideLoading();
        } catch (e) {
            hideLoading();
        }
    }, [])

    const onSelectConfig = (index, value) => {
        if (priceConfig) {
            let configurable_attributeTemp = priceConfig;
            configurable_attributeTemp[index] = value;
            setPriceConfig([...configurable_attributeTemp]);
        }
    }

    const onBuyNow = () => {
        try {
            if (!unit || !detail) {
                setError('error_select_config')
                return;
            }
            let newData = new CreateOrderProductData();
            Object.assign(data!, newData);
            if (detail?.configurable_attributes && detail.configurable_attributes.length > 0) {
                let itemChild = detail?.children?.find(x => JSON.stringify(x.options) === JSON.stringify(priceConfig))
                if (!itemChild) return;

                let itemPrice = itemChild?.price_settings?.find(x => x.counting_unit_id === unit.id && x.customer_group_id === priceTarget);
                if (!itemPrice) {
                    Toast(t('product_not_setting_price'), "error");
                    return;
                }
                let product: ProductOrderModel = {
                    product: detail,
                    config: {
                        customer_group_id: itemPrice.customer_group_id,
                        quantity: [{
                            counting_unit_id: itemPrice.counting_unit_id,
                            counting_unit_name: itemPrice.counting_unit_name,
                            quantity: quantity,
                            price: itemPrice.price,
                        }],
                        taxes: itemChild?.taxes || [] as any,
                        discount: 0,
                        image_ids: detail.image_ids || [],
                        configurable_attribute: priceConfig as number[],
                        sku: itemChild?.sku || detail.sku,
                        barcode: detail.barcode,
                        child_id: itemChild.id,
                    }
                }
                setProductsOrder([product])
            } else {
                let itemPrice = detail.price_settings?.find(x => x.counting_unit_id === unit.id && x.customer_group_id === priceTarget);
                console.log('itemPrice', itemPrice)
                if (!itemPrice) {
                    Toast(t('product_not_setting_price'), "error");
                    return;
                }
                let product: ProductOrderModel = {
                    product: detail,
                    config: {
                        customer_group_id: itemPrice.customer_group_id,
                        quantity: [{
                            counting_unit_id: itemPrice.counting_unit_id,
                            counting_unit_name: itemPrice.counting_unit_name,
                            quantity: quantity,
                            price: itemPrice.price,
                        }],
                        image_ids: detail.image_ids || [],
                        taxes: detail?.taxes || [] as any,
                        discount: 0,
                        configurable_attribute: priceConfig as number[],
                        sku: detail.sku,
                        barcode: detail.barcode,
                        child_id: undefined,
                        product_id: detail.id,
                    }
                }
                setProductsOrder([product])
            }
            setType("create_order");
        } catch (e) {
            console.error('e', e)
        }
    }

    const onAddToCart = async () => {
        try {
            if (!unit || !detail) {
                setError('error_select_config')
                return;
            }
            if (detail?.configurable_attributes && detail.configurable_attributes.length > 0) {
                let itemChild = detail?.children?.find(x => JSON.stringify(x.options) === JSON.stringify(priceConfig))
                if (!itemChild) return;
                let itemPrice = itemChild?.price_settings?.find(x => x.counting_unit_id === unit.id && x.customer_group_id === priceTarget);
                if (!itemPrice) {
                    Toast(t('product_not_setting_price'), "error");
                    return;
                }
                let product: ProductOrderModel = {
                    product: detail,
                    config: {
                        customer_group_id: itemPrice.customer_group_id,
                        quantity: [{
                            counting_unit_id: itemPrice.counting_unit_id,
                            counting_unit_name: itemPrice.counting_unit_name,
                            quantity: quantity,
                            price: itemPrice.price,
                        }],
                        image_ids: detail.image_ids || [],
                        taxes: itemChild?.taxes || [] as any,
                        discount: 0,
                        configurable_attribute: priceConfig as number[],
                        sku: itemChild?.sku || detail.sku,
                        barcode: detail.barcode,
                        child_id: itemChild.id,
                    }
                }
                showLoading();
                let res = await addToCard(product)
                hideLoading();
                if (res.status)
                    Toast(t('add_product_success'), "success");
                else {
                    Toast(res.message || "", "error");
                }
            } else {
                let itemPrice = detail.price_settings?.find(x => x.counting_unit_id === unit.id && x.customer_group_id === priceTarget);
                if (!itemPrice) {
                    Toast(t('product_not_setting_price'), "error");
                    return;
                }
                let product: ProductOrderModel = {
                    product: detail,
                    config: {
                        customer_group_id: itemPrice.customer_group_id,
                        quantity: [{
                            counting_unit_id: itemPrice.counting_unit_id,
                            counting_unit_name: itemPrice.counting_unit_name,
                            quantity: quantity,
                            price: itemPrice.price,
                        }],
                        image_ids: detail.image_ids || [],
                        taxes: detail?.taxes || [] as any,
                        discount: 0,
                        configurable_attribute: priceConfig as number[],
                        sku: detail.sku,
                        barcode: detail.barcode,
                        child_id: undefined,
                        product_id: detail.id,
                    }
                }
                showLoading();
                let res = await addToCard(product)
                hideLoading();
                if (res.status)
                    Toast(t('add_product_success'), "success");
                else {
                    Toast(res.message || "", "error");
                }
            }
        } catch (e) {
            hideLoading();
        }
    }

    let listPrice = detail?.price_settings?.filter(x => x.customer_group_id === priceTarget);
    let listPriceSort = listPrice?.sort((a, b) => a.price! - b.price!);
    let maxPrice = listPriceSort?.[listPriceSort.length - 1];
    let minPrice = listPriceSort?.[0];

    let real_price;
    if (unit) {
        if (detail?.children && detail?.children?.length > 0) {
            let itemChild = detail?.children?.find(x => JSON.stringify(x.options) === JSON.stringify(priceConfig))
            let itemPrice = itemChild?.price_settings?.find(x => x.counting_unit_id === unit.id && x.customer_group_id === priceTarget)
            real_price = itemPrice;
        } else {
            let itemPrice = detail?.price_settings?.find(x => x.counting_unit_id === unit.id && x.customer_group_id === priceTarget)
            real_price = itemPrice;
        }
    }
    return <Modal open={isOpen}
        footer={null}
        className="ant-detail-product"
        closable={false}
    >
        <div>
            <div className="flex flex-row justify-between p-4 border-b">
                <span className="text-llg text-black font-medium">{t("title")}</span>
                <button onClick={close}>
                    <IconBase icon="close-outline" size={"16px"} />
                </button>
            </div>
            <div className="p-4">
                <div className="flex flex-row space-x-4">
                    {detail?.image_ids && detail.image_ids.length > 0 ?
                        <SlideViewImage images={detail.image_ids} />
                        :
                        <img src={detail?.logo} className="w-[320px] h-[320px] border" />
                    }
                    <div className="flex flex-col">
                        <span className="text-lxl font-medium">{detail?.name}</span>
                        <span className="mt-1.5">SKU: {detail?.sku}</span>
                        {/* <div className="flex flex-row items-center space-x-3">
                            <div className="flex flex-row items-center space-x-1">
                                <span className="text-orange-400">4.5</span>
                                <Rate value={4.5} disabled style={{ fontSize: 14, color: Colors.orange[400], marginBottom: 2, }} />
                            </div>
                            <span className="text-gray-400">|</span>
                            <span className="text-gray-700">1,2k {t("rate")}</span>
                            <span className="text-gray-400">|</span>
                            <span className="text-gray-700">9,2k {t("buy")}</span>
                        </div> */}
                        <div className="px-4 py-2 bg-gray-50 mt-3">
                            {real_price ?
                                <span>{currencyFormat(real_price.price)} {CURRENCY_MONEY.VND}</span>
                                :
                                <>
                                    {listPrice && listPrice.length > 1 &&
                                        <span>{currencyFormat(minPrice?.price)} {CURRENCY_MONEY.VND} - {currencyFormat(maxPrice?.price)} {CURRENCY_MONEY.VND}</span>
                                    }
                                    {listPrice && listPrice.length === 1 &&
                                        <span>{currencyFormat(listPrice[0].price)} {CURRENCY_MONEY.VND}</span>
                                    }
                                </>
                            }
                        </div>
                        <div className="mt-3 space-y-3">
                            {detail?.configurable_attributes?.map((item, index) =>
                                <div key={index} className="flex flex-row space-x-2">
                                    <div className="flex-none py-1 w-[100px]">
                                        <span>{item.name}</span>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {item?.values?.map((obj, j) =>
                                            <button key={j}
                                                onClick={() => onSelectConfig(index, j)}
                                                className={classNames("border px-2 py-1 rounded-[2px] hover:border-blue-600 text-gray-700",
                                                    { "bg-blue-600 text-white": priceConfig && priceConfig[index] === j }
                                                )}>
                                                <span className="text-xs">{obj}</span>
                                            </button>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="flex flex-row space-x-2 mt-3">
                            <div className="py-1 flex-none w-[100px]">
                                <span>{t("unit")}</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {detail?.counting_units?.map((item, index) =>
                                    <button key={index}
                                        onClick={() => setUnit(item)}
                                        className={classNames("border px-2 py-1 rounded-[2px] hover:border-blue-600 text-gray-700",
                                            { "bg-blue-600 text-white": unit?.id === item.id }
                                        )}>
                                        <span className="text-xs">{item.name}</span>
                                    </button>
                                )}
                            </div>
                        </div>
                        <div className="flex flex-row space-x-2 mt-3 items-center">
                            <div className="py-1 flex-none w-[100px]">
                                <span>{t("quantity")}</span>
                            </div>
                            <div className="flex flex-row">
                                <button onClick={() => {
                                    if (quantity > 1)
                                        setQuantity(quantity - 1)
                                }}
                                    className="w-6 h-6 flex justify-center items-center border">
                                    <IconBase icon="minas-outline" size={"12px"} />
                                </button>
                                <input value={quantity} onChange={(e) => setQuantity(Number(e.target.value))}
                                    className="w-10 text-center justify-center flex border-t border-b focus:outline-none"
                                />
                                <button
                                    onClick={() => {
                                        setQuantity(quantity + 1)
                                    }}
                                    className="w-6 h-6 flex justify-center items-center border">
                                    <IconBase icon="add-outline" size={"12px"} />
                                </button>
                            </div>
                        </div>
                        {error &&
                            <span className="text-red-400">{t(error)}</span>
                        }
                        <div className="flex flex-row space-x-3 mt-5">
                            <ButtonBase
                                onClick={onAddToCart}
                                template="ActionBlueOutline"
                                size="xs"
                                label={t('add_to_cart')!}
                                iconLeft={"add-to-cart-outline"}
                            />
                            <ButtonBase onClick={onBuyNow}
                                template="ActionBlue" size="xs" label={t('buy_now')!} iconLeft={"saler-outline"} />
                        </div>
                    </div>
                </div>
                <div className="mt-5">
                    <div className="px-3 py-2 bg-gray-50">
                        <span className="text-lg text-gray-900">{t('information')}</span>
                    </div>
                    <div className="mt-3">
                        <span className="text-gray-700">{t('not_information')}</span>
                    </div>
                    <div className="px-3 py-2 bg-gray-50 mt-5">
                        <span className="text-lg text-gray-900">{t('description')}</span>
                    </div>
                    <div className="mt-3">
                        {detail?.description ?
                            <div className="text-gray-700">{HTMLReactParser(detail?.description)}</div>
                            :
                            <span className="text-gray-700">{t('not_description')}</span>
                        }
                    </div>
                </div>
            </div>
        </div>
    </Modal>
}))

