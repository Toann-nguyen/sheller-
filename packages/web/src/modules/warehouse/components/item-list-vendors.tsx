import { useTranslation } from "react-i18next";

interface IProps {
    vendors: any[];
}

export const ItemListVendor = ({ vendors }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'order_list' });
    
    return (
        <div className="w-[321px] h-[146px] overflow-y-auto flex flex-col shadow-[0px_4px_16px_rgba(0,0,0,0.13)] bg-blue-50">
            <div className="w-full h-[36px] flex justify-between items-center px-3 border-b border-gray-200">
                <span className="font-medium text-llg text-black">{t('vendors')}</span>
            </div>
            <div className="w-full px-3 py-3 flex flex-col space-y-[6px]">
                {vendors?.map(x =>
                    <div className="flex flex-row items-center space-x-2 px-2">
                        <span className="text-black">&bull;</span>
                        <span className="text-black text-lmd">{x?.name}</span>
                    </div>
                )}
            </div>
        </div>
    );
}