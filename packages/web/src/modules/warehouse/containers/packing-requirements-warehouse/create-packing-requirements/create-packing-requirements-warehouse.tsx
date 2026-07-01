import { REASON_PACKING_REQUIREMENTS_TYPE } from "core-model";
import {
  useCreatePackingRequirementsgWarehousesContext,
  useManagementPackingRequirementsWarehousesContext,
} from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, IconBase, Toast } from "web-components";
import { HeaderCreatePackingRequirements } from "./header-create-packing-requirements";
import { InfoPackingRequirements } from "./info-create-packing-requirements";
import { ListItemCreatePackingReq } from "./list-item-create-packing-req";
import { ListItemCreatePackingReqNewProduct } from "./list-item-create-packing-req-new-product";

export const CreatePackingRequirementsWarehouseContainer = observer(() => {
  const [t] = useTranslation('packing_requirements');
  const { data, onSaveData, clearData, reject } = useCreatePackingRequirementsgWarehousesContext();
  const { onRefresh, itemUpdate } = useManagementPackingRequirementsWarehousesContext();

  const onSave = async () => {
    try {
      showLoading();
      let res = await onSaveData();
      hideLoading();
      if (res.status) {
        if (!itemUpdate) {
          Toast(t("add_success") || '', 'success');
        } else {
          Toast(t("update_success") || '', 'success');
        }
        clearData();
        onRefresh();
      } else {
        if (res.message)
          Toast(res.message || '', 'error');
      }
    } catch (e) {
      console.log("Err:", e);
      hideLoading();
    }
  };

  const onReject = async () => {
    await reject()
    clearData();
    onRefresh();
  }

  return (
    <div>
      <HeaderCreatePackingRequirements />
      <InfoPackingRequirements />
      <div className="w-full flex items-center space-x-2 mt-2 px-3">
        <span className="text-lmd font-medium text-gray-900">{t("upload_packing_file")}</span>
        <div className="space-x-1">
          <IconBase icon="add-outline" size={"14px"} color={Colors.blue[400]} />
          <span className="text-lxs text-blue-400">{t("upload")}</span>
        </div>
      </div>
      {data && data.reason_type === REASON_PACKING_REQUIREMENTS_TYPE.REASON_TYPE_GROUP && <ListItemCreatePackingReq />}
      {data && data.reason_type === REASON_PACKING_REQUIREMENTS_TYPE.REASON_TYPE_BUNDLE && <ListItemCreatePackingReqNewProduct />}
      <div className="w-full flex justify-end border">
        <div className="flex space-x-2 py-2 px-3">
          <ButtonBase size="xs" label={t("cancel_packing")!} onClick={() => { onReject() }} />
          <ButtonBase iconLeft="send" template="ActionBlue" size="xs" onClick={() => { onSave() }} label={t("send_req")!} />
        </div>
      </div>
    </div>
  );
});
