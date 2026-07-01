
import classNames from 'classnames';
import { CURRENCY_MONEY } from 'core-assets';
import { currencyFormat } from 'core-common';
import { observer } from "mobx-react";
import moment from "moment";
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { CheckBox, IconBase } from 'web-components';
interface IProps {
    item: any;
    onNavigate?: () => void;
    is_select?: boolean;
    is_not_opacity?: boolean;
}
export const ItemBillInPayment = observer(({ is_select, is_not_opacity, item, onNavigate }: IProps) => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const [showMore, setShowMore] = React.useState(false);
    return (
        <div
            className={classNames("border-dashed border p-2", {})}
            style={{ opacity: (is_select || is_not_opacity || moment(item.payment_date).format('DDMMYYYY') === moment().format('DDMMYYYY')) ? 1 : 0.5 }}
        >
            <button onClick={() => {
                setShowMore(!showMore)
            }}
                className='flex flex-row w-full space-x-3 '
            >
                {is_select && item.status === 1 &&
                    <CheckBox checked={item?.isSelect}
                        onChange={() => { item.isSelect = !item?.isSelect }}
                    />
                }

                <div className='flex flex-col justify-center items-center'>
                    <IconBase icon="bill-outline" size={24} />
                    <span className='text-xs'>{moment(item.payment_date_by_acc || item.payment_date).format('DD/MM/YYYY')}</span>
                    {moment(item.payment_date_by_acc || item.payment_date).format('DD/MM/YYYY') === moment().format('DD/MM/YYYY') &&
                        <span className='text-xs'>({t("today")})</span>
                    }
                </div>
                <div className='flex flex-col w-full items-start'>
                    <span className='font-medium'>{item.code}</span>
                    <span style={{ color: item.status === 1 ? Colors.orange[400] : Colors.blue[400] }}>{item.status === 2 ? item.confirmation_status_title : item.status_title}</span>
                    <div className='flex flex-row justify-between items-center w-full'>
                        <span className='text-xs'>{item.title}</span>
                        <span className='font-medium'>{currencyFormat(item.amount)} {CURRENCY_MONEY.VND}</span>
                    </div>
                </div>


            </button>
            {showMore &&
                <div className='border-t'>
                    <span className='font-medium'>{t("info_bill")}</span>
                    <div>
                        <div className='flex flex-row items-center justify-between'>
                            <span>{t("content")}</span>
                            <span>{t("amount")} ({CURRENCY_MONEY.VND})</span>
                        </div>
                        {item.detail.map((obj, i) =>
                            <div key={i}
                                className='flex flex-row items-center justify-between'>
                                <span className='text-xs'>{i + 1}. {obj.title}</span>
                                <span>{currencyFormat(obj.amount)}</span>
                            </div>
                        )}
                    </div>
                    <div className='flex flex-row items-center justify-between border-t '>
                        <div />
                        <div>
                            <span className='font-medium'>{t("total")}: {currencyFormat(item.amount)}</span>
                        </div>
                    </div>
                </div>
            }
            <button className='self-center w-full'
                onClick={() => {
                    setShowMore(!showMore)
                }}
            >
                <span className='text-blue-400 text-xs underline'>{showMore ? t("show_less") : t("show_more")}</span>
            </button>
        </div>
    );
})
