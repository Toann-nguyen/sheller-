import { mdiRadioboxBlank, mdiRadioboxMarked } from '@mdi/js';
import Icon from "@mdi/react";
import { PrintBarcodeProductsContext, PrintBarcodeProductsContextType } from "core-modules";
import { PAPER_SIZE } from "core-server";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from 'web-assets';

export const SelectTemplateSize = observer(() => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'print_barcode_product' });
    const { dataPrint } = useContext(PrintBarcodeProductsContext) as PrintBarcodeProductsContextType;

    const dataTemplateSize = [
        {
            typeName: t("type2"),
            typeOpt: {
                dataOpt: [
                    {
                        size: PAPER_SIZE.TEMPALTE_2_OPTION_1,
                        desc: t('type2_desc1')
                    },
                    {
                        size: PAPER_SIZE.TEMPALTE_2_OPTION_2,
                        desc: t('type2_desc2')
                    }
                ],
                img: "/images/app/image36.png"
            }
        },
        {
            typeName: t("type3"),
            typeOpt: {
                dataOpt: [
                    {
                        size: PAPER_SIZE.TEMPALTE_3_OPTION_1,
                        desc: t('type3_desc1')
                    }
                ],
                img: "/images/app/image37.png"
            }
        },
        {
            typeName: t("type_a4"),
            typeOpt: {
                dataOpt: [
                    {
                        size: PAPER_SIZE.TEMPALTE_A4_NO_138,
                        desc: t('type4_desc1')
                    },
                    {
                        size: PAPER_SIZE.TEMPALTE_A4_NO_146,
                        desc: t('type4_desc2')
                    },
                ],
                img: "/images/app/image40.png"
            }
        },
        {
            typeName: t("type_a5"),
            typeOpt: {
                dataOpt: [
                    {
                        size: PAPER_SIZE.TEMPALTE_A5_NO_108,
                        desc: t('type5_desc1')
                    }
                ],
                img: "/images/app/image39.png"
            }
        },
    ]



    return (
        <div className="flex-1 border-l border-gray-100 p-4 space-y-5">
            <span className="text-llg font-medium mb-[20px]">{t("select_size_type")}</span>
            <div className="flex flex-col w-full space-y-3">
                {dataTemplateSize.map((item, index) =>
                    <div key={index} className="flex flex-col space-y-3.5 border-b">
                        <span className="text-lmd font-medium">{item.typeName}</span>
                        <div className="flex flex-row w-full justify-between">
                            <div className='flex flex-col space-y-2'>
                                {item.typeOpt.dataOpt.map((el, index) =>
                                    <button key={index} className='flex flex-row space-x-2 items-center'
                                        onClick={() => dataPrint!.type_paper = el.size}
                                    >
                                        <Icon
                                            path={dataPrint?.type_paper == el.size ? mdiRadioboxMarked : mdiRadioboxBlank}
                                            size={'12px'}
                                            color={dataPrint?.type_paper == el.size ? Colors.blue[600] : Colors.gray[800]}
                                        />
                                        <span className='text-lmd text-gray-900'>{el.desc}</span>
                                    </button>
                                )}
                            </div>
                            <img src={item.typeOpt.img} className="w-[80px] h-[80px] object-cover mb-4" />
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
})