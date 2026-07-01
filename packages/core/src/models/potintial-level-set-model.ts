import { observable } from "mobx";
import { LeadLevelSetModel } from "./lead-level-set-model";

export class PotentialLevelSetModel {
    @observable id?: number = undefined;
    @observable tracker?: LeadLevelSetModel = undefined
    @observable level_potential?: number[] = [];

}
