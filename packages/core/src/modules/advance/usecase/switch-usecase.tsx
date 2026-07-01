import { ISwitchboardCreate, PosAPI } from '../../../based/servers';

export class SwitchboardUseCase {
  constructor() { }
  async fetchInternal(
    filter: any,
    page: number,
    page_size: number = 25
  ): Promise<{ count: number; offset: number; list: any }> {
    const res = await PosAPI.listAddress({ page: page, page_size: page_size, ...filter })
    return {
      list: res.Data.data,
      count: res.Data.total || res.Data.total_by_filter,
      offset: 0
    }
  }

  async createSwitchboard(props: ISwitchboardCreate): Promise<any> {
    // return await PosAPI.createSwitchboard(props)
  }
  async updateSwitchboard(props: ISwitchboardCreate): Promise<any> {
    // return await PosAPI.updateSwitchboard(props)
  }
  
}
