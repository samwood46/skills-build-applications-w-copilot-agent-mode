export interface ILeaderboardEntry {
    _id?: string;
    userId: string;
    username: string;
    points: number;
    rank: number;
    team?: string;
    createdAt?: Date;
    updatedAt?: Date;
}
export declare const Leaderboard: import("mongoose").Model<ILeaderboardEntry, {}, {}, {}, import("mongoose").Document<unknown, {}, ILeaderboardEntry, {}, import("mongoose").DefaultSchemaOptions> & ILeaderboardEntry & Required<{
    _id: string;
}> & {
    __v: number;
} & {
    id: string;
}, any, ILeaderboardEntry>;
//# sourceMappingURL=Leaderboard.d.ts.map