import { QuantityProductWarehouseModel } from 'core-model';
import { ListWareHouseAssignOrderModalType, ListWareHousesModalContext, ProcessOrdersContextType } from 'core-modules';
import { IOrder } from 'core-server';
import { observer } from "mobx-react";
import { useContext, useState } from 'react';
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase, Toast } from "web-components";
import { Itempackage } from './item-package';
import { WarehouseOption } from './warehouse-option';

interface IProps {
    orderItem?: IOrder;
    contextParent: any
    onCloseModal: (value: boolean) => void;
}

export const ModalMulltiAssignOrder = observer(({ onCloseModal, contextParent, }: IProps) => {
    const [t] = useTranslation("process_order", { keyPrefix: "modal_assign_order" });
    const { setDataSelect, dataSelect, onRefresh, loading } = useContext(contextParent) as ProcessOrdersContextType;
    const [itemSelected, setItemSelected] = useState<QuantityProductWarehouseModel>()
    const [wareHouseSelectError, setWareHouseSelectError] = useState<string>();
    const [lock, setLock] = useState(dataSelect.map(() => true));
    const { listData, onHandOverOrder } = useContext(ListWareHousesModalContext) as ListWareHouseAssignOrderModalType;
    const [showProduct, setShowProduct] = useState(true);
    const [showBills, setShowBills] = useState(false);
    const [lockedCount, setLockedCount] = useState(0);

    const onActionLock = (index) => {
        const p = [...lock];
        p[index] = !p[index];
        const lockedPadlocks = p.filter((isLocked) => isLocked);
        setLockedCount(dataSelect.length - lockedPadlocks.length);
        setLock(p);
    }
    const handleCloseModal = () => {
        onCloseModal(false);
        setItemSelected(undefined);
        setWareHouseSelectError(undefined)
    }

    const getIdOrder: number[] = dataSelect.map((item, index) => lock[index] && item && item.id).filter(id => typeof id === 'number') as number[];

    const dataLock: IOrder[] = [];
    getIdOrder.forEach((orderId) => {
        const existsInDataLock = dataLock.some((order) => order.id === orderId);
        if (!existsInDataLock) {
            const orderToAdd = dataSelect.find((item) => item.id === orderId);
            if (orderToAdd) {
                dataLock.push(orderToAdd);
            }
        }
    });
    const handleHandOver = async () => {
        if (!itemSelected) {
            setWareHouseSelectError(t('warehouse_select_error')!)
            return
        };
        let res = await onHandOverOrder(getIdOrder, itemSelected.warehouse_id!);
        if (res.status) {
            Toast(res.message || "", 'success');
            onCloseModal(false);
            setItemSelected(undefined);
            setWareHouseSelectError(undefined)
            onRefresh();
        } else {
            Toast(res.message || "", 'error');
        }

    }

    const handleProductIconClick = () => {
        setShowProduct(true);
        setShowBills(false);
    };

    const handleBillsIconClick = () => {
        setShowProduct(false);
        setShowBills(true);
    };

    return (
        <div className='flex flex-col justify-between' onClick={(e) => e.stopPropagation()}>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('assign_order')}</span>
                    <button onClick={handleCloseModal} >
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className='flex flex-row '>
                <div className='w-1/2 '>
                    <div className='h-[60px] flex flex-row justify-between px-1 py-2'>
                        <div className='h-[60px] flex flex-col px-3'>
                            <span className='font-medium'>{t("order_select")}</span>
                            <div className='flex text-lxs'>
                                <span className=''>{t("address")}: </span>
                            </div>
                        </div>
                        <div className='flex flex-row justify-center items-center space-x-2'>
                            <span className='text-gray-500'>{t("show")}: </span>
                            <button className='space-x-2' >
                                <button onClick={handleBillsIconClick}>
                                    <IconBase
                                        size={"20px"}
                                        icon={"bills"}
                                        color={showBills ? Colors.blue[500] : Colors.gray[500]}
                                    />
                                </button>
                                <button onClick={handleProductIconClick}>
                                    <IconBase
                                        size={"20px"}
                                        icon={"product-outline"}
                                        color={showProduct ? Colors.blue[500] : Colors.gray[500]}
                                    />
                                </button>
                            </button>
                        </div>

                    </div>
                    <div className='h-8 w-full flex justify-end items-center px-3 bg-gray-50 border-b'>
                        {/* <button>
                            {lockedCount} <IconBase icon={"padlock-outline"} color={Colors.red[500]} size={"12px"} />
                        </button> */}
                        <span className='text-lxs '>{t("all_have")} {dataSelect.length} {t("order")}</span>
                    </div>

                    {showBills &&
                        <div className='h-[400px] overflow-y-auto'>
                            {dataSelect.map((item, index) => (
                                <Itempackage item={item} index={index} lock={lock} onActionLock={onActionLock} />
                            ))}
                        </div>
                    }
                    {showProduct && <div >
                        <div className=" px-3 flex flex-col flex-none justify-between border-b">
                            <div className="flex flex-row py-[7px] justify-between text-lmd text-gray-900">
                                <span className="">{t('product')}</span>
                                <span className="">{t('qty')}</span>
                            </div>
                        </div>
                        <div className='h-[370px] overflow-y-auto'>
                            {dataLock.map((item, index) => (
                                <div className="w-full flex flex-col" key={index}>
                                    {item?.sales_order_items && item?.sales_order_items.map((product, i) =>
                                        <div key={i} className="h-[80px] flex flex-row p-[6px] px-3  justify-between border-b">
                                            <div className=" flex flex-none items-center flex-row space-x-2">
                                                <div className="flex flex-col">
                                                    <span className="font-medium text-lmd text-gray-900"> {product.name}</span>
                                                    <span className="text-lxs">{t('barcode')}: {product.barcode}</span>
                                                    <span className="text-lxs">SKU: {product.sku}</span>
                                                </div>
                                            </div>
                                            <div className=" flex justify-center items-center">
                                                <span className="font-medium text-lxs text-gray-900">{product.quantity?.map(item => <div className='space-x-1'>
                                                    <span>{item.qty_ordered}</span>
                                                    <span>{item.counting_unit_name}</span>
                                                </div>)} </span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                    }
                </div>
                <WarehouseOption lock={lock} showBills={showBills} dataLock={dataLock}
                    wareHouseSelectError={wareHouseSelectError!}
                    showProduct={showProduct} itemSelected={itemSelected!}
                    setItemSelected={setItemSelected} />
            </div>
            <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
                <ButtonBase label={t('cancel') || ''} size='xs'
                    onClick={handleCloseModal}
                />
                <ButtonBase
                    template='ActionBlue'
                    size='xs'
                    label={t('assign') || ''}
                    iconLeft="storehouse-outline"
                    onClick={() => { handleHandOver() }}
                />
            </div>
        </div>
    )
})
