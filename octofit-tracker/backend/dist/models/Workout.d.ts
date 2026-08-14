export interface IWorkout {
    _id?: string;
    title: string;
    description: string;
    type: string;
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    duration: number;
    calories: number;
    exercises: string[];
    recommendedFor?: string[];
    createdAt?: Date;
    updatedAt?: Date;
}
export declare const Workout: import("mongoose").Model<IWorkout, {}, {}, {}, import("mongoose").Document<unknown, {}, IWorkout, {}, import("mongoose").DefaultSchemaOptions> & IWorkout & Required<{
    _id: string;
}> & {
    __v: number;
} & {
    id: string;
}, any, IWorkout>;
//# sourceMappingURL=Workout.d.ts.map