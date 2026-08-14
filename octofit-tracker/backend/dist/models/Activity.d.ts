export interface IActivity {
    _id?: string;
    userId: string;
    type: string;
    duration: number;
    distance?: number;
    calories?: number;
    intensity: 'low' | 'medium' | 'high';
    pointsEarned: number;
    description?: string;
    date: Date;
    createdAt?: Date;
    updatedAt?: Date;
}
export declare const Activity: import("mongoose").Model<IActivity, {}, {}, {}, import("mongoose").Document<unknown, {}, IActivity, {}, import("mongoose").DefaultSchemaOptions> & IActivity & Required<{
    _id: string;
}> & {
    __v: number;
} & {
    id: string;
}, any, IActivity>;
//# sourceMappingURL=Activity.d.ts.map