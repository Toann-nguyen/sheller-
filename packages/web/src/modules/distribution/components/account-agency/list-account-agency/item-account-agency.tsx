import { CURRENCY_MONEY } from "core-assets";
import { AccountAgencyListModel } from "core-model";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

interface IProps {
    item?: AccountAgencyListModel;
    context?: any;
}

export const ItemAccountAgency = observer(({
    item,
    context
}: IProps) => {
    console.log('item', item);
    const [t] = useTranslation('distribution-account-agency');
    return (
        <div className="w-full h-full">
            <div className="flex justify-between items-center px-3 pt-3 pb-1">
                <span className="font-medium text-llg">Cửa hàng Tuấn Khải - INFINITLAB ID: 10011559</span>
                <div className='flex'>
                    <div className="w-0 h-0 border-t-[24px] border-t-transparent  border-r-[8px] border-r-blue-50"></div>
                    <span className="bg-blue-50  text-blue-300 px-1 font-medium">Cá nhân</span>
                    <div className="w-0 h-0 border-b-[24px] border-b-transparent  border-l-[8px] border-l-blue-50"></div>
                </div>

            </div>

            <div className="flex pb-3">
                <div className="text-gray-700 px-3 w-1/2">
                    <div className="flex items-center gap-2">
                        <IconBase icon="location-outline" size={16} />
                        <span>{t('address')}: 43 Thạch Mỹ Lợi, phường Thạch Mỹ Lợi, quận 2, thành phố Hồ Chí Minh</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <IconBase icon="profile-outline" size={16} />
                        <span>{t('clue')}: Lê Tuấn Khải</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <IconBase icon="call-outline" size={16} />
                        <span>{t('phone_number')}: 0982559832</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <IconBase icon="diamond-outline" size={16} />
                        <span>CTV cấp 1</span>
                    </div>


                    <div className="flex items-center gap-2">
                        <IconBase icon="diamond-outline" size={16} />
                        <span>{t('account_e')}: khailt</span>
                    </div>


                </div>

                <div className="text-gray-700 px-3">
                    <div className="flex items-center gap-2">
                        <IconBase icon="bill-outline" size={16} />
                        <span>{t('order')}: 43</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <IconBase icon="income-outline" size={16} />
                        <span>{t('total_trading_revenue')}: 50.000.000 {CURRENCY_MONEY.VND}</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <IconBase icon="debt-outline" size={16} />
                        <span>{t('current_debt_amount')}: 10.000.000 {CURRENCY_MONEY.VND}</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <IconBase icon="bill-outline" size={16} />
                        <span>{t('commission_payable')}: 15.000.000 {CURRENCY_MONEY.VND}</span>
                    </div>


                    <div className="flex items-center gap-2">
                        <IconBase icon="bill-outline" size={16} />
                        <span>{t('commission_paid')}: 5.000.000 {CURRENCY_MONEY.VND}</span>
                    </div>


                </div>
            </div>

        </div>
    )

});