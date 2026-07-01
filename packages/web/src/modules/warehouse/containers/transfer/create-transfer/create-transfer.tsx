import { TRANSFER_TYPE } from "core-model";
import { useCreateTrasferContext, useManagementTransferWarehouseWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, Toast } from "web-components";
import { ModalNotiFyWarning } from "web-container";
import { HeaderCreateTransfer } from "./header-create-transfer";
import { InforTransfer } from "./infor-transfer";
import { ModalPrintTransfer } from "./modal-print-transfer/modal-print-transfer";
import { TabTranferContainer } from "./tab-transfer-container";

interface IProps {
}
let validateCallback = async () => {
	return true;
}

export const CreateTransferContainer = observer((props: IProps) => {
	const [t, i18n, ready] = useTranslation('transfer', { keyPrefix: 'create_transfer' });
	const { onRefresh, setCreateOrUpdate } = useManagementTransferWarehouseWarehousesContext()
	const { data, clearData, onSaveData, onReject } = useCreateTrasferContext();
	const [clearErrorCallback, setClearErrorCallback] = useState<boolean>(false)
	const [openPrintTransfer, setOpenPrintTransfer] = useState<boolean>(false)
	const [isOpenNotify, onOpenNotify] = useState(false)
	const onPrintTransfer = () => {
		setOpenPrintTransfer(true);
	}
	const setValidateCallback = useCallback((value) => {
		validateCallback = value;
	}, []);

	const onClose = () => {
		setCreateOrUpdate(false);
		clearData();
		onRefresh()
	}

	const onRejected = async () => {
		try {
			showLoading()
			let res = await onReject();
			hideLoading();
			if (res.status) {
				Toast(t("cancel_sucess") || '', 'success');
				setCreateOrUpdate(false);
				clearData()
				onRefresh()
			} else {
				Toast(res.message || '', 'error');
			}
		} catch (e) {
		}

	}

	const checkInfor = async () => {
		if (await validateCallback()) {
			setClearErrorCallback(true)
			return true;
		}
		setClearErrorCallback(false)
		return false;
	}

	const checkProduct = async () => {
		let subCheck1 = data.items.length > 0
		// let subCheck2 = data.products.every(el => el.isValidated == true)
		if (subCheck1) {
			return true
		}
		return false
	}
	const checkPackage = async () => {
		let subCheck1 = data.packages.length > 0
		if (subCheck1) {
			return true
		}
		return false
	}

	const switchOptionCheck = async () => {
		let checkPass: boolean = false;
		if (data.reason_type === TRANSFER_TYPE.PRODUCT) {
			checkPass = await checkProduct()
		}
		if (data.reason_type === TRANSFER_TYPE.PACKAGE) {
			checkPass = await checkPackage()
		}
		return checkPass
	}



	const onSave = async () => {
		data.isCheckValidate = undefined;
		setTimeout(() => {
			data.isCheckValidate = true;
		}, 200)
		let check1 = await checkInfor()
		let check2 = await switchOptionCheck()
		console.log(1);
		if (check2 && check1) {
			console.log(2);
			try {
				showLoading();
				let res = await onSaveData();
				hideLoading();
				if (res.status) {
					Toast(t("update_sucess") || '', 'success');
					setCreateOrUpdate(false);
					clearData()
					onRefresh()
				} else {
					Toast(res.message || '', 'error');
				}
			} catch (e) {
				hideLoading();
			}
		}
	}

	const onSaveDarft = async () => {
		try {
			let res = await onSaveData(true);
			if (res.status) {
				Toast(t("update_sucess") || '', 'success');
				setCreateOrUpdate(false);
				clearData()
				onRefresh()
			} else {
				Toast(res.message || '', 'error');
			}
		} catch (e) {
		}

	}

	return <div className="w-full">
		<ModalPrintTransfer isOpen={openPrintTransfer} onCloseModal={(value) => setOpenPrintTransfer(value)} />
		<div className="w-full border-dashed border-b-[1px] h-[48px] flex flex-row justify-between items-center pl-4">
			<span className="text-[16px] text-black leading-[20px] font-medium">{t("title")}</span>
			<div className="flex flex-row">
				<ButtonBase
					iconLeft="printer-outline"
					onClick={onPrintTransfer}
					template="ActionBlueNoBorder"
					size="small"
					label={t('printer') || ''}
				/>

				<ButtonBase
					iconLeft="close"
					onClick={onClose}
					template="ActionBase"
					size="small"
					label={t('end') || ''}
				/>
			</div>

		</div>
		<HeaderCreateTransfer />
		<InforTransfer checkValidateCallBack={setValidateCallback} clearErrorCallBack={clearErrorCallback} />
		<TabTranferContainer />
		<div className="w-full h-[52px] border-y py-[10px] px-3 flex flex-row items-center justify-end space-x-2">
			<ButtonBase
				label={t('reject') || ''}
				onClick={() => onOpenNotify(true)}
				size='xs'
				template='ActionBaseBorder'
			/>
			<ButtonBase
				label={t('save') || ''}
				size='xs'
				onClick={() => onSaveDarft()}
				template='ActionBlueOutline'
				iconLeft='save'
			/>
			<ButtonBase
				label={t('send_confirm') || ''}
				size='xs'
				onClick={() => onSave()}
				template='ActionBlue'
				iconLeft='send'
			/>
		</div>
		<ModalNotiFyWarning
			icon="warning"
			onCloseModal={onOpenNotify}
			isOpenModal={isOpenNotify}
			onCancel={() => { onOpenNotify(false) }}
			onConfirm={() => onRejected()}
			message={t("message_notify_cancel_transfer")}
		/>
	</div>
})
