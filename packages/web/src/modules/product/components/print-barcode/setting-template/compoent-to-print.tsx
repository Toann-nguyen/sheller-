import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { PAPER_SIZE } from "core-server";
import { observer } from "mobx-react";
import { forwardRef } from "react";
import Barcode from "react-barcode";
import "./component-to-print.css";

interface Iprops {
    refObject?: React.RefObject<any>
    dataPrintPreview: any[]
    type: PAPER_SIZE
}

export const ComponentToPrint = observer(forwardRef(({ refObject, dataPrintPreview, type }: Iprops, ref) => {
    return (
        <div className='w-full h-full component-to-print bg-red-100'>
            {type === PAPER_SIZE.TEMPALTE_2_OPTION_1 &&
                <div ref={refObject} className='grid-cols-2 grid'>
                    {dataPrintPreview?.map((item, index) =>
                        <div key={index} className="flex flex-col break-inside-avoid items-center justify-center aspect-[36/21]"
                        >
                            {item?.name && <span className="inline-block w-full max-h-[20px] text-center overflow-hidden px-[2px] font-medium text-lsm1 text-gray-900">
                                {item?.name}
                            </span>}
                            <Barcode format="CODE128" value={item?.barcode || ""} width={0.7} displayValue={false} height={33} margin={0} marginLeft={14} marginRight={14} background="transparent" />
                            {item?.showBarCodeText &&
                                <span className="text-lsm1 text-gray-900">{item?.barcode}</span>
                            }
                            {item?.price &&
                                <span className="font-medium text-md px-[2px] text-black">{currencyFormat(item?.price)} {CURRENCY_MONEY.VND}</span>
                            }
                        </div>
                    )}
                </div>
            }
            {
                type === PAPER_SIZE.TEMPALTE_2_OPTION_2 &&
                <div ref={refObject} className='grid-cols-2 grid mx-1' >
                    {dataPrintPreview?.map((item, index) =>
                        <div key={index} className="flex flex-col break-inside-avoid items-center justify-center aspect-[37/21]"
                        >
                            {item?.name && <span className="inline-block w-full max-h-[20px] text-center overflow-hidden px-[2px] font-medium text-lsm1 text-gray-900">
                                {item?.name}
                            </span>}
                            <Barcode format="CODE128" value={item?.barcode} width={0.7} displayValue={false} height={33} margin={0} marginLeft={14} marginRight={14} background="transparent" />
                            {item?.showBarCodeText &&
                                <span className="text-lsm1 text-gray-900">{item?.barcode}</span>
                            }
                            {item?.price &&
                                <span className="font-medium text-md px-[2px] text-black">{currencyFormat(item?.price)} {CURRENCY_MONEY.VND}</span>
                            }
                        </div>
                    )}
                </div>
            }
            {
                type === PAPER_SIZE.TEMPALTE_3_OPTION_1 &&
                <div ref={refObject} className='grid-cols-3 grid' >
                    {dataPrintPreview?.map((item, index) =>
                        <div key={index} className="flex flex-col break-inside-avoid items-center justify-center aspect-[35/21]"
                        >
                            {item?.name && <span className="inline-block w-full max-h-[20px] text-center overflow-hidden px-[2px] font-medium text-lsm1 text-gray-900">
                                {item?.name}
                            </span>}
                            <Barcode value={item?.barcode} width={0.7} displayValue={false} height={33} margin={0} marginLeft={14} marginRight={14} background="transparent" />
                            {item?.showBarCodeText &&
                                <span className="text-lsm1 text-gray-900">{item?.barcode}</span>
                            }
                            {item?.price &&
                                <span className="font-medium text-md px-[2px] text-black">{currencyFormat(item?.price)} {CURRENCY_MONEY.VND}</span>
                            }
                        </div>
                    )}
                </div>
            }
            {
                type === PAPER_SIZE.TEMPALTE_A4_NO_138 &&
                <div ref={refObject} className='grid-cols-5 grid'>
                    <style>
                        {
                            `@page { margin: 30px 18.89px 30px 18.89px !important; }`
                        }
                    </style>
                    {dataPrintPreview?.map((item, index) =>
                        <div key={index} className="flex flex-col break-inside-avoid justify-center items-center content-item aspect-[40/14]"
                        >
                            {item?.name && <span className="inline-block w-full max-h-[16px] text-center overflow-hidden px-[2px] font-medium text-lsm2 text-gray-900">
                                {item?.name}
                            </span>}
                            <Barcode format="CODE128" value={item?.barcode} width={0.7} displayValue={false} height={18} margin={0} marginLeft={14} marginRight={14} background="transparent" />
                            {item?.showBarCodeText &&
                                <span className="text-lsm2 text-gray-900">{item?.barcode}</span>
                            }
                            {item?.price &&
                                <span className="font-medium text-lsm1 text-black">{currencyFormat(item?.price)} {CURRENCY_MONEY.VND}</span>
                            }
                        </div>
                    )}
                </div>
            }
            {
                type === PAPER_SIZE.TEMPALTE_A4_NO_146 &&
                <div ref={refObject} className='grid-cols-10 grid' >
                    <style>
                        {
                            `@page { margin: 50px 18.89px 50px 18.89px !important; }`
                        }
                    </style>
                    {dataPrintPreview?.map((item, index) =>
                        <div key={index} className="flex flex-col break-inside-avoid justify-center items-center content-item aspect-[20/15]"
                        >
                            {item?.name && <span className="inline-block w-full max-h-[16px] text-center overflow-hidden px-[2px] font-medium text-lsm2 text-gray-900">
                                {item?.name}
                            </span>}
                            <Barcode format="CODE128" value={item?.barcode} width={0.4} displayValue={false} height={20} margin={0} marginLeft={14} marginRight={14} background="transparent" />
                            {item?.showBarCodeText &&
                                <span className="text-lsm2 text-gray-900">{item?.barcode}</span>
                            }
                            {item?.price &&
                                <span className="font-medium text-lsm1 text-black">{currencyFormat(item?.price)} {CURRENCY_MONEY.VND}</span>
                            }
                        </div>
                    )}
                </div>
            }
            {
                type === PAPER_SIZE.TEMPALTE_A5_NO_108 &&
                <div ref={refObject} className='grid-cols-5 grid' >
                    {dataPrintPreview?.map((item, index) =>
                        <div key={index} className="flex flex-col break-inside-avoid justify-center items-center content-item aspect-[36/19] "
                        >
                            {item?.name && <span className="inline-block w-full max-h-[20px] text-center overflow-hidden px-[2px] font-medium text-lsm1 text-gray-900">
                                {item?.name}
                            </span>}
                            <Barcode format="CODE128" value={item?.barcode} width={0.7} displayValue={false} height={30} margin={0} marginLeft={14} marginRight={14} />
                            {item?.showBarCodeText &&
                                <span className="text-lsm1 text-gray-900">{item?.barcode}</span>
                            }
                            {item?.price &&
                                <span className="font-medium text-lsm1 text-black">{currencyFormat(item?.price)} {CURRENCY_MONEY.VND}</span>
                            }
                        </div>
                    )}
                </div>
            }

        </div >
    )
}))