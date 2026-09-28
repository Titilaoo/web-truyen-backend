import * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../models.js";
import { type PrismaClient } from "./class.js";
export type * from '../models.js';
export type DMMF = typeof runtime.DMMF;
export type PrismaPromise<T> = runtime.Types.Public.PrismaPromise<T>;
export declare const PrismaClientKnownRequestError: typeof runtime.PrismaClientKnownRequestError;
export type PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
export declare const PrismaClientUnknownRequestError: typeof runtime.PrismaClientUnknownRequestError;
export type PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
export declare const PrismaClientRustPanicError: typeof runtime.PrismaClientRustPanicError;
export type PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
export declare const PrismaClientInitializationError: typeof runtime.PrismaClientInitializationError;
export type PrismaClientInitializationError = runtime.PrismaClientInitializationError;
export declare const PrismaClientValidationError: typeof runtime.PrismaClientValidationError;
export type PrismaClientValidationError = runtime.PrismaClientValidationError;
export declare const sql: typeof runtime.sqltag;
export declare const empty: runtime.Sql;
export declare const join: typeof runtime.join;
export declare const raw: typeof runtime.raw;
export declare const Sql: typeof runtime.Sql;
export type Sql = runtime.Sql;
export declare const Decimal: typeof runtime.Decimal;
export type Decimal = runtime.Decimal;
export type DecimalJsLike = runtime.DecimalJsLike;
export type Extension = runtime.Types.Extensions.UserArgs;
export declare const getExtensionContext: typeof runtime.Extensions.getExtensionContext;
export type Args<T, F extends runtime.Operation> = runtime.Types.Public.Args<T, F>;
export type Payload<T, F extends runtime.Operation = never> = runtime.Types.Public.Payload<T, F>;
export type Result<T, A, F extends runtime.Operation> = runtime.Types.Public.Result<T, A, F>;
export type Exact<A, W> = runtime.Types.Public.Exact<A, W>;
export type PrismaVersion = {
    client: string;
    engine: string;
};
export declare const prismaVersion: PrismaVersion;
export type Bytes = runtime.Bytes;
export type JsonObject = runtime.JsonObject;
export type JsonArray = runtime.JsonArray;
export type JsonValue = runtime.JsonValue;
export type InputJsonObject = runtime.InputJsonObject;
export type InputJsonArray = runtime.InputJsonArray;
export type InputJsonValue = runtime.InputJsonValue;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
export declare const DbNull: runtime.DbNullClass;
export declare const JsonNull: runtime.JsonNullClass;
export declare const AnyNull: runtime.AnyNullClass;
type SelectAndInclude = {
    select: any;
    include: any;
};
type SelectAndOmit = {
    select: any;
    omit: any;
};
type Prisma__Pick<T, K extends keyof T> = {
    [P in K]: T[P];
};
export type Enumerable<T> = T | Array<T>;
export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
};
export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> = [
    PrismaClientOptions
] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;
export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & (T extends SelectAndInclude ? 'Please either choose `select` or `include`.' : T extends SelectAndOmit ? 'Please either choose `select` or `omit`.' : {});
export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & K;
type Without<T, U> = {
    [P in Exclude<keyof T, keyof U>]?: never;
};
export type XOR<T, U> = T extends object ? U extends object ? ((Without<T, U> & U) | (Without<U, T> & T)) & object : U : T;
type IsObject<T extends any> = T extends Array<any> ? False : T extends Date ? False : T extends Uint8Array ? False : T extends BigInt ? False : T extends object ? True : False;
export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T;
type __Either<O extends object, K extends Key> = Omit<O, K> & {
    [P in K]: Prisma__Pick<O, P & keyof O>;
}[K];
type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>;
type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>;
type _Either<O extends object, K extends Key, strict extends Boolean> = {
    1: EitherStrict<O, K>;
    0: EitherLoose<O, K>;
}[strict];
export type Either<O extends object, K extends Key, strict extends Boolean = 1> = O extends unknown ? _Either<O, K, strict> : never;
export type Union = any;
export type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K];
} & {};
export type IntersectOf<U extends Union> = (U extends unknown ? (k: U) => void : never) extends (k: infer I) => void ? I : never;
export type Overwrite<O extends object, O1 extends object> = {
    [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
} & {};
type _Merge<U extends object> = IntersectOf<Overwrite<U, {
    [K in keyof U]-?: At<U, K>;
}>>;
type Key = string | number | symbol;
type AtStrict<O extends object, K extends Key> = O[K & keyof O];
type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
    1: AtStrict<O, K>;
    0: AtLoose<O, K>;
}[strict];
export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
} & {};
export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
} & {};
type _Record<K extends keyof any, T> = {
    [P in K]: T;
};
type NoExpand<T> = T extends unknown ? T : never;
export type AtLeast<O extends object, K extends string> = NoExpand<O extends unknown ? (K extends keyof O ? {
    [P in K]: O[P];
} & O : O) | {
    [P in keyof O as P extends K ? P : never]-?: O[P];
} & O : never>;
type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;
export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;
export type Boolean = True | False;
export type True = 1;
export type False = 0;
export type Not<B extends Boolean> = {
    0: 1;
    1: 0;
}[B];
export type Extends<A1 extends any, A2 extends any> = [A1] extends [never] ? 0 : A1 extends A2 ? 1 : 0;
export type Has<U extends Union, U1 extends Union> = Not<Extends<Exclude<U1, U>, U1>>;
export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
        0: 0;
        1: 1;
    };
    1: {
        0: 1;
        1: 1;
    };
}[B1][B2];
export type Keys<U extends Union> = U extends unknown ? keyof U : never;
export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O ? O[P] : never;
} : never;
type FieldPaths<T, U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>> = IsObject<T> extends True ? U : T;
export type GetHavingFields<T> = {
    [K in keyof T]: Or<Or<Extends<'OR', K>, Extends<'AND', K>>, Extends<'NOT', K>> extends True ? T[K] extends infer TK ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never> : never : {} extends FieldPaths<T[K]> ? never : K;
}[keyof T];
type _TupleToUnion<T> = T extends (infer E)[] ? E : never;
type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>;
export type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T;
export type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>;
export type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T;
export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>;
type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>;
export declare const ModelName: {
    readonly chapters: "chapters";
    readonly genres: "genres";
    readonly stories: "stories";
    readonly story_genres: "story_genres";
    readonly users: "users";
    readonly refresh_tokens: "refresh_tokens";
    readonly history_reading: "history_reading";
    readonly bookmarks: "bookmarks";
    readonly ratings: "ratings";
    readonly comments: "comments";
    readonly notifications: "notifications";
    readonly user_roles: "user_roles";
    readonly user_status: "user_status";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export interface TypeMapCb<GlobalOmitOptions = {}> extends runtime.Types.Utils.Fn<{
    extArgs: runtime.Types.Extensions.InternalArgs;
}, runtime.Types.Utils.Record<string, any>> {
    returns: TypeMap<this['params']['extArgs'], GlobalOmitOptions>;
}
export type TypeMap<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
        omit: GlobalOmitOptions;
    };
    meta: {
        modelProps: "chapters" | "genres" | "stories" | "story_genres" | "users" | "refresh_tokens" | "history_reading" | "bookmarks" | "ratings" | "comments" | "notifications" | "user_roles" | "user_status";
        txIsolationLevel: TransactionIsolationLevel;
    };
    model: {
        chapters: {
            payload: Prisma.$chaptersPayload<ExtArgs>;
            fields: Prisma.chaptersFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.chaptersFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$chaptersPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.chaptersFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$chaptersPayload>;
                };
                findFirst: {
                    args: Prisma.chaptersFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$chaptersPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.chaptersFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$chaptersPayload>;
                };
                findMany: {
                    args: Prisma.chaptersFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$chaptersPayload>[];
                };
                create: {
                    args: Prisma.chaptersCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$chaptersPayload>;
                };
                createMany: {
                    args: Prisma.chaptersCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.chaptersDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$chaptersPayload>;
                };
                update: {
                    args: Prisma.chaptersUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$chaptersPayload>;
                };
                deleteMany: {
                    args: Prisma.chaptersDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.chaptersUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.chaptersUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$chaptersPayload>;
                };
                aggregate: {
                    args: Prisma.ChaptersAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateChapters>;
                };
                groupBy: {
                    args: Prisma.chaptersGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ChaptersGroupByOutputType>[];
                };
                count: {
                    args: Prisma.chaptersCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ChaptersCountAggregateOutputType> | number;
                };
            };
        };
        genres: {
            payload: Prisma.$genresPayload<ExtArgs>;
            fields: Prisma.genresFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.genresFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$genresPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.genresFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$genresPayload>;
                };
                findFirst: {
                    args: Prisma.genresFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$genresPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.genresFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$genresPayload>;
                };
                findMany: {
                    args: Prisma.genresFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$genresPayload>[];
                };
                create: {
                    args: Prisma.genresCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$genresPayload>;
                };
                createMany: {
                    args: Prisma.genresCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.genresDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$genresPayload>;
                };
                update: {
                    args: Prisma.genresUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$genresPayload>;
                };
                deleteMany: {
                    args: Prisma.genresDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.genresUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.genresUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$genresPayload>;
                };
                aggregate: {
                    args: Prisma.GenresAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateGenres>;
                };
                groupBy: {
                    args: Prisma.genresGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.GenresGroupByOutputType>[];
                };
                count: {
                    args: Prisma.genresCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.GenresCountAggregateOutputType> | number;
                };
            };
        };
        stories: {
            payload: Prisma.$storiesPayload<ExtArgs>;
            fields: Prisma.storiesFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.storiesFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$storiesPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.storiesFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$storiesPayload>;
                };
                findFirst: {
                    args: Prisma.storiesFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$storiesPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.storiesFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$storiesPayload>;
                };
                findMany: {
                    args: Prisma.storiesFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$storiesPayload>[];
                };
                create: {
                    args: Prisma.storiesCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$storiesPayload>;
                };
                createMany: {
                    args: Prisma.storiesCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.storiesDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$storiesPayload>;
                };
                update: {
                    args: Prisma.storiesUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$storiesPayload>;
                };
                deleteMany: {
                    args: Prisma.storiesDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.storiesUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.storiesUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$storiesPayload>;
                };
                aggregate: {
                    args: Prisma.StoriesAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateStories>;
                };
                groupBy: {
                    args: Prisma.storiesGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.StoriesGroupByOutputType>[];
                };
                count: {
                    args: Prisma.storiesCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.StoriesCountAggregateOutputType> | number;
                };
            };
        };
        story_genres: {
            payload: Prisma.$story_genresPayload<ExtArgs>;
            fields: Prisma.story_genresFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.story_genresFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$story_genresPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.story_genresFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$story_genresPayload>;
                };
                findFirst: {
                    args: Prisma.story_genresFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$story_genresPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.story_genresFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$story_genresPayload>;
                };
                findMany: {
                    args: Prisma.story_genresFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$story_genresPayload>[];
                };
                create: {
                    args: Prisma.story_genresCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$story_genresPayload>;
                };
                createMany: {
                    args: Prisma.story_genresCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.story_genresDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$story_genresPayload>;
                };
                update: {
                    args: Prisma.story_genresUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$story_genresPayload>;
                };
                deleteMany: {
                    args: Prisma.story_genresDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.story_genresUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.story_genresUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$story_genresPayload>;
                };
                aggregate: {
                    args: Prisma.Story_genresAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateStory_genres>;
                };
                groupBy: {
                    args: Prisma.story_genresGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Story_genresGroupByOutputType>[];
                };
                count: {
                    args: Prisma.story_genresCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Story_genresCountAggregateOutputType> | number;
                };
            };
        };
        users: {
            payload: Prisma.$usersPayload<ExtArgs>;
            fields: Prisma.usersFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.usersFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usersPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.usersFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usersPayload>;
                };
                findFirst: {
                    args: Prisma.usersFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usersPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.usersFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usersPayload>;
                };
                findMany: {
                    args: Prisma.usersFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usersPayload>[];
                };
                create: {
                    args: Prisma.usersCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usersPayload>;
                };
                createMany: {
                    args: Prisma.usersCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.usersDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usersPayload>;
                };
                update: {
                    args: Prisma.usersUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usersPayload>;
                };
                deleteMany: {
                    args: Prisma.usersDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.usersUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.usersUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usersPayload>;
                };
                aggregate: {
                    args: Prisma.UsersAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateUsers>;
                };
                groupBy: {
                    args: Prisma.usersGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UsersGroupByOutputType>[];
                };
                count: {
                    args: Prisma.usersCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UsersCountAggregateOutputType> | number;
                };
            };
        };
        refresh_tokens: {
            payload: Prisma.$refresh_tokensPayload<ExtArgs>;
            fields: Prisma.refresh_tokensFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.refresh_tokensFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$refresh_tokensPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.refresh_tokensFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$refresh_tokensPayload>;
                };
                findFirst: {
                    args: Prisma.refresh_tokensFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$refresh_tokensPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.refresh_tokensFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$refresh_tokensPayload>;
                };
                findMany: {
                    args: Prisma.refresh_tokensFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$refresh_tokensPayload>[];
                };
                create: {
                    args: Prisma.refresh_tokensCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$refresh_tokensPayload>;
                };
                createMany: {
                    args: Prisma.refresh_tokensCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.refresh_tokensDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$refresh_tokensPayload>;
                };
                update: {
                    args: Prisma.refresh_tokensUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$refresh_tokensPayload>;
                };
                deleteMany: {
                    args: Prisma.refresh_tokensDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.refresh_tokensUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.refresh_tokensUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$refresh_tokensPayload>;
                };
                aggregate: {
                    args: Prisma.Refresh_tokensAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateRefresh_tokens>;
                };
                groupBy: {
                    args: Prisma.refresh_tokensGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Refresh_tokensGroupByOutputType>[];
                };
                count: {
                    args: Prisma.refresh_tokensCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Refresh_tokensCountAggregateOutputType> | number;
                };
            };
        };
        history_reading: {
            payload: Prisma.$history_readingPayload<ExtArgs>;
            fields: Prisma.history_readingFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.history_readingFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$history_readingPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.history_readingFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$history_readingPayload>;
                };
                findFirst: {
                    args: Prisma.history_readingFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$history_readingPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.history_readingFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$history_readingPayload>;
                };
                findMany: {
                    args: Prisma.history_readingFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$history_readingPayload>[];
                };
                create: {
                    args: Prisma.history_readingCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$history_readingPayload>;
                };
                createMany: {
                    args: Prisma.history_readingCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.history_readingDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$history_readingPayload>;
                };
                update: {
                    args: Prisma.history_readingUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$history_readingPayload>;
                };
                deleteMany: {
                    args: Prisma.history_readingDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.history_readingUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.history_readingUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$history_readingPayload>;
                };
                aggregate: {
                    args: Prisma.History_readingAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateHistory_reading>;
                };
                groupBy: {
                    args: Prisma.history_readingGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.History_readingGroupByOutputType>[];
                };
                count: {
                    args: Prisma.history_readingCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.History_readingCountAggregateOutputType> | number;
                };
            };
        };
        bookmarks: {
            payload: Prisma.$bookmarksPayload<ExtArgs>;
            fields: Prisma.bookmarksFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.bookmarksFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$bookmarksPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.bookmarksFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$bookmarksPayload>;
                };
                findFirst: {
                    args: Prisma.bookmarksFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$bookmarksPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.bookmarksFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$bookmarksPayload>;
                };
                findMany: {
                    args: Prisma.bookmarksFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$bookmarksPayload>[];
                };
                create: {
                    args: Prisma.bookmarksCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$bookmarksPayload>;
                };
                createMany: {
                    args: Prisma.bookmarksCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.bookmarksDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$bookmarksPayload>;
                };
                update: {
                    args: Prisma.bookmarksUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$bookmarksPayload>;
                };
                deleteMany: {
                    args: Prisma.bookmarksDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.bookmarksUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.bookmarksUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$bookmarksPayload>;
                };
                aggregate: {
                    args: Prisma.BookmarksAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateBookmarks>;
                };
                groupBy: {
                    args: Prisma.bookmarksGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.BookmarksGroupByOutputType>[];
                };
                count: {
                    args: Prisma.bookmarksCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.BookmarksCountAggregateOutputType> | number;
                };
            };
        };
        ratings: {
            payload: Prisma.$ratingsPayload<ExtArgs>;
            fields: Prisma.ratingsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ratingsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ratingsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ratingsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ratingsPayload>;
                };
                findFirst: {
                    args: Prisma.ratingsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ratingsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ratingsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ratingsPayload>;
                };
                findMany: {
                    args: Prisma.ratingsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ratingsPayload>[];
                };
                create: {
                    args: Prisma.ratingsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ratingsPayload>;
                };
                createMany: {
                    args: Prisma.ratingsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.ratingsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ratingsPayload>;
                };
                update: {
                    args: Prisma.ratingsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ratingsPayload>;
                };
                deleteMany: {
                    args: Prisma.ratingsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ratingsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.ratingsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ratingsPayload>;
                };
                aggregate: {
                    args: Prisma.RatingsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateRatings>;
                };
                groupBy: {
                    args: Prisma.ratingsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RatingsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ratingsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RatingsCountAggregateOutputType> | number;
                };
            };
        };
        comments: {
            payload: Prisma.$commentsPayload<ExtArgs>;
            fields: Prisma.commentsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.commentsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$commentsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.commentsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$commentsPayload>;
                };
                findFirst: {
                    args: Prisma.commentsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$commentsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.commentsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$commentsPayload>;
                };
                findMany: {
                    args: Prisma.commentsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$commentsPayload>[];
                };
                create: {
                    args: Prisma.commentsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$commentsPayload>;
                };
                createMany: {
                    args: Prisma.commentsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.commentsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$commentsPayload>;
                };
                update: {
                    args: Prisma.commentsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$commentsPayload>;
                };
                deleteMany: {
                    args: Prisma.commentsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.commentsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.commentsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$commentsPayload>;
                };
                aggregate: {
                    args: Prisma.CommentsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateComments>;
                };
                groupBy: {
                    args: Prisma.commentsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CommentsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.commentsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CommentsCountAggregateOutputType> | number;
                };
            };
        };
        notifications: {
            payload: Prisma.$notificationsPayload<ExtArgs>;
            fields: Prisma.notificationsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.notificationsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$notificationsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.notificationsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$notificationsPayload>;
                };
                findFirst: {
                    args: Prisma.notificationsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$notificationsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.notificationsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$notificationsPayload>;
                };
                findMany: {
                    args: Prisma.notificationsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$notificationsPayload>[];
                };
                create: {
                    args: Prisma.notificationsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$notificationsPayload>;
                };
                createMany: {
                    args: Prisma.notificationsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.notificationsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$notificationsPayload>;
                };
                update: {
                    args: Prisma.notificationsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$notificationsPayload>;
                };
                deleteMany: {
                    args: Prisma.notificationsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.notificationsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.notificationsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$notificationsPayload>;
                };
                aggregate: {
                    args: Prisma.NotificationsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateNotifications>;
                };
                groupBy: {
                    args: Prisma.notificationsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.NotificationsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.notificationsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.NotificationsCountAggregateOutputType> | number;
                };
            };
        };
        user_roles: {
            payload: Prisma.$user_rolesPayload<ExtArgs>;
            fields: Prisma.user_rolesFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.user_rolesFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_rolesPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.user_rolesFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_rolesPayload>;
                };
                findFirst: {
                    args: Prisma.user_rolesFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_rolesPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.user_rolesFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_rolesPayload>;
                };
                findMany: {
                    args: Prisma.user_rolesFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_rolesPayload>[];
                };
                create: {
                    args: Prisma.user_rolesCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_rolesPayload>;
                };
                createMany: {
                    args: Prisma.user_rolesCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.user_rolesDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_rolesPayload>;
                };
                update: {
                    args: Prisma.user_rolesUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_rolesPayload>;
                };
                deleteMany: {
                    args: Prisma.user_rolesDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.user_rolesUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.user_rolesUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_rolesPayload>;
                };
                aggregate: {
                    args: Prisma.User_rolesAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateUser_roles>;
                };
                groupBy: {
                    args: Prisma.user_rolesGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.User_rolesGroupByOutputType>[];
                };
                count: {
                    args: Prisma.user_rolesCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.User_rolesCountAggregateOutputType> | number;
                };
            };
        };
        user_status: {
            payload: Prisma.$user_statusPayload<ExtArgs>;
            fields: Prisma.user_statusFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.user_statusFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_statusPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.user_statusFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_statusPayload>;
                };
                findFirst: {
                    args: Prisma.user_statusFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_statusPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.user_statusFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_statusPayload>;
                };
                findMany: {
                    args: Prisma.user_statusFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_statusPayload>[];
                };
                create: {
                    args: Prisma.user_statusCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_statusPayload>;
                };
                createMany: {
                    args: Prisma.user_statusCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                delete: {
                    args: Prisma.user_statusDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_statusPayload>;
                };
                update: {
                    args: Prisma.user_statusUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_statusPayload>;
                };
                deleteMany: {
                    args: Prisma.user_statusDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.user_statusUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                upsert: {
                    args: Prisma.user_statusUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$user_statusPayload>;
                };
                aggregate: {
                    args: Prisma.User_statusAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateUser_status>;
                };
                groupBy: {
                    args: Prisma.user_statusGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.User_statusGroupByOutputType>[];
                };
                count: {
                    args: Prisma.user_statusCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.User_statusCountAggregateOutputType> | number;
                };
            };
        };
    };
} & {
    other: {
        payload: any;
        operations: {
            $executeRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $executeRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
            $queryRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $queryRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
        };
    };
};
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const ChaptersScalarFieldEnum: {
    readonly id: "id";
    readonly story_id: "story_id";
    readonly number: "number";
    readonly title: "title";
    readonly pages: "pages";
    readonly created_at: "created_at";
    readonly last_updated: "last_updated";
    readonly content: "content";
};
export type ChaptersScalarFieldEnum = (typeof ChaptersScalarFieldEnum)[keyof typeof ChaptersScalarFieldEnum];
export declare const GenresScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly slug: "slug";
};
export type GenresScalarFieldEnum = (typeof GenresScalarFieldEnum)[keyof typeof GenresScalarFieldEnum];
export declare const StoriesScalarFieldEnum: {
    readonly id: "id";
    readonly slug: "slug";
    readonly title: "title";
    readonly summary: "summary";
    readonly cover: "cover";
    readonly author: "author";
    readonly status: "status";
    readonly rating: "rating";
    readonly total_views: "total_views";
    readonly bookmark_count: "bookmark_count";
    readonly total_chapters: "total_chapters";
    readonly created_at: "created_at";
    readonly last_updated: "last_updated";
    readonly alternative_title: "alternative_title";
    readonly story_type: "story_type";
    readonly rating_average: "rating_average";
};
export type StoriesScalarFieldEnum = (typeof StoriesScalarFieldEnum)[keyof typeof StoriesScalarFieldEnum];
export declare const Story_genresScalarFieldEnum: {
    readonly id: "id";
    readonly story_id: "story_id";
    readonly genre_id: "genre_id";
};
export type Story_genresScalarFieldEnum = (typeof Story_genresScalarFieldEnum)[keyof typeof Story_genresScalarFieldEnum];
export declare const UsersScalarFieldEnum: {
    readonly idUser: "idUser";
    readonly userName: "userName";
    readonly email: "email";
    readonly avatar: "avatar";
    readonly create_at: "create_at";
    readonly last_update: "last_update";
    readonly password: "password";
    readonly role_id: "role_id";
    readonly status_id: "status_id";
};
export type UsersScalarFieldEnum = (typeof UsersScalarFieldEnum)[keyof typeof UsersScalarFieldEnum];
export declare const Refresh_tokensScalarFieldEnum: {
    readonly id: "id";
    readonly token_hash: "token_hash";
    readonly user_id: "user_id";
    readonly expires_at: "expires_at";
    readonly revoked_at: "revoked_at";
    readonly created_at: "created_at";
};
export type Refresh_tokensScalarFieldEnum = (typeof Refresh_tokensScalarFieldEnum)[keyof typeof Refresh_tokensScalarFieldEnum];
export declare const History_readingScalarFieldEnum: {
    readonly id: "id";
    readonly user_id: "user_id";
    readonly story_id: "story_id";
    readonly chapter_id: "chapter_id";
    readonly last_read_at: "last_read_at";
};
export type History_readingScalarFieldEnum = (typeof History_readingScalarFieldEnum)[keyof typeof History_readingScalarFieldEnum];
export declare const BookmarksScalarFieldEnum: {
    readonly id: "id";
    readonly user_id: "user_id";
    readonly created_at: "created_at";
    readonly last_updated: "last_updated";
    readonly story_id: "story_id";
};
export type BookmarksScalarFieldEnum = (typeof BookmarksScalarFieldEnum)[keyof typeof BookmarksScalarFieldEnum];
export declare const RatingsScalarFieldEnum: {
    readonly id: "id";
    readonly score: "score";
    readonly created_at: "created_at";
    readonly last_updated: "last_updated";
    readonly user_id: "user_id";
    readonly story_id: "story_id";
};
export type RatingsScalarFieldEnum = (typeof RatingsScalarFieldEnum)[keyof typeof RatingsScalarFieldEnum];
export declare const CommentsScalarFieldEnum: {
    readonly id: "id";
    readonly user_id: "user_id";
    readonly story_id: "story_id";
    readonly parent_id: "parent_id";
    readonly content: "content";
    readonly created_at: "created_at";
};
export type CommentsScalarFieldEnum = (typeof CommentsScalarFieldEnum)[keyof typeof CommentsScalarFieldEnum];
export declare const NotificationsScalarFieldEnum: {
    readonly id: "id";
    readonly user_id: "user_id";
    readonly source_user_id: "source_user_id";
    readonly type: "type";
    readonly title: "title";
    readonly message: "message";
    readonly is_read: "is_read";
    readonly created_at: "created_at";
    readonly related_id: "related_id";
    readonly story_id: "story_id";
    readonly chapter_id: "chapter_id";
    readonly comment_id: "comment_id";
};
export type NotificationsScalarFieldEnum = (typeof NotificationsScalarFieldEnum)[keyof typeof NotificationsScalarFieldEnum];
export declare const User_rolesScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
};
export type User_rolesScalarFieldEnum = (typeof User_rolesScalarFieldEnum)[keyof typeof User_rolesScalarFieldEnum];
export declare const User_statusScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
};
export type User_statusScalarFieldEnum = (typeof User_statusScalarFieldEnum)[keyof typeof User_statusScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const JsonNullValueInput: {
    readonly JsonNull: runtime.JsonNullClass;
};
export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput];
export declare const JsonNullValueFilter: {
    readonly DbNull: runtime.DbNullClass;
    readonly JsonNull: runtime.JsonNullClass;
    readonly AnyNull: runtime.AnyNullClass;
};
export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
export declare const chaptersOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly story_id: "story_id";
    readonly title: "title";
    readonly content: "content";
};
export type chaptersOrderByRelevanceFieldEnum = (typeof chaptersOrderByRelevanceFieldEnum)[keyof typeof chaptersOrderByRelevanceFieldEnum];
export declare const genresOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly slug: "slug";
};
export type genresOrderByRelevanceFieldEnum = (typeof genresOrderByRelevanceFieldEnum)[keyof typeof genresOrderByRelevanceFieldEnum];
export declare const storiesOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly slug: "slug";
    readonly title: "title";
    readonly summary: "summary";
    readonly cover: "cover";
    readonly author: "author";
    readonly alternative_title: "alternative_title";
};
export type storiesOrderByRelevanceFieldEnum = (typeof storiesOrderByRelevanceFieldEnum)[keyof typeof storiesOrderByRelevanceFieldEnum];
export declare const story_genresOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly story_id: "story_id";
    readonly genre_id: "genre_id";
};
export type story_genresOrderByRelevanceFieldEnum = (typeof story_genresOrderByRelevanceFieldEnum)[keyof typeof story_genresOrderByRelevanceFieldEnum];
export declare const usersOrderByRelevanceFieldEnum: {
    readonly userName: "userName";
    readonly email: "email";
    readonly avatar: "avatar";
    readonly password: "password";
    readonly role_id: "role_id";
    readonly status_id: "status_id";
};
export type usersOrderByRelevanceFieldEnum = (typeof usersOrderByRelevanceFieldEnum)[keyof typeof usersOrderByRelevanceFieldEnum];
export declare const refresh_tokensOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly token_hash: "token_hash";
};
export type refresh_tokensOrderByRelevanceFieldEnum = (typeof refresh_tokensOrderByRelevanceFieldEnum)[keyof typeof refresh_tokensOrderByRelevanceFieldEnum];
export declare const history_readingOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly story_id: "story_id";
    readonly chapter_id: "chapter_id";
};
export type history_readingOrderByRelevanceFieldEnum = (typeof history_readingOrderByRelevanceFieldEnum)[keyof typeof history_readingOrderByRelevanceFieldEnum];
export declare const bookmarksOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly story_id: "story_id";
};
export type bookmarksOrderByRelevanceFieldEnum = (typeof bookmarksOrderByRelevanceFieldEnum)[keyof typeof bookmarksOrderByRelevanceFieldEnum];
export declare const ratingsOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly story_id: "story_id";
};
export type ratingsOrderByRelevanceFieldEnum = (typeof ratingsOrderByRelevanceFieldEnum)[keyof typeof ratingsOrderByRelevanceFieldEnum];
export declare const commentsOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly story_id: "story_id";
    readonly parent_id: "parent_id";
    readonly content: "content";
};
export type commentsOrderByRelevanceFieldEnum = (typeof commentsOrderByRelevanceFieldEnum)[keyof typeof commentsOrderByRelevanceFieldEnum];
export declare const notificationsOrderByRelevanceFieldEnum: {
    readonly id: "id";
    readonly title: "title";
    readonly message: "message";
    readonly related_id: "related_id";
    readonly story_id: "story_id";
    readonly chapter_id: "chapter_id";
    readonly comment_id: "comment_id";
};
export type notificationsOrderByRelevanceFieldEnum = (typeof notificationsOrderByRelevanceFieldEnum)[keyof typeof notificationsOrderByRelevanceFieldEnum];
export declare const user_rolesOrderByRelevanceFieldEnum: {
    readonly id: "id";
};
export type user_rolesOrderByRelevanceFieldEnum = (typeof user_rolesOrderByRelevanceFieldEnum)[keyof typeof user_rolesOrderByRelevanceFieldEnum];
export declare const user_statusOrderByRelevanceFieldEnum: {
    readonly id: "id";
};
export type user_statusOrderByRelevanceFieldEnum = (typeof user_statusOrderByRelevanceFieldEnum)[keyof typeof user_statusOrderByRelevanceFieldEnum];
export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>;
export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>;
export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>;
export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>;
export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>;
export type Enumstories_statusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'stories_status'>;
export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>;
export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>;
export type Enumstories_story_typeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'stories_story_type'>;
export type Enumnotifications_typeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'notifications_type'>;
export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>;
export type Enumuser_roles_nameFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'user_roles_name'>;
export type Enumuser_status_nameFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'user_status_name'>;
export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>;
export type BatchPayload = {
    count: number;
};
export declare const defineExtension: runtime.Types.Extensions.ExtendsHook<"define", TypeMapCb, runtime.Types.Extensions.DefaultArgs>;
export type DefaultPrismaClient = PrismaClient;
export type ErrorFormat = 'pretty' | 'colorless' | 'minimal';
export interface PrismaClientBaseOptions {
    errorFormat?: ErrorFormat;
    log?: (LogLevel | LogDefinition)[];
    transactionOptions?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: TransactionIsolationLevel;
    };
    omit?: GlobalOmitConfig;
    comments?: runtime.SqlCommenterPlugin[];
    queryPlanCacheMaxSize?: number;
}
export interface PrismaClientOptionsWithAccelerateUrl extends PrismaClientBaseOptions {
    accelerateUrl: string;
    adapter?: never;
}
export interface PrismaClientOptionsWithAdapter extends PrismaClientBaseOptions {
    adapter: runtime.SqlDriverAdapterFactory;
    accelerateUrl?: never;
}
export type PrismaClientOptions = PrismaClientOptionsWithAccelerateUrl | PrismaClientOptionsWithAdapter;
export type GlobalOmitConfig = {
    chapters?: Prisma.chaptersOmit;
    genres?: Prisma.genresOmit;
    stories?: Prisma.storiesOmit;
    story_genres?: Prisma.story_genresOmit;
    users?: Prisma.usersOmit;
    refresh_tokens?: Prisma.refresh_tokensOmit;
    history_reading?: Prisma.history_readingOmit;
    bookmarks?: Prisma.bookmarksOmit;
    ratings?: Prisma.ratingsOmit;
    comments?: Prisma.commentsOmit;
    notifications?: Prisma.notificationsOmit;
    user_roles?: Prisma.user_rolesOmit;
    user_status?: Prisma.user_statusOmit;
};
export type LogLevel = 'info' | 'query' | 'warn' | 'error';
export type LogDefinition = {
    level: LogLevel;
    emit: 'stdout' | 'event';
};
export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;
export type GetLogType<T> = CheckIsLogLevel<T extends LogDefinition ? T['level'] : T>;
export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition> ? GetLogType<T[number]> : never;
export type QueryEvent = {
    timestamp: Date;
    query: string;
    params: string;
    duration: number;
    target: string;
};
export type LogEvent = {
    timestamp: Date;
    message: string;
    target: string;
};
export type PrismaAction = 'findUnique' | 'findUniqueOrThrow' | 'findMany' | 'findFirst' | 'findFirstOrThrow' | 'create' | 'createMany' | 'createManyAndReturn' | 'update' | 'updateMany' | 'updateManyAndReturn' | 'upsert' | 'delete' | 'deleteMany' | 'executeRaw' | 'queryRaw' | 'aggregate' | 'count' | 'runCommandRaw' | 'findRaw' | 'groupBy';
export type TransactionClient = Omit<DefaultPrismaClient, runtime.ITXClientDenyList>;
