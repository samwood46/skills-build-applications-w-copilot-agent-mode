export interface ITeam {
    _id?: string;
    name: string;
    description?: string;
    icon?: string;
    members: string[];
    totalPoints: number;
    createdAt?: Date;
    updatedAt?: Date;
}
export declare const Team: import("mongoose").Model<ITeam, {}, {}, {}, import("mongoose").Document<unknown, {}, ITeam, {}, import("mongoose").DefaultSchemaOptions> & ITeam & Required<{
    _id: string;
}> & {
    __v: number;
} & {
    id: string;
}, any, ITeam>;
//# sourceMappingURL=Team.d.ts.map