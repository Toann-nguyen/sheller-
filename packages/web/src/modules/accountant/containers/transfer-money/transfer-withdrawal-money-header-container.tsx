import { CreateTransferWithdrawalMoneyProvider } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, CollapseExtend } from "web-components";
import { useManagementTransferWithdrawMoneyContext } from "../../../../../../core/src/modules/accountant/context/management-transfer-withdraw-money-provider";
import { CreateTransferWithdrawalMoneyContainer } from "./create-transfer-withdrawal-money/create-transfer-withdrawal-money-container";
export const TransferWithdrawalMoneyHeaderContainer = observer(() => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'transfer_money' });
    const { isCreateOrUpdate, setCreateOrUpdate } = useManagementTransferWithdrawMoneyContext();
    // const { setCreate, filter, onRefresh } = useContext(context) as TransferWithdrawalMoneyContextType;
    const divRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (isCreateOrUpdate) {
            setTimeout(() => {
                divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
            }, 200)
        }
    }, [isCreateOrUpdate])
    return (
        <>
            {
                !isCreateOrUpdate && (
                    <div className='w-full flex flex-row justify-between px-3 h-12 flex-none border-b border-gray-100 items-center '>
                        <span className='font-[500] text-llg'>{t('title')}</span>
                        <div className='flex flex-row space-x-4 items-center'>
                            <ButtonBase
                                iconLeft='add-outline'
                                label={t('title')!}
                                size='xs'
                                type='button'
                                template='ActionBlueOutline'
                                onClick={() => setCreateOrUpdate(true)}
                            />
                        </div>
                    </div>
                )
            }
            <CollapseExtend isOpen={!!isCreateOrUpdate}>
                <div ref={divRef}>
                    <CreateTransferWithdrawalMoneyProvider>
                        <CreateTransferWithdrawalMoneyContainer />
                    </CreateTransferWithdrawalMoneyProvider>
                </div>
            </CollapseExtend>
        </>
    );
})