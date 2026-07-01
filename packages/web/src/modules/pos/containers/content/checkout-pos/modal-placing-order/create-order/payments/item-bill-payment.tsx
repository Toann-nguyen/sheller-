
import classNames from 'classnames';
import { CURRENCY_MONEY } from 'core-assets';
import { currencyFormat } from 'core-common';
import { BillType } from 'core-model';
import { IBill } from 'core-server';
import { observer } from "mobx-react";
import moment from "moment";
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { CheckBox, IconBase } from 'web-components';
interface IProps {
    item?: IBill;
    onNavigate?: () => void;
    is_select?: boolean;
    is_not_opacity?: boolean;
}
export const ItemBillInPayment = observer(({ is_select, is_not_opacity, item, onNavigate }: IProps) => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const [showMore, setShowMore] = React.useState(false);

    const renderStatus = () => {
        if (item?.status === BillType.NOT_YET_DONE) {
            return <div className="px-2 h-6 rounded-full bg-yellow-100 flex flex-row items-center">
                <span className='text-lmd text-yellow-400'>{t('not_yet_done')}</span>
            </div>
        }
        if (item?.status === BillType.OVERDUE) {
            return <div className="px-2 h-6 rounded-full bg-red-100 flex flex-row items-center">
                <span className='text-lmd text-red-300'>{t('overdue')}</span>
            </div>
        }
        if (item?.status === BillType.RECONCILIATION) {
            return <div className="px-2 h-6 rounded-full bg-blue-50 flex flex-row items-center">
                <span className='text-lmd text-blue-600'>{t('reconciliation')}</span>
            </div>
        }

        if (item?.status === BillType.RECONFIRM) {
            return <div className="px-2 h-6 rounded-full bg-purple-50 flex flex-row items-center">
                <span className='text-lmd text-purple-300'>{t('reconfirm')}</span>
            </div>
        }
        if (item?.status === BillType.FAIL) {
            return <div className="px-2 h-6 rounded-full bg-orange-50 flex flex-row items-center">
                <span className='text-lmd text-orange-300'>{t('fail')}</span>
            </div>
        }
        if (item?.status === BillType.DONE) {
            return <div className="px-2 h-6 rounded-full bg-green-50 flex flex-row items-center">
                <span className='text-lmd text-green-600'>{t('done')}</span>
            </div>
        }

        return null;
    }

    return (
        <div
            className={classNames("border-dashed border", {})}
            style={{ opacity: (is_select || is_not_opacity || moment(item?.payment_duedate).format('DDMMYYYY') === moment().format('DDMMYYYY')) ? 1 : 0.5 }}
        >
            <button onClick={() => {
                setShowMore(!showMore)
            }}
                className='flex flex-row w-full space-x-3 py-2 px-2'
            >
                {is_select && item?.status == BillType.NOT_YET_DONE &&
                    <CheckBox checked={item?.isSelect}
                        onChange={() => { item.isSelect = !item?.isSelect }}
                    />
                }

                <div className='flex flex-row flex-1 gap-3 '>
                    <div className='flex flex-col justify-center items-center'>
                        <IconBase icon="bill-outline" size={24} />
                        <span className='text-xs'>{moment(item?.payment_duedate).format('DD/MM/YYYY')}</span>
                        {moment(item?.payment_duedate).format('DD/MM/YYYY') === moment().format('DD/MM/YYYY') &&
                            <span className='text-xs'>({t("today")})</span>
                        }
                    </div>
                    <div className='flex flex-col w-full items-start py-1'>
                        <span className='font-medium'>{t("income_plan", { date: moment(item?.payment_duedate).format('DD/MM/YYYY') })}</span>
                        <span >{renderStatus()}</span>
                    </div>
                </div>

                <div className='flex flex-col justify-between h-full'>
                    <button className='self-end'
                        onClick={() => {
                            setShowMore(!showMore)
                        }}
                    >
                        <span className='text-blue-400 text-xs underline'>{showMore ? t("show_less") : t("show_more")}</span>
                    </button>
                    <div className='flex flex-row justify-between items-center flex-1'>
                        <span className='font-medium text-llg'>{currencyFormat(Number(item?.amount))} {CURRENCY_MONEY.VND}</span>
                    </div>
                </div>
            </button>
            {showMore &&
                <div className='border-t '>
                    <div className='flex flex-col py-2 px-2 gap-1'>
                        <span className='font-medium text-lmd'>{t("info_bill")}</span>
                        <div>
                            <div className='flex flex-row items-center justify-between'>
                                <span>{t("content")}</span>
                                <span>{t("amount")} ({CURRENCY_MONEY.VND})</span>
                            </div>
                            {item?.description_detail?.map((obj, i) =>
                                <div className='flex flex-row items-center justify-between'>
                                    <span className='text-xs'>{obj.descriptions}</span>
                                    <span>{currencyFormat(Number(obj.amount))}</span>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className='flex flex-row items-center justify-between border-t '>
                        <div />
                        <div className='p-2'>
                            <span className='font-medium text-llg'>{t("total")}: {currencyFormat(Number(item?.amount))}</span>
                        </div>
                    </div>
                </div>
            }
        </div>
    );
})

