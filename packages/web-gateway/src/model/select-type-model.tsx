export enum STEP_TYPE {
    STEP_1 = 1,
    STEP_2 = 2,
    STEP_3 = 3
}

export enum VALUE_TYPE_BUSINESS {
    OPTION_BUSINESS = 1,
    OPTION_HOUSEHOLD = 2,
    OPTION_FREEDOM = 3,
    OPTION_OTHER = 4
};

export interface ISurveyOption {
    id?: number;
    content: string;

}

export class ITags {
    id?: number;
    alias?: string;
    title?: string;
    surveyOption: ISurveyOption[] = [];


}