import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";


const data = [
    {
        color: 'Trắng',
        detail: [
            {
                vol: '110V',
                chiec: 8000000,
                hop: 123456789,
                thung: 78000000
            },
            {
                vol: '220V',
                chiec: 8000000,
                hop: 123456789,
                thung: 78000000
            }
        ]
    },
    {
        color: 'Đen',
        detail: [
            {
                vol: '110V',
                chiec: 8000000,
                hop: 123456789,
                thung: 78000000
            },
            {
                vol: '220V',
                chiec: 8000000,
                hop: 123456789,
                thung: 78000000
            }
        ]
    }
]

export const TablePriceForObjectProductDetail = observer(() => {
    const { t } = useTranslation('product', { keyPrefix: 'detail' });

    return (
        <div className="m-3 border border-gray-100 rounded-[1px]">
            <div className="p-2.5">
                <div className="flex justify-between">
                    <div className="flex items-center gap-[10px]">
                        <div className="text-llg font-medium">{t('price_list_for_objects')}:</div>
                        <div className="px-1.5 py-0.5 border border-green-400 text-green-400 text-lmd rounded-sm">Khách thường</div>
                        <button className="text-lxs text-blue-400 flex items-center gap-1">
                            <IconBase icon="add-outline" size="12" color={Colors.blue[400]} />
                            {t('add')}</button>
                    </div>
                    <div className="flex items-center text-lmd gap-2.5">
                        <button className="text-lmd text-blue-400">{t('edit')}</button>
                        <button className="text-lmd text-red-300">{t('delete')}</button>
                    </div>
                </div>
                <div className="flex min-w-[800px] w-[76%] mt-3  bg-gray-50 font-medium text-lmd text-gray-700">
                    <div className="min-w-[160px] w-[20%] p-2.5 border-r border-gray-100">
                        <div className="flex h-full items-center">
                            {t('color')}
                        </div>
                    </div>
                    <div className="min-w-[160px] w-[20%] p-2.5 border-r border-gray-100">
                        <div className="flex h-full items-center">
                            {t('voltage')}
                        </div>
                    </div>
                    <div className="flex w-[calc(60%)] flex-col">
                        <div className="text-center border-y border-r border-gray-100 w-full p-2.5">
                            {t('price')}
                        </div>
                        <div className="flex w-full">
                            <div className="min-w-[160px] border-r border-gray-100 w-1/3 p-2.5">Chiếc</div>
                            <div className="min-w-[160px] border-r border-gray-100 w-1/3 p-2.5">Hộp</div>
                            <div className="min-w-[160px] border-r border-gray-100 w-1/3 p-2.5">Thùng</div>
                        </div>

                    </div>
                </div>
                {
                    data?.map(item => {
                        return (
                            <div className="flex w-[76%]">
                                <div className="min-w-[160px] w-[20%] border-x border-b border-gray-100 p-2.5">{item.color}</div>
                                <div className="flex w-[calc(80%)] flex-col">
                                    {
                                        item.detail.map(item => (
                                            <div className="flex">
                                                <div className="min-w-[160px] w-[25%] border-r border-b border-gray-100 p-2.5">{item.vol}</div>
                                                <div className="min-w-[160px] w-[25%] border-r border-b border-gray-100 p-2.5">
                                                    <input
                                                        type="text"
                                                        className="outline-none border-b border-gray-100 w-full focus:border-blue-300 text-end"
                                                        value={item.chiec}
                                                    />
                                                </div>
                                                <div className="min-w-[160px] w-[25%] border-r border-b border-gray-100 p-2.5">
                                                    <input
                                                        type="text"
                                                        className="outline-none border-b border-gray-100 w-full focus:border-blue-300 text-end"
                                                        value={item.hop}
                                                    />
                                                </div>
                                                <div className="min-w-[160px] w-[25%] border-r border-b border-gray-100 p-2.5">
                                                    <input
                                                        type="text"
                                                        className="outline-none border-b border-gray-100 w-full focus:border-blue-300 text-end"
                                                        value={item.thung}
                                                    />
                                                </div>
                                            </div>

                                        ))
                                    }
                                </div>
                            </div>
                        )
                    })
                }
            </div>

        </div>
    )
})

const EmptyDataProductDetailPrice = observer(() => {
        const { t } = useTranslation('product', { keyPrefix: 'detail' });
        return (
            <div className="w-full h-full flex flex-col gap-2 items-center justify-center ">
                <IconBase icon="pricing-outline" size="60" color={Colors.gray[300]} />
                <span className="text-gray-500 text-lmd">{t('product_price_has_not_been_set_yet')}</span>
                <button className="px-3 py-2 border border-blue-600 text-blue-600 cursor-pointer text-lmd">{t('add_price_list')}</button>
            </div>
        )
    }
)