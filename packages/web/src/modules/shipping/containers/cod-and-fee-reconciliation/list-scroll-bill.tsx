import { Dropdown, Spin } from "antd"
import { CodAndFeeReconciliationContextType } from "core-modules"
import { observer } from "mobx-react"
import { useContext } from "react"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { ButtonIcon, IconBase } from "web-components"
import { ItemBillOfLading } from "../../components/fee-and-cod-reconciliation/item-bill-of-lading"
import { ItemControllingBill } from "../../components/fee-and-cod-reconciliation/item-controlling-bill"

interface Iprops {
    context: any
}

export const ListScrollBillOflading = observer(({ context }: Iprops) => {
    const [t, i18n, ready] = useTranslation("shipping", { keyPrefix: "fee_and_code_reconciliation" });
    const { indexPage, pageSize, total, onNext, onPrev, isSwitchMode, dataBillOfLading, setPageSize, onRefresh, data, loading } = useContext(
        context
    ) as CodAndFeeReconciliationContextType

    let pageSizeTemp = pageSize * indexPage;
    if (pageSize * indexPage >= total) {
        pageSizeTemp = total;
    }
    let showIndexTemp = 1;
    if (indexPage > 1) {
        showIndexTemp = indexPage * pageSize - pageSize;
    }
    return (
        <div className="w-full h-full flex flex-col" style={{ minHeight: 0 }}>
            <div className='h-[32px] min-w-[440px] flex-none px-3 flex justify-between items-center bg-gray-50 border-b border-gray-100'>
                <div className='flex flex-row space-x-1'>
                    <span className='text-xs text-gray-700'>{t('show')}:</span>
                    <Dropdown
                        trigger={["click"]}
                        menu={{
                            items: [
                                { key: 10, label: '10' },
                                { key: 25, label: '25' },
                                { key: 50, label: '50' },
                                { key: 100, label: '100' },
                            ],
                            selectable: true,
                            selectedKeys: [pageSize.toString()],
                            onClick: (item) => {
                                setPageSize(Number(item.key));
                                onRefresh();
                            }
                        }}>
                        <div className='px-1 flex flex-row items-center'>
                            <span className='text-xs text-black'>{pageSize}</span>
                            <IconBase icon='arrowdown' size={12} />
                        </div>
                    </Dropdown>
                    <span className='text-xs text-gray-700'>{t("controlling_bill")}</span>
                </div>
                {total > 0 && (
                    <div className='flex flex-row items-center'>
                        <span className='text-xs mr-2 text-gray-800'>
                            {showIndexTemp}-{pageSizeTemp} {t('of')} {total} {t("contrlling_bill")}
                        </span>
                        <ButtonIcon icon='arrowleft' onClick={onPrev} size='xs' className='bg-gray-50'
                            disabled={indexPage === 1}
                        />
                        <ButtonIcon icon='arrowright' onClick={onNext} size='xs' className='bg-gray-50'
                            disabled={pageSize * indexPage >= total}
                        />
                    </div>
                )}
            </div>
            <div className="overflow-y-auto w-full h-full flex flex-col">
                {
                    !loading && data.length > 0 &&
                    <>
                        {isSwitchMode == "list" && data.map((item, index) =>
                            <ItemControllingBill key={index} item={item} />
                        )}
                        {isSwitchMode == "bill_of_lading" && dataBillOfLading?.map((item, index) =>
                            <ItemBillOfLading key={index} item={item} />
                        )}
                    </>
                }
                {!loading && data.length == 0 &&
                    <div className="flex flex-col w-full h-full items-center justify-center">
                        <IconBase icon="product-outline" color={Colors.gray[300]} size={100} />
                        <span className="text-gray-500 text-lg">{t("emty_package")}</span>
                    </div>
                }
                {loading &&
                    <div className="min-w-[440px] w-full h-full flex justify-center items-center flex-col"
                        style={{ backgroundColor: "rgba(255,255,255,0.5)" }}>
                        <Spin />
                        <span>Loading...</span>
                    </div>
                }
            </div>
        </div>
    );
});
