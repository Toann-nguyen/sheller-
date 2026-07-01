import classNames from "classnames";
import { useCreateProductSettingPriceContext } from "core-modules";
import { ObjectGroupSettingPrice } from "core-server";
import { observer } from "mobx-react";
import { useRef } from "react";
import { useTranslation } from "react-i18next";


interface IProps {
    item: ObjectGroupSettingPrice;
    index: number;
}

export const ItemObjectWithClassifyProductDetail = observer(({ item, index }: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'detail' });
    const { data, addNewObjectGroup } = useCreateProductSettingPriceContext();
    const refInputPrice = useRef<any>();
    const refInputQuickPrice = useRef<any>();


    return (
        <div className="flex flex-col min-w-[542px] w-full ">
            <div className="flex justify-between items-center">


                <button className="text-lmd text-blue-400">
                    {t('edit')}
                </button>
            </div>
            <div className="flex flex-row mb-3 w-full justify-end">

                <div className="flex-none flex flex-col">
                    <div className="h-[72px] flex flex-row border border-r-[0px] border-gray-100 bg-gray-50">
                        {data.classify?.map(x =>
                            <div className="w-[160px] h-full flex flex-none p-3 items-center border-r border-gray-100">
                                <span className="text-lmd font-medium text-gray-700">{x?.name}</span>
                            </div>
                        )}
                    </div>
                    {item?.items?.map((itObj, ind) =>
                        <div className="flex flex-row" key={ind}>
                            <div className="flex flex-row border-l border-b">
                                <div className="w-[160px] min-h-[40px] flex flex-col flex-none justify-center px-3  border-r border-gray-100">
                                    <span className="text-lmd font-medium text-gray-700">{itObj?.classify1?.value}</span>
                                </div>
                                {(data?.classify && data.classify?.length > 1) &&
                                    <div className="w-[160px] flex flex-col border-r">
                                        {itObj.items?.map((itSetting, indIt) =>
                                            <div key={indIt} className={classNames("h-[40px] flex flex-none px-3 items-center border-gray-100",
                                                { ' border-t': indIt !== 0 }
                                            )}>
                                                <span className="text-lmd  text-gray-700">{itSetting?.classify2?.value}</span>
                                            </div>
                                        )}
                                    </div>
                                }
                            </div>
                        </div>
                    )}
                </div>
                <div className="flex flex-col overflow-x-auto border-y border-gray-100">
                    <div className="h-[70px] flex flex-row  bg-gray-50">
                        <div className="w-[190px] flex-none flex justify-center items-center border-r border-gray-100 py-1">
                            <span className="text-lmd font-medium text-gray-700">{t('sku')}</span>
                        </div>
                        <div className="w-[190px] flex-none flex justify-center items-center">
                            <span className="text-lmd font-medium text-gray-700">{t('barcode')}</span>
                        </div>

                    </div>
                    {item.items?.map((itObj, ind) =>
                        <div key={ind} className="flex flex-col ">
                            {itObj.items?.map((itSetting, indIt) =>
                                <div key={indIt} className="h-[40.5px] flex flex-row border-t border-gray-100 ">
                                    <div className="w-[190px] px-5 flex flex-col flex-none justify-center items-center border-r border-gray-100">
                                        <input className="w-full focus:outline-none text-right h-5 border-b"
                                            value={itSetting?.sku}
                                            maxLength={15}
                                            placeholder={t('sku') || ''}
                                            onChange={(e) => itSetting.sku = e.target.value}
                                        />
                                        {itSetting?.error_sku && <span className=' font-normal text-lsm text-red-300'>{t(itSetting?.error_sku)}</span>}
                                    </div>
                                    <div className="w-[190px] px-5 flex flex-col flex-none justify-center items-center  border-r border-gray-100">
                                        <input className="w-full focus:outline-none text-right h-5 border-b"
                                            value={itSetting?.barcode}
                                            maxLength={15}
                                            placeholder={t('enter_barcode') || ''}
                                            onChange={(e) => itSetting.barcode = e.target.value}
                                        />
                                        {itSetting?.error_barcode && <span className=' font-normal text-lsm text-red-300'>{t(itSetting?.error_barcode)}</span>}
                                    </div>
                                </div>

                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>

    );
})