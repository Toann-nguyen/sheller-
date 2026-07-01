import { UserAPI } from '../../../based/servers';
import { IStaffCreate } from '../../../based/servers/params/staff.param';
import { IStaffModel } from '../../../models';

export class StaffUseCase {
  constructor() { }
  //   async fetchInternal(
  //     filter: any,
  //     page: number,
  //     page_size: number = 25
  //   ): Promise<{ count: number; offset: number; list: any }> {
  //     const res = await PosAPI.listAddress({ page: page, page_size: page_size, ...filter })
  //     return {
  //       list: res.Data.data,
  //       count: res.Data.total || res.Data.total_by_filter,
  //       offset: 0
  //     }
  //   }

  async fetchListUser(
    filter: any,
    page: number,
    page_size: number = 25
  ): Promise<{ count: number; offset: number; list: any }> {
    const res = await UserAPI.getUser({ ...filter, page, page_size })
    return {
      list: res.Data.data,
      count: res.Data.total,
      offset: 0
    }
  }

  async addNewUser(props: IStaffCreate): Promise<any> {
    return await UserAPI.addNew(props)
  }

  async updateDetailUser(id, props: IStaffCreate): Promise<any> {
    return await UserAPI.updateDetailUser(id, props)
  }

  async updatelUser(item: IStaffModel) {
    return await UserAPI.updateDetailUser(item.id, item)
  }

  //   async createAddressPOS(props: IPOSCreate): Promise<any> {
  //     await PosAPI.createAddressPOS(props)
  //   }

  // async deleteInternal(id: (number | string | undefined)[]): Promise<{ count: number; offset: number; list: any; }> {
  //     const res = await SystemAPI.deleteShipping(id)
  //     return {
  //         list: res.Data.data,
  //         count: res.Data.total,
  //         offset: 0
  //     }
  // }
}
