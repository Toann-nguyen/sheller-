import { observer } from 'mobx-react';
import { useEffect } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { AccountTypeScreen } from '../payments/screens/account-type';
import { ListAccountScreen } from '../payments/screens/list-account';
import { ManagePaymentMethodScreen } from '../payments/screens/manage-payment-method';
import { AccountantReceiptBillsScreen } from './screens/accountant-receipt-bills';
import { AdvanceRefundMoneyScreen } from './screens/advance_refund-money-screen';
import { ApproveAdvanceRequest } from './screens/approve-advance-request';
import { ApprovePaymentRequest } from './screens/approve-payment-request';
import { CategoryBillScreen } from './screens/category-bill';
import { DetailTransferWithdrawalMoney } from './screens/detail-transfer-withdrawal-money';
import { ExpenditureReceiptBillsScreen } from './screens/expenditure-bills';
import { PaymentOrder } from './screens/payment-order';
import { RefundDepositScreen } from './screens/refund-deposit';
import { TransferWithdrawalMoneyScreen } from './screens/transfer-withdrawal-money-screen';
interface IProps {
    // path: string;
}

export const AccountantRoute = observer(({ }: IProps) => {
    const navigator = useNavigate();
    const location = useLocation();
    useEffect(() => {
        if (location.pathname.split('/').length === 2)
            navigator('/accountant/accountant_bills')
    }, [location])
    return (
        <Routes>
            <Route path='/accountant_bills' element={<AccountantReceiptBillsScreen />}></Route>
            <Route path='/expenditure_bills' element={<ExpenditureReceiptBillsScreen />}></Route>
            <Route path='/category_bill' element={<CategoryBillScreen />}></Route>
            <Route path='payment_method' element={<ManagePaymentMethodScreen />} ></Route>
            <Route path='account_type' element={<AccountTypeScreen />} ></Route>
            <Route path='list_account' element={<ListAccountScreen />} ></Route>
            <Route path='/transfer_withdrawal_money' element={<TransferWithdrawalMoneyScreen />}></Route>
            <Route path='/approve_advance_request' element={<ApproveAdvanceRequest />}></Route>
            <Route path='/approve_payment_request' element={<ApprovePaymentRequest />}></Route>
            <Route path='/payment_order' element={<PaymentOrder />}></Route>
            <Route path='/refund_deposit' element={<RefundDepositScreen />}></Route>
            <Route path='transfer_withdrawal_money/*'>
                <Route index element={<TransferWithdrawalMoneyScreen />} />
                <Route path=":id" element={<DetailTransferWithdrawalMoney />} />
            </Route>
            <Route path='/advance_refund' element={<AdvanceRefundMoneyScreen />}></Route>
        </Routes>
    );
});
