import { LevelModel } from ".";

export class LevelExtendModel extends LevelModel {
    [x: string]: any;
    lead_level_id?: string;
    history?: string;
    disabled?: boolean;
}