
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { DeviceRFIDModel, IPOS, PosTabModel } from '../../../models';
import { ManagerDeviceRFIDUseCase } from '../../../modules/warehouse';

export class PosDataManagement {
  @observable selerMode: "manual" | "auto" = "manual"
  @observable defaultPassCode: string = "12345"
  @observable scanCodeType?: "barcode" | "serial" | string = "barcode"
  @observable settingScan: "1" | "2" | undefined = undefined
  @observable dataView: PosTabModel[] = [new PosTabModel()];
  @observable activeTab: string = this.dataView[0].id;
  @observable posAddress?: IPOS = undefined;
  @observable rfid_reader_id?: number = undefined;
  @observable confirmRFID: boolean = false;

  constructor() {
    makeObservable(this);
  }
};

export class PosManagementContextType {
  data!: PosDataManagement;
  listDeviceRFID!: DeviceRFIDModel[];
};
interface IProviderProps {
  children: React.ReactNode
}

export const PosManagementContext = React.createContext<PosManagementContextType>({
  data: new PosDataManagement(),
  listDeviceRFID: []
});

export function usePosManagementContext(): PosManagementContextType {
  return React.useContext(PosManagementContext);
}

export const PosManagementProvider = observer(({ children }: IProviderProps) => {
  const [data, setData] = React.useState<PosDataManagement>(new PosDataManagement())
  const [listDeviceRFID, setListDeviceRFID] = React.useState<DeviceRFIDModel[]>([])

  const getListRFID = async () => {
    let uc = new ManagerDeviceRFIDUseCase();
    let res = await uc.fetchInternal({}, 1, 1000);
    if (res?.list && res.list.length > 0) {
      data.rfid_reader_id = res.list[0].id
    }
    setListDeviceRFID(res.list)
  }

  React.useEffect(() => {
    getListRFID()
  }, [])

  return <PosManagementContext.Provider value={{
    data,
    listDeviceRFID,
  }}>
    {children}
  </PosManagementContext.Provider >
})

