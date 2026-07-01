import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Controller, useForm } from "core-common";
import { TRANSFER_TYPE } from "core-model";
import { useCreateTrasferContext } from "core-modules";
import { ValidateInforTransfer } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useCallback, useEffect, useReducer } from "react";
import { useTranslation } from "react-i18next";
import { DatePickerAnt, RadioGroup, WapperFocus } from "web-components";
import { SelectCreatorOrderWarehouseContainer, SelectWarehouseContainer } from "web-container";

interface IProps {
	checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
	clearErrorCallBack?: boolean;
}
const resolver = classValidatorResolver(ValidateInforTransfer)

export const InforTransfer = observer((props: IProps) => {
	const [t, i18n, ready] = useTranslation('transfer', { keyPrefix: 'create_transfer' });
	const { data } = useCreateTrasferContext();
	const [, forceUpdate] = useReducer(x => x + 1, 0);
	let {
		register,
		handleSubmit,
		control,
		reset,
		check,
		clearError,
		formState: { errors }
	} = useForm<ValidateInforTransfer>({
		defaultData: data,
		resolver,
		validateOnBlur: true,
		onDataStatus: (validated: boolean) => {
		}
	})

	useEffect(() => {
		reset(data)
	}, [data])

	const onClear = useCallback(async () => {
		return clearError();
	}, [clearError]);

	const onCheck = useCallback(async () => {
		let check1 = await check();
		if (check1) {
			return true;
		} else {
			return false
		}
	}, [check]);

	useEffect(() => {
		if (props.checkValidateCallBack) {
			props.checkValidateCallBack(onCheck);
		}
		return () => {
			if (props.checkValidateCallBack)
				props.checkValidateCallBack(async () => { return true });
		}
	}, [check])

	useEffect(() => {
		if (props.clearErrorCallBack) {
			onClear();
		}
	}, [props.clearErrorCallBack])

	return (
		<div className="w-full flex flex-row p-3 space-x-10">
			<div className="flex flex-col w-1/3">
				<div className="w-full flex flex-row items-center justify-end space-x-2 mb-[6px]">
					<span className='w-[150px] font-normal text-right text-md text-black'>{t("date_create")}:</span>
					<div className="flex-[3]">
						<span className='font-normal text-md text-black'>{moment(data.created_at).format('DD/MM/YYYY')}</span>
					</div>
				</div>
				<div className="w-full flex flex-row items-center justify-end space-x-2 mb-[6px]">
					<span className='w-[150px] font-normal text-right text-md text-black'>{t('person_create')}:</span>
					<div className="flex-[3] flex flex-col">
						<SelectCreatorOrderWarehouseContainer
							label={t('select_person') || ''}
							placeholder={t('enter_search_staff') || ""}
							onSelect={(value) => data!.created_by = value}
							item={data?.created_by}
							disabled
							warehouse_id={data.from_warehouse?.id}
						/>
					</div>
				</div>
				<div className="w-full flex flex-row items-start justify-end space-x-2 mb-[6px]">
					<span className='w-[150px] font-normal text-right text-md text-black'>{t('warehouse')}:</span>
					<div className="flex-[3]" >
						<WapperFocus className='h-full flex' isFocus={errors.from_warehouse?.errorFocus}>
							<Controller
								errorFocus={1}
								control={control}
								name={"from_warehouse"}
								render={({ field: { onChange, onBlur, value } }) => {
									return <SelectWarehouseContainer
										label={t('select_warehouse') || ''}
										placeholder={t('enter_search_warehouse') || ''}
										onSelect={onChange}
										item={value}
										disabled
									/>
								}}
							/>
						</WapperFocus>
						{errors.from_warehouse?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.from_warehouse?.message)}</span>}
					</div>
				</div>
				<div className="w-full flex flex-row items-start justify-end space-x-2 mb-[6px]">
					<span className='w-[150px] font-normal text-right text-md text-black'>{t('warehouse_manager')}:</span>
					<div className="flex-[3]">
						<WapperFocus className='h-full flex' isFocus={errors.storekeeper?.errorFocus}>
							<Controller
								errorFocus={2}
								control={control}
								name={"storekeeper"}
								render={({ field: { onChange, onBlur, value } }) => {
									return <SelectCreatorOrderWarehouseContainer
										label={t('select_person') || ''}
										placeholder={t('enter_search_staff') || ''}
										onSelect={(item) => {
											onChange(item)
										}}
										item={value}
										disabled
										warehouse_id={data.from_warehouse?.id}
									/>
								}}
							/>
						</WapperFocus>
						{errors.storekeeper?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.storekeeper?.message)}</span>}
					</div>
				</div>
				<div className="w-full flex flex-row items-start justify-end space-x-2">
					<span className='w-[150px] font-normal text-right text-md text-black'>{t('transfer_at')}:</span>
					<div className="flex-[3] flex flex-col">
						<WapperFocus className='h-full flex' isFocus={errors.transfer_date?.errorFocus}>
							<Controller
								errorFocus={3}
								control={control}
								name={"transfer_date"}
								render={({ field: { onChange, onBlur, value } }) => {
									return <DatePickerAnt
										placeholder={t('transfer_at') || ''}
										format='DD/MM/YYYY'
										value={value ? moment(value, "YYYY-MM-DD HH:mm:ss") : undefined}
										onChange={(value) => onChange(value?.toISOString())}
										minimumDate={moment()}
										className="p-0"
									/>
								}}
							/>
						</WapperFocus>
						{errors.transfer_date?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.transfer_date?.message)}</span>}
					</div>
				</div>
			</div>
			<div className="w-1/3 flex flex-col">
				<span className="font-medium">{t("type_transfer")}</span>
				<WapperFocus className='h-full flex' isFocus={errors.to_warehouse?.errorFocus}>
					<Controller
						errorFocus={9}
						control={control}
						name={"reason_type"}
						render={({ field: { onChange, onBlur, value } }) => {
							return <RadioGroup
								// disabled={data.status}
								primary
								vertical
								value={value}
								data={[
									{
										label: t("product"),
										value: TRANSFER_TYPE.PRODUCT
									},
									{
										label: t("package"),
										value: TRANSFER_TYPE.PACKAGE
									}
								]}
								onChange={onChange}
							/>
						}}
					/>
					{errors.reason_type?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.reason_type?.message)}</span>}
				</WapperFocus>
			</div>
			<div className="flex flex-col w-1/3">
				<span className="font-medium">{t("info_transfer")}:</span>
				<div className="w-full flex flex-row items-start justify-end space-x-2 mb-[6px]">
					<span className='font-normal text-right text-md text-black'>{t('receive_warehouse')}:</span>
					<div className="flex-[3]">
						<WapperFocus className='h-full flex' isFocus={errors.to_warehouse?.errorFocus}>
							<Controller
								errorFocus={4}
								control={control}
								name={"to_warehouse"}
								render={({ field: { onChange, onBlur, value } }) => {
									return <SelectWarehouseContainer
										label={t('enter_warehouse') || ''}
										placeholder={t('enter_warehouse') || ''}
										item={value}
										excludeIds={data.from_warehouse?.id ? [data.from_warehouse?.id] : []}
										onSelect={(item) => {
											data.to_warehouse = item;
											onChange(item)
											forceUpdate();
										}}
									/>
								}}
							/>
						</WapperFocus>
						{errors.to_warehouse?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.to_warehouse?.message)}</span>}
					</div>
				</div>
				<div className="w-full flex flex-row items-start justify-end space-x-2 mb-[6px]">
					<span className='font-normal text-right text-md text-black'>{t('receiver')}:</span>
					<div className="flex-[3]">
						<WapperFocus className='h-full flex' isFocus={errors.receive_by?.errorFocus}>
							<Controller
								errorFocus={5}
								control={control}
								name={"receive_by"}
								render={({ field: { onChange, onBlur, value } }) => {
									return <SelectCreatorOrderWarehouseContainer
										label={t('enter_receiver') || ''}
										placeholder={t('enter_receiver') || ""}
										onSelect={onChange}
										item={value}
										warehouse_id={data.to_warehouse?.id}
										disabled={data.to_warehouse?.id === 0 ? true : false}
									/>
								}}
							/>
						</WapperFocus>
						{errors.receive_by?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.receive_by?.message)}</span>}
					</div>
				</div>
			</div>
		</div>
	)
})
