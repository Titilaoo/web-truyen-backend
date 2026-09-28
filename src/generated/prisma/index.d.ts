
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model chapters
 * 
 */
export type chapters = $Result.DefaultSelection<Prisma.$chaptersPayload>
/**
 * Model genres
 * 
 */
export type genres = $Result.DefaultSelection<Prisma.$genresPayload>
/**
 * Model stories
 * 
 */
export type stories = $Result.DefaultSelection<Prisma.$storiesPayload>
/**
 * Model story_genres
 * 
 */
export type story_genres = $Result.DefaultSelection<Prisma.$story_genresPayload>
/**
 * Model users
 * This model or at least one of its fields has comments in the database, and requires an additional setup for migrations: Read more: https://pris.ly/d/database-comments
 */
export type users = $Result.DefaultSelection<Prisma.$usersPayload>
/**
 * Model refresh_tokens
 * 
 */
export type refresh_tokens = $Result.DefaultSelection<Prisma.$refresh_tokensPayload>
/**
 * Model history_reading
 * 
 */
export type history_reading = $Result.DefaultSelection<Prisma.$history_readingPayload>
/**
 * Model bookmarks
 * 
 */
export type bookmarks = $Result.DefaultSelection<Prisma.$bookmarksPayload>
/**
 * Model ratings
 * 
 */
export type ratings = $Result.DefaultSelection<Prisma.$ratingsPayload>
/**
 * Model comments
 * 
 */
export type comments = $Result.DefaultSelection<Prisma.$commentsPayload>
/**
 * Model notifications
 * 
 */
export type notifications = $Result.DefaultSelection<Prisma.$notificationsPayload>
/**
 * Model user_roles
 * 
 */
export type user_roles = $Result.DefaultSelection<Prisma.$user_rolesPayload>
/**
 * Model user_status
 * 
 */
export type user_status = $Result.DefaultSelection<Prisma.$user_statusPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const stories_status: {
  Ongoing: 'Ongoing',
  Completed: 'Completed',
  Hiatus: 'Hiatus'
};

export type stories_status = (typeof stories_status)[keyof typeof stories_status]


export const stories_story_type: {
  Comic: 'Comic',
  Novel: 'Novel'
};

export type stories_story_type = (typeof stories_story_type)[keyof typeof stories_story_type]


export const notifications_type: {
  new_chapter: 'new_chapter',
  comment_reply: 'comment_reply',
  system: 'system'
};

export type notifications_type = (typeof notifications_type)[keyof typeof notifications_type]


export const user_roles_name: {
  user: 'user',
  moderator: 'moderator',
  admin: 'admin'
};

export type user_roles_name = (typeof user_roles_name)[keyof typeof user_roles_name]


export const user_status_name: {
  active: 'active',
  inactive: 'inactive',
  ban: 'ban'
};

export type user_status_name = (typeof user_status_name)[keyof typeof user_status_name]

}

export type stories_status = $Enums.stories_status

export const stories_status: typeof $Enums.stories_status

export type stories_story_type = $Enums.stories_story_type

export const stories_story_type: typeof $Enums.stories_story_type

export type notifications_type = $Enums.notifications_type

export const notifications_type: typeof $Enums.notifications_type

export type user_roles_name = $Enums.user_roles_name

export const user_roles_name: typeof $Enums.user_roles_name

export type user_status_name = $Enums.user_status_name

export const user_status_name: typeof $Enums.user_status_name

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Chapters
 * const chapters = await prisma.chapters.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Chapters
   * const chapters = await prisma.chapters.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.PrismaClientConstructorArgs<ClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.chapters`: Exposes CRUD operations for the **chapters** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Chapters
    * const chapters = await prisma.chapters.findMany()
    * ```
    */
  get chapters(): Prisma.chaptersDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.genres`: Exposes CRUD operations for the **genres** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Genres
    * const genres = await prisma.genres.findMany()
    * ```
    */
  get genres(): Prisma.genresDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.stories`: Exposes CRUD operations for the **stories** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Stories
    * const stories = await prisma.stories.findMany()
    * ```
    */
  get stories(): Prisma.storiesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.story_genres`: Exposes CRUD operations for the **story_genres** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Story_genres
    * const story_genres = await prisma.story_genres.findMany()
    * ```
    */
  get story_genres(): Prisma.story_genresDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.users`: Exposes CRUD operations for the **users** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.users.findMany()
    * ```
    */
  get users(): Prisma.usersDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.refresh_tokens`: Exposes CRUD operations for the **refresh_tokens** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Refresh_tokens
    * const refresh_tokens = await prisma.refresh_tokens.findMany()
    * ```
    */
  get refresh_tokens(): Prisma.refresh_tokensDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.history_reading`: Exposes CRUD operations for the **history_reading** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more History_readings
    * const history_readings = await prisma.history_reading.findMany()
    * ```
    */
  get history_reading(): Prisma.history_readingDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.bookmarks`: Exposes CRUD operations for the **bookmarks** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Bookmarks
    * const bookmarks = await prisma.bookmarks.findMany()
    * ```
    */
  get bookmarks(): Prisma.bookmarksDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.ratings`: Exposes CRUD operations for the **ratings** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Ratings
    * const ratings = await prisma.ratings.findMany()
    * ```
    */
  get ratings(): Prisma.ratingsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.comments`: Exposes CRUD operations for the **comments** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Comments
    * const comments = await prisma.comments.findMany()
    * ```
    */
  get comments(): Prisma.commentsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.notifications`: Exposes CRUD operations for the **notifications** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Notifications
    * const notifications = await prisma.notifications.findMany()
    * ```
    */
  get notifications(): Prisma.notificationsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.user_roles`: Exposes CRUD operations for the **user_roles** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more User_roles
    * const user_roles = await prisma.user_roles.findMany()
    * ```
    */
  get user_roles(): Prisma.user_rolesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.user_status`: Exposes CRUD operations for the **user_status** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more User_statuses
    * const user_statuses = await prisma.user_status.findMany()
    * ```
    */
  get user_status(): Prisma.user_statusDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.10.0
   * Query Engine version: 0edf323efd1d98336f3f0a68684b56f689b900d3
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * Resolved type of the argument passed to the `PrismaClient` constructor.
   *
   * When called without a narrower options type (the common case), this resolves
   * to `PrismaClientOptions` directly, which produces a clear TypeScript error
   * message (`not assignable to parameter of type 'PrismaClientOptions'`) when
   * the argument is missing or incomplete. When the user supplies a narrower
   * options type (e.g. via a literal), it falls back to `Subset` to keep
   * filtering out unknown properties.
   */
  export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> =
    [PrismaClientOptions] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      ((Without<T, U> & U) | (Without<U, T> & T)) & object
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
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

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    chapters: 'chapters',
    genres: 'genres',
    stories: 'stories',
    story_genres: 'story_genres',
    users: 'users',
    refresh_tokens: 'refresh_tokens',
    history_reading: 'history_reading',
    bookmarks: 'bookmarks',
    ratings: 'ratings',
    comments: 'comments',
    notifications: 'notifications',
    user_roles: 'user_roles',
    user_status: 'user_status'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "chapters" | "genres" | "stories" | "story_genres" | "users" | "refresh_tokens" | "history_reading" | "bookmarks" | "ratings" | "comments" | "notifications" | "user_roles" | "user_status"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      chapters: {
        payload: Prisma.$chaptersPayload<ExtArgs>
        fields: Prisma.chaptersFieldRefs
        operations: {
          findUnique: {
            args: Prisma.chaptersFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chaptersPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.chaptersFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chaptersPayload>
          }
          findFirst: {
            args: Prisma.chaptersFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chaptersPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.chaptersFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chaptersPayload>
          }
          findMany: {
            args: Prisma.chaptersFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chaptersPayload>[]
          }
          create: {
            args: Prisma.chaptersCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chaptersPayload>
          }
          createMany: {
            args: Prisma.chaptersCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.chaptersDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chaptersPayload>
          }
          update: {
            args: Prisma.chaptersUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chaptersPayload>
          }
          deleteMany: {
            args: Prisma.chaptersDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.chaptersUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.chaptersUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chaptersPayload>
          }
          aggregate: {
            args: Prisma.ChaptersAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateChapters>
          }
          groupBy: {
            args: Prisma.chaptersGroupByArgs<ExtArgs>
            result: $Utils.Optional<ChaptersGroupByOutputType>[]
          }
          count: {
            args: Prisma.chaptersCountArgs<ExtArgs>
            result: $Utils.Optional<ChaptersCountAggregateOutputType> | number
          }
        }
      }
      genres: {
        payload: Prisma.$genresPayload<ExtArgs>
        fields: Prisma.genresFieldRefs
        operations: {
          findUnique: {
            args: Prisma.genresFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$genresPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.genresFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$genresPayload>
          }
          findFirst: {
            args: Prisma.genresFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$genresPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.genresFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$genresPayload>
          }
          findMany: {
            args: Prisma.genresFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$genresPayload>[]
          }
          create: {
            args: Prisma.genresCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$genresPayload>
          }
          createMany: {
            args: Prisma.genresCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.genresDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$genresPayload>
          }
          update: {
            args: Prisma.genresUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$genresPayload>
          }
          deleteMany: {
            args: Prisma.genresDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.genresUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.genresUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$genresPayload>
          }
          aggregate: {
            args: Prisma.GenresAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateGenres>
          }
          groupBy: {
            args: Prisma.genresGroupByArgs<ExtArgs>
            result: $Utils.Optional<GenresGroupByOutputType>[]
          }
          count: {
            args: Prisma.genresCountArgs<ExtArgs>
            result: $Utils.Optional<GenresCountAggregateOutputType> | number
          }
        }
      }
      stories: {
        payload: Prisma.$storiesPayload<ExtArgs>
        fields: Prisma.storiesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.storiesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$storiesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.storiesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$storiesPayload>
          }
          findFirst: {
            args: Prisma.storiesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$storiesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.storiesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$storiesPayload>
          }
          findMany: {
            args: Prisma.storiesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$storiesPayload>[]
          }
          create: {
            args: Prisma.storiesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$storiesPayload>
          }
          createMany: {
            args: Prisma.storiesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.storiesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$storiesPayload>
          }
          update: {
            args: Prisma.storiesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$storiesPayload>
          }
          deleteMany: {
            args: Prisma.storiesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.storiesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.storiesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$storiesPayload>
          }
          aggregate: {
            args: Prisma.StoriesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateStories>
          }
          groupBy: {
            args: Prisma.storiesGroupByArgs<ExtArgs>
            result: $Utils.Optional<StoriesGroupByOutputType>[]
          }
          count: {
            args: Prisma.storiesCountArgs<ExtArgs>
            result: $Utils.Optional<StoriesCountAggregateOutputType> | number
          }
        }
      }
      story_genres: {
        payload: Prisma.$story_genresPayload<ExtArgs>
        fields: Prisma.story_genresFieldRefs
        operations: {
          findUnique: {
            args: Prisma.story_genresFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$story_genresPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.story_genresFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$story_genresPayload>
          }
          findFirst: {
            args: Prisma.story_genresFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$story_genresPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.story_genresFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$story_genresPayload>
          }
          findMany: {
            args: Prisma.story_genresFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$story_genresPayload>[]
          }
          create: {
            args: Prisma.story_genresCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$story_genresPayload>
          }
          createMany: {
            args: Prisma.story_genresCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.story_genresDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$story_genresPayload>
          }
          update: {
            args: Prisma.story_genresUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$story_genresPayload>
          }
          deleteMany: {
            args: Prisma.story_genresDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.story_genresUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.story_genresUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$story_genresPayload>
          }
          aggregate: {
            args: Prisma.Story_genresAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateStory_genres>
          }
          groupBy: {
            args: Prisma.story_genresGroupByArgs<ExtArgs>
            result: $Utils.Optional<Story_genresGroupByOutputType>[]
          }
          count: {
            args: Prisma.story_genresCountArgs<ExtArgs>
            result: $Utils.Optional<Story_genresCountAggregateOutputType> | number
          }
        }
      }
      users: {
        payload: Prisma.$usersPayload<ExtArgs>
        fields: Prisma.usersFieldRefs
        operations: {
          findUnique: {
            args: Prisma.usersFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usersPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.usersFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usersPayload>
          }
          findFirst: {
            args: Prisma.usersFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usersPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.usersFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usersPayload>
          }
          findMany: {
            args: Prisma.usersFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usersPayload>[]
          }
          create: {
            args: Prisma.usersCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usersPayload>
          }
          createMany: {
            args: Prisma.usersCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.usersDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usersPayload>
          }
          update: {
            args: Prisma.usersUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usersPayload>
          }
          deleteMany: {
            args: Prisma.usersDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.usersUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.usersUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usersPayload>
          }
          aggregate: {
            args: Prisma.UsersAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUsers>
          }
          groupBy: {
            args: Prisma.usersGroupByArgs<ExtArgs>
            result: $Utils.Optional<UsersGroupByOutputType>[]
          }
          count: {
            args: Prisma.usersCountArgs<ExtArgs>
            result: $Utils.Optional<UsersCountAggregateOutputType> | number
          }
        }
      }
      refresh_tokens: {
        payload: Prisma.$refresh_tokensPayload<ExtArgs>
        fields: Prisma.refresh_tokensFieldRefs
        operations: {
          findUnique: {
            args: Prisma.refresh_tokensFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$refresh_tokensPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.refresh_tokensFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$refresh_tokensPayload>
          }
          findFirst: {
            args: Prisma.refresh_tokensFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$refresh_tokensPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.refresh_tokensFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$refresh_tokensPayload>
          }
          findMany: {
            args: Prisma.refresh_tokensFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$refresh_tokensPayload>[]
          }
          create: {
            args: Prisma.refresh_tokensCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$refresh_tokensPayload>
          }
          createMany: {
            args: Prisma.refresh_tokensCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.refresh_tokensDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$refresh_tokensPayload>
          }
          update: {
            args: Prisma.refresh_tokensUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$refresh_tokensPayload>
          }
          deleteMany: {
            args: Prisma.refresh_tokensDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.refresh_tokensUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.refresh_tokensUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$refresh_tokensPayload>
          }
          aggregate: {
            args: Prisma.Refresh_tokensAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRefresh_tokens>
          }
          groupBy: {
            args: Prisma.refresh_tokensGroupByArgs<ExtArgs>
            result: $Utils.Optional<Refresh_tokensGroupByOutputType>[]
          }
          count: {
            args: Prisma.refresh_tokensCountArgs<ExtArgs>
            result: $Utils.Optional<Refresh_tokensCountAggregateOutputType> | number
          }
        }
      }
      history_reading: {
        payload: Prisma.$history_readingPayload<ExtArgs>
        fields: Prisma.history_readingFieldRefs
        operations: {
          findUnique: {
            args: Prisma.history_readingFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$history_readingPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.history_readingFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$history_readingPayload>
          }
          findFirst: {
            args: Prisma.history_readingFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$history_readingPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.history_readingFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$history_readingPayload>
          }
          findMany: {
            args: Prisma.history_readingFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$history_readingPayload>[]
          }
          create: {
            args: Prisma.history_readingCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$history_readingPayload>
          }
          createMany: {
            args: Prisma.history_readingCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.history_readingDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$history_readingPayload>
          }
          update: {
            args: Prisma.history_readingUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$history_readingPayload>
          }
          deleteMany: {
            args: Prisma.history_readingDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.history_readingUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.history_readingUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$history_readingPayload>
          }
          aggregate: {
            args: Prisma.History_readingAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateHistory_reading>
          }
          groupBy: {
            args: Prisma.history_readingGroupByArgs<ExtArgs>
            result: $Utils.Optional<History_readingGroupByOutputType>[]
          }
          count: {
            args: Prisma.history_readingCountArgs<ExtArgs>
            result: $Utils.Optional<History_readingCountAggregateOutputType> | number
          }
        }
      }
      bookmarks: {
        payload: Prisma.$bookmarksPayload<ExtArgs>
        fields: Prisma.bookmarksFieldRefs
        operations: {
          findUnique: {
            args: Prisma.bookmarksFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$bookmarksPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.bookmarksFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$bookmarksPayload>
          }
          findFirst: {
            args: Prisma.bookmarksFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$bookmarksPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.bookmarksFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$bookmarksPayload>
          }
          findMany: {
            args: Prisma.bookmarksFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$bookmarksPayload>[]
          }
          create: {
            args: Prisma.bookmarksCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$bookmarksPayload>
          }
          createMany: {
            args: Prisma.bookmarksCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.bookmarksDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$bookmarksPayload>
          }
          update: {
            args: Prisma.bookmarksUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$bookmarksPayload>
          }
          deleteMany: {
            args: Prisma.bookmarksDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.bookmarksUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.bookmarksUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$bookmarksPayload>
          }
          aggregate: {
            args: Prisma.BookmarksAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBookmarks>
          }
          groupBy: {
            args: Prisma.bookmarksGroupByArgs<ExtArgs>
            result: $Utils.Optional<BookmarksGroupByOutputType>[]
          }
          count: {
            args: Prisma.bookmarksCountArgs<ExtArgs>
            result: $Utils.Optional<BookmarksCountAggregateOutputType> | number
          }
        }
      }
      ratings: {
        payload: Prisma.$ratingsPayload<ExtArgs>
        fields: Prisma.ratingsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ratingsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ratingsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ratingsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ratingsPayload>
          }
          findFirst: {
            args: Prisma.ratingsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ratingsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ratingsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ratingsPayload>
          }
          findMany: {
            args: Prisma.ratingsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ratingsPayload>[]
          }
          create: {
            args: Prisma.ratingsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ratingsPayload>
          }
          createMany: {
            args: Prisma.ratingsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.ratingsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ratingsPayload>
          }
          update: {
            args: Prisma.ratingsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ratingsPayload>
          }
          deleteMany: {
            args: Prisma.ratingsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ratingsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ratingsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ratingsPayload>
          }
          aggregate: {
            args: Prisma.RatingsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRatings>
          }
          groupBy: {
            args: Prisma.ratingsGroupByArgs<ExtArgs>
            result: $Utils.Optional<RatingsGroupByOutputType>[]
          }
          count: {
            args: Prisma.ratingsCountArgs<ExtArgs>
            result: $Utils.Optional<RatingsCountAggregateOutputType> | number
          }
        }
      }
      comments: {
        payload: Prisma.$commentsPayload<ExtArgs>
        fields: Prisma.commentsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.commentsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$commentsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.commentsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$commentsPayload>
          }
          findFirst: {
            args: Prisma.commentsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$commentsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.commentsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$commentsPayload>
          }
          findMany: {
            args: Prisma.commentsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$commentsPayload>[]
          }
          create: {
            args: Prisma.commentsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$commentsPayload>
          }
          createMany: {
            args: Prisma.commentsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.commentsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$commentsPayload>
          }
          update: {
            args: Prisma.commentsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$commentsPayload>
          }
          deleteMany: {
            args: Prisma.commentsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.commentsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.commentsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$commentsPayload>
          }
          aggregate: {
            args: Prisma.CommentsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateComments>
          }
          groupBy: {
            args: Prisma.commentsGroupByArgs<ExtArgs>
            result: $Utils.Optional<CommentsGroupByOutputType>[]
          }
          count: {
            args: Prisma.commentsCountArgs<ExtArgs>
            result: $Utils.Optional<CommentsCountAggregateOutputType> | number
          }
        }
      }
      notifications: {
        payload: Prisma.$notificationsPayload<ExtArgs>
        fields: Prisma.notificationsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.notificationsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$notificationsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.notificationsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$notificationsPayload>
          }
          findFirst: {
            args: Prisma.notificationsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$notificationsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.notificationsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$notificationsPayload>
          }
          findMany: {
            args: Prisma.notificationsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$notificationsPayload>[]
          }
          create: {
            args: Prisma.notificationsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$notificationsPayload>
          }
          createMany: {
            args: Prisma.notificationsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.notificationsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$notificationsPayload>
          }
          update: {
            args: Prisma.notificationsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$notificationsPayload>
          }
          deleteMany: {
            args: Prisma.notificationsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.notificationsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.notificationsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$notificationsPayload>
          }
          aggregate: {
            args: Prisma.NotificationsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateNotifications>
          }
          groupBy: {
            args: Prisma.notificationsGroupByArgs<ExtArgs>
            result: $Utils.Optional<NotificationsGroupByOutputType>[]
          }
          count: {
            args: Prisma.notificationsCountArgs<ExtArgs>
            result: $Utils.Optional<NotificationsCountAggregateOutputType> | number
          }
        }
      }
      user_roles: {
        payload: Prisma.$user_rolesPayload<ExtArgs>
        fields: Prisma.user_rolesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.user_rolesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_rolesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.user_rolesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_rolesPayload>
          }
          findFirst: {
            args: Prisma.user_rolesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_rolesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.user_rolesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_rolesPayload>
          }
          findMany: {
            args: Prisma.user_rolesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_rolesPayload>[]
          }
          create: {
            args: Prisma.user_rolesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_rolesPayload>
          }
          createMany: {
            args: Prisma.user_rolesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.user_rolesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_rolesPayload>
          }
          update: {
            args: Prisma.user_rolesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_rolesPayload>
          }
          deleteMany: {
            args: Prisma.user_rolesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.user_rolesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.user_rolesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_rolesPayload>
          }
          aggregate: {
            args: Prisma.User_rolesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser_roles>
          }
          groupBy: {
            args: Prisma.user_rolesGroupByArgs<ExtArgs>
            result: $Utils.Optional<User_rolesGroupByOutputType>[]
          }
          count: {
            args: Prisma.user_rolesCountArgs<ExtArgs>
            result: $Utils.Optional<User_rolesCountAggregateOutputType> | number
          }
        }
      }
      user_status: {
        payload: Prisma.$user_statusPayload<ExtArgs>
        fields: Prisma.user_statusFieldRefs
        operations: {
          findUnique: {
            args: Prisma.user_statusFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_statusPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.user_statusFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_statusPayload>
          }
          findFirst: {
            args: Prisma.user_statusFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_statusPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.user_statusFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_statusPayload>
          }
          findMany: {
            args: Prisma.user_statusFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_statusPayload>[]
          }
          create: {
            args: Prisma.user_statusCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_statusPayload>
          }
          createMany: {
            args: Prisma.user_statusCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.user_statusDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_statusPayload>
          }
          update: {
            args: Prisma.user_statusUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_statusPayload>
          }
          deleteMany: {
            args: Prisma.user_statusDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.user_statusUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.user_statusUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_statusPayload>
          }
          aggregate: {
            args: Prisma.User_statusAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser_status>
          }
          groupBy: {
            args: Prisma.user_statusGroupByArgs<ExtArgs>
            result: $Utils.Optional<User_statusGroupByOutputType>[]
          }
          count: {
            args: Prisma.user_statusCountArgs<ExtArgs>
            result: $Utils.Optional<User_statusCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * A driver adapter that PrismaClient uses to connect to your database, such as the ones provided by `@prisma/adapter-pg`, `@prisma/adapter-libsql`, `@prisma/adapter-planetscale`, etc.
     * 
     * A driver adapter is **required** unless you connect to your database through Prisma Accelerate (in which case use `accelerateUrl` instead).
     * 
     * Learn more: https://pris.ly/d/driver-adapters
     * 
     * @example
     * ```ts
     * import { PrismaPg } from '@prisma/adapter-pg'
     * import { PrismaClient } from './generated/prisma/client'
     * 
     * const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
     * const prisma = new PrismaClient({ adapter })
     * ```
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * The Prisma Accelerate connection URL. Use this option to connect to your database through Prisma Accelerate instead of using a driver adapter to connect directly.
     * 
     * Learn more: https://pris.ly/d/accelerate
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    chapters?: chaptersOmit
    genres?: genresOmit
    stories?: storiesOmit
    story_genres?: story_genresOmit
    users?: usersOmit
    refresh_tokens?: refresh_tokensOmit
    history_reading?: history_readingOmit
    bookmarks?: bookmarksOmit
    ratings?: ratingsOmit
    comments?: commentsOmit
    notifications?: notificationsOmit
    user_roles?: user_rolesOmit
    user_status?: user_statusOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type ChaptersCountOutputType
   */

  export type ChaptersCountOutputType = {
    history_reading: number
    notifications: number
  }

  export type ChaptersCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    history_reading?: boolean | ChaptersCountOutputTypeCountHistory_readingArgs
    notifications?: boolean | ChaptersCountOutputTypeCountNotificationsArgs
  }

  // Custom InputTypes
  /**
   * ChaptersCountOutputType without action
   */
  export type ChaptersCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChaptersCountOutputType
     */
    select?: ChaptersCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ChaptersCountOutputType without action
   */
  export type ChaptersCountOutputTypeCountHistory_readingArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: history_readingWhereInput
  }

  /**
   * ChaptersCountOutputType without action
   */
  export type ChaptersCountOutputTypeCountNotificationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: notificationsWhereInput
  }


  /**
   * Count Type GenresCountOutputType
   */

  export type GenresCountOutputType = {
    story_genres: number
  }

  export type GenresCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    story_genres?: boolean | GenresCountOutputTypeCountStory_genresArgs
  }

  // Custom InputTypes
  /**
   * GenresCountOutputType without action
   */
  export type GenresCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GenresCountOutputType
     */
    select?: GenresCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * GenresCountOutputType without action
   */
  export type GenresCountOutputTypeCountStory_genresArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: story_genresWhereInput
  }


  /**
   * Count Type StoriesCountOutputType
   */

  export type StoriesCountOutputType = {
    chapters: number
    story_genres: number
    bookmarks: number
    ratings: number
    history_reading: number
    comments: number
    notifications: number
  }

  export type StoriesCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    chapters?: boolean | StoriesCountOutputTypeCountChaptersArgs
    story_genres?: boolean | StoriesCountOutputTypeCountStory_genresArgs
    bookmarks?: boolean | StoriesCountOutputTypeCountBookmarksArgs
    ratings?: boolean | StoriesCountOutputTypeCountRatingsArgs
    history_reading?: boolean | StoriesCountOutputTypeCountHistory_readingArgs
    comments?: boolean | StoriesCountOutputTypeCountCommentsArgs
    notifications?: boolean | StoriesCountOutputTypeCountNotificationsArgs
  }

  // Custom InputTypes
  /**
   * StoriesCountOutputType without action
   */
  export type StoriesCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StoriesCountOutputType
     */
    select?: StoriesCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * StoriesCountOutputType without action
   */
  export type StoriesCountOutputTypeCountChaptersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: chaptersWhereInput
  }

  /**
   * StoriesCountOutputType without action
   */
  export type StoriesCountOutputTypeCountStory_genresArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: story_genresWhereInput
  }

  /**
   * StoriesCountOutputType without action
   */
  export type StoriesCountOutputTypeCountBookmarksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: bookmarksWhereInput
  }

  /**
   * StoriesCountOutputType without action
   */
  export type StoriesCountOutputTypeCountRatingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ratingsWhereInput
  }

  /**
   * StoriesCountOutputType without action
   */
  export type StoriesCountOutputTypeCountHistory_readingArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: history_readingWhereInput
  }

  /**
   * StoriesCountOutputType without action
   */
  export type StoriesCountOutputTypeCountCommentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: commentsWhereInput
  }

  /**
   * StoriesCountOutputType without action
   */
  export type StoriesCountOutputTypeCountNotificationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: notificationsWhereInput
  }


  /**
   * Count Type UsersCountOutputType
   */

  export type UsersCountOutputType = {
    refresh_tokens: number
    history_reading: number
    bookmarks: number
    ratings: number
    comments: number
    notifications: number
    source_notifications: number
  }

  export type UsersCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    refresh_tokens?: boolean | UsersCountOutputTypeCountRefresh_tokensArgs
    history_reading?: boolean | UsersCountOutputTypeCountHistory_readingArgs
    bookmarks?: boolean | UsersCountOutputTypeCountBookmarksArgs
    ratings?: boolean | UsersCountOutputTypeCountRatingsArgs
    comments?: boolean | UsersCountOutputTypeCountCommentsArgs
    notifications?: boolean | UsersCountOutputTypeCountNotificationsArgs
    source_notifications?: boolean | UsersCountOutputTypeCountSource_notificationsArgs
  }

  // Custom InputTypes
  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsersCountOutputType
     */
    select?: UsersCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountRefresh_tokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: refresh_tokensWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountHistory_readingArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: history_readingWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountBookmarksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: bookmarksWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountRatingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ratingsWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountCommentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: commentsWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountNotificationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: notificationsWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountSource_notificationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: notificationsWhereInput
  }


  /**
   * Count Type CommentsCountOutputType
   */

  export type CommentsCountOutputType = {
    replies: number
    notifications: number
  }

  export type CommentsCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    replies?: boolean | CommentsCountOutputTypeCountRepliesArgs
    notifications?: boolean | CommentsCountOutputTypeCountNotificationsArgs
  }

  // Custom InputTypes
  /**
   * CommentsCountOutputType without action
   */
  export type CommentsCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommentsCountOutputType
     */
    select?: CommentsCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CommentsCountOutputType without action
   */
  export type CommentsCountOutputTypeCountRepliesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: commentsWhereInput
  }

  /**
   * CommentsCountOutputType without action
   */
  export type CommentsCountOutputTypeCountNotificationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: notificationsWhereInput
  }


  /**
   * Count Type User_rolesCountOutputType
   */

  export type User_rolesCountOutputType = {
    users: number
  }

  export type User_rolesCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | User_rolesCountOutputTypeCountUsersArgs
  }

  // Custom InputTypes
  /**
   * User_rolesCountOutputType without action
   */
  export type User_rolesCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User_rolesCountOutputType
     */
    select?: User_rolesCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * User_rolesCountOutputType without action
   */
  export type User_rolesCountOutputTypeCountUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: usersWhereInput
  }


  /**
   * Count Type User_statusCountOutputType
   */

  export type User_statusCountOutputType = {
    users: number
  }

  export type User_statusCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | User_statusCountOutputTypeCountUsersArgs
  }

  // Custom InputTypes
  /**
   * User_statusCountOutputType without action
   */
  export type User_statusCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User_statusCountOutputType
     */
    select?: User_statusCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * User_statusCountOutputType without action
   */
  export type User_statusCountOutputTypeCountUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: usersWhereInput
  }


  /**
   * Models
   */

  /**
   * Model chapters
   */

  export type AggregateChapters = {
    _count: ChaptersCountAggregateOutputType | null
    _avg: ChaptersAvgAggregateOutputType | null
    _sum: ChaptersSumAggregateOutputType | null
    _min: ChaptersMinAggregateOutputType | null
    _max: ChaptersMaxAggregateOutputType | null
  }

  export type ChaptersAvgAggregateOutputType = {
    number: number | null
  }

  export type ChaptersSumAggregateOutputType = {
    number: number | null
  }

  export type ChaptersMinAggregateOutputType = {
    id: string | null
    story_id: string | null
    number: number | null
    title: string | null
    created_at: Date | null
    last_updated: Date | null
    content: string | null
  }

  export type ChaptersMaxAggregateOutputType = {
    id: string | null
    story_id: string | null
    number: number | null
    title: string | null
    created_at: Date | null
    last_updated: Date | null
    content: string | null
  }

  export type ChaptersCountAggregateOutputType = {
    id: number
    story_id: number
    number: number
    title: number
    pages: number
    created_at: number
    last_updated: number
    content: number
    _all: number
  }


  export type ChaptersAvgAggregateInputType = {
    number?: true
  }

  export type ChaptersSumAggregateInputType = {
    number?: true
  }

  export type ChaptersMinAggregateInputType = {
    id?: true
    story_id?: true
    number?: true
    title?: true
    created_at?: true
    last_updated?: true
    content?: true
  }

  export type ChaptersMaxAggregateInputType = {
    id?: true
    story_id?: true
    number?: true
    title?: true
    created_at?: true
    last_updated?: true
    content?: true
  }

  export type ChaptersCountAggregateInputType = {
    id?: true
    story_id?: true
    number?: true
    title?: true
    pages?: true
    created_at?: true
    last_updated?: true
    content?: true
    _all?: true
  }

  export type ChaptersAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which chapters to aggregate.
     */
    where?: chaptersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of chapters to fetch.
     */
    orderBy?: chaptersOrderByWithRelationInput | chaptersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: chaptersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` chapters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` chapters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned chapters
    **/
    _count?: true | ChaptersCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ChaptersAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ChaptersSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ChaptersMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ChaptersMaxAggregateInputType
  }

  export type GetChaptersAggregateType<T extends ChaptersAggregateArgs> = {
        [P in keyof T & keyof AggregateChapters]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateChapters[P]>
      : GetScalarType<T[P], AggregateChapters[P]>
  }




  export type chaptersGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: chaptersWhereInput
    orderBy?: chaptersOrderByWithAggregationInput | chaptersOrderByWithAggregationInput[]
    by: ChaptersScalarFieldEnum[] | ChaptersScalarFieldEnum
    having?: chaptersScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ChaptersCountAggregateInputType | true
    _avg?: ChaptersAvgAggregateInputType
    _sum?: ChaptersSumAggregateInputType
    _min?: ChaptersMinAggregateInputType
    _max?: ChaptersMaxAggregateInputType
  }

  export type ChaptersGroupByOutputType = {
    id: string
    story_id: string
    number: number
    title: string | null
    pages: JsonValue
    created_at: Date | null
    last_updated: Date | null
    content: string
    _count: ChaptersCountAggregateOutputType | null
    _avg: ChaptersAvgAggregateOutputType | null
    _sum: ChaptersSumAggregateOutputType | null
    _min: ChaptersMinAggregateOutputType | null
    _max: ChaptersMaxAggregateOutputType | null
  }

  type GetChaptersGroupByPayload<T extends chaptersGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ChaptersGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ChaptersGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ChaptersGroupByOutputType[P]>
            : GetScalarType<T[P], ChaptersGroupByOutputType[P]>
        }
      >
    >


  export type chaptersSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    story_id?: boolean
    number?: boolean
    title?: boolean
    pages?: boolean
    created_at?: boolean
    last_updated?: boolean
    content?: boolean
    stories?: boolean | storiesDefaultArgs<ExtArgs>
    history_reading?: boolean | chapters$history_readingArgs<ExtArgs>
    notifications?: boolean | chapters$notificationsArgs<ExtArgs>
    _count?: boolean | ChaptersCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["chapters"]>



  export type chaptersSelectScalar = {
    id?: boolean
    story_id?: boolean
    number?: boolean
    title?: boolean
    pages?: boolean
    created_at?: boolean
    last_updated?: boolean
    content?: boolean
  }

  export type chaptersOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "story_id" | "number" | "title" | "pages" | "created_at" | "last_updated" | "content", ExtArgs["result"]["chapters"]>
  export type chaptersInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    stories?: boolean | storiesDefaultArgs<ExtArgs>
    history_reading?: boolean | chapters$history_readingArgs<ExtArgs>
    notifications?: boolean | chapters$notificationsArgs<ExtArgs>
    _count?: boolean | ChaptersCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $chaptersPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "chapters"
    objects: {
      stories: Prisma.$storiesPayload<ExtArgs>
      history_reading: Prisma.$history_readingPayload<ExtArgs>[]
      notifications: Prisma.$notificationsPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      story_id: string
      number: number
      title: string | null
      pages: Prisma.JsonValue
      created_at: Date | null
      last_updated: Date | null
      content: string
    }, ExtArgs["result"]["chapters"]>
    composites: {}
  }

  type chaptersGetPayload<S extends boolean | null | undefined | chaptersDefaultArgs> = $Result.GetResult<Prisma.$chaptersPayload, S>

  type chaptersCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<chaptersFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ChaptersCountAggregateInputType | true
    }

  export interface chaptersDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['chapters'], meta: { name: 'chapters' } }
    /**
     * Find zero or one Chapters that matches the filter.
     * @param {chaptersFindUniqueArgs} args - Arguments to find a Chapters
     * @example
     * // Get one Chapters
     * const chapters = await prisma.chapters.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends chaptersFindUniqueArgs>(args: SelectSubset<T, chaptersFindUniqueArgs<ExtArgs>>): Prisma__chaptersClient<$Result.GetResult<Prisma.$chaptersPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Chapters that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {chaptersFindUniqueOrThrowArgs} args - Arguments to find a Chapters
     * @example
     * // Get one Chapters
     * const chapters = await prisma.chapters.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends chaptersFindUniqueOrThrowArgs>(args: SelectSubset<T, chaptersFindUniqueOrThrowArgs<ExtArgs>>): Prisma__chaptersClient<$Result.GetResult<Prisma.$chaptersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Chapters that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chaptersFindFirstArgs} args - Arguments to find a Chapters
     * @example
     * // Get one Chapters
     * const chapters = await prisma.chapters.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends chaptersFindFirstArgs>(args?: SelectSubset<T, chaptersFindFirstArgs<ExtArgs>>): Prisma__chaptersClient<$Result.GetResult<Prisma.$chaptersPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Chapters that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chaptersFindFirstOrThrowArgs} args - Arguments to find a Chapters
     * @example
     * // Get one Chapters
     * const chapters = await prisma.chapters.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends chaptersFindFirstOrThrowArgs>(args?: SelectSubset<T, chaptersFindFirstOrThrowArgs<ExtArgs>>): Prisma__chaptersClient<$Result.GetResult<Prisma.$chaptersPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Chapters that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chaptersFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Chapters
     * const chapters = await prisma.chapters.findMany()
     * 
     * // Get first 10 Chapters
     * const chapters = await prisma.chapters.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const chaptersWithIdOnly = await prisma.chapters.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends chaptersFindManyArgs>(args?: SelectSubset<T, chaptersFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$chaptersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Chapters.
     * @param {chaptersCreateArgs} args - Arguments to create a Chapters.
     * @example
     * // Create one Chapters
     * const Chapters = await prisma.chapters.create({
     *   data: {
     *     // ... data to create a Chapters
     *   }
     * })
     * 
     */
    create<T extends chaptersCreateArgs>(args: SelectSubset<T, chaptersCreateArgs<ExtArgs>>): Prisma__chaptersClient<$Result.GetResult<Prisma.$chaptersPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Chapters.
     * @param {chaptersCreateManyArgs} args - Arguments to create many Chapters.
     * @example
     * // Create many Chapters
     * const chapters = await prisma.chapters.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends chaptersCreateManyArgs>(args?: SelectSubset<T, chaptersCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Chapters.
     * @param {chaptersDeleteArgs} args - Arguments to delete one Chapters.
     * @example
     * // Delete one Chapters
     * const Chapters = await prisma.chapters.delete({
     *   where: {
     *     // ... filter to delete one Chapters
     *   }
     * })
     * 
     */
    delete<T extends chaptersDeleteArgs>(args: SelectSubset<T, chaptersDeleteArgs<ExtArgs>>): Prisma__chaptersClient<$Result.GetResult<Prisma.$chaptersPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Chapters.
     * @param {chaptersUpdateArgs} args - Arguments to update one Chapters.
     * @example
     * // Update one Chapters
     * const chapters = await prisma.chapters.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends chaptersUpdateArgs>(args: SelectSubset<T, chaptersUpdateArgs<ExtArgs>>): Prisma__chaptersClient<$Result.GetResult<Prisma.$chaptersPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Chapters.
     * @param {chaptersDeleteManyArgs} args - Arguments to filter Chapters to delete.
     * @example
     * // Delete a few Chapters
     * const { count } = await prisma.chapters.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends chaptersDeleteManyArgs>(args?: SelectSubset<T, chaptersDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Chapters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chaptersUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Chapters
     * const chapters = await prisma.chapters.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends chaptersUpdateManyArgs>(args: SelectSubset<T, chaptersUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Chapters.
     * @param {chaptersUpsertArgs} args - Arguments to update or create a Chapters.
     * @example
     * // Update or create a Chapters
     * const chapters = await prisma.chapters.upsert({
     *   create: {
     *     // ... data to create a Chapters
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Chapters we want to update
     *   }
     * })
     */
    upsert<T extends chaptersUpsertArgs>(args: SelectSubset<T, chaptersUpsertArgs<ExtArgs>>): Prisma__chaptersClient<$Result.GetResult<Prisma.$chaptersPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Chapters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chaptersCountArgs} args - Arguments to filter Chapters to count.
     * @example
     * // Count the number of Chapters
     * const count = await prisma.chapters.count({
     *   where: {
     *     // ... the filter for the Chapters we want to count
     *   }
     * })
    **/
    count<T extends chaptersCountArgs>(
      args?: Subset<T, chaptersCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ChaptersCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Chapters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChaptersAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ChaptersAggregateArgs>(args: Subset<T, ChaptersAggregateArgs>): Prisma.PrismaPromise<GetChaptersAggregateType<T>>

    /**
     * Group by Chapters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chaptersGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends chaptersGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: chaptersGroupByArgs['orderBy'] }
        : { orderBy?: chaptersGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, chaptersGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetChaptersGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the chapters model
   */
  readonly fields: chaptersFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for chapters.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__chaptersClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    stories<T extends storiesDefaultArgs<ExtArgs> = {}>(args?: Subset<T, storiesDefaultArgs<ExtArgs>>): Prisma__storiesClient<$Result.GetResult<Prisma.$storiesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    history_reading<T extends chapters$history_readingArgs<ExtArgs> = {}>(args?: Subset<T, chapters$history_readingArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$history_readingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    notifications<T extends chapters$notificationsArgs<ExtArgs> = {}>(args?: Subset<T, chapters$notificationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the chapters model
   */
  interface chaptersFieldRefs {
    readonly id: FieldRef<"chapters", 'String'>
    readonly story_id: FieldRef<"chapters", 'String'>
    readonly number: FieldRef<"chapters", 'Int'>
    readonly title: FieldRef<"chapters", 'String'>
    readonly pages: FieldRef<"chapters", 'Json'>
    readonly created_at: FieldRef<"chapters", 'DateTime'>
    readonly last_updated: FieldRef<"chapters", 'DateTime'>
    readonly content: FieldRef<"chapters", 'String'>
  }
    

  // Custom InputTypes
  /**
   * chapters findUnique
   */
  export type chaptersFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chapters
     */
    select?: chaptersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chapters
     */
    omit?: chaptersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chaptersInclude<ExtArgs> | null
    /**
     * Filter, which chapters to fetch.
     */
    where: chaptersWhereUniqueInput
  }

  /**
   * chapters findUniqueOrThrow
   */
  export type chaptersFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chapters
     */
    select?: chaptersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chapters
     */
    omit?: chaptersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chaptersInclude<ExtArgs> | null
    /**
     * Filter, which chapters to fetch.
     */
    where: chaptersWhereUniqueInput
  }

  /**
   * chapters findFirst
   */
  export type chaptersFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chapters
     */
    select?: chaptersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chapters
     */
    omit?: chaptersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chaptersInclude<ExtArgs> | null
    /**
     * Filter, which chapters to fetch.
     */
    where?: chaptersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of chapters to fetch.
     */
    orderBy?: chaptersOrderByWithRelationInput | chaptersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for chapters.
     */
    cursor?: chaptersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` chapters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` chapters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of chapters.
     */
    distinct?: ChaptersScalarFieldEnum | ChaptersScalarFieldEnum[]
  }

  /**
   * chapters findFirstOrThrow
   */
  export type chaptersFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chapters
     */
    select?: chaptersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chapters
     */
    omit?: chaptersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chaptersInclude<ExtArgs> | null
    /**
     * Filter, which chapters to fetch.
     */
    where?: chaptersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of chapters to fetch.
     */
    orderBy?: chaptersOrderByWithRelationInput | chaptersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for chapters.
     */
    cursor?: chaptersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` chapters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` chapters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of chapters.
     */
    distinct?: ChaptersScalarFieldEnum | ChaptersScalarFieldEnum[]
  }

  /**
   * chapters findMany
   */
  export type chaptersFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chapters
     */
    select?: chaptersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chapters
     */
    omit?: chaptersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chaptersInclude<ExtArgs> | null
    /**
     * Filter, which chapters to fetch.
     */
    where?: chaptersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of chapters to fetch.
     */
    orderBy?: chaptersOrderByWithRelationInput | chaptersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing chapters.
     */
    cursor?: chaptersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` chapters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` chapters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of chapters.
     */
    distinct?: ChaptersScalarFieldEnum | ChaptersScalarFieldEnum[]
  }

  /**
   * chapters create
   */
  export type chaptersCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chapters
     */
    select?: chaptersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chapters
     */
    omit?: chaptersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chaptersInclude<ExtArgs> | null
    /**
     * The data needed to create a chapters.
     */
    data: XOR<chaptersCreateInput, chaptersUncheckedCreateInput>
  }

  /**
   * chapters createMany
   */
  export type chaptersCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many chapters.
     */
    data: chaptersCreateManyInput | chaptersCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * chapters update
   */
  export type chaptersUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chapters
     */
    select?: chaptersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chapters
     */
    omit?: chaptersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chaptersInclude<ExtArgs> | null
    /**
     * The data needed to update a chapters.
     */
    data: XOR<chaptersUpdateInput, chaptersUncheckedUpdateInput>
    /**
     * Choose, which chapters to update.
     */
    where: chaptersWhereUniqueInput
  }

  /**
   * chapters updateMany
   */
  export type chaptersUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update chapters.
     */
    data: XOR<chaptersUpdateManyMutationInput, chaptersUncheckedUpdateManyInput>
    /**
     * Filter which chapters to update
     */
    where?: chaptersWhereInput
    /**
     * Limit how many chapters to update.
     */
    limit?: number
  }

  /**
   * chapters upsert
   */
  export type chaptersUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chapters
     */
    select?: chaptersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chapters
     */
    omit?: chaptersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chaptersInclude<ExtArgs> | null
    /**
     * The filter to search for the chapters to update in case it exists.
     */
    where: chaptersWhereUniqueInput
    /**
     * In case the chapters found by the `where` argument doesn't exist, create a new chapters with this data.
     */
    create: XOR<chaptersCreateInput, chaptersUncheckedCreateInput>
    /**
     * In case the chapters was found with the provided `where` argument, update it with this data.
     */
    update: XOR<chaptersUpdateInput, chaptersUncheckedUpdateInput>
  }

  /**
   * chapters delete
   */
  export type chaptersDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chapters
     */
    select?: chaptersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chapters
     */
    omit?: chaptersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chaptersInclude<ExtArgs> | null
    /**
     * Filter which chapters to delete.
     */
    where: chaptersWhereUniqueInput
  }

  /**
   * chapters deleteMany
   */
  export type chaptersDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which chapters to delete
     */
    where?: chaptersWhereInput
    /**
     * Limit how many chapters to delete.
     */
    limit?: number
  }

  /**
   * chapters.history_reading
   */
  export type chapters$history_readingArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the history_reading
     */
    select?: history_readingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the history_reading
     */
    omit?: history_readingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: history_readingInclude<ExtArgs> | null
    where?: history_readingWhereInput
    orderBy?: history_readingOrderByWithRelationInput | history_readingOrderByWithRelationInput[]
    cursor?: history_readingWhereUniqueInput
    take?: number
    skip?: number
    distinct?: History_readingScalarFieldEnum | History_readingScalarFieldEnum[]
  }

  /**
   * chapters.notifications
   */
  export type chapters$notificationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notifications
     */
    select?: notificationsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notifications
     */
    omit?: notificationsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: notificationsInclude<ExtArgs> | null
    where?: notificationsWhereInput
    orderBy?: notificationsOrderByWithRelationInput | notificationsOrderByWithRelationInput[]
    cursor?: notificationsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: NotificationsScalarFieldEnum | NotificationsScalarFieldEnum[]
  }

  /**
   * chapters without action
   */
  export type chaptersDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chapters
     */
    select?: chaptersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chapters
     */
    omit?: chaptersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chaptersInclude<ExtArgs> | null
  }


  /**
   * Model genres
   */

  export type AggregateGenres = {
    _count: GenresCountAggregateOutputType | null
    _min: GenresMinAggregateOutputType | null
    _max: GenresMaxAggregateOutputType | null
  }

  export type GenresMinAggregateOutputType = {
    id: string | null
    name: string | null
    slug: string | null
  }

  export type GenresMaxAggregateOutputType = {
    id: string | null
    name: string | null
    slug: string | null
  }

  export type GenresCountAggregateOutputType = {
    id: number
    name: number
    slug: number
    _all: number
  }


  export type GenresMinAggregateInputType = {
    id?: true
    name?: true
    slug?: true
  }

  export type GenresMaxAggregateInputType = {
    id?: true
    name?: true
    slug?: true
  }

  export type GenresCountAggregateInputType = {
    id?: true
    name?: true
    slug?: true
    _all?: true
  }

  export type GenresAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which genres to aggregate.
     */
    where?: genresWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of genres to fetch.
     */
    orderBy?: genresOrderByWithRelationInput | genresOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: genresWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` genres from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` genres.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned genres
    **/
    _count?: true | GenresCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: GenresMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: GenresMaxAggregateInputType
  }

  export type GetGenresAggregateType<T extends GenresAggregateArgs> = {
        [P in keyof T & keyof AggregateGenres]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateGenres[P]>
      : GetScalarType<T[P], AggregateGenres[P]>
  }




  export type genresGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: genresWhereInput
    orderBy?: genresOrderByWithAggregationInput | genresOrderByWithAggregationInput[]
    by: GenresScalarFieldEnum[] | GenresScalarFieldEnum
    having?: genresScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: GenresCountAggregateInputType | true
    _min?: GenresMinAggregateInputType
    _max?: GenresMaxAggregateInputType
  }

  export type GenresGroupByOutputType = {
    id: string
    name: string
    slug: string
    _count: GenresCountAggregateOutputType | null
    _min: GenresMinAggregateOutputType | null
    _max: GenresMaxAggregateOutputType | null
  }

  type GetGenresGroupByPayload<T extends genresGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<GenresGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof GenresGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], GenresGroupByOutputType[P]>
            : GetScalarType<T[P], GenresGroupByOutputType[P]>
        }
      >
    >


  export type genresSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    slug?: boolean
    story_genres?: boolean | genres$story_genresArgs<ExtArgs>
    _count?: boolean | GenresCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["genres"]>



  export type genresSelectScalar = {
    id?: boolean
    name?: boolean
    slug?: boolean
  }

  export type genresOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "slug", ExtArgs["result"]["genres"]>
  export type genresInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    story_genres?: boolean | genres$story_genresArgs<ExtArgs>
    _count?: boolean | GenresCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $genresPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "genres"
    objects: {
      story_genres: Prisma.$story_genresPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      slug: string
    }, ExtArgs["result"]["genres"]>
    composites: {}
  }

  type genresGetPayload<S extends boolean | null | undefined | genresDefaultArgs> = $Result.GetResult<Prisma.$genresPayload, S>

  type genresCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<genresFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: GenresCountAggregateInputType | true
    }

  export interface genresDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['genres'], meta: { name: 'genres' } }
    /**
     * Find zero or one Genres that matches the filter.
     * @param {genresFindUniqueArgs} args - Arguments to find a Genres
     * @example
     * // Get one Genres
     * const genres = await prisma.genres.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends genresFindUniqueArgs>(args: SelectSubset<T, genresFindUniqueArgs<ExtArgs>>): Prisma__genresClient<$Result.GetResult<Prisma.$genresPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Genres that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {genresFindUniqueOrThrowArgs} args - Arguments to find a Genres
     * @example
     * // Get one Genres
     * const genres = await prisma.genres.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends genresFindUniqueOrThrowArgs>(args: SelectSubset<T, genresFindUniqueOrThrowArgs<ExtArgs>>): Prisma__genresClient<$Result.GetResult<Prisma.$genresPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Genres that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {genresFindFirstArgs} args - Arguments to find a Genres
     * @example
     * // Get one Genres
     * const genres = await prisma.genres.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends genresFindFirstArgs>(args?: SelectSubset<T, genresFindFirstArgs<ExtArgs>>): Prisma__genresClient<$Result.GetResult<Prisma.$genresPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Genres that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {genresFindFirstOrThrowArgs} args - Arguments to find a Genres
     * @example
     * // Get one Genres
     * const genres = await prisma.genres.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends genresFindFirstOrThrowArgs>(args?: SelectSubset<T, genresFindFirstOrThrowArgs<ExtArgs>>): Prisma__genresClient<$Result.GetResult<Prisma.$genresPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Genres that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {genresFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Genres
     * const genres = await prisma.genres.findMany()
     * 
     * // Get first 10 Genres
     * const genres = await prisma.genres.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const genresWithIdOnly = await prisma.genres.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends genresFindManyArgs>(args?: SelectSubset<T, genresFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$genresPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Genres.
     * @param {genresCreateArgs} args - Arguments to create a Genres.
     * @example
     * // Create one Genres
     * const Genres = await prisma.genres.create({
     *   data: {
     *     // ... data to create a Genres
     *   }
     * })
     * 
     */
    create<T extends genresCreateArgs>(args: SelectSubset<T, genresCreateArgs<ExtArgs>>): Prisma__genresClient<$Result.GetResult<Prisma.$genresPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Genres.
     * @param {genresCreateManyArgs} args - Arguments to create many Genres.
     * @example
     * // Create many Genres
     * const genres = await prisma.genres.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends genresCreateManyArgs>(args?: SelectSubset<T, genresCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Genres.
     * @param {genresDeleteArgs} args - Arguments to delete one Genres.
     * @example
     * // Delete one Genres
     * const Genres = await prisma.genres.delete({
     *   where: {
     *     // ... filter to delete one Genres
     *   }
     * })
     * 
     */
    delete<T extends genresDeleteArgs>(args: SelectSubset<T, genresDeleteArgs<ExtArgs>>): Prisma__genresClient<$Result.GetResult<Prisma.$genresPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Genres.
     * @param {genresUpdateArgs} args - Arguments to update one Genres.
     * @example
     * // Update one Genres
     * const genres = await prisma.genres.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends genresUpdateArgs>(args: SelectSubset<T, genresUpdateArgs<ExtArgs>>): Prisma__genresClient<$Result.GetResult<Prisma.$genresPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Genres.
     * @param {genresDeleteManyArgs} args - Arguments to filter Genres to delete.
     * @example
     * // Delete a few Genres
     * const { count } = await prisma.genres.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends genresDeleteManyArgs>(args?: SelectSubset<T, genresDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Genres.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {genresUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Genres
     * const genres = await prisma.genres.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends genresUpdateManyArgs>(args: SelectSubset<T, genresUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Genres.
     * @param {genresUpsertArgs} args - Arguments to update or create a Genres.
     * @example
     * // Update or create a Genres
     * const genres = await prisma.genres.upsert({
     *   create: {
     *     // ... data to create a Genres
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Genres we want to update
     *   }
     * })
     */
    upsert<T extends genresUpsertArgs>(args: SelectSubset<T, genresUpsertArgs<ExtArgs>>): Prisma__genresClient<$Result.GetResult<Prisma.$genresPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Genres.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {genresCountArgs} args - Arguments to filter Genres to count.
     * @example
     * // Count the number of Genres
     * const count = await prisma.genres.count({
     *   where: {
     *     // ... the filter for the Genres we want to count
     *   }
     * })
    **/
    count<T extends genresCountArgs>(
      args?: Subset<T, genresCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], GenresCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Genres.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GenresAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends GenresAggregateArgs>(args: Subset<T, GenresAggregateArgs>): Prisma.PrismaPromise<GetGenresAggregateType<T>>

    /**
     * Group by Genres.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {genresGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends genresGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: genresGroupByArgs['orderBy'] }
        : { orderBy?: genresGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, genresGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGenresGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the genres model
   */
  readonly fields: genresFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for genres.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__genresClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    story_genres<T extends genres$story_genresArgs<ExtArgs> = {}>(args?: Subset<T, genres$story_genresArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$story_genresPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the genres model
   */
  interface genresFieldRefs {
    readonly id: FieldRef<"genres", 'String'>
    readonly name: FieldRef<"genres", 'String'>
    readonly slug: FieldRef<"genres", 'String'>
  }
    

  // Custom InputTypes
  /**
   * genres findUnique
   */
  export type genresFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the genres
     */
    select?: genresSelect<ExtArgs> | null
    /**
     * Omit specific fields from the genres
     */
    omit?: genresOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: genresInclude<ExtArgs> | null
    /**
     * Filter, which genres to fetch.
     */
    where: genresWhereUniqueInput
  }

  /**
   * genres findUniqueOrThrow
   */
  export type genresFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the genres
     */
    select?: genresSelect<ExtArgs> | null
    /**
     * Omit specific fields from the genres
     */
    omit?: genresOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: genresInclude<ExtArgs> | null
    /**
     * Filter, which genres to fetch.
     */
    where: genresWhereUniqueInput
  }

  /**
   * genres findFirst
   */
  export type genresFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the genres
     */
    select?: genresSelect<ExtArgs> | null
    /**
     * Omit specific fields from the genres
     */
    omit?: genresOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: genresInclude<ExtArgs> | null
    /**
     * Filter, which genres to fetch.
     */
    where?: genresWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of genres to fetch.
     */
    orderBy?: genresOrderByWithRelationInput | genresOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for genres.
     */
    cursor?: genresWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` genres from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` genres.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of genres.
     */
    distinct?: GenresScalarFieldEnum | GenresScalarFieldEnum[]
  }

  /**
   * genres findFirstOrThrow
   */
  export type genresFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the genres
     */
    select?: genresSelect<ExtArgs> | null
    /**
     * Omit specific fields from the genres
     */
    omit?: genresOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: genresInclude<ExtArgs> | null
    /**
     * Filter, which genres to fetch.
     */
    where?: genresWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of genres to fetch.
     */
    orderBy?: genresOrderByWithRelationInput | genresOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for genres.
     */
    cursor?: genresWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` genres from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` genres.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of genres.
     */
    distinct?: GenresScalarFieldEnum | GenresScalarFieldEnum[]
  }

  /**
   * genres findMany
   */
  export type genresFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the genres
     */
    select?: genresSelect<ExtArgs> | null
    /**
     * Omit specific fields from the genres
     */
    omit?: genresOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: genresInclude<ExtArgs> | null
    /**
     * Filter, which genres to fetch.
     */
    where?: genresWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of genres to fetch.
     */
    orderBy?: genresOrderByWithRelationInput | genresOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing genres.
     */
    cursor?: genresWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` genres from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` genres.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of genres.
     */
    distinct?: GenresScalarFieldEnum | GenresScalarFieldEnum[]
  }

  /**
   * genres create
   */
  export type genresCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the genres
     */
    select?: genresSelect<ExtArgs> | null
    /**
     * Omit specific fields from the genres
     */
    omit?: genresOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: genresInclude<ExtArgs> | null
    /**
     * The data needed to create a genres.
     */
    data: XOR<genresCreateInput, genresUncheckedCreateInput>
  }

  /**
   * genres createMany
   */
  export type genresCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many genres.
     */
    data: genresCreateManyInput | genresCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * genres update
   */
  export type genresUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the genres
     */
    select?: genresSelect<ExtArgs> | null
    /**
     * Omit specific fields from the genres
     */
    omit?: genresOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: genresInclude<ExtArgs> | null
    /**
     * The data needed to update a genres.
     */
    data: XOR<genresUpdateInput, genresUncheckedUpdateInput>
    /**
     * Choose, which genres to update.
     */
    where: genresWhereUniqueInput
  }

  /**
   * genres updateMany
   */
  export type genresUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update genres.
     */
    data: XOR<genresUpdateManyMutationInput, genresUncheckedUpdateManyInput>
    /**
     * Filter which genres to update
     */
    where?: genresWhereInput
    /**
     * Limit how many genres to update.
     */
    limit?: number
  }

  /**
   * genres upsert
   */
  export type genresUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the genres
     */
    select?: genresSelect<ExtArgs> | null
    /**
     * Omit specific fields from the genres
     */
    omit?: genresOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: genresInclude<ExtArgs> | null
    /**
     * The filter to search for the genres to update in case it exists.
     */
    where: genresWhereUniqueInput
    /**
     * In case the genres found by the `where` argument doesn't exist, create a new genres with this data.
     */
    create: XOR<genresCreateInput, genresUncheckedCreateInput>
    /**
     * In case the genres was found with the provided `where` argument, update it with this data.
     */
    update: XOR<genresUpdateInput, genresUncheckedUpdateInput>
  }

  /**
   * genres delete
   */
  export type genresDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the genres
     */
    select?: genresSelect<ExtArgs> | null
    /**
     * Omit specific fields from the genres
     */
    omit?: genresOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: genresInclude<ExtArgs> | null
    /**
     * Filter which genres to delete.
     */
    where: genresWhereUniqueInput
  }

  /**
   * genres deleteMany
   */
  export type genresDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which genres to delete
     */
    where?: genresWhereInput
    /**
     * Limit how many genres to delete.
     */
    limit?: number
  }

  /**
   * genres.story_genres
   */
  export type genres$story_genresArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the story_genres
     */
    select?: story_genresSelect<ExtArgs> | null
    /**
     * Omit specific fields from the story_genres
     */
    omit?: story_genresOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: story_genresInclude<ExtArgs> | null
    where?: story_genresWhereInput
    orderBy?: story_genresOrderByWithRelationInput | story_genresOrderByWithRelationInput[]
    cursor?: story_genresWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Story_genresScalarFieldEnum | Story_genresScalarFieldEnum[]
  }

  /**
   * genres without action
   */
  export type genresDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the genres
     */
    select?: genresSelect<ExtArgs> | null
    /**
     * Omit specific fields from the genres
     */
    omit?: genresOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: genresInclude<ExtArgs> | null
  }


  /**
   * Model stories
   */

  export type AggregateStories = {
    _count: StoriesCountAggregateOutputType | null
    _avg: StoriesAvgAggregateOutputType | null
    _sum: StoriesSumAggregateOutputType | null
    _min: StoriesMinAggregateOutputType | null
    _max: StoriesMaxAggregateOutputType | null
  }

  export type StoriesAvgAggregateOutputType = {
    rating: Decimal | null
    total_views: number | null
    bookmark_count: number | null
    total_chapters: number | null
    rating_average: Decimal | null
  }

  export type StoriesSumAggregateOutputType = {
    rating: Decimal | null
    total_views: bigint | null
    bookmark_count: number | null
    total_chapters: number | null
    rating_average: Decimal | null
  }

  export type StoriesMinAggregateOutputType = {
    id: string | null
    slug: string | null
    title: string | null
    summary: string | null
    cover: string | null
    author: string | null
    status: $Enums.stories_status | null
    rating: Decimal | null
    total_views: bigint | null
    bookmark_count: number | null
    total_chapters: number | null
    created_at: Date | null
    last_updated: Date | null
    alternative_title: string | null
    story_type: $Enums.stories_story_type | null
    rating_average: Decimal | null
  }

  export type StoriesMaxAggregateOutputType = {
    id: string | null
    slug: string | null
    title: string | null
    summary: string | null
    cover: string | null
    author: string | null
    status: $Enums.stories_status | null
    rating: Decimal | null
    total_views: bigint | null
    bookmark_count: number | null
    total_chapters: number | null
    created_at: Date | null
    last_updated: Date | null
    alternative_title: string | null
    story_type: $Enums.stories_story_type | null
    rating_average: Decimal | null
  }

  export type StoriesCountAggregateOutputType = {
    id: number
    slug: number
    title: number
    summary: number
    cover: number
    author: number
    status: number
    rating: number
    total_views: number
    bookmark_count: number
    total_chapters: number
    created_at: number
    last_updated: number
    alternative_title: number
    story_type: number
    rating_average: number
    _all: number
  }


  export type StoriesAvgAggregateInputType = {
    rating?: true
    total_views?: true
    bookmark_count?: true
    total_chapters?: true
    rating_average?: true
  }

  export type StoriesSumAggregateInputType = {
    rating?: true
    total_views?: true
    bookmark_count?: true
    total_chapters?: true
    rating_average?: true
  }

  export type StoriesMinAggregateInputType = {
    id?: true
    slug?: true
    title?: true
    summary?: true
    cover?: true
    author?: true
    status?: true
    rating?: true
    total_views?: true
    bookmark_count?: true
    total_chapters?: true
    created_at?: true
    last_updated?: true
    alternative_title?: true
    story_type?: true
    rating_average?: true
  }

  export type StoriesMaxAggregateInputType = {
    id?: true
    slug?: true
    title?: true
    summary?: true
    cover?: true
    author?: true
    status?: true
    rating?: true
    total_views?: true
    bookmark_count?: true
    total_chapters?: true
    created_at?: true
    last_updated?: true
    alternative_title?: true
    story_type?: true
    rating_average?: true
  }

  export type StoriesCountAggregateInputType = {
    id?: true
    slug?: true
    title?: true
    summary?: true
    cover?: true
    author?: true
    status?: true
    rating?: true
    total_views?: true
    bookmark_count?: true
    total_chapters?: true
    created_at?: true
    last_updated?: true
    alternative_title?: true
    story_type?: true
    rating_average?: true
    _all?: true
  }

  export type StoriesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which stories to aggregate.
     */
    where?: storiesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of stories to fetch.
     */
    orderBy?: storiesOrderByWithRelationInput | storiesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: storiesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` stories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` stories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned stories
    **/
    _count?: true | StoriesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: StoriesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: StoriesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: StoriesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: StoriesMaxAggregateInputType
  }

  export type GetStoriesAggregateType<T extends StoriesAggregateArgs> = {
        [P in keyof T & keyof AggregateStories]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateStories[P]>
      : GetScalarType<T[P], AggregateStories[P]>
  }




  export type storiesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: storiesWhereInput
    orderBy?: storiesOrderByWithAggregationInput | storiesOrderByWithAggregationInput[]
    by: StoriesScalarFieldEnum[] | StoriesScalarFieldEnum
    having?: storiesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: StoriesCountAggregateInputType | true
    _avg?: StoriesAvgAggregateInputType
    _sum?: StoriesSumAggregateInputType
    _min?: StoriesMinAggregateInputType
    _max?: StoriesMaxAggregateInputType
  }

  export type StoriesGroupByOutputType = {
    id: string
    slug: string
    title: string
    summary: string | null
    cover: string | null
    author: string | null
    status: $Enums.stories_status | null
    rating: Decimal | null
    total_views: bigint | null
    bookmark_count: number | null
    total_chapters: number | null
    created_at: Date | null
    last_updated: Date | null
    alternative_title: string | null
    story_type: $Enums.stories_story_type
    rating_average: Decimal | null
    _count: StoriesCountAggregateOutputType | null
    _avg: StoriesAvgAggregateOutputType | null
    _sum: StoriesSumAggregateOutputType | null
    _min: StoriesMinAggregateOutputType | null
    _max: StoriesMaxAggregateOutputType | null
  }

  type GetStoriesGroupByPayload<T extends storiesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<StoriesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof StoriesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], StoriesGroupByOutputType[P]>
            : GetScalarType<T[P], StoriesGroupByOutputType[P]>
        }
      >
    >


  export type storiesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slug?: boolean
    title?: boolean
    summary?: boolean
    cover?: boolean
    author?: boolean
    status?: boolean
    rating?: boolean
    total_views?: boolean
    bookmark_count?: boolean
    total_chapters?: boolean
    created_at?: boolean
    last_updated?: boolean
    alternative_title?: boolean
    story_type?: boolean
    rating_average?: boolean
    chapters?: boolean | stories$chaptersArgs<ExtArgs>
    story_genres?: boolean | stories$story_genresArgs<ExtArgs>
    bookmarks?: boolean | stories$bookmarksArgs<ExtArgs>
    ratings?: boolean | stories$ratingsArgs<ExtArgs>
    history_reading?: boolean | stories$history_readingArgs<ExtArgs>
    comments?: boolean | stories$commentsArgs<ExtArgs>
    notifications?: boolean | stories$notificationsArgs<ExtArgs>
    _count?: boolean | StoriesCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["stories"]>



  export type storiesSelectScalar = {
    id?: boolean
    slug?: boolean
    title?: boolean
    summary?: boolean
    cover?: boolean
    author?: boolean
    status?: boolean
    rating?: boolean
    total_views?: boolean
    bookmark_count?: boolean
    total_chapters?: boolean
    created_at?: boolean
    last_updated?: boolean
    alternative_title?: boolean
    story_type?: boolean
    rating_average?: boolean
  }

  export type storiesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "slug" | "title" | "summary" | "cover" | "author" | "status" | "rating" | "total_views" | "bookmark_count" | "total_chapters" | "created_at" | "last_updated" | "alternative_title" | "story_type" | "rating_average", ExtArgs["result"]["stories"]>
  export type storiesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    chapters?: boolean | stories$chaptersArgs<ExtArgs>
    story_genres?: boolean | stories$story_genresArgs<ExtArgs>
    bookmarks?: boolean | stories$bookmarksArgs<ExtArgs>
    ratings?: boolean | stories$ratingsArgs<ExtArgs>
    history_reading?: boolean | stories$history_readingArgs<ExtArgs>
    comments?: boolean | stories$commentsArgs<ExtArgs>
    notifications?: boolean | stories$notificationsArgs<ExtArgs>
    _count?: boolean | StoriesCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $storiesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "stories"
    objects: {
      chapters: Prisma.$chaptersPayload<ExtArgs>[]
      story_genres: Prisma.$story_genresPayload<ExtArgs>[]
      bookmarks: Prisma.$bookmarksPayload<ExtArgs>[]
      ratings: Prisma.$ratingsPayload<ExtArgs>[]
      history_reading: Prisma.$history_readingPayload<ExtArgs>[]
      comments: Prisma.$commentsPayload<ExtArgs>[]
      notifications: Prisma.$notificationsPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      slug: string
      title: string
      summary: string | null
      cover: string | null
      author: string | null
      status: $Enums.stories_status | null
      rating: Prisma.Decimal | null
      total_views: bigint | null
      bookmark_count: number | null
      total_chapters: number | null
      created_at: Date | null
      last_updated: Date | null
      alternative_title: string | null
      story_type: $Enums.stories_story_type
      rating_average: Prisma.Decimal | null
    }, ExtArgs["result"]["stories"]>
    composites: {}
  }

  type storiesGetPayload<S extends boolean | null | undefined | storiesDefaultArgs> = $Result.GetResult<Prisma.$storiesPayload, S>

  type storiesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<storiesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: StoriesCountAggregateInputType | true
    }

  export interface storiesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['stories'], meta: { name: 'stories' } }
    /**
     * Find zero or one Stories that matches the filter.
     * @param {storiesFindUniqueArgs} args - Arguments to find a Stories
     * @example
     * // Get one Stories
     * const stories = await prisma.stories.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends storiesFindUniqueArgs>(args: SelectSubset<T, storiesFindUniqueArgs<ExtArgs>>): Prisma__storiesClient<$Result.GetResult<Prisma.$storiesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Stories that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {storiesFindUniqueOrThrowArgs} args - Arguments to find a Stories
     * @example
     * // Get one Stories
     * const stories = await prisma.stories.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends storiesFindUniqueOrThrowArgs>(args: SelectSubset<T, storiesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__storiesClient<$Result.GetResult<Prisma.$storiesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Stories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {storiesFindFirstArgs} args - Arguments to find a Stories
     * @example
     * // Get one Stories
     * const stories = await prisma.stories.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends storiesFindFirstArgs>(args?: SelectSubset<T, storiesFindFirstArgs<ExtArgs>>): Prisma__storiesClient<$Result.GetResult<Prisma.$storiesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Stories that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {storiesFindFirstOrThrowArgs} args - Arguments to find a Stories
     * @example
     * // Get one Stories
     * const stories = await prisma.stories.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends storiesFindFirstOrThrowArgs>(args?: SelectSubset<T, storiesFindFirstOrThrowArgs<ExtArgs>>): Prisma__storiesClient<$Result.GetResult<Prisma.$storiesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Stories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {storiesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Stories
     * const stories = await prisma.stories.findMany()
     * 
     * // Get first 10 Stories
     * const stories = await prisma.stories.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const storiesWithIdOnly = await prisma.stories.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends storiesFindManyArgs>(args?: SelectSubset<T, storiesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$storiesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Stories.
     * @param {storiesCreateArgs} args - Arguments to create a Stories.
     * @example
     * // Create one Stories
     * const Stories = await prisma.stories.create({
     *   data: {
     *     // ... data to create a Stories
     *   }
     * })
     * 
     */
    create<T extends storiesCreateArgs>(args: SelectSubset<T, storiesCreateArgs<ExtArgs>>): Prisma__storiesClient<$Result.GetResult<Prisma.$storiesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Stories.
     * @param {storiesCreateManyArgs} args - Arguments to create many Stories.
     * @example
     * // Create many Stories
     * const stories = await prisma.stories.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends storiesCreateManyArgs>(args?: SelectSubset<T, storiesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Stories.
     * @param {storiesDeleteArgs} args - Arguments to delete one Stories.
     * @example
     * // Delete one Stories
     * const Stories = await prisma.stories.delete({
     *   where: {
     *     // ... filter to delete one Stories
     *   }
     * })
     * 
     */
    delete<T extends storiesDeleteArgs>(args: SelectSubset<T, storiesDeleteArgs<ExtArgs>>): Prisma__storiesClient<$Result.GetResult<Prisma.$storiesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Stories.
     * @param {storiesUpdateArgs} args - Arguments to update one Stories.
     * @example
     * // Update one Stories
     * const stories = await prisma.stories.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends storiesUpdateArgs>(args: SelectSubset<T, storiesUpdateArgs<ExtArgs>>): Prisma__storiesClient<$Result.GetResult<Prisma.$storiesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Stories.
     * @param {storiesDeleteManyArgs} args - Arguments to filter Stories to delete.
     * @example
     * // Delete a few Stories
     * const { count } = await prisma.stories.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends storiesDeleteManyArgs>(args?: SelectSubset<T, storiesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Stories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {storiesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Stories
     * const stories = await prisma.stories.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends storiesUpdateManyArgs>(args: SelectSubset<T, storiesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Stories.
     * @param {storiesUpsertArgs} args - Arguments to update or create a Stories.
     * @example
     * // Update or create a Stories
     * const stories = await prisma.stories.upsert({
     *   create: {
     *     // ... data to create a Stories
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Stories we want to update
     *   }
     * })
     */
    upsert<T extends storiesUpsertArgs>(args: SelectSubset<T, storiesUpsertArgs<ExtArgs>>): Prisma__storiesClient<$Result.GetResult<Prisma.$storiesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Stories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {storiesCountArgs} args - Arguments to filter Stories to count.
     * @example
     * // Count the number of Stories
     * const count = await prisma.stories.count({
     *   where: {
     *     // ... the filter for the Stories we want to count
     *   }
     * })
    **/
    count<T extends storiesCountArgs>(
      args?: Subset<T, storiesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], StoriesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Stories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StoriesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends StoriesAggregateArgs>(args: Subset<T, StoriesAggregateArgs>): Prisma.PrismaPromise<GetStoriesAggregateType<T>>

    /**
     * Group by Stories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {storiesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends storiesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: storiesGroupByArgs['orderBy'] }
        : { orderBy?: storiesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, storiesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStoriesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the stories model
   */
  readonly fields: storiesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for stories.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__storiesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    chapters<T extends stories$chaptersArgs<ExtArgs> = {}>(args?: Subset<T, stories$chaptersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$chaptersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    story_genres<T extends stories$story_genresArgs<ExtArgs> = {}>(args?: Subset<T, stories$story_genresArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$story_genresPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    bookmarks<T extends stories$bookmarksArgs<ExtArgs> = {}>(args?: Subset<T, stories$bookmarksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$bookmarksPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    ratings<T extends stories$ratingsArgs<ExtArgs> = {}>(args?: Subset<T, stories$ratingsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ratingsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    history_reading<T extends stories$history_readingArgs<ExtArgs> = {}>(args?: Subset<T, stories$history_readingArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$history_readingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    comments<T extends stories$commentsArgs<ExtArgs> = {}>(args?: Subset<T, stories$commentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    notifications<T extends stories$notificationsArgs<ExtArgs> = {}>(args?: Subset<T, stories$notificationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the stories model
   */
  interface storiesFieldRefs {
    readonly id: FieldRef<"stories", 'String'>
    readonly slug: FieldRef<"stories", 'String'>
    readonly title: FieldRef<"stories", 'String'>
    readonly summary: FieldRef<"stories", 'String'>
    readonly cover: FieldRef<"stories", 'String'>
    readonly author: FieldRef<"stories", 'String'>
    readonly status: FieldRef<"stories", 'stories_status'>
    readonly rating: FieldRef<"stories", 'Decimal'>
    readonly total_views: FieldRef<"stories", 'BigInt'>
    readonly bookmark_count: FieldRef<"stories", 'Int'>
    readonly total_chapters: FieldRef<"stories", 'Int'>
    readonly created_at: FieldRef<"stories", 'DateTime'>
    readonly last_updated: FieldRef<"stories", 'DateTime'>
    readonly alternative_title: FieldRef<"stories", 'String'>
    readonly story_type: FieldRef<"stories", 'stories_story_type'>
    readonly rating_average: FieldRef<"stories", 'Decimal'>
  }
    

  // Custom InputTypes
  /**
   * stories findUnique
   */
  export type storiesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the stories
     */
    select?: storiesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the stories
     */
    omit?: storiesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: storiesInclude<ExtArgs> | null
    /**
     * Filter, which stories to fetch.
     */
    where: storiesWhereUniqueInput
  }

  /**
   * stories findUniqueOrThrow
   */
  export type storiesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the stories
     */
    select?: storiesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the stories
     */
    omit?: storiesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: storiesInclude<ExtArgs> | null
    /**
     * Filter, which stories to fetch.
     */
    where: storiesWhereUniqueInput
  }

  /**
   * stories findFirst
   */
  export type storiesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the stories
     */
    select?: storiesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the stories
     */
    omit?: storiesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: storiesInclude<ExtArgs> | null
    /**
     * Filter, which stories to fetch.
     */
    where?: storiesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of stories to fetch.
     */
    orderBy?: storiesOrderByWithRelationInput | storiesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for stories.
     */
    cursor?: storiesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` stories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` stories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of stories.
     */
    distinct?: StoriesScalarFieldEnum | StoriesScalarFieldEnum[]
  }

  /**
   * stories findFirstOrThrow
   */
  export type storiesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the stories
     */
    select?: storiesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the stories
     */
    omit?: storiesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: storiesInclude<ExtArgs> | null
    /**
     * Filter, which stories to fetch.
     */
    where?: storiesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of stories to fetch.
     */
    orderBy?: storiesOrderByWithRelationInput | storiesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for stories.
     */
    cursor?: storiesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` stories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` stories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of stories.
     */
    distinct?: StoriesScalarFieldEnum | StoriesScalarFieldEnum[]
  }

  /**
   * stories findMany
   */
  export type storiesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the stories
     */
    select?: storiesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the stories
     */
    omit?: storiesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: storiesInclude<ExtArgs> | null
    /**
     * Filter, which stories to fetch.
     */
    where?: storiesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of stories to fetch.
     */
    orderBy?: storiesOrderByWithRelationInput | storiesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing stories.
     */
    cursor?: storiesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` stories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` stories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of stories.
     */
    distinct?: StoriesScalarFieldEnum | StoriesScalarFieldEnum[]
  }

  /**
   * stories create
   */
  export type storiesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the stories
     */
    select?: storiesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the stories
     */
    omit?: storiesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: storiesInclude<ExtArgs> | null
    /**
     * The data needed to create a stories.
     */
    data: XOR<storiesCreateInput, storiesUncheckedCreateInput>
  }

  /**
   * stories createMany
   */
  export type storiesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many stories.
     */
    data: storiesCreateManyInput | storiesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * stories update
   */
  export type storiesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the stories
     */
    select?: storiesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the stories
     */
    omit?: storiesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: storiesInclude<ExtArgs> | null
    /**
     * The data needed to update a stories.
     */
    data: XOR<storiesUpdateInput, storiesUncheckedUpdateInput>
    /**
     * Choose, which stories to update.
     */
    where: storiesWhereUniqueInput
  }

  /**
   * stories updateMany
   */
  export type storiesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update stories.
     */
    data: XOR<storiesUpdateManyMutationInput, storiesUncheckedUpdateManyInput>
    /**
     * Filter which stories to update
     */
    where?: storiesWhereInput
    /**
     * Limit how many stories to update.
     */
    limit?: number
  }

  /**
   * stories upsert
   */
  export type storiesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the stories
     */
    select?: storiesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the stories
     */
    omit?: storiesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: storiesInclude<ExtArgs> | null
    /**
     * The filter to search for the stories to update in case it exists.
     */
    where: storiesWhereUniqueInput
    /**
     * In case the stories found by the `where` argument doesn't exist, create a new stories with this data.
     */
    create: XOR<storiesCreateInput, storiesUncheckedCreateInput>
    /**
     * In case the stories was found with the provided `where` argument, update it with this data.
     */
    update: XOR<storiesUpdateInput, storiesUncheckedUpdateInput>
  }

  /**
   * stories delete
   */
  export type storiesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the stories
     */
    select?: storiesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the stories
     */
    omit?: storiesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: storiesInclude<ExtArgs> | null
    /**
     * Filter which stories to delete.
     */
    where: storiesWhereUniqueInput
  }

  /**
   * stories deleteMany
   */
  export type storiesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which stories to delete
     */
    where?: storiesWhereInput
    /**
     * Limit how many stories to delete.
     */
    limit?: number
  }

  /**
   * stories.chapters
   */
  export type stories$chaptersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chapters
     */
    select?: chaptersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chapters
     */
    omit?: chaptersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chaptersInclude<ExtArgs> | null
    where?: chaptersWhereInput
    orderBy?: chaptersOrderByWithRelationInput | chaptersOrderByWithRelationInput[]
    cursor?: chaptersWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ChaptersScalarFieldEnum | ChaptersScalarFieldEnum[]
  }

  /**
   * stories.story_genres
   */
  export type stories$story_genresArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the story_genres
     */
    select?: story_genresSelect<ExtArgs> | null
    /**
     * Omit specific fields from the story_genres
     */
    omit?: story_genresOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: story_genresInclude<ExtArgs> | null
    where?: story_genresWhereInput
    orderBy?: story_genresOrderByWithRelationInput | story_genresOrderByWithRelationInput[]
    cursor?: story_genresWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Story_genresScalarFieldEnum | Story_genresScalarFieldEnum[]
  }

  /**
   * stories.bookmarks
   */
  export type stories$bookmarksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the bookmarks
     */
    select?: bookmarksSelect<ExtArgs> | null
    /**
     * Omit specific fields from the bookmarks
     */
    omit?: bookmarksOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: bookmarksInclude<ExtArgs> | null
    where?: bookmarksWhereInput
    orderBy?: bookmarksOrderByWithRelationInput | bookmarksOrderByWithRelationInput[]
    cursor?: bookmarksWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BookmarksScalarFieldEnum | BookmarksScalarFieldEnum[]
  }

  /**
   * stories.ratings
   */
  export type stories$ratingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ratings
     */
    select?: ratingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ratings
     */
    omit?: ratingsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ratingsInclude<ExtArgs> | null
    where?: ratingsWhereInput
    orderBy?: ratingsOrderByWithRelationInput | ratingsOrderByWithRelationInput[]
    cursor?: ratingsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RatingsScalarFieldEnum | RatingsScalarFieldEnum[]
  }

  /**
   * stories.history_reading
   */
  export type stories$history_readingArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the history_reading
     */
    select?: history_readingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the history_reading
     */
    omit?: history_readingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: history_readingInclude<ExtArgs> | null
    where?: history_readingWhereInput
    orderBy?: history_readingOrderByWithRelationInput | history_readingOrderByWithRelationInput[]
    cursor?: history_readingWhereUniqueInput
    take?: number
    skip?: number
    distinct?: History_readingScalarFieldEnum | History_readingScalarFieldEnum[]
  }

  /**
   * stories.comments
   */
  export type stories$commentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the comments
     */
    select?: commentsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the comments
     */
    omit?: commentsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: commentsInclude<ExtArgs> | null
    where?: commentsWhereInput
    orderBy?: commentsOrderByWithRelationInput | commentsOrderByWithRelationInput[]
    cursor?: commentsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CommentsScalarFieldEnum | CommentsScalarFieldEnum[]
  }

  /**
   * stories.notifications
   */
  export type stories$notificationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notifications
     */
    select?: notificationsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notifications
     */
    omit?: notificationsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: notificationsInclude<ExtArgs> | null
    where?: notificationsWhereInput
    orderBy?: notificationsOrderByWithRelationInput | notificationsOrderByWithRelationInput[]
    cursor?: notificationsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: NotificationsScalarFieldEnum | NotificationsScalarFieldEnum[]
  }

  /**
   * stories without action
   */
  export type storiesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the stories
     */
    select?: storiesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the stories
     */
    omit?: storiesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: storiesInclude<ExtArgs> | null
  }


  /**
   * Model story_genres
   */

  export type AggregateStory_genres = {
    _count: Story_genresCountAggregateOutputType | null
    _min: Story_genresMinAggregateOutputType | null
    _max: Story_genresMaxAggregateOutputType | null
  }

  export type Story_genresMinAggregateOutputType = {
    id: string | null
    story_id: string | null
    genre_id: string | null
  }

  export type Story_genresMaxAggregateOutputType = {
    id: string | null
    story_id: string | null
    genre_id: string | null
  }

  export type Story_genresCountAggregateOutputType = {
    id: number
    story_id: number
    genre_id: number
    _all: number
  }


  export type Story_genresMinAggregateInputType = {
    id?: true
    story_id?: true
    genre_id?: true
  }

  export type Story_genresMaxAggregateInputType = {
    id?: true
    story_id?: true
    genre_id?: true
  }

  export type Story_genresCountAggregateInputType = {
    id?: true
    story_id?: true
    genre_id?: true
    _all?: true
  }

  export type Story_genresAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which story_genres to aggregate.
     */
    where?: story_genresWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of story_genres to fetch.
     */
    orderBy?: story_genresOrderByWithRelationInput | story_genresOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: story_genresWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` story_genres from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` story_genres.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned story_genres
    **/
    _count?: true | Story_genresCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Story_genresMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Story_genresMaxAggregateInputType
  }

  export type GetStory_genresAggregateType<T extends Story_genresAggregateArgs> = {
        [P in keyof T & keyof AggregateStory_genres]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateStory_genres[P]>
      : GetScalarType<T[P], AggregateStory_genres[P]>
  }




  export type story_genresGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: story_genresWhereInput
    orderBy?: story_genresOrderByWithAggregationInput | story_genresOrderByWithAggregationInput[]
    by: Story_genresScalarFieldEnum[] | Story_genresScalarFieldEnum
    having?: story_genresScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Story_genresCountAggregateInputType | true
    _min?: Story_genresMinAggregateInputType
    _max?: Story_genresMaxAggregateInputType
  }

  export type Story_genresGroupByOutputType = {
    id: string
    story_id: string
    genre_id: string
    _count: Story_genresCountAggregateOutputType | null
    _min: Story_genresMinAggregateOutputType | null
    _max: Story_genresMaxAggregateOutputType | null
  }

  type GetStory_genresGroupByPayload<T extends story_genresGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Story_genresGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Story_genresGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Story_genresGroupByOutputType[P]>
            : GetScalarType<T[P], Story_genresGroupByOutputType[P]>
        }
      >
    >


  export type story_genresSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    story_id?: boolean
    genre_id?: boolean
    stories?: boolean | storiesDefaultArgs<ExtArgs>
    genres?: boolean | genresDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["story_genres"]>



  export type story_genresSelectScalar = {
    id?: boolean
    story_id?: boolean
    genre_id?: boolean
  }

  export type story_genresOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "story_id" | "genre_id", ExtArgs["result"]["story_genres"]>
  export type story_genresInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    stories?: boolean | storiesDefaultArgs<ExtArgs>
    genres?: boolean | genresDefaultArgs<ExtArgs>
  }

  export type $story_genresPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "story_genres"
    objects: {
      stories: Prisma.$storiesPayload<ExtArgs>
      genres: Prisma.$genresPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      story_id: string
      genre_id: string
    }, ExtArgs["result"]["story_genres"]>
    composites: {}
  }

  type story_genresGetPayload<S extends boolean | null | undefined | story_genresDefaultArgs> = $Result.GetResult<Prisma.$story_genresPayload, S>

  type story_genresCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<story_genresFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Story_genresCountAggregateInputType | true
    }

  export interface story_genresDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['story_genres'], meta: { name: 'story_genres' } }
    /**
     * Find zero or one Story_genres that matches the filter.
     * @param {story_genresFindUniqueArgs} args - Arguments to find a Story_genres
     * @example
     * // Get one Story_genres
     * const story_genres = await prisma.story_genres.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends story_genresFindUniqueArgs>(args: SelectSubset<T, story_genresFindUniqueArgs<ExtArgs>>): Prisma__story_genresClient<$Result.GetResult<Prisma.$story_genresPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Story_genres that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {story_genresFindUniqueOrThrowArgs} args - Arguments to find a Story_genres
     * @example
     * // Get one Story_genres
     * const story_genres = await prisma.story_genres.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends story_genresFindUniqueOrThrowArgs>(args: SelectSubset<T, story_genresFindUniqueOrThrowArgs<ExtArgs>>): Prisma__story_genresClient<$Result.GetResult<Prisma.$story_genresPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Story_genres that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {story_genresFindFirstArgs} args - Arguments to find a Story_genres
     * @example
     * // Get one Story_genres
     * const story_genres = await prisma.story_genres.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends story_genresFindFirstArgs>(args?: SelectSubset<T, story_genresFindFirstArgs<ExtArgs>>): Prisma__story_genresClient<$Result.GetResult<Prisma.$story_genresPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Story_genres that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {story_genresFindFirstOrThrowArgs} args - Arguments to find a Story_genres
     * @example
     * // Get one Story_genres
     * const story_genres = await prisma.story_genres.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends story_genresFindFirstOrThrowArgs>(args?: SelectSubset<T, story_genresFindFirstOrThrowArgs<ExtArgs>>): Prisma__story_genresClient<$Result.GetResult<Prisma.$story_genresPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Story_genres that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {story_genresFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Story_genres
     * const story_genres = await prisma.story_genres.findMany()
     * 
     * // Get first 10 Story_genres
     * const story_genres = await prisma.story_genres.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const story_genresWithIdOnly = await prisma.story_genres.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends story_genresFindManyArgs>(args?: SelectSubset<T, story_genresFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$story_genresPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Story_genres.
     * @param {story_genresCreateArgs} args - Arguments to create a Story_genres.
     * @example
     * // Create one Story_genres
     * const Story_genres = await prisma.story_genres.create({
     *   data: {
     *     // ... data to create a Story_genres
     *   }
     * })
     * 
     */
    create<T extends story_genresCreateArgs>(args: SelectSubset<T, story_genresCreateArgs<ExtArgs>>): Prisma__story_genresClient<$Result.GetResult<Prisma.$story_genresPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Story_genres.
     * @param {story_genresCreateManyArgs} args - Arguments to create many Story_genres.
     * @example
     * // Create many Story_genres
     * const story_genres = await prisma.story_genres.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends story_genresCreateManyArgs>(args?: SelectSubset<T, story_genresCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Story_genres.
     * @param {story_genresDeleteArgs} args - Arguments to delete one Story_genres.
     * @example
     * // Delete one Story_genres
     * const Story_genres = await prisma.story_genres.delete({
     *   where: {
     *     // ... filter to delete one Story_genres
     *   }
     * })
     * 
     */
    delete<T extends story_genresDeleteArgs>(args: SelectSubset<T, story_genresDeleteArgs<ExtArgs>>): Prisma__story_genresClient<$Result.GetResult<Prisma.$story_genresPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Story_genres.
     * @param {story_genresUpdateArgs} args - Arguments to update one Story_genres.
     * @example
     * // Update one Story_genres
     * const story_genres = await prisma.story_genres.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends story_genresUpdateArgs>(args: SelectSubset<T, story_genresUpdateArgs<ExtArgs>>): Prisma__story_genresClient<$Result.GetResult<Prisma.$story_genresPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Story_genres.
     * @param {story_genresDeleteManyArgs} args - Arguments to filter Story_genres to delete.
     * @example
     * // Delete a few Story_genres
     * const { count } = await prisma.story_genres.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends story_genresDeleteManyArgs>(args?: SelectSubset<T, story_genresDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Story_genres.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {story_genresUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Story_genres
     * const story_genres = await prisma.story_genres.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends story_genresUpdateManyArgs>(args: SelectSubset<T, story_genresUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Story_genres.
     * @param {story_genresUpsertArgs} args - Arguments to update or create a Story_genres.
     * @example
     * // Update or create a Story_genres
     * const story_genres = await prisma.story_genres.upsert({
     *   create: {
     *     // ... data to create a Story_genres
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Story_genres we want to update
     *   }
     * })
     */
    upsert<T extends story_genresUpsertArgs>(args: SelectSubset<T, story_genresUpsertArgs<ExtArgs>>): Prisma__story_genresClient<$Result.GetResult<Prisma.$story_genresPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Story_genres.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {story_genresCountArgs} args - Arguments to filter Story_genres to count.
     * @example
     * // Count the number of Story_genres
     * const count = await prisma.story_genres.count({
     *   where: {
     *     // ... the filter for the Story_genres we want to count
     *   }
     * })
    **/
    count<T extends story_genresCountArgs>(
      args?: Subset<T, story_genresCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Story_genresCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Story_genres.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Story_genresAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Story_genresAggregateArgs>(args: Subset<T, Story_genresAggregateArgs>): Prisma.PrismaPromise<GetStory_genresAggregateType<T>>

    /**
     * Group by Story_genres.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {story_genresGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends story_genresGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: story_genresGroupByArgs['orderBy'] }
        : { orderBy?: story_genresGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, story_genresGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStory_genresGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the story_genres model
   */
  readonly fields: story_genresFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for story_genres.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__story_genresClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    stories<T extends storiesDefaultArgs<ExtArgs> = {}>(args?: Subset<T, storiesDefaultArgs<ExtArgs>>): Prisma__storiesClient<$Result.GetResult<Prisma.$storiesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    genres<T extends genresDefaultArgs<ExtArgs> = {}>(args?: Subset<T, genresDefaultArgs<ExtArgs>>): Prisma__genresClient<$Result.GetResult<Prisma.$genresPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the story_genres model
   */
  interface story_genresFieldRefs {
    readonly id: FieldRef<"story_genres", 'String'>
    readonly story_id: FieldRef<"story_genres", 'String'>
    readonly genre_id: FieldRef<"story_genres", 'String'>
  }
    

  // Custom InputTypes
  /**
   * story_genres findUnique
   */
  export type story_genresFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the story_genres
     */
    select?: story_genresSelect<ExtArgs> | null
    /**
     * Omit specific fields from the story_genres
     */
    omit?: story_genresOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: story_genresInclude<ExtArgs> | null
    /**
     * Filter, which story_genres to fetch.
     */
    where: story_genresWhereUniqueInput
  }

  /**
   * story_genres findUniqueOrThrow
   */
  export type story_genresFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the story_genres
     */
    select?: story_genresSelect<ExtArgs> | null
    /**
     * Omit specific fields from the story_genres
     */
    omit?: story_genresOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: story_genresInclude<ExtArgs> | null
    /**
     * Filter, which story_genres to fetch.
     */
    where: story_genresWhereUniqueInput
  }

  /**
   * story_genres findFirst
   */
  export type story_genresFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the story_genres
     */
    select?: story_genresSelect<ExtArgs> | null
    /**
     * Omit specific fields from the story_genres
     */
    omit?: story_genresOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: story_genresInclude<ExtArgs> | null
    /**
     * Filter, which story_genres to fetch.
     */
    where?: story_genresWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of story_genres to fetch.
     */
    orderBy?: story_genresOrderByWithRelationInput | story_genresOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for story_genres.
     */
    cursor?: story_genresWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` story_genres from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` story_genres.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of story_genres.
     */
    distinct?: Story_genresScalarFieldEnum | Story_genresScalarFieldEnum[]
  }

  /**
   * story_genres findFirstOrThrow
   */
  export type story_genresFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the story_genres
     */
    select?: story_genresSelect<ExtArgs> | null
    /**
     * Omit specific fields from the story_genres
     */
    omit?: story_genresOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: story_genresInclude<ExtArgs> | null
    /**
     * Filter, which story_genres to fetch.
     */
    where?: story_genresWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of story_genres to fetch.
     */
    orderBy?: story_genresOrderByWithRelationInput | story_genresOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for story_genres.
     */
    cursor?: story_genresWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` story_genres from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` story_genres.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of story_genres.
     */
    distinct?: Story_genresScalarFieldEnum | Story_genresScalarFieldEnum[]
  }

  /**
   * story_genres findMany
   */
  export type story_genresFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the story_genres
     */
    select?: story_genresSelect<ExtArgs> | null
    /**
     * Omit specific fields from the story_genres
     */
    omit?: story_genresOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: story_genresInclude<ExtArgs> | null
    /**
     * Filter, which story_genres to fetch.
     */
    where?: story_genresWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of story_genres to fetch.
     */
    orderBy?: story_genresOrderByWithRelationInput | story_genresOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing story_genres.
     */
    cursor?: story_genresWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` story_genres from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` story_genres.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of story_genres.
     */
    distinct?: Story_genresScalarFieldEnum | Story_genresScalarFieldEnum[]
  }

  /**
   * story_genres create
   */
  export type story_genresCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the story_genres
     */
    select?: story_genresSelect<ExtArgs> | null
    /**
     * Omit specific fields from the story_genres
     */
    omit?: story_genresOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: story_genresInclude<ExtArgs> | null
    /**
     * The data needed to create a story_genres.
     */
    data: XOR<story_genresCreateInput, story_genresUncheckedCreateInput>
  }

  /**
   * story_genres createMany
   */
  export type story_genresCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many story_genres.
     */
    data: story_genresCreateManyInput | story_genresCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * story_genres update
   */
  export type story_genresUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the story_genres
     */
    select?: story_genresSelect<ExtArgs> | null
    /**
     * Omit specific fields from the story_genres
     */
    omit?: story_genresOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: story_genresInclude<ExtArgs> | null
    /**
     * The data needed to update a story_genres.
     */
    data: XOR<story_genresUpdateInput, story_genresUncheckedUpdateInput>
    /**
     * Choose, which story_genres to update.
     */
    where: story_genresWhereUniqueInput
  }

  /**
   * story_genres updateMany
   */
  export type story_genresUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update story_genres.
     */
    data: XOR<story_genresUpdateManyMutationInput, story_genresUncheckedUpdateManyInput>
    /**
     * Filter which story_genres to update
     */
    where?: story_genresWhereInput
    /**
     * Limit how many story_genres to update.
     */
    limit?: number
  }

  /**
   * story_genres upsert
   */
  export type story_genresUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the story_genres
     */
    select?: story_genresSelect<ExtArgs> | null
    /**
     * Omit specific fields from the story_genres
     */
    omit?: story_genresOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: story_genresInclude<ExtArgs> | null
    /**
     * The filter to search for the story_genres to update in case it exists.
     */
    where: story_genresWhereUniqueInput
    /**
     * In case the story_genres found by the `where` argument doesn't exist, create a new story_genres with this data.
     */
    create: XOR<story_genresCreateInput, story_genresUncheckedCreateInput>
    /**
     * In case the story_genres was found with the provided `where` argument, update it with this data.
     */
    update: XOR<story_genresUpdateInput, story_genresUncheckedUpdateInput>
  }

  /**
   * story_genres delete
   */
  export type story_genresDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the story_genres
     */
    select?: story_genresSelect<ExtArgs> | null
    /**
     * Omit specific fields from the story_genres
     */
    omit?: story_genresOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: story_genresInclude<ExtArgs> | null
    /**
     * Filter which story_genres to delete.
     */
    where: story_genresWhereUniqueInput
  }

  /**
   * story_genres deleteMany
   */
  export type story_genresDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which story_genres to delete
     */
    where?: story_genresWhereInput
    /**
     * Limit how many story_genres to delete.
     */
    limit?: number
  }

  /**
   * story_genres without action
   */
  export type story_genresDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the story_genres
     */
    select?: story_genresSelect<ExtArgs> | null
    /**
     * Omit specific fields from the story_genres
     */
    omit?: story_genresOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: story_genresInclude<ExtArgs> | null
  }


  /**
   * Model users
   */

  export type AggregateUsers = {
    _count: UsersCountAggregateOutputType | null
    _avg: UsersAvgAggregateOutputType | null
    _sum: UsersSumAggregateOutputType | null
    _min: UsersMinAggregateOutputType | null
    _max: UsersMaxAggregateOutputType | null
  }

  export type UsersAvgAggregateOutputType = {
    idUser: number | null
  }

  export type UsersSumAggregateOutputType = {
    idUser: number | null
  }

  export type UsersMinAggregateOutputType = {
    idUser: number | null
    userName: string | null
    email: string | null
    avatar: string | null
    create_at: Date | null
    last_update: Date | null
    password: string | null
    role_id: string | null
    status_id: string | null
  }

  export type UsersMaxAggregateOutputType = {
    idUser: number | null
    userName: string | null
    email: string | null
    avatar: string | null
    create_at: Date | null
    last_update: Date | null
    password: string | null
    role_id: string | null
    status_id: string | null
  }

  export type UsersCountAggregateOutputType = {
    idUser: number
    userName: number
    email: number
    avatar: number
    create_at: number
    last_update: number
    password: number
    role_id: number
    status_id: number
    _all: number
  }


  export type UsersAvgAggregateInputType = {
    idUser?: true
  }

  export type UsersSumAggregateInputType = {
    idUser?: true
  }

  export type UsersMinAggregateInputType = {
    idUser?: true
    userName?: true
    email?: true
    avatar?: true
    create_at?: true
    last_update?: true
    password?: true
    role_id?: true
    status_id?: true
  }

  export type UsersMaxAggregateInputType = {
    idUser?: true
    userName?: true
    email?: true
    avatar?: true
    create_at?: true
    last_update?: true
    password?: true
    role_id?: true
    status_id?: true
  }

  export type UsersCountAggregateInputType = {
    idUser?: true
    userName?: true
    email?: true
    avatar?: true
    create_at?: true
    last_update?: true
    password?: true
    role_id?: true
    status_id?: true
    _all?: true
  }

  export type UsersAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which users to aggregate.
     */
    where?: usersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of users to fetch.
     */
    orderBy?: usersOrderByWithRelationInput | usersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: usersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned users
    **/
    _count?: true | UsersCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UsersAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UsersSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UsersMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UsersMaxAggregateInputType
  }

  export type GetUsersAggregateType<T extends UsersAggregateArgs> = {
        [P in keyof T & keyof AggregateUsers]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUsers[P]>
      : GetScalarType<T[P], AggregateUsers[P]>
  }




  export type usersGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: usersWhereInput
    orderBy?: usersOrderByWithAggregationInput | usersOrderByWithAggregationInput[]
    by: UsersScalarFieldEnum[] | UsersScalarFieldEnum
    having?: usersScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UsersCountAggregateInputType | true
    _avg?: UsersAvgAggregateInputType
    _sum?: UsersSumAggregateInputType
    _min?: UsersMinAggregateInputType
    _max?: UsersMaxAggregateInputType
  }

  export type UsersGroupByOutputType = {
    idUser: number
    userName: string
    email: string
    avatar: string | null
    create_at: Date
    last_update: Date
    password: string
    role_id: string
    status_id: string
    _count: UsersCountAggregateOutputType | null
    _avg: UsersAvgAggregateOutputType | null
    _sum: UsersSumAggregateOutputType | null
    _min: UsersMinAggregateOutputType | null
    _max: UsersMaxAggregateOutputType | null
  }

  type GetUsersGroupByPayload<T extends usersGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UsersGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UsersGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UsersGroupByOutputType[P]>
            : GetScalarType<T[P], UsersGroupByOutputType[P]>
        }
      >
    >


  export type usersSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    idUser?: boolean
    userName?: boolean
    email?: boolean
    avatar?: boolean
    create_at?: boolean
    last_update?: boolean
    password?: boolean
    role_id?: boolean
    status_id?: boolean
    roles?: boolean | user_rolesDefaultArgs<ExtArgs>
    statuses?: boolean | user_statusDefaultArgs<ExtArgs>
    refresh_tokens?: boolean | users$refresh_tokensArgs<ExtArgs>
    history_reading?: boolean | users$history_readingArgs<ExtArgs>
    bookmarks?: boolean | users$bookmarksArgs<ExtArgs>
    ratings?: boolean | users$ratingsArgs<ExtArgs>
    comments?: boolean | users$commentsArgs<ExtArgs>
    notifications?: boolean | users$notificationsArgs<ExtArgs>
    source_notifications?: boolean | users$source_notificationsArgs<ExtArgs>
    _count?: boolean | UsersCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["users"]>



  export type usersSelectScalar = {
    idUser?: boolean
    userName?: boolean
    email?: boolean
    avatar?: boolean
    create_at?: boolean
    last_update?: boolean
    password?: boolean
    role_id?: boolean
    status_id?: boolean
  }

  export type usersOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"idUser" | "userName" | "email" | "avatar" | "create_at" | "last_update" | "password" | "role_id" | "status_id", ExtArgs["result"]["users"]>
  export type usersInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    roles?: boolean | user_rolesDefaultArgs<ExtArgs>
    statuses?: boolean | user_statusDefaultArgs<ExtArgs>
    refresh_tokens?: boolean | users$refresh_tokensArgs<ExtArgs>
    history_reading?: boolean | users$history_readingArgs<ExtArgs>
    bookmarks?: boolean | users$bookmarksArgs<ExtArgs>
    ratings?: boolean | users$ratingsArgs<ExtArgs>
    comments?: boolean | users$commentsArgs<ExtArgs>
    notifications?: boolean | users$notificationsArgs<ExtArgs>
    source_notifications?: boolean | users$source_notificationsArgs<ExtArgs>
    _count?: boolean | UsersCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $usersPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "users"
    objects: {
      roles: Prisma.$user_rolesPayload<ExtArgs>
      statuses: Prisma.$user_statusPayload<ExtArgs>
      refresh_tokens: Prisma.$refresh_tokensPayload<ExtArgs>[]
      history_reading: Prisma.$history_readingPayload<ExtArgs>[]
      bookmarks: Prisma.$bookmarksPayload<ExtArgs>[]
      ratings: Prisma.$ratingsPayload<ExtArgs>[]
      comments: Prisma.$commentsPayload<ExtArgs>[]
      notifications: Prisma.$notificationsPayload<ExtArgs>[]
      source_notifications: Prisma.$notificationsPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      idUser: number
      userName: string
      email: string
      avatar: string | null
      create_at: Date
      last_update: Date
      password: string
      role_id: string
      status_id: string
    }, ExtArgs["result"]["users"]>
    composites: {}
  }

  type usersGetPayload<S extends boolean | null | undefined | usersDefaultArgs> = $Result.GetResult<Prisma.$usersPayload, S>

  type usersCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<usersFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UsersCountAggregateInputType | true
    }

  export interface usersDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['users'], meta: { name: 'users' } }
    /**
     * Find zero or one Users that matches the filter.
     * @param {usersFindUniqueArgs} args - Arguments to find a Users
     * @example
     * // Get one Users
     * const users = await prisma.users.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends usersFindUniqueArgs>(args: SelectSubset<T, usersFindUniqueArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Users that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {usersFindUniqueOrThrowArgs} args - Arguments to find a Users
     * @example
     * // Get one Users
     * const users = await prisma.users.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends usersFindUniqueOrThrowArgs>(args: SelectSubset<T, usersFindUniqueOrThrowArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {usersFindFirstArgs} args - Arguments to find a Users
     * @example
     * // Get one Users
     * const users = await prisma.users.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends usersFindFirstArgs>(args?: SelectSubset<T, usersFindFirstArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Users that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {usersFindFirstOrThrowArgs} args - Arguments to find a Users
     * @example
     * // Get one Users
     * const users = await prisma.users.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends usersFindFirstOrThrowArgs>(args?: SelectSubset<T, usersFindFirstOrThrowArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {usersFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.users.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.users.findMany({ take: 10 })
     * 
     * // Only select the `idUser`
     * const usersWithIdUserOnly = await prisma.users.findMany({ select: { idUser: true } })
     * 
     */
    findMany<T extends usersFindManyArgs>(args?: SelectSubset<T, usersFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Users.
     * @param {usersCreateArgs} args - Arguments to create a Users.
     * @example
     * // Create one Users
     * const Users = await prisma.users.create({
     *   data: {
     *     // ... data to create a Users
     *   }
     * })
     * 
     */
    create<T extends usersCreateArgs>(args: SelectSubset<T, usersCreateArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {usersCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const users = await prisma.users.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends usersCreateManyArgs>(args?: SelectSubset<T, usersCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Users.
     * @param {usersDeleteArgs} args - Arguments to delete one Users.
     * @example
     * // Delete one Users
     * const Users = await prisma.users.delete({
     *   where: {
     *     // ... filter to delete one Users
     *   }
     * })
     * 
     */
    delete<T extends usersDeleteArgs>(args: SelectSubset<T, usersDeleteArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Users.
     * @param {usersUpdateArgs} args - Arguments to update one Users.
     * @example
     * // Update one Users
     * const users = await prisma.users.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends usersUpdateArgs>(args: SelectSubset<T, usersUpdateArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {usersDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.users.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends usersDeleteManyArgs>(args?: SelectSubset<T, usersDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {usersUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const users = await prisma.users.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends usersUpdateManyArgs>(args: SelectSubset<T, usersUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Users.
     * @param {usersUpsertArgs} args - Arguments to update or create a Users.
     * @example
     * // Update or create a Users
     * const users = await prisma.users.upsert({
     *   create: {
     *     // ... data to create a Users
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Users we want to update
     *   }
     * })
     */
    upsert<T extends usersUpsertArgs>(args: SelectSubset<T, usersUpsertArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {usersCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.users.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends usersCountArgs>(
      args?: Subset<T, usersCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UsersCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsersAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UsersAggregateArgs>(args: Subset<T, UsersAggregateArgs>): Prisma.PrismaPromise<GetUsersAggregateType<T>>

    /**
     * Group by Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {usersGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends usersGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: usersGroupByArgs['orderBy'] }
        : { orderBy?: usersGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, usersGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUsersGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the users model
   */
  readonly fields: usersFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for users.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__usersClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    roles<T extends user_rolesDefaultArgs<ExtArgs> = {}>(args?: Subset<T, user_rolesDefaultArgs<ExtArgs>>): Prisma__user_rolesClient<$Result.GetResult<Prisma.$user_rolesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    statuses<T extends user_statusDefaultArgs<ExtArgs> = {}>(args?: Subset<T, user_statusDefaultArgs<ExtArgs>>): Prisma__user_statusClient<$Result.GetResult<Prisma.$user_statusPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    refresh_tokens<T extends users$refresh_tokensArgs<ExtArgs> = {}>(args?: Subset<T, users$refresh_tokensArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$refresh_tokensPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    history_reading<T extends users$history_readingArgs<ExtArgs> = {}>(args?: Subset<T, users$history_readingArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$history_readingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    bookmarks<T extends users$bookmarksArgs<ExtArgs> = {}>(args?: Subset<T, users$bookmarksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$bookmarksPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    ratings<T extends users$ratingsArgs<ExtArgs> = {}>(args?: Subset<T, users$ratingsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ratingsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    comments<T extends users$commentsArgs<ExtArgs> = {}>(args?: Subset<T, users$commentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    notifications<T extends users$notificationsArgs<ExtArgs> = {}>(args?: Subset<T, users$notificationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    source_notifications<T extends users$source_notificationsArgs<ExtArgs> = {}>(args?: Subset<T, users$source_notificationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the users model
   */
  interface usersFieldRefs {
    readonly idUser: FieldRef<"users", 'Int'>
    readonly userName: FieldRef<"users", 'String'>
    readonly email: FieldRef<"users", 'String'>
    readonly avatar: FieldRef<"users", 'String'>
    readonly create_at: FieldRef<"users", 'DateTime'>
    readonly last_update: FieldRef<"users", 'DateTime'>
    readonly password: FieldRef<"users", 'String'>
    readonly role_id: FieldRef<"users", 'String'>
    readonly status_id: FieldRef<"users", 'String'>
  }
    

  // Custom InputTypes
  /**
   * users findUnique
   */
  export type usersFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    /**
     * Filter, which users to fetch.
     */
    where: usersWhereUniqueInput
  }

  /**
   * users findUniqueOrThrow
   */
  export type usersFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    /**
     * Filter, which users to fetch.
     */
    where: usersWhereUniqueInput
  }

  /**
   * users findFirst
   */
  export type usersFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    /**
     * Filter, which users to fetch.
     */
    where?: usersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of users to fetch.
     */
    orderBy?: usersOrderByWithRelationInput | usersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for users.
     */
    cursor?: usersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of users.
     */
    distinct?: UsersScalarFieldEnum | UsersScalarFieldEnum[]
  }

  /**
   * users findFirstOrThrow
   */
  export type usersFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    /**
     * Filter, which users to fetch.
     */
    where?: usersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of users to fetch.
     */
    orderBy?: usersOrderByWithRelationInput | usersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for users.
     */
    cursor?: usersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of users.
     */
    distinct?: UsersScalarFieldEnum | UsersScalarFieldEnum[]
  }

  /**
   * users findMany
   */
  export type usersFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    /**
     * Filter, which users to fetch.
     */
    where?: usersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of users to fetch.
     */
    orderBy?: usersOrderByWithRelationInput | usersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing users.
     */
    cursor?: usersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of users.
     */
    distinct?: UsersScalarFieldEnum | UsersScalarFieldEnum[]
  }

  /**
   * users create
   */
  export type usersCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    /**
     * The data needed to create a users.
     */
    data: XOR<usersCreateInput, usersUncheckedCreateInput>
  }

  /**
   * users createMany
   */
  export type usersCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many users.
     */
    data: usersCreateManyInput | usersCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * users update
   */
  export type usersUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    /**
     * The data needed to update a users.
     */
    data: XOR<usersUpdateInput, usersUncheckedUpdateInput>
    /**
     * Choose, which users to update.
     */
    where: usersWhereUniqueInput
  }

  /**
   * users updateMany
   */
  export type usersUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update users.
     */
    data: XOR<usersUpdateManyMutationInput, usersUncheckedUpdateManyInput>
    /**
     * Filter which users to update
     */
    where?: usersWhereInput
    /**
     * Limit how many users to update.
     */
    limit?: number
  }

  /**
   * users upsert
   */
  export type usersUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    /**
     * The filter to search for the users to update in case it exists.
     */
    where: usersWhereUniqueInput
    /**
     * In case the users found by the `where` argument doesn't exist, create a new users with this data.
     */
    create: XOR<usersCreateInput, usersUncheckedCreateInput>
    /**
     * In case the users was found with the provided `where` argument, update it with this data.
     */
    update: XOR<usersUpdateInput, usersUncheckedUpdateInput>
  }

  /**
   * users delete
   */
  export type usersDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    /**
     * Filter which users to delete.
     */
    where: usersWhereUniqueInput
  }

  /**
   * users deleteMany
   */
  export type usersDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which users to delete
     */
    where?: usersWhereInput
    /**
     * Limit how many users to delete.
     */
    limit?: number
  }

  /**
   * users.refresh_tokens
   */
  export type users$refresh_tokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the refresh_tokens
     */
    select?: refresh_tokensSelect<ExtArgs> | null
    /**
     * Omit specific fields from the refresh_tokens
     */
    omit?: refresh_tokensOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: refresh_tokensInclude<ExtArgs> | null
    where?: refresh_tokensWhereInput
    orderBy?: refresh_tokensOrderByWithRelationInput | refresh_tokensOrderByWithRelationInput[]
    cursor?: refresh_tokensWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Refresh_tokensScalarFieldEnum | Refresh_tokensScalarFieldEnum[]
  }

  /**
   * users.history_reading
   */
  export type users$history_readingArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the history_reading
     */
    select?: history_readingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the history_reading
     */
    omit?: history_readingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: history_readingInclude<ExtArgs> | null
    where?: history_readingWhereInput
    orderBy?: history_readingOrderByWithRelationInput | history_readingOrderByWithRelationInput[]
    cursor?: history_readingWhereUniqueInput
    take?: number
    skip?: number
    distinct?: History_readingScalarFieldEnum | History_readingScalarFieldEnum[]
  }

  /**
   * users.bookmarks
   */
  export type users$bookmarksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the bookmarks
     */
    select?: bookmarksSelect<ExtArgs> | null
    /**
     * Omit specific fields from the bookmarks
     */
    omit?: bookmarksOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: bookmarksInclude<ExtArgs> | null
    where?: bookmarksWhereInput
    orderBy?: bookmarksOrderByWithRelationInput | bookmarksOrderByWithRelationInput[]
    cursor?: bookmarksWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BookmarksScalarFieldEnum | BookmarksScalarFieldEnum[]
  }

  /**
   * users.ratings
   */
  export type users$ratingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ratings
     */
    select?: ratingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ratings
     */
    omit?: ratingsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ratingsInclude<ExtArgs> | null
    where?: ratingsWhereInput
    orderBy?: ratingsOrderByWithRelationInput | ratingsOrderByWithRelationInput[]
    cursor?: ratingsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RatingsScalarFieldEnum | RatingsScalarFieldEnum[]
  }

  /**
   * users.comments
   */
  export type users$commentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the comments
     */
    select?: commentsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the comments
     */
    omit?: commentsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: commentsInclude<ExtArgs> | null
    where?: commentsWhereInput
    orderBy?: commentsOrderByWithRelationInput | commentsOrderByWithRelationInput[]
    cursor?: commentsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CommentsScalarFieldEnum | CommentsScalarFieldEnum[]
  }

  /**
   * users.notifications
   */
  export type users$notificationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notifications
     */
    select?: notificationsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notifications
     */
    omit?: notificationsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: notificationsInclude<ExtArgs> | null
    where?: notificationsWhereInput
    orderBy?: notificationsOrderByWithRelationInput | notificationsOrderByWithRelationInput[]
    cursor?: notificationsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: NotificationsScalarFieldEnum | NotificationsScalarFieldEnum[]
  }

  /**
   * users.source_notifications
   */
  export type users$source_notificationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notifications
     */
    select?: notificationsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notifications
     */
    omit?: notificationsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: notificationsInclude<ExtArgs> | null
    where?: notificationsWhereInput
    orderBy?: notificationsOrderByWithRelationInput | notificationsOrderByWithRelationInput[]
    cursor?: notificationsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: NotificationsScalarFieldEnum | NotificationsScalarFieldEnum[]
  }

  /**
   * users without action
   */
  export type usersDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
  }


  /**
   * Model refresh_tokens
   */

  export type AggregateRefresh_tokens = {
    _count: Refresh_tokensCountAggregateOutputType | null
    _avg: Refresh_tokensAvgAggregateOutputType | null
    _sum: Refresh_tokensSumAggregateOutputType | null
    _min: Refresh_tokensMinAggregateOutputType | null
    _max: Refresh_tokensMaxAggregateOutputType | null
  }

  export type Refresh_tokensAvgAggregateOutputType = {
    user_id: number | null
  }

  export type Refresh_tokensSumAggregateOutputType = {
    user_id: number | null
  }

  export type Refresh_tokensMinAggregateOutputType = {
    id: string | null
    token_hash: string | null
    user_id: number | null
    expires_at: Date | null
    revoked_at: Date | null
    created_at: Date | null
  }

  export type Refresh_tokensMaxAggregateOutputType = {
    id: string | null
    token_hash: string | null
    user_id: number | null
    expires_at: Date | null
    revoked_at: Date | null
    created_at: Date | null
  }

  export type Refresh_tokensCountAggregateOutputType = {
    id: number
    token_hash: number
    user_id: number
    expires_at: number
    revoked_at: number
    created_at: number
    _all: number
  }


  export type Refresh_tokensAvgAggregateInputType = {
    user_id?: true
  }

  export type Refresh_tokensSumAggregateInputType = {
    user_id?: true
  }

  export type Refresh_tokensMinAggregateInputType = {
    id?: true
    token_hash?: true
    user_id?: true
    expires_at?: true
    revoked_at?: true
    created_at?: true
  }

  export type Refresh_tokensMaxAggregateInputType = {
    id?: true
    token_hash?: true
    user_id?: true
    expires_at?: true
    revoked_at?: true
    created_at?: true
  }

  export type Refresh_tokensCountAggregateInputType = {
    id?: true
    token_hash?: true
    user_id?: true
    expires_at?: true
    revoked_at?: true
    created_at?: true
    _all?: true
  }

  export type Refresh_tokensAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which refresh_tokens to aggregate.
     */
    where?: refresh_tokensWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of refresh_tokens to fetch.
     */
    orderBy?: refresh_tokensOrderByWithRelationInput | refresh_tokensOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: refresh_tokensWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` refresh_tokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` refresh_tokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned refresh_tokens
    **/
    _count?: true | Refresh_tokensCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Refresh_tokensAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Refresh_tokensSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Refresh_tokensMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Refresh_tokensMaxAggregateInputType
  }

  export type GetRefresh_tokensAggregateType<T extends Refresh_tokensAggregateArgs> = {
        [P in keyof T & keyof AggregateRefresh_tokens]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRefresh_tokens[P]>
      : GetScalarType<T[P], AggregateRefresh_tokens[P]>
  }




  export type refresh_tokensGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: refresh_tokensWhereInput
    orderBy?: refresh_tokensOrderByWithAggregationInput | refresh_tokensOrderByWithAggregationInput[]
    by: Refresh_tokensScalarFieldEnum[] | Refresh_tokensScalarFieldEnum
    having?: refresh_tokensScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Refresh_tokensCountAggregateInputType | true
    _avg?: Refresh_tokensAvgAggregateInputType
    _sum?: Refresh_tokensSumAggregateInputType
    _min?: Refresh_tokensMinAggregateInputType
    _max?: Refresh_tokensMaxAggregateInputType
  }

  export type Refresh_tokensGroupByOutputType = {
    id: string
    token_hash: string
    user_id: number
    expires_at: Date
    revoked_at: Date | null
    created_at: Date
    _count: Refresh_tokensCountAggregateOutputType | null
    _avg: Refresh_tokensAvgAggregateOutputType | null
    _sum: Refresh_tokensSumAggregateOutputType | null
    _min: Refresh_tokensMinAggregateOutputType | null
    _max: Refresh_tokensMaxAggregateOutputType | null
  }

  type GetRefresh_tokensGroupByPayload<T extends refresh_tokensGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Refresh_tokensGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Refresh_tokensGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Refresh_tokensGroupByOutputType[P]>
            : GetScalarType<T[P], Refresh_tokensGroupByOutputType[P]>
        }
      >
    >


  export type refresh_tokensSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    token_hash?: boolean
    user_id?: boolean
    expires_at?: boolean
    revoked_at?: boolean
    created_at?: boolean
    users?: boolean | usersDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["refresh_tokens"]>



  export type refresh_tokensSelectScalar = {
    id?: boolean
    token_hash?: boolean
    user_id?: boolean
    expires_at?: boolean
    revoked_at?: boolean
    created_at?: boolean
  }

  export type refresh_tokensOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "token_hash" | "user_id" | "expires_at" | "revoked_at" | "created_at", ExtArgs["result"]["refresh_tokens"]>
  export type refresh_tokensInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | usersDefaultArgs<ExtArgs>
  }

  export type $refresh_tokensPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "refresh_tokens"
    objects: {
      users: Prisma.$usersPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      token_hash: string
      user_id: number
      expires_at: Date
      revoked_at: Date | null
      created_at: Date
    }, ExtArgs["result"]["refresh_tokens"]>
    composites: {}
  }

  type refresh_tokensGetPayload<S extends boolean | null | undefined | refresh_tokensDefaultArgs> = $Result.GetResult<Prisma.$refresh_tokensPayload, S>

  type refresh_tokensCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<refresh_tokensFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Refresh_tokensCountAggregateInputType | true
    }

  export interface refresh_tokensDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['refresh_tokens'], meta: { name: 'refresh_tokens' } }
    /**
     * Find zero or one Refresh_tokens that matches the filter.
     * @param {refresh_tokensFindUniqueArgs} args - Arguments to find a Refresh_tokens
     * @example
     * // Get one Refresh_tokens
     * const refresh_tokens = await prisma.refresh_tokens.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends refresh_tokensFindUniqueArgs>(args: SelectSubset<T, refresh_tokensFindUniqueArgs<ExtArgs>>): Prisma__refresh_tokensClient<$Result.GetResult<Prisma.$refresh_tokensPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Refresh_tokens that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {refresh_tokensFindUniqueOrThrowArgs} args - Arguments to find a Refresh_tokens
     * @example
     * // Get one Refresh_tokens
     * const refresh_tokens = await prisma.refresh_tokens.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends refresh_tokensFindUniqueOrThrowArgs>(args: SelectSubset<T, refresh_tokensFindUniqueOrThrowArgs<ExtArgs>>): Prisma__refresh_tokensClient<$Result.GetResult<Prisma.$refresh_tokensPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Refresh_tokens that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {refresh_tokensFindFirstArgs} args - Arguments to find a Refresh_tokens
     * @example
     * // Get one Refresh_tokens
     * const refresh_tokens = await prisma.refresh_tokens.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends refresh_tokensFindFirstArgs>(args?: SelectSubset<T, refresh_tokensFindFirstArgs<ExtArgs>>): Prisma__refresh_tokensClient<$Result.GetResult<Prisma.$refresh_tokensPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Refresh_tokens that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {refresh_tokensFindFirstOrThrowArgs} args - Arguments to find a Refresh_tokens
     * @example
     * // Get one Refresh_tokens
     * const refresh_tokens = await prisma.refresh_tokens.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends refresh_tokensFindFirstOrThrowArgs>(args?: SelectSubset<T, refresh_tokensFindFirstOrThrowArgs<ExtArgs>>): Prisma__refresh_tokensClient<$Result.GetResult<Prisma.$refresh_tokensPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Refresh_tokens that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {refresh_tokensFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Refresh_tokens
     * const refresh_tokens = await prisma.refresh_tokens.findMany()
     * 
     * // Get first 10 Refresh_tokens
     * const refresh_tokens = await prisma.refresh_tokens.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const refresh_tokensWithIdOnly = await prisma.refresh_tokens.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends refresh_tokensFindManyArgs>(args?: SelectSubset<T, refresh_tokensFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$refresh_tokensPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Refresh_tokens.
     * @param {refresh_tokensCreateArgs} args - Arguments to create a Refresh_tokens.
     * @example
     * // Create one Refresh_tokens
     * const Refresh_tokens = await prisma.refresh_tokens.create({
     *   data: {
     *     // ... data to create a Refresh_tokens
     *   }
     * })
     * 
     */
    create<T extends refresh_tokensCreateArgs>(args: SelectSubset<T, refresh_tokensCreateArgs<ExtArgs>>): Prisma__refresh_tokensClient<$Result.GetResult<Prisma.$refresh_tokensPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Refresh_tokens.
     * @param {refresh_tokensCreateManyArgs} args - Arguments to create many Refresh_tokens.
     * @example
     * // Create many Refresh_tokens
     * const refresh_tokens = await prisma.refresh_tokens.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends refresh_tokensCreateManyArgs>(args?: SelectSubset<T, refresh_tokensCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Refresh_tokens.
     * @param {refresh_tokensDeleteArgs} args - Arguments to delete one Refresh_tokens.
     * @example
     * // Delete one Refresh_tokens
     * const Refresh_tokens = await prisma.refresh_tokens.delete({
     *   where: {
     *     // ... filter to delete one Refresh_tokens
     *   }
     * })
     * 
     */
    delete<T extends refresh_tokensDeleteArgs>(args: SelectSubset<T, refresh_tokensDeleteArgs<ExtArgs>>): Prisma__refresh_tokensClient<$Result.GetResult<Prisma.$refresh_tokensPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Refresh_tokens.
     * @param {refresh_tokensUpdateArgs} args - Arguments to update one Refresh_tokens.
     * @example
     * // Update one Refresh_tokens
     * const refresh_tokens = await prisma.refresh_tokens.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends refresh_tokensUpdateArgs>(args: SelectSubset<T, refresh_tokensUpdateArgs<ExtArgs>>): Prisma__refresh_tokensClient<$Result.GetResult<Prisma.$refresh_tokensPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Refresh_tokens.
     * @param {refresh_tokensDeleteManyArgs} args - Arguments to filter Refresh_tokens to delete.
     * @example
     * // Delete a few Refresh_tokens
     * const { count } = await prisma.refresh_tokens.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends refresh_tokensDeleteManyArgs>(args?: SelectSubset<T, refresh_tokensDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Refresh_tokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {refresh_tokensUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Refresh_tokens
     * const refresh_tokens = await prisma.refresh_tokens.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends refresh_tokensUpdateManyArgs>(args: SelectSubset<T, refresh_tokensUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Refresh_tokens.
     * @param {refresh_tokensUpsertArgs} args - Arguments to update or create a Refresh_tokens.
     * @example
     * // Update or create a Refresh_tokens
     * const refresh_tokens = await prisma.refresh_tokens.upsert({
     *   create: {
     *     // ... data to create a Refresh_tokens
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Refresh_tokens we want to update
     *   }
     * })
     */
    upsert<T extends refresh_tokensUpsertArgs>(args: SelectSubset<T, refresh_tokensUpsertArgs<ExtArgs>>): Prisma__refresh_tokensClient<$Result.GetResult<Prisma.$refresh_tokensPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Refresh_tokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {refresh_tokensCountArgs} args - Arguments to filter Refresh_tokens to count.
     * @example
     * // Count the number of Refresh_tokens
     * const count = await prisma.refresh_tokens.count({
     *   where: {
     *     // ... the filter for the Refresh_tokens we want to count
     *   }
     * })
    **/
    count<T extends refresh_tokensCountArgs>(
      args?: Subset<T, refresh_tokensCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Refresh_tokensCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Refresh_tokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Refresh_tokensAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Refresh_tokensAggregateArgs>(args: Subset<T, Refresh_tokensAggregateArgs>): Prisma.PrismaPromise<GetRefresh_tokensAggregateType<T>>

    /**
     * Group by Refresh_tokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {refresh_tokensGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends refresh_tokensGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: refresh_tokensGroupByArgs['orderBy'] }
        : { orderBy?: refresh_tokensGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, refresh_tokensGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRefresh_tokensGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the refresh_tokens model
   */
  readonly fields: refresh_tokensFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for refresh_tokens.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__refresh_tokensClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    users<T extends usersDefaultArgs<ExtArgs> = {}>(args?: Subset<T, usersDefaultArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the refresh_tokens model
   */
  interface refresh_tokensFieldRefs {
    readonly id: FieldRef<"refresh_tokens", 'String'>
    readonly token_hash: FieldRef<"refresh_tokens", 'String'>
    readonly user_id: FieldRef<"refresh_tokens", 'Int'>
    readonly expires_at: FieldRef<"refresh_tokens", 'DateTime'>
    readonly revoked_at: FieldRef<"refresh_tokens", 'DateTime'>
    readonly created_at: FieldRef<"refresh_tokens", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * refresh_tokens findUnique
   */
  export type refresh_tokensFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the refresh_tokens
     */
    select?: refresh_tokensSelect<ExtArgs> | null
    /**
     * Omit specific fields from the refresh_tokens
     */
    omit?: refresh_tokensOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: refresh_tokensInclude<ExtArgs> | null
    /**
     * Filter, which refresh_tokens to fetch.
     */
    where: refresh_tokensWhereUniqueInput
  }

  /**
   * refresh_tokens findUniqueOrThrow
   */
  export type refresh_tokensFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the refresh_tokens
     */
    select?: refresh_tokensSelect<ExtArgs> | null
    /**
     * Omit specific fields from the refresh_tokens
     */
    omit?: refresh_tokensOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: refresh_tokensInclude<ExtArgs> | null
    /**
     * Filter, which refresh_tokens to fetch.
     */
    where: refresh_tokensWhereUniqueInput
  }

  /**
   * refresh_tokens findFirst
   */
  export type refresh_tokensFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the refresh_tokens
     */
    select?: refresh_tokensSelect<ExtArgs> | null
    /**
     * Omit specific fields from the refresh_tokens
     */
    omit?: refresh_tokensOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: refresh_tokensInclude<ExtArgs> | null
    /**
     * Filter, which refresh_tokens to fetch.
     */
    where?: refresh_tokensWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of refresh_tokens to fetch.
     */
    orderBy?: refresh_tokensOrderByWithRelationInput | refresh_tokensOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for refresh_tokens.
     */
    cursor?: refresh_tokensWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` refresh_tokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` refresh_tokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of refresh_tokens.
     */
    distinct?: Refresh_tokensScalarFieldEnum | Refresh_tokensScalarFieldEnum[]
  }

  /**
   * refresh_tokens findFirstOrThrow
   */
  export type refresh_tokensFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the refresh_tokens
     */
    select?: refresh_tokensSelect<ExtArgs> | null
    /**
     * Omit specific fields from the refresh_tokens
     */
    omit?: refresh_tokensOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: refresh_tokensInclude<ExtArgs> | null
    /**
     * Filter, which refresh_tokens to fetch.
     */
    where?: refresh_tokensWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of refresh_tokens to fetch.
     */
    orderBy?: refresh_tokensOrderByWithRelationInput | refresh_tokensOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for refresh_tokens.
     */
    cursor?: refresh_tokensWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` refresh_tokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` refresh_tokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of refresh_tokens.
     */
    distinct?: Refresh_tokensScalarFieldEnum | Refresh_tokensScalarFieldEnum[]
  }

  /**
   * refresh_tokens findMany
   */
  export type refresh_tokensFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the refresh_tokens
     */
    select?: refresh_tokensSelect<ExtArgs> | null
    /**
     * Omit specific fields from the refresh_tokens
     */
    omit?: refresh_tokensOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: refresh_tokensInclude<ExtArgs> | null
    /**
     * Filter, which refresh_tokens to fetch.
     */
    where?: refresh_tokensWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of refresh_tokens to fetch.
     */
    orderBy?: refresh_tokensOrderByWithRelationInput | refresh_tokensOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing refresh_tokens.
     */
    cursor?: refresh_tokensWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` refresh_tokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` refresh_tokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of refresh_tokens.
     */
    distinct?: Refresh_tokensScalarFieldEnum | Refresh_tokensScalarFieldEnum[]
  }

  /**
   * refresh_tokens create
   */
  export type refresh_tokensCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the refresh_tokens
     */
    select?: refresh_tokensSelect<ExtArgs> | null
    /**
     * Omit specific fields from the refresh_tokens
     */
    omit?: refresh_tokensOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: refresh_tokensInclude<ExtArgs> | null
    /**
     * The data needed to create a refresh_tokens.
     */
    data: XOR<refresh_tokensCreateInput, refresh_tokensUncheckedCreateInput>
  }

  /**
   * refresh_tokens createMany
   */
  export type refresh_tokensCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many refresh_tokens.
     */
    data: refresh_tokensCreateManyInput | refresh_tokensCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * refresh_tokens update
   */
  export type refresh_tokensUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the refresh_tokens
     */
    select?: refresh_tokensSelect<ExtArgs> | null
    /**
     * Omit specific fields from the refresh_tokens
     */
    omit?: refresh_tokensOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: refresh_tokensInclude<ExtArgs> | null
    /**
     * The data needed to update a refresh_tokens.
     */
    data: XOR<refresh_tokensUpdateInput, refresh_tokensUncheckedUpdateInput>
    /**
     * Choose, which refresh_tokens to update.
     */
    where: refresh_tokensWhereUniqueInput
  }

  /**
   * refresh_tokens updateMany
   */
  export type refresh_tokensUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update refresh_tokens.
     */
    data: XOR<refresh_tokensUpdateManyMutationInput, refresh_tokensUncheckedUpdateManyInput>
    /**
     * Filter which refresh_tokens to update
     */
    where?: refresh_tokensWhereInput
    /**
     * Limit how many refresh_tokens to update.
     */
    limit?: number
  }

  /**
   * refresh_tokens upsert
   */
  export type refresh_tokensUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the refresh_tokens
     */
    select?: refresh_tokensSelect<ExtArgs> | null
    /**
     * Omit specific fields from the refresh_tokens
     */
    omit?: refresh_tokensOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: refresh_tokensInclude<ExtArgs> | null
    /**
     * The filter to search for the refresh_tokens to update in case it exists.
     */
    where: refresh_tokensWhereUniqueInput
    /**
     * In case the refresh_tokens found by the `where` argument doesn't exist, create a new refresh_tokens with this data.
     */
    create: XOR<refresh_tokensCreateInput, refresh_tokensUncheckedCreateInput>
    /**
     * In case the refresh_tokens was found with the provided `where` argument, update it with this data.
     */
    update: XOR<refresh_tokensUpdateInput, refresh_tokensUncheckedUpdateInput>
  }

  /**
   * refresh_tokens delete
   */
  export type refresh_tokensDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the refresh_tokens
     */
    select?: refresh_tokensSelect<ExtArgs> | null
    /**
     * Omit specific fields from the refresh_tokens
     */
    omit?: refresh_tokensOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: refresh_tokensInclude<ExtArgs> | null
    /**
     * Filter which refresh_tokens to delete.
     */
    where: refresh_tokensWhereUniqueInput
  }

  /**
   * refresh_tokens deleteMany
   */
  export type refresh_tokensDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which refresh_tokens to delete
     */
    where?: refresh_tokensWhereInput
    /**
     * Limit how many refresh_tokens to delete.
     */
    limit?: number
  }

  /**
   * refresh_tokens without action
   */
  export type refresh_tokensDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the refresh_tokens
     */
    select?: refresh_tokensSelect<ExtArgs> | null
    /**
     * Omit specific fields from the refresh_tokens
     */
    omit?: refresh_tokensOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: refresh_tokensInclude<ExtArgs> | null
  }


  /**
   * Model history_reading
   */

  export type AggregateHistory_reading = {
    _count: History_readingCountAggregateOutputType | null
    _avg: History_readingAvgAggregateOutputType | null
    _sum: History_readingSumAggregateOutputType | null
    _min: History_readingMinAggregateOutputType | null
    _max: History_readingMaxAggregateOutputType | null
  }

  export type History_readingAvgAggregateOutputType = {
    user_id: number | null
  }

  export type History_readingSumAggregateOutputType = {
    user_id: number | null
  }

  export type History_readingMinAggregateOutputType = {
    id: string | null
    user_id: number | null
    story_id: string | null
    chapter_id: string | null
    last_read_at: Date | null
  }

  export type History_readingMaxAggregateOutputType = {
    id: string | null
    user_id: number | null
    story_id: string | null
    chapter_id: string | null
    last_read_at: Date | null
  }

  export type History_readingCountAggregateOutputType = {
    id: number
    user_id: number
    story_id: number
    chapter_id: number
    last_read_at: number
    _all: number
  }


  export type History_readingAvgAggregateInputType = {
    user_id?: true
  }

  export type History_readingSumAggregateInputType = {
    user_id?: true
  }

  export type History_readingMinAggregateInputType = {
    id?: true
    user_id?: true
    story_id?: true
    chapter_id?: true
    last_read_at?: true
  }

  export type History_readingMaxAggregateInputType = {
    id?: true
    user_id?: true
    story_id?: true
    chapter_id?: true
    last_read_at?: true
  }

  export type History_readingCountAggregateInputType = {
    id?: true
    user_id?: true
    story_id?: true
    chapter_id?: true
    last_read_at?: true
    _all?: true
  }

  export type History_readingAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which history_reading to aggregate.
     */
    where?: history_readingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of history_readings to fetch.
     */
    orderBy?: history_readingOrderByWithRelationInput | history_readingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: history_readingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` history_readings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` history_readings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned history_readings
    **/
    _count?: true | History_readingCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: History_readingAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: History_readingSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: History_readingMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: History_readingMaxAggregateInputType
  }

  export type GetHistory_readingAggregateType<T extends History_readingAggregateArgs> = {
        [P in keyof T & keyof AggregateHistory_reading]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateHistory_reading[P]>
      : GetScalarType<T[P], AggregateHistory_reading[P]>
  }




  export type history_readingGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: history_readingWhereInput
    orderBy?: history_readingOrderByWithAggregationInput | history_readingOrderByWithAggregationInput[]
    by: History_readingScalarFieldEnum[] | History_readingScalarFieldEnum
    having?: history_readingScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: History_readingCountAggregateInputType | true
    _avg?: History_readingAvgAggregateInputType
    _sum?: History_readingSumAggregateInputType
    _min?: History_readingMinAggregateInputType
    _max?: History_readingMaxAggregateInputType
  }

  export type History_readingGroupByOutputType = {
    id: string
    user_id: number
    story_id: string
    chapter_id: string
    last_read_at: Date
    _count: History_readingCountAggregateOutputType | null
    _avg: History_readingAvgAggregateOutputType | null
    _sum: History_readingSumAggregateOutputType | null
    _min: History_readingMinAggregateOutputType | null
    _max: History_readingMaxAggregateOutputType | null
  }

  type GetHistory_readingGroupByPayload<T extends history_readingGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<History_readingGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof History_readingGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], History_readingGroupByOutputType[P]>
            : GetScalarType<T[P], History_readingGroupByOutputType[P]>
        }
      >
    >


  export type history_readingSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    story_id?: boolean
    chapter_id?: boolean
    last_read_at?: boolean
    users?: boolean | usersDefaultArgs<ExtArgs>
    stories?: boolean | storiesDefaultArgs<ExtArgs>
    chapters?: boolean | chaptersDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["history_reading"]>



  export type history_readingSelectScalar = {
    id?: boolean
    user_id?: boolean
    story_id?: boolean
    chapter_id?: boolean
    last_read_at?: boolean
  }

  export type history_readingOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "user_id" | "story_id" | "chapter_id" | "last_read_at", ExtArgs["result"]["history_reading"]>
  export type history_readingInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | usersDefaultArgs<ExtArgs>
    stories?: boolean | storiesDefaultArgs<ExtArgs>
    chapters?: boolean | chaptersDefaultArgs<ExtArgs>
  }

  export type $history_readingPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "history_reading"
    objects: {
      users: Prisma.$usersPayload<ExtArgs>
      stories: Prisma.$storiesPayload<ExtArgs>
      chapters: Prisma.$chaptersPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      user_id: number
      story_id: string
      chapter_id: string
      last_read_at: Date
    }, ExtArgs["result"]["history_reading"]>
    composites: {}
  }

  type history_readingGetPayload<S extends boolean | null | undefined | history_readingDefaultArgs> = $Result.GetResult<Prisma.$history_readingPayload, S>

  type history_readingCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<history_readingFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: History_readingCountAggregateInputType | true
    }

  export interface history_readingDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['history_reading'], meta: { name: 'history_reading' } }
    /**
     * Find zero or one History_reading that matches the filter.
     * @param {history_readingFindUniqueArgs} args - Arguments to find a History_reading
     * @example
     * // Get one History_reading
     * const history_reading = await prisma.history_reading.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends history_readingFindUniqueArgs>(args: SelectSubset<T, history_readingFindUniqueArgs<ExtArgs>>): Prisma__history_readingClient<$Result.GetResult<Prisma.$history_readingPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one History_reading that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {history_readingFindUniqueOrThrowArgs} args - Arguments to find a History_reading
     * @example
     * // Get one History_reading
     * const history_reading = await prisma.history_reading.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends history_readingFindUniqueOrThrowArgs>(args: SelectSubset<T, history_readingFindUniqueOrThrowArgs<ExtArgs>>): Prisma__history_readingClient<$Result.GetResult<Prisma.$history_readingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first History_reading that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {history_readingFindFirstArgs} args - Arguments to find a History_reading
     * @example
     * // Get one History_reading
     * const history_reading = await prisma.history_reading.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends history_readingFindFirstArgs>(args?: SelectSubset<T, history_readingFindFirstArgs<ExtArgs>>): Prisma__history_readingClient<$Result.GetResult<Prisma.$history_readingPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first History_reading that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {history_readingFindFirstOrThrowArgs} args - Arguments to find a History_reading
     * @example
     * // Get one History_reading
     * const history_reading = await prisma.history_reading.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends history_readingFindFirstOrThrowArgs>(args?: SelectSubset<T, history_readingFindFirstOrThrowArgs<ExtArgs>>): Prisma__history_readingClient<$Result.GetResult<Prisma.$history_readingPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more History_readings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {history_readingFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all History_readings
     * const history_readings = await prisma.history_reading.findMany()
     * 
     * // Get first 10 History_readings
     * const history_readings = await prisma.history_reading.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const history_readingWithIdOnly = await prisma.history_reading.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends history_readingFindManyArgs>(args?: SelectSubset<T, history_readingFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$history_readingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a History_reading.
     * @param {history_readingCreateArgs} args - Arguments to create a History_reading.
     * @example
     * // Create one History_reading
     * const History_reading = await prisma.history_reading.create({
     *   data: {
     *     // ... data to create a History_reading
     *   }
     * })
     * 
     */
    create<T extends history_readingCreateArgs>(args: SelectSubset<T, history_readingCreateArgs<ExtArgs>>): Prisma__history_readingClient<$Result.GetResult<Prisma.$history_readingPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many History_readings.
     * @param {history_readingCreateManyArgs} args - Arguments to create many History_readings.
     * @example
     * // Create many History_readings
     * const history_reading = await prisma.history_reading.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends history_readingCreateManyArgs>(args?: SelectSubset<T, history_readingCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a History_reading.
     * @param {history_readingDeleteArgs} args - Arguments to delete one History_reading.
     * @example
     * // Delete one History_reading
     * const History_reading = await prisma.history_reading.delete({
     *   where: {
     *     // ... filter to delete one History_reading
     *   }
     * })
     * 
     */
    delete<T extends history_readingDeleteArgs>(args: SelectSubset<T, history_readingDeleteArgs<ExtArgs>>): Prisma__history_readingClient<$Result.GetResult<Prisma.$history_readingPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one History_reading.
     * @param {history_readingUpdateArgs} args - Arguments to update one History_reading.
     * @example
     * // Update one History_reading
     * const history_reading = await prisma.history_reading.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends history_readingUpdateArgs>(args: SelectSubset<T, history_readingUpdateArgs<ExtArgs>>): Prisma__history_readingClient<$Result.GetResult<Prisma.$history_readingPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more History_readings.
     * @param {history_readingDeleteManyArgs} args - Arguments to filter History_readings to delete.
     * @example
     * // Delete a few History_readings
     * const { count } = await prisma.history_reading.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends history_readingDeleteManyArgs>(args?: SelectSubset<T, history_readingDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more History_readings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {history_readingUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many History_readings
     * const history_reading = await prisma.history_reading.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends history_readingUpdateManyArgs>(args: SelectSubset<T, history_readingUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one History_reading.
     * @param {history_readingUpsertArgs} args - Arguments to update or create a History_reading.
     * @example
     * // Update or create a History_reading
     * const history_reading = await prisma.history_reading.upsert({
     *   create: {
     *     // ... data to create a History_reading
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the History_reading we want to update
     *   }
     * })
     */
    upsert<T extends history_readingUpsertArgs>(args: SelectSubset<T, history_readingUpsertArgs<ExtArgs>>): Prisma__history_readingClient<$Result.GetResult<Prisma.$history_readingPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of History_readings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {history_readingCountArgs} args - Arguments to filter History_readings to count.
     * @example
     * // Count the number of History_readings
     * const count = await prisma.history_reading.count({
     *   where: {
     *     // ... the filter for the History_readings we want to count
     *   }
     * })
    **/
    count<T extends history_readingCountArgs>(
      args?: Subset<T, history_readingCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], History_readingCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a History_reading.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {History_readingAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends History_readingAggregateArgs>(args: Subset<T, History_readingAggregateArgs>): Prisma.PrismaPromise<GetHistory_readingAggregateType<T>>

    /**
     * Group by History_reading.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {history_readingGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends history_readingGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: history_readingGroupByArgs['orderBy'] }
        : { orderBy?: history_readingGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, history_readingGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetHistory_readingGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the history_reading model
   */
  readonly fields: history_readingFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for history_reading.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__history_readingClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    users<T extends usersDefaultArgs<ExtArgs> = {}>(args?: Subset<T, usersDefaultArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    stories<T extends storiesDefaultArgs<ExtArgs> = {}>(args?: Subset<T, storiesDefaultArgs<ExtArgs>>): Prisma__storiesClient<$Result.GetResult<Prisma.$storiesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    chapters<T extends chaptersDefaultArgs<ExtArgs> = {}>(args?: Subset<T, chaptersDefaultArgs<ExtArgs>>): Prisma__chaptersClient<$Result.GetResult<Prisma.$chaptersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the history_reading model
   */
  interface history_readingFieldRefs {
    readonly id: FieldRef<"history_reading", 'String'>
    readonly user_id: FieldRef<"history_reading", 'Int'>
    readonly story_id: FieldRef<"history_reading", 'String'>
    readonly chapter_id: FieldRef<"history_reading", 'String'>
    readonly last_read_at: FieldRef<"history_reading", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * history_reading findUnique
   */
  export type history_readingFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the history_reading
     */
    select?: history_readingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the history_reading
     */
    omit?: history_readingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: history_readingInclude<ExtArgs> | null
    /**
     * Filter, which history_reading to fetch.
     */
    where: history_readingWhereUniqueInput
  }

  /**
   * history_reading findUniqueOrThrow
   */
  export type history_readingFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the history_reading
     */
    select?: history_readingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the history_reading
     */
    omit?: history_readingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: history_readingInclude<ExtArgs> | null
    /**
     * Filter, which history_reading to fetch.
     */
    where: history_readingWhereUniqueInput
  }

  /**
   * history_reading findFirst
   */
  export type history_readingFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the history_reading
     */
    select?: history_readingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the history_reading
     */
    omit?: history_readingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: history_readingInclude<ExtArgs> | null
    /**
     * Filter, which history_reading to fetch.
     */
    where?: history_readingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of history_readings to fetch.
     */
    orderBy?: history_readingOrderByWithRelationInput | history_readingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for history_readings.
     */
    cursor?: history_readingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` history_readings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` history_readings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of history_readings.
     */
    distinct?: History_readingScalarFieldEnum | History_readingScalarFieldEnum[]
  }

  /**
   * history_reading findFirstOrThrow
   */
  export type history_readingFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the history_reading
     */
    select?: history_readingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the history_reading
     */
    omit?: history_readingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: history_readingInclude<ExtArgs> | null
    /**
     * Filter, which history_reading to fetch.
     */
    where?: history_readingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of history_readings to fetch.
     */
    orderBy?: history_readingOrderByWithRelationInput | history_readingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for history_readings.
     */
    cursor?: history_readingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` history_readings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` history_readings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of history_readings.
     */
    distinct?: History_readingScalarFieldEnum | History_readingScalarFieldEnum[]
  }

  /**
   * history_reading findMany
   */
  export type history_readingFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the history_reading
     */
    select?: history_readingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the history_reading
     */
    omit?: history_readingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: history_readingInclude<ExtArgs> | null
    /**
     * Filter, which history_readings to fetch.
     */
    where?: history_readingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of history_readings to fetch.
     */
    orderBy?: history_readingOrderByWithRelationInput | history_readingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing history_readings.
     */
    cursor?: history_readingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` history_readings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` history_readings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of history_readings.
     */
    distinct?: History_readingScalarFieldEnum | History_readingScalarFieldEnum[]
  }

  /**
   * history_reading create
   */
  export type history_readingCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the history_reading
     */
    select?: history_readingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the history_reading
     */
    omit?: history_readingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: history_readingInclude<ExtArgs> | null
    /**
     * The data needed to create a history_reading.
     */
    data: XOR<history_readingCreateInput, history_readingUncheckedCreateInput>
  }

  /**
   * history_reading createMany
   */
  export type history_readingCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many history_readings.
     */
    data: history_readingCreateManyInput | history_readingCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * history_reading update
   */
  export type history_readingUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the history_reading
     */
    select?: history_readingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the history_reading
     */
    omit?: history_readingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: history_readingInclude<ExtArgs> | null
    /**
     * The data needed to update a history_reading.
     */
    data: XOR<history_readingUpdateInput, history_readingUncheckedUpdateInput>
    /**
     * Choose, which history_reading to update.
     */
    where: history_readingWhereUniqueInput
  }

  /**
   * history_reading updateMany
   */
  export type history_readingUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update history_readings.
     */
    data: XOR<history_readingUpdateManyMutationInput, history_readingUncheckedUpdateManyInput>
    /**
     * Filter which history_readings to update
     */
    where?: history_readingWhereInput
    /**
     * Limit how many history_readings to update.
     */
    limit?: number
  }

  /**
   * history_reading upsert
   */
  export type history_readingUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the history_reading
     */
    select?: history_readingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the history_reading
     */
    omit?: history_readingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: history_readingInclude<ExtArgs> | null
    /**
     * The filter to search for the history_reading to update in case it exists.
     */
    where: history_readingWhereUniqueInput
    /**
     * In case the history_reading found by the `where` argument doesn't exist, create a new history_reading with this data.
     */
    create: XOR<history_readingCreateInput, history_readingUncheckedCreateInput>
    /**
     * In case the history_reading was found with the provided `where` argument, update it with this data.
     */
    update: XOR<history_readingUpdateInput, history_readingUncheckedUpdateInput>
  }

  /**
   * history_reading delete
   */
  export type history_readingDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the history_reading
     */
    select?: history_readingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the history_reading
     */
    omit?: history_readingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: history_readingInclude<ExtArgs> | null
    /**
     * Filter which history_reading to delete.
     */
    where: history_readingWhereUniqueInput
  }

  /**
   * history_reading deleteMany
   */
  export type history_readingDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which history_readings to delete
     */
    where?: history_readingWhereInput
    /**
     * Limit how many history_readings to delete.
     */
    limit?: number
  }

  /**
   * history_reading without action
   */
  export type history_readingDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the history_reading
     */
    select?: history_readingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the history_reading
     */
    omit?: history_readingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: history_readingInclude<ExtArgs> | null
  }


  /**
   * Model bookmarks
   */

  export type AggregateBookmarks = {
    _count: BookmarksCountAggregateOutputType | null
    _avg: BookmarksAvgAggregateOutputType | null
    _sum: BookmarksSumAggregateOutputType | null
    _min: BookmarksMinAggregateOutputType | null
    _max: BookmarksMaxAggregateOutputType | null
  }

  export type BookmarksAvgAggregateOutputType = {
    user_id: number | null
  }

  export type BookmarksSumAggregateOutputType = {
    user_id: number | null
  }

  export type BookmarksMinAggregateOutputType = {
    id: string | null
    user_id: number | null
    created_at: Date | null
    last_updated: Date | null
    story_id: string | null
  }

  export type BookmarksMaxAggregateOutputType = {
    id: string | null
    user_id: number | null
    created_at: Date | null
    last_updated: Date | null
    story_id: string | null
  }

  export type BookmarksCountAggregateOutputType = {
    id: number
    user_id: number
    created_at: number
    last_updated: number
    story_id: number
    _all: number
  }


  export type BookmarksAvgAggregateInputType = {
    user_id?: true
  }

  export type BookmarksSumAggregateInputType = {
    user_id?: true
  }

  export type BookmarksMinAggregateInputType = {
    id?: true
    user_id?: true
    created_at?: true
    last_updated?: true
    story_id?: true
  }

  export type BookmarksMaxAggregateInputType = {
    id?: true
    user_id?: true
    created_at?: true
    last_updated?: true
    story_id?: true
  }

  export type BookmarksCountAggregateInputType = {
    id?: true
    user_id?: true
    created_at?: true
    last_updated?: true
    story_id?: true
    _all?: true
  }

  export type BookmarksAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which bookmarks to aggregate.
     */
    where?: bookmarksWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of bookmarks to fetch.
     */
    orderBy?: bookmarksOrderByWithRelationInput | bookmarksOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: bookmarksWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` bookmarks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` bookmarks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned bookmarks
    **/
    _count?: true | BookmarksCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BookmarksAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BookmarksSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BookmarksMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BookmarksMaxAggregateInputType
  }

  export type GetBookmarksAggregateType<T extends BookmarksAggregateArgs> = {
        [P in keyof T & keyof AggregateBookmarks]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBookmarks[P]>
      : GetScalarType<T[P], AggregateBookmarks[P]>
  }




  export type bookmarksGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: bookmarksWhereInput
    orderBy?: bookmarksOrderByWithAggregationInput | bookmarksOrderByWithAggregationInput[]
    by: BookmarksScalarFieldEnum[] | BookmarksScalarFieldEnum
    having?: bookmarksScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BookmarksCountAggregateInputType | true
    _avg?: BookmarksAvgAggregateInputType
    _sum?: BookmarksSumAggregateInputType
    _min?: BookmarksMinAggregateInputType
    _max?: BookmarksMaxAggregateInputType
  }

  export type BookmarksGroupByOutputType = {
    id: string
    user_id: number
    created_at: Date
    last_updated: Date
    story_id: string
    _count: BookmarksCountAggregateOutputType | null
    _avg: BookmarksAvgAggregateOutputType | null
    _sum: BookmarksSumAggregateOutputType | null
    _min: BookmarksMinAggregateOutputType | null
    _max: BookmarksMaxAggregateOutputType | null
  }

  type GetBookmarksGroupByPayload<T extends bookmarksGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BookmarksGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BookmarksGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BookmarksGroupByOutputType[P]>
            : GetScalarType<T[P], BookmarksGroupByOutputType[P]>
        }
      >
    >


  export type bookmarksSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    created_at?: boolean
    last_updated?: boolean
    story_id?: boolean
    users?: boolean | usersDefaultArgs<ExtArgs>
    stories?: boolean | storiesDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["bookmarks"]>



  export type bookmarksSelectScalar = {
    id?: boolean
    user_id?: boolean
    created_at?: boolean
    last_updated?: boolean
    story_id?: boolean
  }

  export type bookmarksOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "user_id" | "created_at" | "last_updated" | "story_id", ExtArgs["result"]["bookmarks"]>
  export type bookmarksInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | usersDefaultArgs<ExtArgs>
    stories?: boolean | storiesDefaultArgs<ExtArgs>
  }

  export type $bookmarksPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "bookmarks"
    objects: {
      users: Prisma.$usersPayload<ExtArgs>
      stories: Prisma.$storiesPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      user_id: number
      created_at: Date
      last_updated: Date
      story_id: string
    }, ExtArgs["result"]["bookmarks"]>
    composites: {}
  }

  type bookmarksGetPayload<S extends boolean | null | undefined | bookmarksDefaultArgs> = $Result.GetResult<Prisma.$bookmarksPayload, S>

  type bookmarksCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<bookmarksFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BookmarksCountAggregateInputType | true
    }

  export interface bookmarksDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['bookmarks'], meta: { name: 'bookmarks' } }
    /**
     * Find zero or one Bookmarks that matches the filter.
     * @param {bookmarksFindUniqueArgs} args - Arguments to find a Bookmarks
     * @example
     * // Get one Bookmarks
     * const bookmarks = await prisma.bookmarks.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends bookmarksFindUniqueArgs>(args: SelectSubset<T, bookmarksFindUniqueArgs<ExtArgs>>): Prisma__bookmarksClient<$Result.GetResult<Prisma.$bookmarksPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Bookmarks that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {bookmarksFindUniqueOrThrowArgs} args - Arguments to find a Bookmarks
     * @example
     * // Get one Bookmarks
     * const bookmarks = await prisma.bookmarks.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends bookmarksFindUniqueOrThrowArgs>(args: SelectSubset<T, bookmarksFindUniqueOrThrowArgs<ExtArgs>>): Prisma__bookmarksClient<$Result.GetResult<Prisma.$bookmarksPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Bookmarks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {bookmarksFindFirstArgs} args - Arguments to find a Bookmarks
     * @example
     * // Get one Bookmarks
     * const bookmarks = await prisma.bookmarks.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends bookmarksFindFirstArgs>(args?: SelectSubset<T, bookmarksFindFirstArgs<ExtArgs>>): Prisma__bookmarksClient<$Result.GetResult<Prisma.$bookmarksPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Bookmarks that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {bookmarksFindFirstOrThrowArgs} args - Arguments to find a Bookmarks
     * @example
     * // Get one Bookmarks
     * const bookmarks = await prisma.bookmarks.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends bookmarksFindFirstOrThrowArgs>(args?: SelectSubset<T, bookmarksFindFirstOrThrowArgs<ExtArgs>>): Prisma__bookmarksClient<$Result.GetResult<Prisma.$bookmarksPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Bookmarks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {bookmarksFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Bookmarks
     * const bookmarks = await prisma.bookmarks.findMany()
     * 
     * // Get first 10 Bookmarks
     * const bookmarks = await prisma.bookmarks.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const bookmarksWithIdOnly = await prisma.bookmarks.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends bookmarksFindManyArgs>(args?: SelectSubset<T, bookmarksFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$bookmarksPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Bookmarks.
     * @param {bookmarksCreateArgs} args - Arguments to create a Bookmarks.
     * @example
     * // Create one Bookmarks
     * const Bookmarks = await prisma.bookmarks.create({
     *   data: {
     *     // ... data to create a Bookmarks
     *   }
     * })
     * 
     */
    create<T extends bookmarksCreateArgs>(args: SelectSubset<T, bookmarksCreateArgs<ExtArgs>>): Prisma__bookmarksClient<$Result.GetResult<Prisma.$bookmarksPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Bookmarks.
     * @param {bookmarksCreateManyArgs} args - Arguments to create many Bookmarks.
     * @example
     * // Create many Bookmarks
     * const bookmarks = await prisma.bookmarks.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends bookmarksCreateManyArgs>(args?: SelectSubset<T, bookmarksCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Bookmarks.
     * @param {bookmarksDeleteArgs} args - Arguments to delete one Bookmarks.
     * @example
     * // Delete one Bookmarks
     * const Bookmarks = await prisma.bookmarks.delete({
     *   where: {
     *     // ... filter to delete one Bookmarks
     *   }
     * })
     * 
     */
    delete<T extends bookmarksDeleteArgs>(args: SelectSubset<T, bookmarksDeleteArgs<ExtArgs>>): Prisma__bookmarksClient<$Result.GetResult<Prisma.$bookmarksPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Bookmarks.
     * @param {bookmarksUpdateArgs} args - Arguments to update one Bookmarks.
     * @example
     * // Update one Bookmarks
     * const bookmarks = await prisma.bookmarks.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends bookmarksUpdateArgs>(args: SelectSubset<T, bookmarksUpdateArgs<ExtArgs>>): Prisma__bookmarksClient<$Result.GetResult<Prisma.$bookmarksPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Bookmarks.
     * @param {bookmarksDeleteManyArgs} args - Arguments to filter Bookmarks to delete.
     * @example
     * // Delete a few Bookmarks
     * const { count } = await prisma.bookmarks.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends bookmarksDeleteManyArgs>(args?: SelectSubset<T, bookmarksDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Bookmarks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {bookmarksUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Bookmarks
     * const bookmarks = await prisma.bookmarks.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends bookmarksUpdateManyArgs>(args: SelectSubset<T, bookmarksUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Bookmarks.
     * @param {bookmarksUpsertArgs} args - Arguments to update or create a Bookmarks.
     * @example
     * // Update or create a Bookmarks
     * const bookmarks = await prisma.bookmarks.upsert({
     *   create: {
     *     // ... data to create a Bookmarks
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Bookmarks we want to update
     *   }
     * })
     */
    upsert<T extends bookmarksUpsertArgs>(args: SelectSubset<T, bookmarksUpsertArgs<ExtArgs>>): Prisma__bookmarksClient<$Result.GetResult<Prisma.$bookmarksPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Bookmarks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {bookmarksCountArgs} args - Arguments to filter Bookmarks to count.
     * @example
     * // Count the number of Bookmarks
     * const count = await prisma.bookmarks.count({
     *   where: {
     *     // ... the filter for the Bookmarks we want to count
     *   }
     * })
    **/
    count<T extends bookmarksCountArgs>(
      args?: Subset<T, bookmarksCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BookmarksCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Bookmarks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookmarksAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends BookmarksAggregateArgs>(args: Subset<T, BookmarksAggregateArgs>): Prisma.PrismaPromise<GetBookmarksAggregateType<T>>

    /**
     * Group by Bookmarks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {bookmarksGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends bookmarksGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: bookmarksGroupByArgs['orderBy'] }
        : { orderBy?: bookmarksGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, bookmarksGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBookmarksGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the bookmarks model
   */
  readonly fields: bookmarksFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for bookmarks.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__bookmarksClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    users<T extends usersDefaultArgs<ExtArgs> = {}>(args?: Subset<T, usersDefaultArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    stories<T extends storiesDefaultArgs<ExtArgs> = {}>(args?: Subset<T, storiesDefaultArgs<ExtArgs>>): Prisma__storiesClient<$Result.GetResult<Prisma.$storiesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the bookmarks model
   */
  interface bookmarksFieldRefs {
    readonly id: FieldRef<"bookmarks", 'String'>
    readonly user_id: FieldRef<"bookmarks", 'Int'>
    readonly created_at: FieldRef<"bookmarks", 'DateTime'>
    readonly last_updated: FieldRef<"bookmarks", 'DateTime'>
    readonly story_id: FieldRef<"bookmarks", 'String'>
  }
    

  // Custom InputTypes
  /**
   * bookmarks findUnique
   */
  export type bookmarksFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the bookmarks
     */
    select?: bookmarksSelect<ExtArgs> | null
    /**
     * Omit specific fields from the bookmarks
     */
    omit?: bookmarksOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: bookmarksInclude<ExtArgs> | null
    /**
     * Filter, which bookmarks to fetch.
     */
    where: bookmarksWhereUniqueInput
  }

  /**
   * bookmarks findUniqueOrThrow
   */
  export type bookmarksFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the bookmarks
     */
    select?: bookmarksSelect<ExtArgs> | null
    /**
     * Omit specific fields from the bookmarks
     */
    omit?: bookmarksOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: bookmarksInclude<ExtArgs> | null
    /**
     * Filter, which bookmarks to fetch.
     */
    where: bookmarksWhereUniqueInput
  }

  /**
   * bookmarks findFirst
   */
  export type bookmarksFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the bookmarks
     */
    select?: bookmarksSelect<ExtArgs> | null
    /**
     * Omit specific fields from the bookmarks
     */
    omit?: bookmarksOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: bookmarksInclude<ExtArgs> | null
    /**
     * Filter, which bookmarks to fetch.
     */
    where?: bookmarksWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of bookmarks to fetch.
     */
    orderBy?: bookmarksOrderByWithRelationInput | bookmarksOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for bookmarks.
     */
    cursor?: bookmarksWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` bookmarks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` bookmarks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of bookmarks.
     */
    distinct?: BookmarksScalarFieldEnum | BookmarksScalarFieldEnum[]
  }

  /**
   * bookmarks findFirstOrThrow
   */
  export type bookmarksFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the bookmarks
     */
    select?: bookmarksSelect<ExtArgs> | null
    /**
     * Omit specific fields from the bookmarks
     */
    omit?: bookmarksOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: bookmarksInclude<ExtArgs> | null
    /**
     * Filter, which bookmarks to fetch.
     */
    where?: bookmarksWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of bookmarks to fetch.
     */
    orderBy?: bookmarksOrderByWithRelationInput | bookmarksOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for bookmarks.
     */
    cursor?: bookmarksWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` bookmarks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` bookmarks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of bookmarks.
     */
    distinct?: BookmarksScalarFieldEnum | BookmarksScalarFieldEnum[]
  }

  /**
   * bookmarks findMany
   */
  export type bookmarksFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the bookmarks
     */
    select?: bookmarksSelect<ExtArgs> | null
    /**
     * Omit specific fields from the bookmarks
     */
    omit?: bookmarksOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: bookmarksInclude<ExtArgs> | null
    /**
     * Filter, which bookmarks to fetch.
     */
    where?: bookmarksWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of bookmarks to fetch.
     */
    orderBy?: bookmarksOrderByWithRelationInput | bookmarksOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing bookmarks.
     */
    cursor?: bookmarksWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` bookmarks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` bookmarks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of bookmarks.
     */
    distinct?: BookmarksScalarFieldEnum | BookmarksScalarFieldEnum[]
  }

  /**
   * bookmarks create
   */
  export type bookmarksCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the bookmarks
     */
    select?: bookmarksSelect<ExtArgs> | null
    /**
     * Omit specific fields from the bookmarks
     */
    omit?: bookmarksOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: bookmarksInclude<ExtArgs> | null
    /**
     * The data needed to create a bookmarks.
     */
    data: XOR<bookmarksCreateInput, bookmarksUncheckedCreateInput>
  }

  /**
   * bookmarks createMany
   */
  export type bookmarksCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many bookmarks.
     */
    data: bookmarksCreateManyInput | bookmarksCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * bookmarks update
   */
  export type bookmarksUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the bookmarks
     */
    select?: bookmarksSelect<ExtArgs> | null
    /**
     * Omit specific fields from the bookmarks
     */
    omit?: bookmarksOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: bookmarksInclude<ExtArgs> | null
    /**
     * The data needed to update a bookmarks.
     */
    data: XOR<bookmarksUpdateInput, bookmarksUncheckedUpdateInput>
    /**
     * Choose, which bookmarks to update.
     */
    where: bookmarksWhereUniqueInput
  }

  /**
   * bookmarks updateMany
   */
  export type bookmarksUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update bookmarks.
     */
    data: XOR<bookmarksUpdateManyMutationInput, bookmarksUncheckedUpdateManyInput>
    /**
     * Filter which bookmarks to update
     */
    where?: bookmarksWhereInput
    /**
     * Limit how many bookmarks to update.
     */
    limit?: number
  }

  /**
   * bookmarks upsert
   */
  export type bookmarksUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the bookmarks
     */
    select?: bookmarksSelect<ExtArgs> | null
    /**
     * Omit specific fields from the bookmarks
     */
    omit?: bookmarksOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: bookmarksInclude<ExtArgs> | null
    /**
     * The filter to search for the bookmarks to update in case it exists.
     */
    where: bookmarksWhereUniqueInput
    /**
     * In case the bookmarks found by the `where` argument doesn't exist, create a new bookmarks with this data.
     */
    create: XOR<bookmarksCreateInput, bookmarksUncheckedCreateInput>
    /**
     * In case the bookmarks was found with the provided `where` argument, update it with this data.
     */
    update: XOR<bookmarksUpdateInput, bookmarksUncheckedUpdateInput>
  }

  /**
   * bookmarks delete
   */
  export type bookmarksDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the bookmarks
     */
    select?: bookmarksSelect<ExtArgs> | null
    /**
     * Omit specific fields from the bookmarks
     */
    omit?: bookmarksOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: bookmarksInclude<ExtArgs> | null
    /**
     * Filter which bookmarks to delete.
     */
    where: bookmarksWhereUniqueInput
  }

  /**
   * bookmarks deleteMany
   */
  export type bookmarksDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which bookmarks to delete
     */
    where?: bookmarksWhereInput
    /**
     * Limit how many bookmarks to delete.
     */
    limit?: number
  }

  /**
   * bookmarks without action
   */
  export type bookmarksDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the bookmarks
     */
    select?: bookmarksSelect<ExtArgs> | null
    /**
     * Omit specific fields from the bookmarks
     */
    omit?: bookmarksOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: bookmarksInclude<ExtArgs> | null
  }


  /**
   * Model ratings
   */

  export type AggregateRatings = {
    _count: RatingsCountAggregateOutputType | null
    _avg: RatingsAvgAggregateOutputType | null
    _sum: RatingsSumAggregateOutputType | null
    _min: RatingsMinAggregateOutputType | null
    _max: RatingsMaxAggregateOutputType | null
  }

  export type RatingsAvgAggregateOutputType = {
    score: number | null
    user_id: number | null
  }

  export type RatingsSumAggregateOutputType = {
    score: number | null
    user_id: number | null
  }

  export type RatingsMinAggregateOutputType = {
    id: string | null
    score: number | null
    created_at: Date | null
    last_updated: Date | null
    user_id: number | null
    story_id: string | null
  }

  export type RatingsMaxAggregateOutputType = {
    id: string | null
    score: number | null
    created_at: Date | null
    last_updated: Date | null
    user_id: number | null
    story_id: string | null
  }

  export type RatingsCountAggregateOutputType = {
    id: number
    score: number
    created_at: number
    last_updated: number
    user_id: number
    story_id: number
    _all: number
  }


  export type RatingsAvgAggregateInputType = {
    score?: true
    user_id?: true
  }

  export type RatingsSumAggregateInputType = {
    score?: true
    user_id?: true
  }

  export type RatingsMinAggregateInputType = {
    id?: true
    score?: true
    created_at?: true
    last_updated?: true
    user_id?: true
    story_id?: true
  }

  export type RatingsMaxAggregateInputType = {
    id?: true
    score?: true
    created_at?: true
    last_updated?: true
    user_id?: true
    story_id?: true
  }

  export type RatingsCountAggregateInputType = {
    id?: true
    score?: true
    created_at?: true
    last_updated?: true
    user_id?: true
    story_id?: true
    _all?: true
  }

  export type RatingsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ratings to aggregate.
     */
    where?: ratingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ratings to fetch.
     */
    orderBy?: ratingsOrderByWithRelationInput | ratingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ratingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ratings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ratings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ratings
    **/
    _count?: true | RatingsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RatingsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RatingsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RatingsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RatingsMaxAggregateInputType
  }

  export type GetRatingsAggregateType<T extends RatingsAggregateArgs> = {
        [P in keyof T & keyof AggregateRatings]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRatings[P]>
      : GetScalarType<T[P], AggregateRatings[P]>
  }




  export type ratingsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ratingsWhereInput
    orderBy?: ratingsOrderByWithAggregationInput | ratingsOrderByWithAggregationInput[]
    by: RatingsScalarFieldEnum[] | RatingsScalarFieldEnum
    having?: ratingsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RatingsCountAggregateInputType | true
    _avg?: RatingsAvgAggregateInputType
    _sum?: RatingsSumAggregateInputType
    _min?: RatingsMinAggregateInputType
    _max?: RatingsMaxAggregateInputType
  }

  export type RatingsGroupByOutputType = {
    id: string
    score: number
    created_at: Date
    last_updated: Date
    user_id: number
    story_id: string
    _count: RatingsCountAggregateOutputType | null
    _avg: RatingsAvgAggregateOutputType | null
    _sum: RatingsSumAggregateOutputType | null
    _min: RatingsMinAggregateOutputType | null
    _max: RatingsMaxAggregateOutputType | null
  }

  type GetRatingsGroupByPayload<T extends ratingsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RatingsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RatingsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RatingsGroupByOutputType[P]>
            : GetScalarType<T[P], RatingsGroupByOutputType[P]>
        }
      >
    >


  export type ratingsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    score?: boolean
    created_at?: boolean
    last_updated?: boolean
    user_id?: boolean
    story_id?: boolean
    users?: boolean | usersDefaultArgs<ExtArgs>
    stories?: boolean | storiesDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["ratings"]>



  export type ratingsSelectScalar = {
    id?: boolean
    score?: boolean
    created_at?: boolean
    last_updated?: boolean
    user_id?: boolean
    story_id?: boolean
  }

  export type ratingsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "score" | "created_at" | "last_updated" | "user_id" | "story_id", ExtArgs["result"]["ratings"]>
  export type ratingsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | usersDefaultArgs<ExtArgs>
    stories?: boolean | storiesDefaultArgs<ExtArgs>
  }

  export type $ratingsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ratings"
    objects: {
      users: Prisma.$usersPayload<ExtArgs>
      stories: Prisma.$storiesPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      score: number
      created_at: Date
      last_updated: Date
      user_id: number
      story_id: string
    }, ExtArgs["result"]["ratings"]>
    composites: {}
  }

  type ratingsGetPayload<S extends boolean | null | undefined | ratingsDefaultArgs> = $Result.GetResult<Prisma.$ratingsPayload, S>

  type ratingsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ratingsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RatingsCountAggregateInputType | true
    }

  export interface ratingsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ratings'], meta: { name: 'ratings' } }
    /**
     * Find zero or one Ratings that matches the filter.
     * @param {ratingsFindUniqueArgs} args - Arguments to find a Ratings
     * @example
     * // Get one Ratings
     * const ratings = await prisma.ratings.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ratingsFindUniqueArgs>(args: SelectSubset<T, ratingsFindUniqueArgs<ExtArgs>>): Prisma__ratingsClient<$Result.GetResult<Prisma.$ratingsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Ratings that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ratingsFindUniqueOrThrowArgs} args - Arguments to find a Ratings
     * @example
     * // Get one Ratings
     * const ratings = await prisma.ratings.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ratingsFindUniqueOrThrowArgs>(args: SelectSubset<T, ratingsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ratingsClient<$Result.GetResult<Prisma.$ratingsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Ratings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ratingsFindFirstArgs} args - Arguments to find a Ratings
     * @example
     * // Get one Ratings
     * const ratings = await prisma.ratings.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ratingsFindFirstArgs>(args?: SelectSubset<T, ratingsFindFirstArgs<ExtArgs>>): Prisma__ratingsClient<$Result.GetResult<Prisma.$ratingsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Ratings that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ratingsFindFirstOrThrowArgs} args - Arguments to find a Ratings
     * @example
     * // Get one Ratings
     * const ratings = await prisma.ratings.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ratingsFindFirstOrThrowArgs>(args?: SelectSubset<T, ratingsFindFirstOrThrowArgs<ExtArgs>>): Prisma__ratingsClient<$Result.GetResult<Prisma.$ratingsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Ratings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ratingsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Ratings
     * const ratings = await prisma.ratings.findMany()
     * 
     * // Get first 10 Ratings
     * const ratings = await prisma.ratings.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const ratingsWithIdOnly = await prisma.ratings.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ratingsFindManyArgs>(args?: SelectSubset<T, ratingsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ratingsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Ratings.
     * @param {ratingsCreateArgs} args - Arguments to create a Ratings.
     * @example
     * // Create one Ratings
     * const Ratings = await prisma.ratings.create({
     *   data: {
     *     // ... data to create a Ratings
     *   }
     * })
     * 
     */
    create<T extends ratingsCreateArgs>(args: SelectSubset<T, ratingsCreateArgs<ExtArgs>>): Prisma__ratingsClient<$Result.GetResult<Prisma.$ratingsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Ratings.
     * @param {ratingsCreateManyArgs} args - Arguments to create many Ratings.
     * @example
     * // Create many Ratings
     * const ratings = await prisma.ratings.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ratingsCreateManyArgs>(args?: SelectSubset<T, ratingsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Ratings.
     * @param {ratingsDeleteArgs} args - Arguments to delete one Ratings.
     * @example
     * // Delete one Ratings
     * const Ratings = await prisma.ratings.delete({
     *   where: {
     *     // ... filter to delete one Ratings
     *   }
     * })
     * 
     */
    delete<T extends ratingsDeleteArgs>(args: SelectSubset<T, ratingsDeleteArgs<ExtArgs>>): Prisma__ratingsClient<$Result.GetResult<Prisma.$ratingsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Ratings.
     * @param {ratingsUpdateArgs} args - Arguments to update one Ratings.
     * @example
     * // Update one Ratings
     * const ratings = await prisma.ratings.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ratingsUpdateArgs>(args: SelectSubset<T, ratingsUpdateArgs<ExtArgs>>): Prisma__ratingsClient<$Result.GetResult<Prisma.$ratingsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Ratings.
     * @param {ratingsDeleteManyArgs} args - Arguments to filter Ratings to delete.
     * @example
     * // Delete a few Ratings
     * const { count } = await prisma.ratings.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ratingsDeleteManyArgs>(args?: SelectSubset<T, ratingsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Ratings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ratingsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Ratings
     * const ratings = await prisma.ratings.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ratingsUpdateManyArgs>(args: SelectSubset<T, ratingsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Ratings.
     * @param {ratingsUpsertArgs} args - Arguments to update or create a Ratings.
     * @example
     * // Update or create a Ratings
     * const ratings = await prisma.ratings.upsert({
     *   create: {
     *     // ... data to create a Ratings
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Ratings we want to update
     *   }
     * })
     */
    upsert<T extends ratingsUpsertArgs>(args: SelectSubset<T, ratingsUpsertArgs<ExtArgs>>): Prisma__ratingsClient<$Result.GetResult<Prisma.$ratingsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Ratings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ratingsCountArgs} args - Arguments to filter Ratings to count.
     * @example
     * // Count the number of Ratings
     * const count = await prisma.ratings.count({
     *   where: {
     *     // ... the filter for the Ratings we want to count
     *   }
     * })
    **/
    count<T extends ratingsCountArgs>(
      args?: Subset<T, ratingsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RatingsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Ratings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RatingsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RatingsAggregateArgs>(args: Subset<T, RatingsAggregateArgs>): Prisma.PrismaPromise<GetRatingsAggregateType<T>>

    /**
     * Group by Ratings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ratingsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ratingsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ratingsGroupByArgs['orderBy'] }
        : { orderBy?: ratingsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ratingsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRatingsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ratings model
   */
  readonly fields: ratingsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ratings.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ratingsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    users<T extends usersDefaultArgs<ExtArgs> = {}>(args?: Subset<T, usersDefaultArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    stories<T extends storiesDefaultArgs<ExtArgs> = {}>(args?: Subset<T, storiesDefaultArgs<ExtArgs>>): Prisma__storiesClient<$Result.GetResult<Prisma.$storiesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ratings model
   */
  interface ratingsFieldRefs {
    readonly id: FieldRef<"ratings", 'String'>
    readonly score: FieldRef<"ratings", 'Int'>
    readonly created_at: FieldRef<"ratings", 'DateTime'>
    readonly last_updated: FieldRef<"ratings", 'DateTime'>
    readonly user_id: FieldRef<"ratings", 'Int'>
    readonly story_id: FieldRef<"ratings", 'String'>
  }
    

  // Custom InputTypes
  /**
   * ratings findUnique
   */
  export type ratingsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ratings
     */
    select?: ratingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ratings
     */
    omit?: ratingsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ratingsInclude<ExtArgs> | null
    /**
     * Filter, which ratings to fetch.
     */
    where: ratingsWhereUniqueInput
  }

  /**
   * ratings findUniqueOrThrow
   */
  export type ratingsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ratings
     */
    select?: ratingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ratings
     */
    omit?: ratingsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ratingsInclude<ExtArgs> | null
    /**
     * Filter, which ratings to fetch.
     */
    where: ratingsWhereUniqueInput
  }

  /**
   * ratings findFirst
   */
  export type ratingsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ratings
     */
    select?: ratingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ratings
     */
    omit?: ratingsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ratingsInclude<ExtArgs> | null
    /**
     * Filter, which ratings to fetch.
     */
    where?: ratingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ratings to fetch.
     */
    orderBy?: ratingsOrderByWithRelationInput | ratingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ratings.
     */
    cursor?: ratingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ratings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ratings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ratings.
     */
    distinct?: RatingsScalarFieldEnum | RatingsScalarFieldEnum[]
  }

  /**
   * ratings findFirstOrThrow
   */
  export type ratingsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ratings
     */
    select?: ratingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ratings
     */
    omit?: ratingsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ratingsInclude<ExtArgs> | null
    /**
     * Filter, which ratings to fetch.
     */
    where?: ratingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ratings to fetch.
     */
    orderBy?: ratingsOrderByWithRelationInput | ratingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ratings.
     */
    cursor?: ratingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ratings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ratings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ratings.
     */
    distinct?: RatingsScalarFieldEnum | RatingsScalarFieldEnum[]
  }

  /**
   * ratings findMany
   */
  export type ratingsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ratings
     */
    select?: ratingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ratings
     */
    omit?: ratingsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ratingsInclude<ExtArgs> | null
    /**
     * Filter, which ratings to fetch.
     */
    where?: ratingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ratings to fetch.
     */
    orderBy?: ratingsOrderByWithRelationInput | ratingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ratings.
     */
    cursor?: ratingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ratings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ratings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ratings.
     */
    distinct?: RatingsScalarFieldEnum | RatingsScalarFieldEnum[]
  }

  /**
   * ratings create
   */
  export type ratingsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ratings
     */
    select?: ratingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ratings
     */
    omit?: ratingsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ratingsInclude<ExtArgs> | null
    /**
     * The data needed to create a ratings.
     */
    data: XOR<ratingsCreateInput, ratingsUncheckedCreateInput>
  }

  /**
   * ratings createMany
   */
  export type ratingsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ratings.
     */
    data: ratingsCreateManyInput | ratingsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ratings update
   */
  export type ratingsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ratings
     */
    select?: ratingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ratings
     */
    omit?: ratingsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ratingsInclude<ExtArgs> | null
    /**
     * The data needed to update a ratings.
     */
    data: XOR<ratingsUpdateInput, ratingsUncheckedUpdateInput>
    /**
     * Choose, which ratings to update.
     */
    where: ratingsWhereUniqueInput
  }

  /**
   * ratings updateMany
   */
  export type ratingsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ratings.
     */
    data: XOR<ratingsUpdateManyMutationInput, ratingsUncheckedUpdateManyInput>
    /**
     * Filter which ratings to update
     */
    where?: ratingsWhereInput
    /**
     * Limit how many ratings to update.
     */
    limit?: number
  }

  /**
   * ratings upsert
   */
  export type ratingsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ratings
     */
    select?: ratingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ratings
     */
    omit?: ratingsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ratingsInclude<ExtArgs> | null
    /**
     * The filter to search for the ratings to update in case it exists.
     */
    where: ratingsWhereUniqueInput
    /**
     * In case the ratings found by the `where` argument doesn't exist, create a new ratings with this data.
     */
    create: XOR<ratingsCreateInput, ratingsUncheckedCreateInput>
    /**
     * In case the ratings was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ratingsUpdateInput, ratingsUncheckedUpdateInput>
  }

  /**
   * ratings delete
   */
  export type ratingsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ratings
     */
    select?: ratingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ratings
     */
    omit?: ratingsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ratingsInclude<ExtArgs> | null
    /**
     * Filter which ratings to delete.
     */
    where: ratingsWhereUniqueInput
  }

  /**
   * ratings deleteMany
   */
  export type ratingsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ratings to delete
     */
    where?: ratingsWhereInput
    /**
     * Limit how many ratings to delete.
     */
    limit?: number
  }

  /**
   * ratings without action
   */
  export type ratingsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ratings
     */
    select?: ratingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ratings
     */
    omit?: ratingsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ratingsInclude<ExtArgs> | null
  }


  /**
   * Model comments
   */

  export type AggregateComments = {
    _count: CommentsCountAggregateOutputType | null
    _avg: CommentsAvgAggregateOutputType | null
    _sum: CommentsSumAggregateOutputType | null
    _min: CommentsMinAggregateOutputType | null
    _max: CommentsMaxAggregateOutputType | null
  }

  export type CommentsAvgAggregateOutputType = {
    user_id: number | null
  }

  export type CommentsSumAggregateOutputType = {
    user_id: number | null
  }

  export type CommentsMinAggregateOutputType = {
    id: string | null
    user_id: number | null
    story_id: string | null
    parent_id: string | null
    content: string | null
    created_at: Date | null
  }

  export type CommentsMaxAggregateOutputType = {
    id: string | null
    user_id: number | null
    story_id: string | null
    parent_id: string | null
    content: string | null
    created_at: Date | null
  }

  export type CommentsCountAggregateOutputType = {
    id: number
    user_id: number
    story_id: number
    parent_id: number
    content: number
    created_at: number
    _all: number
  }


  export type CommentsAvgAggregateInputType = {
    user_id?: true
  }

  export type CommentsSumAggregateInputType = {
    user_id?: true
  }

  export type CommentsMinAggregateInputType = {
    id?: true
    user_id?: true
    story_id?: true
    parent_id?: true
    content?: true
    created_at?: true
  }

  export type CommentsMaxAggregateInputType = {
    id?: true
    user_id?: true
    story_id?: true
    parent_id?: true
    content?: true
    created_at?: true
  }

  export type CommentsCountAggregateInputType = {
    id?: true
    user_id?: true
    story_id?: true
    parent_id?: true
    content?: true
    created_at?: true
    _all?: true
  }

  export type CommentsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which comments to aggregate.
     */
    where?: commentsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of comments to fetch.
     */
    orderBy?: commentsOrderByWithRelationInput | commentsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: commentsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` comments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` comments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned comments
    **/
    _count?: true | CommentsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CommentsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CommentsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CommentsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CommentsMaxAggregateInputType
  }

  export type GetCommentsAggregateType<T extends CommentsAggregateArgs> = {
        [P in keyof T & keyof AggregateComments]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateComments[P]>
      : GetScalarType<T[P], AggregateComments[P]>
  }




  export type commentsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: commentsWhereInput
    orderBy?: commentsOrderByWithAggregationInput | commentsOrderByWithAggregationInput[]
    by: CommentsScalarFieldEnum[] | CommentsScalarFieldEnum
    having?: commentsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CommentsCountAggregateInputType | true
    _avg?: CommentsAvgAggregateInputType
    _sum?: CommentsSumAggregateInputType
    _min?: CommentsMinAggregateInputType
    _max?: CommentsMaxAggregateInputType
  }

  export type CommentsGroupByOutputType = {
    id: string
    user_id: number
    story_id: string
    parent_id: string | null
    content: string
    created_at: Date
    _count: CommentsCountAggregateOutputType | null
    _avg: CommentsAvgAggregateOutputType | null
    _sum: CommentsSumAggregateOutputType | null
    _min: CommentsMinAggregateOutputType | null
    _max: CommentsMaxAggregateOutputType | null
  }

  type GetCommentsGroupByPayload<T extends commentsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CommentsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CommentsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CommentsGroupByOutputType[P]>
            : GetScalarType<T[P], CommentsGroupByOutputType[P]>
        }
      >
    >


  export type commentsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    story_id?: boolean
    parent_id?: boolean
    content?: boolean
    created_at?: boolean
    users?: boolean | usersDefaultArgs<ExtArgs>
    stories?: boolean | storiesDefaultArgs<ExtArgs>
    parent?: boolean | comments$parentArgs<ExtArgs>
    replies?: boolean | comments$repliesArgs<ExtArgs>
    notifications?: boolean | comments$notificationsArgs<ExtArgs>
    _count?: boolean | CommentsCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["comments"]>



  export type commentsSelectScalar = {
    id?: boolean
    user_id?: boolean
    story_id?: boolean
    parent_id?: boolean
    content?: boolean
    created_at?: boolean
  }

  export type commentsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "user_id" | "story_id" | "parent_id" | "content" | "created_at", ExtArgs["result"]["comments"]>
  export type commentsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | usersDefaultArgs<ExtArgs>
    stories?: boolean | storiesDefaultArgs<ExtArgs>
    parent?: boolean | comments$parentArgs<ExtArgs>
    replies?: boolean | comments$repliesArgs<ExtArgs>
    notifications?: boolean | comments$notificationsArgs<ExtArgs>
    _count?: boolean | CommentsCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $commentsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "comments"
    objects: {
      users: Prisma.$usersPayload<ExtArgs>
      stories: Prisma.$storiesPayload<ExtArgs>
      parent: Prisma.$commentsPayload<ExtArgs> | null
      replies: Prisma.$commentsPayload<ExtArgs>[]
      notifications: Prisma.$notificationsPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      user_id: number
      story_id: string
      parent_id: string | null
      content: string
      created_at: Date
    }, ExtArgs["result"]["comments"]>
    composites: {}
  }

  type commentsGetPayload<S extends boolean | null | undefined | commentsDefaultArgs> = $Result.GetResult<Prisma.$commentsPayload, S>

  type commentsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<commentsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CommentsCountAggregateInputType | true
    }

  export interface commentsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['comments'], meta: { name: 'comments' } }
    /**
     * Find zero or one Comments that matches the filter.
     * @param {commentsFindUniqueArgs} args - Arguments to find a Comments
     * @example
     * // Get one Comments
     * const comments = await prisma.comments.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends commentsFindUniqueArgs>(args: SelectSubset<T, commentsFindUniqueArgs<ExtArgs>>): Prisma__commentsClient<$Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Comments that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {commentsFindUniqueOrThrowArgs} args - Arguments to find a Comments
     * @example
     * // Get one Comments
     * const comments = await prisma.comments.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends commentsFindUniqueOrThrowArgs>(args: SelectSubset<T, commentsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__commentsClient<$Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Comments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {commentsFindFirstArgs} args - Arguments to find a Comments
     * @example
     * // Get one Comments
     * const comments = await prisma.comments.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends commentsFindFirstArgs>(args?: SelectSubset<T, commentsFindFirstArgs<ExtArgs>>): Prisma__commentsClient<$Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Comments that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {commentsFindFirstOrThrowArgs} args - Arguments to find a Comments
     * @example
     * // Get one Comments
     * const comments = await prisma.comments.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends commentsFindFirstOrThrowArgs>(args?: SelectSubset<T, commentsFindFirstOrThrowArgs<ExtArgs>>): Prisma__commentsClient<$Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Comments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {commentsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Comments
     * const comments = await prisma.comments.findMany()
     * 
     * // Get first 10 Comments
     * const comments = await prisma.comments.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const commentsWithIdOnly = await prisma.comments.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends commentsFindManyArgs>(args?: SelectSubset<T, commentsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Comments.
     * @param {commentsCreateArgs} args - Arguments to create a Comments.
     * @example
     * // Create one Comments
     * const Comments = await prisma.comments.create({
     *   data: {
     *     // ... data to create a Comments
     *   }
     * })
     * 
     */
    create<T extends commentsCreateArgs>(args: SelectSubset<T, commentsCreateArgs<ExtArgs>>): Prisma__commentsClient<$Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Comments.
     * @param {commentsCreateManyArgs} args - Arguments to create many Comments.
     * @example
     * // Create many Comments
     * const comments = await prisma.comments.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends commentsCreateManyArgs>(args?: SelectSubset<T, commentsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Comments.
     * @param {commentsDeleteArgs} args - Arguments to delete one Comments.
     * @example
     * // Delete one Comments
     * const Comments = await prisma.comments.delete({
     *   where: {
     *     // ... filter to delete one Comments
     *   }
     * })
     * 
     */
    delete<T extends commentsDeleteArgs>(args: SelectSubset<T, commentsDeleteArgs<ExtArgs>>): Prisma__commentsClient<$Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Comments.
     * @param {commentsUpdateArgs} args - Arguments to update one Comments.
     * @example
     * // Update one Comments
     * const comments = await prisma.comments.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends commentsUpdateArgs>(args: SelectSubset<T, commentsUpdateArgs<ExtArgs>>): Prisma__commentsClient<$Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Comments.
     * @param {commentsDeleteManyArgs} args - Arguments to filter Comments to delete.
     * @example
     * // Delete a few Comments
     * const { count } = await prisma.comments.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends commentsDeleteManyArgs>(args?: SelectSubset<T, commentsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Comments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {commentsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Comments
     * const comments = await prisma.comments.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends commentsUpdateManyArgs>(args: SelectSubset<T, commentsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Comments.
     * @param {commentsUpsertArgs} args - Arguments to update or create a Comments.
     * @example
     * // Update or create a Comments
     * const comments = await prisma.comments.upsert({
     *   create: {
     *     // ... data to create a Comments
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Comments we want to update
     *   }
     * })
     */
    upsert<T extends commentsUpsertArgs>(args: SelectSubset<T, commentsUpsertArgs<ExtArgs>>): Prisma__commentsClient<$Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Comments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {commentsCountArgs} args - Arguments to filter Comments to count.
     * @example
     * // Count the number of Comments
     * const count = await prisma.comments.count({
     *   where: {
     *     // ... the filter for the Comments we want to count
     *   }
     * })
    **/
    count<T extends commentsCountArgs>(
      args?: Subset<T, commentsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CommentsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Comments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommentsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CommentsAggregateArgs>(args: Subset<T, CommentsAggregateArgs>): Prisma.PrismaPromise<GetCommentsAggregateType<T>>

    /**
     * Group by Comments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {commentsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends commentsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: commentsGroupByArgs['orderBy'] }
        : { orderBy?: commentsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, commentsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCommentsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the comments model
   */
  readonly fields: commentsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for comments.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__commentsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    users<T extends usersDefaultArgs<ExtArgs> = {}>(args?: Subset<T, usersDefaultArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    stories<T extends storiesDefaultArgs<ExtArgs> = {}>(args?: Subset<T, storiesDefaultArgs<ExtArgs>>): Prisma__storiesClient<$Result.GetResult<Prisma.$storiesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    parent<T extends comments$parentArgs<ExtArgs> = {}>(args?: Subset<T, comments$parentArgs<ExtArgs>>): Prisma__commentsClient<$Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    replies<T extends comments$repliesArgs<ExtArgs> = {}>(args?: Subset<T, comments$repliesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    notifications<T extends comments$notificationsArgs<ExtArgs> = {}>(args?: Subset<T, comments$notificationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the comments model
   */
  interface commentsFieldRefs {
    readonly id: FieldRef<"comments", 'String'>
    readonly user_id: FieldRef<"comments", 'Int'>
    readonly story_id: FieldRef<"comments", 'String'>
    readonly parent_id: FieldRef<"comments", 'String'>
    readonly content: FieldRef<"comments", 'String'>
    readonly created_at: FieldRef<"comments", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * comments findUnique
   */
  export type commentsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the comments
     */
    select?: commentsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the comments
     */
    omit?: commentsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: commentsInclude<ExtArgs> | null
    /**
     * Filter, which comments to fetch.
     */
    where: commentsWhereUniqueInput
  }

  /**
   * comments findUniqueOrThrow
   */
  export type commentsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the comments
     */
    select?: commentsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the comments
     */
    omit?: commentsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: commentsInclude<ExtArgs> | null
    /**
     * Filter, which comments to fetch.
     */
    where: commentsWhereUniqueInput
  }

  /**
   * comments findFirst
   */
  export type commentsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the comments
     */
    select?: commentsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the comments
     */
    omit?: commentsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: commentsInclude<ExtArgs> | null
    /**
     * Filter, which comments to fetch.
     */
    where?: commentsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of comments to fetch.
     */
    orderBy?: commentsOrderByWithRelationInput | commentsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for comments.
     */
    cursor?: commentsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` comments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` comments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of comments.
     */
    distinct?: CommentsScalarFieldEnum | CommentsScalarFieldEnum[]
  }

  /**
   * comments findFirstOrThrow
   */
  export type commentsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the comments
     */
    select?: commentsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the comments
     */
    omit?: commentsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: commentsInclude<ExtArgs> | null
    /**
     * Filter, which comments to fetch.
     */
    where?: commentsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of comments to fetch.
     */
    orderBy?: commentsOrderByWithRelationInput | commentsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for comments.
     */
    cursor?: commentsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` comments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` comments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of comments.
     */
    distinct?: CommentsScalarFieldEnum | CommentsScalarFieldEnum[]
  }

  /**
   * comments findMany
   */
  export type commentsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the comments
     */
    select?: commentsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the comments
     */
    omit?: commentsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: commentsInclude<ExtArgs> | null
    /**
     * Filter, which comments to fetch.
     */
    where?: commentsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of comments to fetch.
     */
    orderBy?: commentsOrderByWithRelationInput | commentsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing comments.
     */
    cursor?: commentsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` comments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` comments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of comments.
     */
    distinct?: CommentsScalarFieldEnum | CommentsScalarFieldEnum[]
  }

  /**
   * comments create
   */
  export type commentsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the comments
     */
    select?: commentsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the comments
     */
    omit?: commentsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: commentsInclude<ExtArgs> | null
    /**
     * The data needed to create a comments.
     */
    data: XOR<commentsCreateInput, commentsUncheckedCreateInput>
  }

  /**
   * comments createMany
   */
  export type commentsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many comments.
     */
    data: commentsCreateManyInput | commentsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * comments update
   */
  export type commentsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the comments
     */
    select?: commentsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the comments
     */
    omit?: commentsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: commentsInclude<ExtArgs> | null
    /**
     * The data needed to update a comments.
     */
    data: XOR<commentsUpdateInput, commentsUncheckedUpdateInput>
    /**
     * Choose, which comments to update.
     */
    where: commentsWhereUniqueInput
  }

  /**
   * comments updateMany
   */
  export type commentsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update comments.
     */
    data: XOR<commentsUpdateManyMutationInput, commentsUncheckedUpdateManyInput>
    /**
     * Filter which comments to update
     */
    where?: commentsWhereInput
    /**
     * Limit how many comments to update.
     */
    limit?: number
  }

  /**
   * comments upsert
   */
  export type commentsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the comments
     */
    select?: commentsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the comments
     */
    omit?: commentsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: commentsInclude<ExtArgs> | null
    /**
     * The filter to search for the comments to update in case it exists.
     */
    where: commentsWhereUniqueInput
    /**
     * In case the comments found by the `where` argument doesn't exist, create a new comments with this data.
     */
    create: XOR<commentsCreateInput, commentsUncheckedCreateInput>
    /**
     * In case the comments was found with the provided `where` argument, update it with this data.
     */
    update: XOR<commentsUpdateInput, commentsUncheckedUpdateInput>
  }

  /**
   * comments delete
   */
  export type commentsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the comments
     */
    select?: commentsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the comments
     */
    omit?: commentsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: commentsInclude<ExtArgs> | null
    /**
     * Filter which comments to delete.
     */
    where: commentsWhereUniqueInput
  }

  /**
   * comments deleteMany
   */
  export type commentsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which comments to delete
     */
    where?: commentsWhereInput
    /**
     * Limit how many comments to delete.
     */
    limit?: number
  }

  /**
   * comments.parent
   */
  export type comments$parentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the comments
     */
    select?: commentsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the comments
     */
    omit?: commentsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: commentsInclude<ExtArgs> | null
    where?: commentsWhereInput
  }

  /**
   * comments.replies
   */
  export type comments$repliesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the comments
     */
    select?: commentsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the comments
     */
    omit?: commentsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: commentsInclude<ExtArgs> | null
    where?: commentsWhereInput
    orderBy?: commentsOrderByWithRelationInput | commentsOrderByWithRelationInput[]
    cursor?: commentsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CommentsScalarFieldEnum | CommentsScalarFieldEnum[]
  }

  /**
   * comments.notifications
   */
  export type comments$notificationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notifications
     */
    select?: notificationsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notifications
     */
    omit?: notificationsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: notificationsInclude<ExtArgs> | null
    where?: notificationsWhereInput
    orderBy?: notificationsOrderByWithRelationInput | notificationsOrderByWithRelationInput[]
    cursor?: notificationsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: NotificationsScalarFieldEnum | NotificationsScalarFieldEnum[]
  }

  /**
   * comments without action
   */
  export type commentsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the comments
     */
    select?: commentsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the comments
     */
    omit?: commentsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: commentsInclude<ExtArgs> | null
  }


  /**
   * Model notifications
   */

  export type AggregateNotifications = {
    _count: NotificationsCountAggregateOutputType | null
    _avg: NotificationsAvgAggregateOutputType | null
    _sum: NotificationsSumAggregateOutputType | null
    _min: NotificationsMinAggregateOutputType | null
    _max: NotificationsMaxAggregateOutputType | null
  }

  export type NotificationsAvgAggregateOutputType = {
    user_id: number | null
    source_user_id: number | null
  }

  export type NotificationsSumAggregateOutputType = {
    user_id: number | null
    source_user_id: number | null
  }

  export type NotificationsMinAggregateOutputType = {
    id: string | null
    user_id: number | null
    source_user_id: number | null
    type: $Enums.notifications_type | null
    title: string | null
    message: string | null
    is_read: boolean | null
    created_at: Date | null
    related_id: string | null
    story_id: string | null
    chapter_id: string | null
    comment_id: string | null
  }

  export type NotificationsMaxAggregateOutputType = {
    id: string | null
    user_id: number | null
    source_user_id: number | null
    type: $Enums.notifications_type | null
    title: string | null
    message: string | null
    is_read: boolean | null
    created_at: Date | null
    related_id: string | null
    story_id: string | null
    chapter_id: string | null
    comment_id: string | null
  }

  export type NotificationsCountAggregateOutputType = {
    id: number
    user_id: number
    source_user_id: number
    type: number
    title: number
    message: number
    is_read: number
    created_at: number
    related_id: number
    story_id: number
    chapter_id: number
    comment_id: number
    _all: number
  }


  export type NotificationsAvgAggregateInputType = {
    user_id?: true
    source_user_id?: true
  }

  export type NotificationsSumAggregateInputType = {
    user_id?: true
    source_user_id?: true
  }

  export type NotificationsMinAggregateInputType = {
    id?: true
    user_id?: true
    source_user_id?: true
    type?: true
    title?: true
    message?: true
    is_read?: true
    created_at?: true
    related_id?: true
    story_id?: true
    chapter_id?: true
    comment_id?: true
  }

  export type NotificationsMaxAggregateInputType = {
    id?: true
    user_id?: true
    source_user_id?: true
    type?: true
    title?: true
    message?: true
    is_read?: true
    created_at?: true
    related_id?: true
    story_id?: true
    chapter_id?: true
    comment_id?: true
  }

  export type NotificationsCountAggregateInputType = {
    id?: true
    user_id?: true
    source_user_id?: true
    type?: true
    title?: true
    message?: true
    is_read?: true
    created_at?: true
    related_id?: true
    story_id?: true
    chapter_id?: true
    comment_id?: true
    _all?: true
  }

  export type NotificationsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which notifications to aggregate.
     */
    where?: notificationsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of notifications to fetch.
     */
    orderBy?: notificationsOrderByWithRelationInput | notificationsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: notificationsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` notifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` notifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned notifications
    **/
    _count?: true | NotificationsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: NotificationsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: NotificationsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: NotificationsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: NotificationsMaxAggregateInputType
  }

  export type GetNotificationsAggregateType<T extends NotificationsAggregateArgs> = {
        [P in keyof T & keyof AggregateNotifications]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateNotifications[P]>
      : GetScalarType<T[P], AggregateNotifications[P]>
  }




  export type notificationsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: notificationsWhereInput
    orderBy?: notificationsOrderByWithAggregationInput | notificationsOrderByWithAggregationInput[]
    by: NotificationsScalarFieldEnum[] | NotificationsScalarFieldEnum
    having?: notificationsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: NotificationsCountAggregateInputType | true
    _avg?: NotificationsAvgAggregateInputType
    _sum?: NotificationsSumAggregateInputType
    _min?: NotificationsMinAggregateInputType
    _max?: NotificationsMaxAggregateInputType
  }

  export type NotificationsGroupByOutputType = {
    id: string
    user_id: number
    source_user_id: number | null
    type: $Enums.notifications_type
    title: string
    message: string
    is_read: boolean
    created_at: Date
    related_id: string | null
    story_id: string | null
    chapter_id: string | null
    comment_id: string | null
    _count: NotificationsCountAggregateOutputType | null
    _avg: NotificationsAvgAggregateOutputType | null
    _sum: NotificationsSumAggregateOutputType | null
    _min: NotificationsMinAggregateOutputType | null
    _max: NotificationsMaxAggregateOutputType | null
  }

  type GetNotificationsGroupByPayload<T extends notificationsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<NotificationsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof NotificationsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], NotificationsGroupByOutputType[P]>
            : GetScalarType<T[P], NotificationsGroupByOutputType[P]>
        }
      >
    >


  export type notificationsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    source_user_id?: boolean
    type?: boolean
    title?: boolean
    message?: boolean
    is_read?: boolean
    created_at?: boolean
    related_id?: boolean
    story_id?: boolean
    chapter_id?: boolean
    comment_id?: boolean
    users?: boolean | usersDefaultArgs<ExtArgs>
    source_user?: boolean | notifications$source_userArgs<ExtArgs>
    stories?: boolean | notifications$storiesArgs<ExtArgs>
    chapters?: boolean | notifications$chaptersArgs<ExtArgs>
    comments?: boolean | notifications$commentsArgs<ExtArgs>
  }, ExtArgs["result"]["notifications"]>



  export type notificationsSelectScalar = {
    id?: boolean
    user_id?: boolean
    source_user_id?: boolean
    type?: boolean
    title?: boolean
    message?: boolean
    is_read?: boolean
    created_at?: boolean
    related_id?: boolean
    story_id?: boolean
    chapter_id?: boolean
    comment_id?: boolean
  }

  export type notificationsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "user_id" | "source_user_id" | "type" | "title" | "message" | "is_read" | "created_at" | "related_id" | "story_id" | "chapter_id" | "comment_id", ExtArgs["result"]["notifications"]>
  export type notificationsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | usersDefaultArgs<ExtArgs>
    source_user?: boolean | notifications$source_userArgs<ExtArgs>
    stories?: boolean | notifications$storiesArgs<ExtArgs>
    chapters?: boolean | notifications$chaptersArgs<ExtArgs>
    comments?: boolean | notifications$commentsArgs<ExtArgs>
  }

  export type $notificationsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "notifications"
    objects: {
      users: Prisma.$usersPayload<ExtArgs>
      source_user: Prisma.$usersPayload<ExtArgs> | null
      stories: Prisma.$storiesPayload<ExtArgs> | null
      chapters: Prisma.$chaptersPayload<ExtArgs> | null
      comments: Prisma.$commentsPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      user_id: number
      source_user_id: number | null
      type: $Enums.notifications_type
      title: string
      message: string
      is_read: boolean
      created_at: Date
      related_id: string | null
      story_id: string | null
      chapter_id: string | null
      comment_id: string | null
    }, ExtArgs["result"]["notifications"]>
    composites: {}
  }

  type notificationsGetPayload<S extends boolean | null | undefined | notificationsDefaultArgs> = $Result.GetResult<Prisma.$notificationsPayload, S>

  type notificationsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<notificationsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: NotificationsCountAggregateInputType | true
    }

  export interface notificationsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['notifications'], meta: { name: 'notifications' } }
    /**
     * Find zero or one Notifications that matches the filter.
     * @param {notificationsFindUniqueArgs} args - Arguments to find a Notifications
     * @example
     * // Get one Notifications
     * const notifications = await prisma.notifications.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends notificationsFindUniqueArgs>(args: SelectSubset<T, notificationsFindUniqueArgs<ExtArgs>>): Prisma__notificationsClient<$Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Notifications that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {notificationsFindUniqueOrThrowArgs} args - Arguments to find a Notifications
     * @example
     * // Get one Notifications
     * const notifications = await prisma.notifications.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends notificationsFindUniqueOrThrowArgs>(args: SelectSubset<T, notificationsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__notificationsClient<$Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Notifications that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {notificationsFindFirstArgs} args - Arguments to find a Notifications
     * @example
     * // Get one Notifications
     * const notifications = await prisma.notifications.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends notificationsFindFirstArgs>(args?: SelectSubset<T, notificationsFindFirstArgs<ExtArgs>>): Prisma__notificationsClient<$Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Notifications that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {notificationsFindFirstOrThrowArgs} args - Arguments to find a Notifications
     * @example
     * // Get one Notifications
     * const notifications = await prisma.notifications.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends notificationsFindFirstOrThrowArgs>(args?: SelectSubset<T, notificationsFindFirstOrThrowArgs<ExtArgs>>): Prisma__notificationsClient<$Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Notifications that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {notificationsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Notifications
     * const notifications = await prisma.notifications.findMany()
     * 
     * // Get first 10 Notifications
     * const notifications = await prisma.notifications.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const notificationsWithIdOnly = await prisma.notifications.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends notificationsFindManyArgs>(args?: SelectSubset<T, notificationsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Notifications.
     * @param {notificationsCreateArgs} args - Arguments to create a Notifications.
     * @example
     * // Create one Notifications
     * const Notifications = await prisma.notifications.create({
     *   data: {
     *     // ... data to create a Notifications
     *   }
     * })
     * 
     */
    create<T extends notificationsCreateArgs>(args: SelectSubset<T, notificationsCreateArgs<ExtArgs>>): Prisma__notificationsClient<$Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Notifications.
     * @param {notificationsCreateManyArgs} args - Arguments to create many Notifications.
     * @example
     * // Create many Notifications
     * const notifications = await prisma.notifications.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends notificationsCreateManyArgs>(args?: SelectSubset<T, notificationsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Notifications.
     * @param {notificationsDeleteArgs} args - Arguments to delete one Notifications.
     * @example
     * // Delete one Notifications
     * const Notifications = await prisma.notifications.delete({
     *   where: {
     *     // ... filter to delete one Notifications
     *   }
     * })
     * 
     */
    delete<T extends notificationsDeleteArgs>(args: SelectSubset<T, notificationsDeleteArgs<ExtArgs>>): Prisma__notificationsClient<$Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Notifications.
     * @param {notificationsUpdateArgs} args - Arguments to update one Notifications.
     * @example
     * // Update one Notifications
     * const notifications = await prisma.notifications.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends notificationsUpdateArgs>(args: SelectSubset<T, notificationsUpdateArgs<ExtArgs>>): Prisma__notificationsClient<$Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Notifications.
     * @param {notificationsDeleteManyArgs} args - Arguments to filter Notifications to delete.
     * @example
     * // Delete a few Notifications
     * const { count } = await prisma.notifications.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends notificationsDeleteManyArgs>(args?: SelectSubset<T, notificationsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Notifications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {notificationsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Notifications
     * const notifications = await prisma.notifications.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends notificationsUpdateManyArgs>(args: SelectSubset<T, notificationsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Notifications.
     * @param {notificationsUpsertArgs} args - Arguments to update or create a Notifications.
     * @example
     * // Update or create a Notifications
     * const notifications = await prisma.notifications.upsert({
     *   create: {
     *     // ... data to create a Notifications
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Notifications we want to update
     *   }
     * })
     */
    upsert<T extends notificationsUpsertArgs>(args: SelectSubset<T, notificationsUpsertArgs<ExtArgs>>): Prisma__notificationsClient<$Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Notifications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {notificationsCountArgs} args - Arguments to filter Notifications to count.
     * @example
     * // Count the number of Notifications
     * const count = await prisma.notifications.count({
     *   where: {
     *     // ... the filter for the Notifications we want to count
     *   }
     * })
    **/
    count<T extends notificationsCountArgs>(
      args?: Subset<T, notificationsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], NotificationsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Notifications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends NotificationsAggregateArgs>(args: Subset<T, NotificationsAggregateArgs>): Prisma.PrismaPromise<GetNotificationsAggregateType<T>>

    /**
     * Group by Notifications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {notificationsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends notificationsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: notificationsGroupByArgs['orderBy'] }
        : { orderBy?: notificationsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, notificationsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNotificationsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the notifications model
   */
  readonly fields: notificationsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for notifications.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__notificationsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    users<T extends usersDefaultArgs<ExtArgs> = {}>(args?: Subset<T, usersDefaultArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    source_user<T extends notifications$source_userArgs<ExtArgs> = {}>(args?: Subset<T, notifications$source_userArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    stories<T extends notifications$storiesArgs<ExtArgs> = {}>(args?: Subset<T, notifications$storiesArgs<ExtArgs>>): Prisma__storiesClient<$Result.GetResult<Prisma.$storiesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    chapters<T extends notifications$chaptersArgs<ExtArgs> = {}>(args?: Subset<T, notifications$chaptersArgs<ExtArgs>>): Prisma__chaptersClient<$Result.GetResult<Prisma.$chaptersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    comments<T extends notifications$commentsArgs<ExtArgs> = {}>(args?: Subset<T, notifications$commentsArgs<ExtArgs>>): Prisma__commentsClient<$Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the notifications model
   */
  interface notificationsFieldRefs {
    readonly id: FieldRef<"notifications", 'String'>
    readonly user_id: FieldRef<"notifications", 'Int'>
    readonly source_user_id: FieldRef<"notifications", 'Int'>
    readonly type: FieldRef<"notifications", 'notifications_type'>
    readonly title: FieldRef<"notifications", 'String'>
    readonly message: FieldRef<"notifications", 'String'>
    readonly is_read: FieldRef<"notifications", 'Boolean'>
    readonly created_at: FieldRef<"notifications", 'DateTime'>
    readonly related_id: FieldRef<"notifications", 'String'>
    readonly story_id: FieldRef<"notifications", 'String'>
    readonly chapter_id: FieldRef<"notifications", 'String'>
    readonly comment_id: FieldRef<"notifications", 'String'>
  }
    

  // Custom InputTypes
  /**
   * notifications findUnique
   */
  export type notificationsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notifications
     */
    select?: notificationsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notifications
     */
    omit?: notificationsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: notificationsInclude<ExtArgs> | null
    /**
     * Filter, which notifications to fetch.
     */
    where: notificationsWhereUniqueInput
  }

  /**
   * notifications findUniqueOrThrow
   */
  export type notificationsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notifications
     */
    select?: notificationsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notifications
     */
    omit?: notificationsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: notificationsInclude<ExtArgs> | null
    /**
     * Filter, which notifications to fetch.
     */
    where: notificationsWhereUniqueInput
  }

  /**
   * notifications findFirst
   */
  export type notificationsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notifications
     */
    select?: notificationsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notifications
     */
    omit?: notificationsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: notificationsInclude<ExtArgs> | null
    /**
     * Filter, which notifications to fetch.
     */
    where?: notificationsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of notifications to fetch.
     */
    orderBy?: notificationsOrderByWithRelationInput | notificationsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for notifications.
     */
    cursor?: notificationsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` notifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` notifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of notifications.
     */
    distinct?: NotificationsScalarFieldEnum | NotificationsScalarFieldEnum[]
  }

  /**
   * notifications findFirstOrThrow
   */
  export type notificationsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notifications
     */
    select?: notificationsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notifications
     */
    omit?: notificationsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: notificationsInclude<ExtArgs> | null
    /**
     * Filter, which notifications to fetch.
     */
    where?: notificationsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of notifications to fetch.
     */
    orderBy?: notificationsOrderByWithRelationInput | notificationsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for notifications.
     */
    cursor?: notificationsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` notifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` notifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of notifications.
     */
    distinct?: NotificationsScalarFieldEnum | NotificationsScalarFieldEnum[]
  }

  /**
   * notifications findMany
   */
  export type notificationsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notifications
     */
    select?: notificationsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notifications
     */
    omit?: notificationsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: notificationsInclude<ExtArgs> | null
    /**
     * Filter, which notifications to fetch.
     */
    where?: notificationsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of notifications to fetch.
     */
    orderBy?: notificationsOrderByWithRelationInput | notificationsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing notifications.
     */
    cursor?: notificationsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` notifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` notifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of notifications.
     */
    distinct?: NotificationsScalarFieldEnum | NotificationsScalarFieldEnum[]
  }

  /**
   * notifications create
   */
  export type notificationsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notifications
     */
    select?: notificationsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notifications
     */
    omit?: notificationsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: notificationsInclude<ExtArgs> | null
    /**
     * The data needed to create a notifications.
     */
    data: XOR<notificationsCreateInput, notificationsUncheckedCreateInput>
  }

  /**
   * notifications createMany
   */
  export type notificationsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many notifications.
     */
    data: notificationsCreateManyInput | notificationsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * notifications update
   */
  export type notificationsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notifications
     */
    select?: notificationsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notifications
     */
    omit?: notificationsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: notificationsInclude<ExtArgs> | null
    /**
     * The data needed to update a notifications.
     */
    data: XOR<notificationsUpdateInput, notificationsUncheckedUpdateInput>
    /**
     * Choose, which notifications to update.
     */
    where: notificationsWhereUniqueInput
  }

  /**
   * notifications updateMany
   */
  export type notificationsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update notifications.
     */
    data: XOR<notificationsUpdateManyMutationInput, notificationsUncheckedUpdateManyInput>
    /**
     * Filter which notifications to update
     */
    where?: notificationsWhereInput
    /**
     * Limit how many notifications to update.
     */
    limit?: number
  }

  /**
   * notifications upsert
   */
  export type notificationsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notifications
     */
    select?: notificationsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notifications
     */
    omit?: notificationsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: notificationsInclude<ExtArgs> | null
    /**
     * The filter to search for the notifications to update in case it exists.
     */
    where: notificationsWhereUniqueInput
    /**
     * In case the notifications found by the `where` argument doesn't exist, create a new notifications with this data.
     */
    create: XOR<notificationsCreateInput, notificationsUncheckedCreateInput>
    /**
     * In case the notifications was found with the provided `where` argument, update it with this data.
     */
    update: XOR<notificationsUpdateInput, notificationsUncheckedUpdateInput>
  }

  /**
   * notifications delete
   */
  export type notificationsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notifications
     */
    select?: notificationsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notifications
     */
    omit?: notificationsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: notificationsInclude<ExtArgs> | null
    /**
     * Filter which notifications to delete.
     */
    where: notificationsWhereUniqueInput
  }

  /**
   * notifications deleteMany
   */
  export type notificationsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which notifications to delete
     */
    where?: notificationsWhereInput
    /**
     * Limit how many notifications to delete.
     */
    limit?: number
  }

  /**
   * notifications.source_user
   */
  export type notifications$source_userArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    where?: usersWhereInput
  }

  /**
   * notifications.stories
   */
  export type notifications$storiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the stories
     */
    select?: storiesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the stories
     */
    omit?: storiesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: storiesInclude<ExtArgs> | null
    where?: storiesWhereInput
  }

  /**
   * notifications.chapters
   */
  export type notifications$chaptersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chapters
     */
    select?: chaptersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chapters
     */
    omit?: chaptersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chaptersInclude<ExtArgs> | null
    where?: chaptersWhereInput
  }

  /**
   * notifications.comments
   */
  export type notifications$commentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the comments
     */
    select?: commentsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the comments
     */
    omit?: commentsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: commentsInclude<ExtArgs> | null
    where?: commentsWhereInput
  }

  /**
   * notifications without action
   */
  export type notificationsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notifications
     */
    select?: notificationsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notifications
     */
    omit?: notificationsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: notificationsInclude<ExtArgs> | null
  }


  /**
   * Model user_roles
   */

  export type AggregateUser_roles = {
    _count: User_rolesCountAggregateOutputType | null
    _min: User_rolesMinAggregateOutputType | null
    _max: User_rolesMaxAggregateOutputType | null
  }

  export type User_rolesMinAggregateOutputType = {
    id: string | null
    name: $Enums.user_roles_name | null
  }

  export type User_rolesMaxAggregateOutputType = {
    id: string | null
    name: $Enums.user_roles_name | null
  }

  export type User_rolesCountAggregateOutputType = {
    id: number
    name: number
    _all: number
  }


  export type User_rolesMinAggregateInputType = {
    id?: true
    name?: true
  }

  export type User_rolesMaxAggregateInputType = {
    id?: true
    name?: true
  }

  export type User_rolesCountAggregateInputType = {
    id?: true
    name?: true
    _all?: true
  }

  export type User_rolesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which user_roles to aggregate.
     */
    where?: user_rolesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of user_roles to fetch.
     */
    orderBy?: user_rolesOrderByWithRelationInput | user_rolesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: user_rolesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` user_roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` user_roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned user_roles
    **/
    _count?: true | User_rolesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: User_rolesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: User_rolesMaxAggregateInputType
  }

  export type GetUser_rolesAggregateType<T extends User_rolesAggregateArgs> = {
        [P in keyof T & keyof AggregateUser_roles]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser_roles[P]>
      : GetScalarType<T[P], AggregateUser_roles[P]>
  }




  export type user_rolesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: user_rolesWhereInput
    orderBy?: user_rolesOrderByWithAggregationInput | user_rolesOrderByWithAggregationInput[]
    by: User_rolesScalarFieldEnum[] | User_rolesScalarFieldEnum
    having?: user_rolesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: User_rolesCountAggregateInputType | true
    _min?: User_rolesMinAggregateInputType
    _max?: User_rolesMaxAggregateInputType
  }

  export type User_rolesGroupByOutputType = {
    id: string
    name: $Enums.user_roles_name
    _count: User_rolesCountAggregateOutputType | null
    _min: User_rolesMinAggregateOutputType | null
    _max: User_rolesMaxAggregateOutputType | null
  }

  type GetUser_rolesGroupByPayload<T extends user_rolesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<User_rolesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof User_rolesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], User_rolesGroupByOutputType[P]>
            : GetScalarType<T[P], User_rolesGroupByOutputType[P]>
        }
      >
    >


  export type user_rolesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    users?: boolean | user_roles$usersArgs<ExtArgs>
    _count?: boolean | User_rolesCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user_roles"]>



  export type user_rolesSelectScalar = {
    id?: boolean
    name?: boolean
  }

  export type user_rolesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name", ExtArgs["result"]["user_roles"]>
  export type user_rolesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | user_roles$usersArgs<ExtArgs>
    _count?: boolean | User_rolesCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $user_rolesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "user_roles"
    objects: {
      users: Prisma.$usersPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: $Enums.user_roles_name
    }, ExtArgs["result"]["user_roles"]>
    composites: {}
  }

  type user_rolesGetPayload<S extends boolean | null | undefined | user_rolesDefaultArgs> = $Result.GetResult<Prisma.$user_rolesPayload, S>

  type user_rolesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<user_rolesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: User_rolesCountAggregateInputType | true
    }

  export interface user_rolesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['user_roles'], meta: { name: 'user_roles' } }
    /**
     * Find zero or one User_roles that matches the filter.
     * @param {user_rolesFindUniqueArgs} args - Arguments to find a User_roles
     * @example
     * // Get one User_roles
     * const user_roles = await prisma.user_roles.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends user_rolesFindUniqueArgs>(args: SelectSubset<T, user_rolesFindUniqueArgs<ExtArgs>>): Prisma__user_rolesClient<$Result.GetResult<Prisma.$user_rolesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User_roles that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {user_rolesFindUniqueOrThrowArgs} args - Arguments to find a User_roles
     * @example
     * // Get one User_roles
     * const user_roles = await prisma.user_roles.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends user_rolesFindUniqueOrThrowArgs>(args: SelectSubset<T, user_rolesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__user_rolesClient<$Result.GetResult<Prisma.$user_rolesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User_roles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {user_rolesFindFirstArgs} args - Arguments to find a User_roles
     * @example
     * // Get one User_roles
     * const user_roles = await prisma.user_roles.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends user_rolesFindFirstArgs>(args?: SelectSubset<T, user_rolesFindFirstArgs<ExtArgs>>): Prisma__user_rolesClient<$Result.GetResult<Prisma.$user_rolesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User_roles that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {user_rolesFindFirstOrThrowArgs} args - Arguments to find a User_roles
     * @example
     * // Get one User_roles
     * const user_roles = await prisma.user_roles.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends user_rolesFindFirstOrThrowArgs>(args?: SelectSubset<T, user_rolesFindFirstOrThrowArgs<ExtArgs>>): Prisma__user_rolesClient<$Result.GetResult<Prisma.$user_rolesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more User_roles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {user_rolesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all User_roles
     * const user_roles = await prisma.user_roles.findMany()
     * 
     * // Get first 10 User_roles
     * const user_roles = await prisma.user_roles.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const user_rolesWithIdOnly = await prisma.user_roles.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends user_rolesFindManyArgs>(args?: SelectSubset<T, user_rolesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$user_rolesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User_roles.
     * @param {user_rolesCreateArgs} args - Arguments to create a User_roles.
     * @example
     * // Create one User_roles
     * const User_roles = await prisma.user_roles.create({
     *   data: {
     *     // ... data to create a User_roles
     *   }
     * })
     * 
     */
    create<T extends user_rolesCreateArgs>(args: SelectSubset<T, user_rolesCreateArgs<ExtArgs>>): Prisma__user_rolesClient<$Result.GetResult<Prisma.$user_rolesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many User_roles.
     * @param {user_rolesCreateManyArgs} args - Arguments to create many User_roles.
     * @example
     * // Create many User_roles
     * const user_roles = await prisma.user_roles.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends user_rolesCreateManyArgs>(args?: SelectSubset<T, user_rolesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a User_roles.
     * @param {user_rolesDeleteArgs} args - Arguments to delete one User_roles.
     * @example
     * // Delete one User_roles
     * const User_roles = await prisma.user_roles.delete({
     *   where: {
     *     // ... filter to delete one User_roles
     *   }
     * })
     * 
     */
    delete<T extends user_rolesDeleteArgs>(args: SelectSubset<T, user_rolesDeleteArgs<ExtArgs>>): Prisma__user_rolesClient<$Result.GetResult<Prisma.$user_rolesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User_roles.
     * @param {user_rolesUpdateArgs} args - Arguments to update one User_roles.
     * @example
     * // Update one User_roles
     * const user_roles = await prisma.user_roles.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends user_rolesUpdateArgs>(args: SelectSubset<T, user_rolesUpdateArgs<ExtArgs>>): Prisma__user_rolesClient<$Result.GetResult<Prisma.$user_rolesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more User_roles.
     * @param {user_rolesDeleteManyArgs} args - Arguments to filter User_roles to delete.
     * @example
     * // Delete a few User_roles
     * const { count } = await prisma.user_roles.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends user_rolesDeleteManyArgs>(args?: SelectSubset<T, user_rolesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more User_roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {user_rolesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many User_roles
     * const user_roles = await prisma.user_roles.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends user_rolesUpdateManyArgs>(args: SelectSubset<T, user_rolesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one User_roles.
     * @param {user_rolesUpsertArgs} args - Arguments to update or create a User_roles.
     * @example
     * // Update or create a User_roles
     * const user_roles = await prisma.user_roles.upsert({
     *   create: {
     *     // ... data to create a User_roles
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User_roles we want to update
     *   }
     * })
     */
    upsert<T extends user_rolesUpsertArgs>(args: SelectSubset<T, user_rolesUpsertArgs<ExtArgs>>): Prisma__user_rolesClient<$Result.GetResult<Prisma.$user_rolesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of User_roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {user_rolesCountArgs} args - Arguments to filter User_roles to count.
     * @example
     * // Count the number of User_roles
     * const count = await prisma.user_roles.count({
     *   where: {
     *     // ... the filter for the User_roles we want to count
     *   }
     * })
    **/
    count<T extends user_rolesCountArgs>(
      args?: Subset<T, user_rolesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], User_rolesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User_roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {User_rolesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends User_rolesAggregateArgs>(args: Subset<T, User_rolesAggregateArgs>): Prisma.PrismaPromise<GetUser_rolesAggregateType<T>>

    /**
     * Group by User_roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {user_rolesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends user_rolesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: user_rolesGroupByArgs['orderBy'] }
        : { orderBy?: user_rolesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, user_rolesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUser_rolesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the user_roles model
   */
  readonly fields: user_rolesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for user_roles.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__user_rolesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    users<T extends user_roles$usersArgs<ExtArgs> = {}>(args?: Subset<T, user_roles$usersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the user_roles model
   */
  interface user_rolesFieldRefs {
    readonly id: FieldRef<"user_roles", 'String'>
    readonly name: FieldRef<"user_roles", 'user_roles_name'>
  }
    

  // Custom InputTypes
  /**
   * user_roles findUnique
   */
  export type user_rolesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_roles
     */
    select?: user_rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_roles
     */
    omit?: user_rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_rolesInclude<ExtArgs> | null
    /**
     * Filter, which user_roles to fetch.
     */
    where: user_rolesWhereUniqueInput
  }

  /**
   * user_roles findUniqueOrThrow
   */
  export type user_rolesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_roles
     */
    select?: user_rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_roles
     */
    omit?: user_rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_rolesInclude<ExtArgs> | null
    /**
     * Filter, which user_roles to fetch.
     */
    where: user_rolesWhereUniqueInput
  }

  /**
   * user_roles findFirst
   */
  export type user_rolesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_roles
     */
    select?: user_rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_roles
     */
    omit?: user_rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_rolesInclude<ExtArgs> | null
    /**
     * Filter, which user_roles to fetch.
     */
    where?: user_rolesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of user_roles to fetch.
     */
    orderBy?: user_rolesOrderByWithRelationInput | user_rolesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for user_roles.
     */
    cursor?: user_rolesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` user_roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` user_roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of user_roles.
     */
    distinct?: User_rolesScalarFieldEnum | User_rolesScalarFieldEnum[]
  }

  /**
   * user_roles findFirstOrThrow
   */
  export type user_rolesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_roles
     */
    select?: user_rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_roles
     */
    omit?: user_rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_rolesInclude<ExtArgs> | null
    /**
     * Filter, which user_roles to fetch.
     */
    where?: user_rolesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of user_roles to fetch.
     */
    orderBy?: user_rolesOrderByWithRelationInput | user_rolesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for user_roles.
     */
    cursor?: user_rolesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` user_roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` user_roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of user_roles.
     */
    distinct?: User_rolesScalarFieldEnum | User_rolesScalarFieldEnum[]
  }

  /**
   * user_roles findMany
   */
  export type user_rolesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_roles
     */
    select?: user_rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_roles
     */
    omit?: user_rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_rolesInclude<ExtArgs> | null
    /**
     * Filter, which user_roles to fetch.
     */
    where?: user_rolesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of user_roles to fetch.
     */
    orderBy?: user_rolesOrderByWithRelationInput | user_rolesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing user_roles.
     */
    cursor?: user_rolesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` user_roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` user_roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of user_roles.
     */
    distinct?: User_rolesScalarFieldEnum | User_rolesScalarFieldEnum[]
  }

  /**
   * user_roles create
   */
  export type user_rolesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_roles
     */
    select?: user_rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_roles
     */
    omit?: user_rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_rolesInclude<ExtArgs> | null
    /**
     * The data needed to create a user_roles.
     */
    data: XOR<user_rolesCreateInput, user_rolesUncheckedCreateInput>
  }

  /**
   * user_roles createMany
   */
  export type user_rolesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many user_roles.
     */
    data: user_rolesCreateManyInput | user_rolesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * user_roles update
   */
  export type user_rolesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_roles
     */
    select?: user_rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_roles
     */
    omit?: user_rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_rolesInclude<ExtArgs> | null
    /**
     * The data needed to update a user_roles.
     */
    data: XOR<user_rolesUpdateInput, user_rolesUncheckedUpdateInput>
    /**
     * Choose, which user_roles to update.
     */
    where: user_rolesWhereUniqueInput
  }

  /**
   * user_roles updateMany
   */
  export type user_rolesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update user_roles.
     */
    data: XOR<user_rolesUpdateManyMutationInput, user_rolesUncheckedUpdateManyInput>
    /**
     * Filter which user_roles to update
     */
    where?: user_rolesWhereInput
    /**
     * Limit how many user_roles to update.
     */
    limit?: number
  }

  /**
   * user_roles upsert
   */
  export type user_rolesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_roles
     */
    select?: user_rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_roles
     */
    omit?: user_rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_rolesInclude<ExtArgs> | null
    /**
     * The filter to search for the user_roles to update in case it exists.
     */
    where: user_rolesWhereUniqueInput
    /**
     * In case the user_roles found by the `where` argument doesn't exist, create a new user_roles with this data.
     */
    create: XOR<user_rolesCreateInput, user_rolesUncheckedCreateInput>
    /**
     * In case the user_roles was found with the provided `where` argument, update it with this data.
     */
    update: XOR<user_rolesUpdateInput, user_rolesUncheckedUpdateInput>
  }

  /**
   * user_roles delete
   */
  export type user_rolesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_roles
     */
    select?: user_rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_roles
     */
    omit?: user_rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_rolesInclude<ExtArgs> | null
    /**
     * Filter which user_roles to delete.
     */
    where: user_rolesWhereUniqueInput
  }

  /**
   * user_roles deleteMany
   */
  export type user_rolesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which user_roles to delete
     */
    where?: user_rolesWhereInput
    /**
     * Limit how many user_roles to delete.
     */
    limit?: number
  }

  /**
   * user_roles.users
   */
  export type user_roles$usersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    where?: usersWhereInput
    orderBy?: usersOrderByWithRelationInput | usersOrderByWithRelationInput[]
    cursor?: usersWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UsersScalarFieldEnum | UsersScalarFieldEnum[]
  }

  /**
   * user_roles without action
   */
  export type user_rolesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_roles
     */
    select?: user_rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_roles
     */
    omit?: user_rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_rolesInclude<ExtArgs> | null
  }


  /**
   * Model user_status
   */

  export type AggregateUser_status = {
    _count: User_statusCountAggregateOutputType | null
    _min: User_statusMinAggregateOutputType | null
    _max: User_statusMaxAggregateOutputType | null
  }

  export type User_statusMinAggregateOutputType = {
    id: string | null
    name: $Enums.user_status_name | null
  }

  export type User_statusMaxAggregateOutputType = {
    id: string | null
    name: $Enums.user_status_name | null
  }

  export type User_statusCountAggregateOutputType = {
    id: number
    name: number
    _all: number
  }


  export type User_statusMinAggregateInputType = {
    id?: true
    name?: true
  }

  export type User_statusMaxAggregateInputType = {
    id?: true
    name?: true
  }

  export type User_statusCountAggregateInputType = {
    id?: true
    name?: true
    _all?: true
  }

  export type User_statusAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which user_status to aggregate.
     */
    where?: user_statusWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of user_statuses to fetch.
     */
    orderBy?: user_statusOrderByWithRelationInput | user_statusOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: user_statusWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` user_statuses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` user_statuses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned user_statuses
    **/
    _count?: true | User_statusCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: User_statusMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: User_statusMaxAggregateInputType
  }

  export type GetUser_statusAggregateType<T extends User_statusAggregateArgs> = {
        [P in keyof T & keyof AggregateUser_status]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser_status[P]>
      : GetScalarType<T[P], AggregateUser_status[P]>
  }




  export type user_statusGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: user_statusWhereInput
    orderBy?: user_statusOrderByWithAggregationInput | user_statusOrderByWithAggregationInput[]
    by: User_statusScalarFieldEnum[] | User_statusScalarFieldEnum
    having?: user_statusScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: User_statusCountAggregateInputType | true
    _min?: User_statusMinAggregateInputType
    _max?: User_statusMaxAggregateInputType
  }

  export type User_statusGroupByOutputType = {
    id: string
    name: $Enums.user_status_name
    _count: User_statusCountAggregateOutputType | null
    _min: User_statusMinAggregateOutputType | null
    _max: User_statusMaxAggregateOutputType | null
  }

  type GetUser_statusGroupByPayload<T extends user_statusGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<User_statusGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof User_statusGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], User_statusGroupByOutputType[P]>
            : GetScalarType<T[P], User_statusGroupByOutputType[P]>
        }
      >
    >


  export type user_statusSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    users?: boolean | user_status$usersArgs<ExtArgs>
    _count?: boolean | User_statusCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user_status"]>



  export type user_statusSelectScalar = {
    id?: boolean
    name?: boolean
  }

  export type user_statusOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name", ExtArgs["result"]["user_status"]>
  export type user_statusInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | user_status$usersArgs<ExtArgs>
    _count?: boolean | User_statusCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $user_statusPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "user_status"
    objects: {
      users: Prisma.$usersPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: $Enums.user_status_name
    }, ExtArgs["result"]["user_status"]>
    composites: {}
  }

  type user_statusGetPayload<S extends boolean | null | undefined | user_statusDefaultArgs> = $Result.GetResult<Prisma.$user_statusPayload, S>

  type user_statusCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<user_statusFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: User_statusCountAggregateInputType | true
    }

  export interface user_statusDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['user_status'], meta: { name: 'user_status' } }
    /**
     * Find zero or one User_status that matches the filter.
     * @param {user_statusFindUniqueArgs} args - Arguments to find a User_status
     * @example
     * // Get one User_status
     * const user_status = await prisma.user_status.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends user_statusFindUniqueArgs>(args: SelectSubset<T, user_statusFindUniqueArgs<ExtArgs>>): Prisma__user_statusClient<$Result.GetResult<Prisma.$user_statusPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User_status that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {user_statusFindUniqueOrThrowArgs} args - Arguments to find a User_status
     * @example
     * // Get one User_status
     * const user_status = await prisma.user_status.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends user_statusFindUniqueOrThrowArgs>(args: SelectSubset<T, user_statusFindUniqueOrThrowArgs<ExtArgs>>): Prisma__user_statusClient<$Result.GetResult<Prisma.$user_statusPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User_status that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {user_statusFindFirstArgs} args - Arguments to find a User_status
     * @example
     * // Get one User_status
     * const user_status = await prisma.user_status.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends user_statusFindFirstArgs>(args?: SelectSubset<T, user_statusFindFirstArgs<ExtArgs>>): Prisma__user_statusClient<$Result.GetResult<Prisma.$user_statusPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User_status that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {user_statusFindFirstOrThrowArgs} args - Arguments to find a User_status
     * @example
     * // Get one User_status
     * const user_status = await prisma.user_status.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends user_statusFindFirstOrThrowArgs>(args?: SelectSubset<T, user_statusFindFirstOrThrowArgs<ExtArgs>>): Prisma__user_statusClient<$Result.GetResult<Prisma.$user_statusPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more User_statuses that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {user_statusFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all User_statuses
     * const user_statuses = await prisma.user_status.findMany()
     * 
     * // Get first 10 User_statuses
     * const user_statuses = await prisma.user_status.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const user_statusWithIdOnly = await prisma.user_status.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends user_statusFindManyArgs>(args?: SelectSubset<T, user_statusFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$user_statusPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User_status.
     * @param {user_statusCreateArgs} args - Arguments to create a User_status.
     * @example
     * // Create one User_status
     * const User_status = await prisma.user_status.create({
     *   data: {
     *     // ... data to create a User_status
     *   }
     * })
     * 
     */
    create<T extends user_statusCreateArgs>(args: SelectSubset<T, user_statusCreateArgs<ExtArgs>>): Prisma__user_statusClient<$Result.GetResult<Prisma.$user_statusPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many User_statuses.
     * @param {user_statusCreateManyArgs} args - Arguments to create many User_statuses.
     * @example
     * // Create many User_statuses
     * const user_status = await prisma.user_status.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends user_statusCreateManyArgs>(args?: SelectSubset<T, user_statusCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a User_status.
     * @param {user_statusDeleteArgs} args - Arguments to delete one User_status.
     * @example
     * // Delete one User_status
     * const User_status = await prisma.user_status.delete({
     *   where: {
     *     // ... filter to delete one User_status
     *   }
     * })
     * 
     */
    delete<T extends user_statusDeleteArgs>(args: SelectSubset<T, user_statusDeleteArgs<ExtArgs>>): Prisma__user_statusClient<$Result.GetResult<Prisma.$user_statusPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User_status.
     * @param {user_statusUpdateArgs} args - Arguments to update one User_status.
     * @example
     * // Update one User_status
     * const user_status = await prisma.user_status.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends user_statusUpdateArgs>(args: SelectSubset<T, user_statusUpdateArgs<ExtArgs>>): Prisma__user_statusClient<$Result.GetResult<Prisma.$user_statusPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more User_statuses.
     * @param {user_statusDeleteManyArgs} args - Arguments to filter User_statuses to delete.
     * @example
     * // Delete a few User_statuses
     * const { count } = await prisma.user_status.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends user_statusDeleteManyArgs>(args?: SelectSubset<T, user_statusDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more User_statuses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {user_statusUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many User_statuses
     * const user_status = await prisma.user_status.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends user_statusUpdateManyArgs>(args: SelectSubset<T, user_statusUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one User_status.
     * @param {user_statusUpsertArgs} args - Arguments to update or create a User_status.
     * @example
     * // Update or create a User_status
     * const user_status = await prisma.user_status.upsert({
     *   create: {
     *     // ... data to create a User_status
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User_status we want to update
     *   }
     * })
     */
    upsert<T extends user_statusUpsertArgs>(args: SelectSubset<T, user_statusUpsertArgs<ExtArgs>>): Prisma__user_statusClient<$Result.GetResult<Prisma.$user_statusPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of User_statuses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {user_statusCountArgs} args - Arguments to filter User_statuses to count.
     * @example
     * // Count the number of User_statuses
     * const count = await prisma.user_status.count({
     *   where: {
     *     // ... the filter for the User_statuses we want to count
     *   }
     * })
    **/
    count<T extends user_statusCountArgs>(
      args?: Subset<T, user_statusCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], User_statusCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User_status.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {User_statusAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends User_statusAggregateArgs>(args: Subset<T, User_statusAggregateArgs>): Prisma.PrismaPromise<GetUser_statusAggregateType<T>>

    /**
     * Group by User_status.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {user_statusGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends user_statusGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: user_statusGroupByArgs['orderBy'] }
        : { orderBy?: user_statusGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, user_statusGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUser_statusGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the user_status model
   */
  readonly fields: user_statusFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for user_status.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__user_statusClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    users<T extends user_status$usersArgs<ExtArgs> = {}>(args?: Subset<T, user_status$usersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the user_status model
   */
  interface user_statusFieldRefs {
    readonly id: FieldRef<"user_status", 'String'>
    readonly name: FieldRef<"user_status", 'user_status_name'>
  }
    

  // Custom InputTypes
  /**
   * user_status findUnique
   */
  export type user_statusFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_status
     */
    select?: user_statusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_status
     */
    omit?: user_statusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_statusInclude<ExtArgs> | null
    /**
     * Filter, which user_status to fetch.
     */
    where: user_statusWhereUniqueInput
  }

  /**
   * user_status findUniqueOrThrow
   */
  export type user_statusFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_status
     */
    select?: user_statusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_status
     */
    omit?: user_statusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_statusInclude<ExtArgs> | null
    /**
     * Filter, which user_status to fetch.
     */
    where: user_statusWhereUniqueInput
  }

  /**
   * user_status findFirst
   */
  export type user_statusFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_status
     */
    select?: user_statusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_status
     */
    omit?: user_statusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_statusInclude<ExtArgs> | null
    /**
     * Filter, which user_status to fetch.
     */
    where?: user_statusWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of user_statuses to fetch.
     */
    orderBy?: user_statusOrderByWithRelationInput | user_statusOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for user_statuses.
     */
    cursor?: user_statusWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` user_statuses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` user_statuses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of user_statuses.
     */
    distinct?: User_statusScalarFieldEnum | User_statusScalarFieldEnum[]
  }

  /**
   * user_status findFirstOrThrow
   */
  export type user_statusFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_status
     */
    select?: user_statusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_status
     */
    omit?: user_statusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_statusInclude<ExtArgs> | null
    /**
     * Filter, which user_status to fetch.
     */
    where?: user_statusWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of user_statuses to fetch.
     */
    orderBy?: user_statusOrderByWithRelationInput | user_statusOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for user_statuses.
     */
    cursor?: user_statusWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` user_statuses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` user_statuses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of user_statuses.
     */
    distinct?: User_statusScalarFieldEnum | User_statusScalarFieldEnum[]
  }

  /**
   * user_status findMany
   */
  export type user_statusFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_status
     */
    select?: user_statusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_status
     */
    omit?: user_statusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_statusInclude<ExtArgs> | null
    /**
     * Filter, which user_statuses to fetch.
     */
    where?: user_statusWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of user_statuses to fetch.
     */
    orderBy?: user_statusOrderByWithRelationInput | user_statusOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing user_statuses.
     */
    cursor?: user_statusWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` user_statuses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` user_statuses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of user_statuses.
     */
    distinct?: User_statusScalarFieldEnum | User_statusScalarFieldEnum[]
  }

  /**
   * user_status create
   */
  export type user_statusCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_status
     */
    select?: user_statusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_status
     */
    omit?: user_statusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_statusInclude<ExtArgs> | null
    /**
     * The data needed to create a user_status.
     */
    data: XOR<user_statusCreateInput, user_statusUncheckedCreateInput>
  }

  /**
   * user_status createMany
   */
  export type user_statusCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many user_statuses.
     */
    data: user_statusCreateManyInput | user_statusCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * user_status update
   */
  export type user_statusUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_status
     */
    select?: user_statusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_status
     */
    omit?: user_statusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_statusInclude<ExtArgs> | null
    /**
     * The data needed to update a user_status.
     */
    data: XOR<user_statusUpdateInput, user_statusUncheckedUpdateInput>
    /**
     * Choose, which user_status to update.
     */
    where: user_statusWhereUniqueInput
  }

  /**
   * user_status updateMany
   */
  export type user_statusUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update user_statuses.
     */
    data: XOR<user_statusUpdateManyMutationInput, user_statusUncheckedUpdateManyInput>
    /**
     * Filter which user_statuses to update
     */
    where?: user_statusWhereInput
    /**
     * Limit how many user_statuses to update.
     */
    limit?: number
  }

  /**
   * user_status upsert
   */
  export type user_statusUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_status
     */
    select?: user_statusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_status
     */
    omit?: user_statusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_statusInclude<ExtArgs> | null
    /**
     * The filter to search for the user_status to update in case it exists.
     */
    where: user_statusWhereUniqueInput
    /**
     * In case the user_status found by the `where` argument doesn't exist, create a new user_status with this data.
     */
    create: XOR<user_statusCreateInput, user_statusUncheckedCreateInput>
    /**
     * In case the user_status was found with the provided `where` argument, update it with this data.
     */
    update: XOR<user_statusUpdateInput, user_statusUncheckedUpdateInput>
  }

  /**
   * user_status delete
   */
  export type user_statusDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_status
     */
    select?: user_statusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_status
     */
    omit?: user_statusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_statusInclude<ExtArgs> | null
    /**
     * Filter which user_status to delete.
     */
    where: user_statusWhereUniqueInput
  }

  /**
   * user_status deleteMany
   */
  export type user_statusDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which user_statuses to delete
     */
    where?: user_statusWhereInput
    /**
     * Limit how many user_statuses to delete.
     */
    limit?: number
  }

  /**
   * user_status.users
   */
  export type user_status$usersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    where?: usersWhereInput
    orderBy?: usersOrderByWithRelationInput | usersOrderByWithRelationInput[]
    cursor?: usersWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UsersScalarFieldEnum | UsersScalarFieldEnum[]
  }

  /**
   * user_status without action
   */
  export type user_statusDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_status
     */
    select?: user_statusSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_status
     */
    omit?: user_statusOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_statusInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const ChaptersScalarFieldEnum: {
    id: 'id',
    story_id: 'story_id',
    number: 'number',
    title: 'title',
    pages: 'pages',
    created_at: 'created_at',
    last_updated: 'last_updated',
    content: 'content'
  };

  export type ChaptersScalarFieldEnum = (typeof ChaptersScalarFieldEnum)[keyof typeof ChaptersScalarFieldEnum]


  export const GenresScalarFieldEnum: {
    id: 'id',
    name: 'name',
    slug: 'slug'
  };

  export type GenresScalarFieldEnum = (typeof GenresScalarFieldEnum)[keyof typeof GenresScalarFieldEnum]


  export const StoriesScalarFieldEnum: {
    id: 'id',
    slug: 'slug',
    title: 'title',
    summary: 'summary',
    cover: 'cover',
    author: 'author',
    status: 'status',
    rating: 'rating',
    total_views: 'total_views',
    bookmark_count: 'bookmark_count',
    total_chapters: 'total_chapters',
    created_at: 'created_at',
    last_updated: 'last_updated',
    alternative_title: 'alternative_title',
    story_type: 'story_type',
    rating_average: 'rating_average'
  };

  export type StoriesScalarFieldEnum = (typeof StoriesScalarFieldEnum)[keyof typeof StoriesScalarFieldEnum]


  export const Story_genresScalarFieldEnum: {
    id: 'id',
    story_id: 'story_id',
    genre_id: 'genre_id'
  };

  export type Story_genresScalarFieldEnum = (typeof Story_genresScalarFieldEnum)[keyof typeof Story_genresScalarFieldEnum]


  export const UsersScalarFieldEnum: {
    idUser: 'idUser',
    userName: 'userName',
    email: 'email',
    avatar: 'avatar',
    create_at: 'create_at',
    last_update: 'last_update',
    password: 'password',
    role_id: 'role_id',
    status_id: 'status_id'
  };

  export type UsersScalarFieldEnum = (typeof UsersScalarFieldEnum)[keyof typeof UsersScalarFieldEnum]


  export const Refresh_tokensScalarFieldEnum: {
    id: 'id',
    token_hash: 'token_hash',
    user_id: 'user_id',
    expires_at: 'expires_at',
    revoked_at: 'revoked_at',
    created_at: 'created_at'
  };

  export type Refresh_tokensScalarFieldEnum = (typeof Refresh_tokensScalarFieldEnum)[keyof typeof Refresh_tokensScalarFieldEnum]


  export const History_readingScalarFieldEnum: {
    id: 'id',
    user_id: 'user_id',
    story_id: 'story_id',
    chapter_id: 'chapter_id',
    last_read_at: 'last_read_at'
  };

  export type History_readingScalarFieldEnum = (typeof History_readingScalarFieldEnum)[keyof typeof History_readingScalarFieldEnum]


  export const BookmarksScalarFieldEnum: {
    id: 'id',
    user_id: 'user_id',
    created_at: 'created_at',
    last_updated: 'last_updated',
    story_id: 'story_id'
  };

  export type BookmarksScalarFieldEnum = (typeof BookmarksScalarFieldEnum)[keyof typeof BookmarksScalarFieldEnum]


  export const RatingsScalarFieldEnum: {
    id: 'id',
    score: 'score',
    created_at: 'created_at',
    last_updated: 'last_updated',
    user_id: 'user_id',
    story_id: 'story_id'
  };

  export type RatingsScalarFieldEnum = (typeof RatingsScalarFieldEnum)[keyof typeof RatingsScalarFieldEnum]


  export const CommentsScalarFieldEnum: {
    id: 'id',
    user_id: 'user_id',
    story_id: 'story_id',
    parent_id: 'parent_id',
    content: 'content',
    created_at: 'created_at'
  };

  export type CommentsScalarFieldEnum = (typeof CommentsScalarFieldEnum)[keyof typeof CommentsScalarFieldEnum]


  export const NotificationsScalarFieldEnum: {
    id: 'id',
    user_id: 'user_id',
    source_user_id: 'source_user_id',
    type: 'type',
    title: 'title',
    message: 'message',
    is_read: 'is_read',
    created_at: 'created_at',
    related_id: 'related_id',
    story_id: 'story_id',
    chapter_id: 'chapter_id',
    comment_id: 'comment_id'
  };

  export type NotificationsScalarFieldEnum = (typeof NotificationsScalarFieldEnum)[keyof typeof NotificationsScalarFieldEnum]


  export const User_rolesScalarFieldEnum: {
    id: 'id',
    name: 'name'
  };

  export type User_rolesScalarFieldEnum = (typeof User_rolesScalarFieldEnum)[keyof typeof User_rolesScalarFieldEnum]


  export const User_statusScalarFieldEnum: {
    id: 'id',
    name: 'name'
  };

  export type User_statusScalarFieldEnum = (typeof User_statusScalarFieldEnum)[keyof typeof User_statusScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const chaptersOrderByRelevanceFieldEnum: {
    id: 'id',
    story_id: 'story_id',
    title: 'title',
    content: 'content'
  };

  export type chaptersOrderByRelevanceFieldEnum = (typeof chaptersOrderByRelevanceFieldEnum)[keyof typeof chaptersOrderByRelevanceFieldEnum]


  export const genresOrderByRelevanceFieldEnum: {
    id: 'id',
    name: 'name',
    slug: 'slug'
  };

  export type genresOrderByRelevanceFieldEnum = (typeof genresOrderByRelevanceFieldEnum)[keyof typeof genresOrderByRelevanceFieldEnum]


  export const storiesOrderByRelevanceFieldEnum: {
    id: 'id',
    slug: 'slug',
    title: 'title',
    summary: 'summary',
    cover: 'cover',
    author: 'author',
    alternative_title: 'alternative_title'
  };

  export type storiesOrderByRelevanceFieldEnum = (typeof storiesOrderByRelevanceFieldEnum)[keyof typeof storiesOrderByRelevanceFieldEnum]


  export const story_genresOrderByRelevanceFieldEnum: {
    id: 'id',
    story_id: 'story_id',
    genre_id: 'genre_id'
  };

  export type story_genresOrderByRelevanceFieldEnum = (typeof story_genresOrderByRelevanceFieldEnum)[keyof typeof story_genresOrderByRelevanceFieldEnum]


  export const usersOrderByRelevanceFieldEnum: {
    userName: 'userName',
    email: 'email',
    avatar: 'avatar',
    password: 'password',
    role_id: 'role_id',
    status_id: 'status_id'
  };

  export type usersOrderByRelevanceFieldEnum = (typeof usersOrderByRelevanceFieldEnum)[keyof typeof usersOrderByRelevanceFieldEnum]


  export const refresh_tokensOrderByRelevanceFieldEnum: {
    id: 'id',
    token_hash: 'token_hash'
  };

  export type refresh_tokensOrderByRelevanceFieldEnum = (typeof refresh_tokensOrderByRelevanceFieldEnum)[keyof typeof refresh_tokensOrderByRelevanceFieldEnum]


  export const history_readingOrderByRelevanceFieldEnum: {
    id: 'id',
    story_id: 'story_id',
    chapter_id: 'chapter_id'
  };

  export type history_readingOrderByRelevanceFieldEnum = (typeof history_readingOrderByRelevanceFieldEnum)[keyof typeof history_readingOrderByRelevanceFieldEnum]


  export const bookmarksOrderByRelevanceFieldEnum: {
    id: 'id',
    story_id: 'story_id'
  };

  export type bookmarksOrderByRelevanceFieldEnum = (typeof bookmarksOrderByRelevanceFieldEnum)[keyof typeof bookmarksOrderByRelevanceFieldEnum]


  export const ratingsOrderByRelevanceFieldEnum: {
    id: 'id',
    story_id: 'story_id'
  };

  export type ratingsOrderByRelevanceFieldEnum = (typeof ratingsOrderByRelevanceFieldEnum)[keyof typeof ratingsOrderByRelevanceFieldEnum]


  export const commentsOrderByRelevanceFieldEnum: {
    id: 'id',
    story_id: 'story_id',
    parent_id: 'parent_id',
    content: 'content'
  };

  export type commentsOrderByRelevanceFieldEnum = (typeof commentsOrderByRelevanceFieldEnum)[keyof typeof commentsOrderByRelevanceFieldEnum]


  export const notificationsOrderByRelevanceFieldEnum: {
    id: 'id',
    title: 'title',
    message: 'message',
    related_id: 'related_id',
    story_id: 'story_id',
    chapter_id: 'chapter_id',
    comment_id: 'comment_id'
  };

  export type notificationsOrderByRelevanceFieldEnum = (typeof notificationsOrderByRelevanceFieldEnum)[keyof typeof notificationsOrderByRelevanceFieldEnum]


  export const user_rolesOrderByRelevanceFieldEnum: {
    id: 'id'
  };

  export type user_rolesOrderByRelevanceFieldEnum = (typeof user_rolesOrderByRelevanceFieldEnum)[keyof typeof user_rolesOrderByRelevanceFieldEnum]


  export const user_statusOrderByRelevanceFieldEnum: {
    id: 'id'
  };

  export type user_statusOrderByRelevanceFieldEnum = (typeof user_statusOrderByRelevanceFieldEnum)[keyof typeof user_statusOrderByRelevanceFieldEnum]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'stories_status'
   */
  export type Enumstories_statusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'stories_status'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'BigInt'
   */
  export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>
    


  /**
   * Reference to a field of type 'stories_story_type'
   */
  export type Enumstories_story_typeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'stories_story_type'>
    


  /**
   * Reference to a field of type 'notifications_type'
   */
  export type Enumnotifications_typeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'notifications_type'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'user_roles_name'
   */
  export type Enumuser_roles_nameFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'user_roles_name'>
    


  /**
   * Reference to a field of type 'user_status_name'
   */
  export type Enumuser_status_nameFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'user_status_name'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type chaptersWhereInput = {
    AND?: chaptersWhereInput | chaptersWhereInput[]
    OR?: chaptersWhereInput[]
    NOT?: chaptersWhereInput | chaptersWhereInput[]
    id?: StringFilter<"chapters"> | string
    story_id?: StringFilter<"chapters"> | string
    number?: IntFilter<"chapters"> | number
    title?: StringNullableFilter<"chapters"> | string | null
    pages?: JsonFilter<"chapters">
    created_at?: DateTimeNullableFilter<"chapters"> | Date | string | null
    last_updated?: DateTimeNullableFilter<"chapters"> | Date | string | null
    content?: StringFilter<"chapters"> | string
    stories?: XOR<StoriesScalarRelationFilter, storiesWhereInput>
    history_reading?: History_readingListRelationFilter
    notifications?: NotificationsListRelationFilter
  }

  export type chaptersOrderByWithRelationInput = {
    id?: SortOrder
    story_id?: SortOrder
    number?: SortOrder
    title?: SortOrderInput | SortOrder
    pages?: SortOrder
    created_at?: SortOrderInput | SortOrder
    last_updated?: SortOrderInput | SortOrder
    content?: SortOrder
    stories?: storiesOrderByWithRelationInput
    history_reading?: history_readingOrderByRelationAggregateInput
    notifications?: notificationsOrderByRelationAggregateInput
    _relevance?: chaptersOrderByRelevanceInput
  }

  export type chaptersWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    story_id_number?: chaptersStory_idNumberCompoundUniqueInput
    AND?: chaptersWhereInput | chaptersWhereInput[]
    OR?: chaptersWhereInput[]
    NOT?: chaptersWhereInput | chaptersWhereInput[]
    story_id?: StringFilter<"chapters"> | string
    number?: IntFilter<"chapters"> | number
    title?: StringNullableFilter<"chapters"> | string | null
    pages?: JsonFilter<"chapters">
    created_at?: DateTimeNullableFilter<"chapters"> | Date | string | null
    last_updated?: DateTimeNullableFilter<"chapters"> | Date | string | null
    content?: StringFilter<"chapters"> | string
    stories?: XOR<StoriesScalarRelationFilter, storiesWhereInput>
    history_reading?: History_readingListRelationFilter
    notifications?: NotificationsListRelationFilter
  }, "id" | "story_id_number">

  export type chaptersOrderByWithAggregationInput = {
    id?: SortOrder
    story_id?: SortOrder
    number?: SortOrder
    title?: SortOrderInput | SortOrder
    pages?: SortOrder
    created_at?: SortOrderInput | SortOrder
    last_updated?: SortOrderInput | SortOrder
    content?: SortOrder
    _count?: chaptersCountOrderByAggregateInput
    _avg?: chaptersAvgOrderByAggregateInput
    _max?: chaptersMaxOrderByAggregateInput
    _min?: chaptersMinOrderByAggregateInput
    _sum?: chaptersSumOrderByAggregateInput
  }

  export type chaptersScalarWhereWithAggregatesInput = {
    AND?: chaptersScalarWhereWithAggregatesInput | chaptersScalarWhereWithAggregatesInput[]
    OR?: chaptersScalarWhereWithAggregatesInput[]
    NOT?: chaptersScalarWhereWithAggregatesInput | chaptersScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"chapters"> | string
    story_id?: StringWithAggregatesFilter<"chapters"> | string
    number?: IntWithAggregatesFilter<"chapters"> | number
    title?: StringNullableWithAggregatesFilter<"chapters"> | string | null
    pages?: JsonWithAggregatesFilter<"chapters">
    created_at?: DateTimeNullableWithAggregatesFilter<"chapters"> | Date | string | null
    last_updated?: DateTimeNullableWithAggregatesFilter<"chapters"> | Date | string | null
    content?: StringWithAggregatesFilter<"chapters"> | string
  }

  export type genresWhereInput = {
    AND?: genresWhereInput | genresWhereInput[]
    OR?: genresWhereInput[]
    NOT?: genresWhereInput | genresWhereInput[]
    id?: StringFilter<"genres"> | string
    name?: StringFilter<"genres"> | string
    slug?: StringFilter<"genres"> | string
    story_genres?: Story_genresListRelationFilter
  }

  export type genresOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    story_genres?: story_genresOrderByRelationAggregateInput
    _relevance?: genresOrderByRelevanceInput
  }

  export type genresWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: genresWhereInput | genresWhereInput[]
    OR?: genresWhereInput[]
    NOT?: genresWhereInput | genresWhereInput[]
    name?: StringFilter<"genres"> | string
    slug?: StringFilter<"genres"> | string
    story_genres?: Story_genresListRelationFilter
  }, "id">

  export type genresOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    _count?: genresCountOrderByAggregateInput
    _max?: genresMaxOrderByAggregateInput
    _min?: genresMinOrderByAggregateInput
  }

  export type genresScalarWhereWithAggregatesInput = {
    AND?: genresScalarWhereWithAggregatesInput | genresScalarWhereWithAggregatesInput[]
    OR?: genresScalarWhereWithAggregatesInput[]
    NOT?: genresScalarWhereWithAggregatesInput | genresScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"genres"> | string
    name?: StringWithAggregatesFilter<"genres"> | string
    slug?: StringWithAggregatesFilter<"genres"> | string
  }

  export type storiesWhereInput = {
    AND?: storiesWhereInput | storiesWhereInput[]
    OR?: storiesWhereInput[]
    NOT?: storiesWhereInput | storiesWhereInput[]
    id?: StringFilter<"stories"> | string
    slug?: StringFilter<"stories"> | string
    title?: StringFilter<"stories"> | string
    summary?: StringNullableFilter<"stories"> | string | null
    cover?: StringNullableFilter<"stories"> | string | null
    author?: StringNullableFilter<"stories"> | string | null
    status?: Enumstories_statusNullableFilter<"stories"> | $Enums.stories_status | null
    rating?: DecimalNullableFilter<"stories"> | Decimal | DecimalJsLike | number | string | null
    total_views?: BigIntNullableFilter<"stories"> | bigint | number | null
    bookmark_count?: IntNullableFilter<"stories"> | number | null
    total_chapters?: IntNullableFilter<"stories"> | number | null
    created_at?: DateTimeNullableFilter<"stories"> | Date | string | null
    last_updated?: DateTimeNullableFilter<"stories"> | Date | string | null
    alternative_title?: StringNullableFilter<"stories"> | string | null
    story_type?: Enumstories_story_typeFilter<"stories"> | $Enums.stories_story_type
    rating_average?: DecimalNullableFilter<"stories"> | Decimal | DecimalJsLike | number | string | null
    chapters?: ChaptersListRelationFilter
    story_genres?: Story_genresListRelationFilter
    bookmarks?: BookmarksListRelationFilter
    ratings?: RatingsListRelationFilter
    history_reading?: History_readingListRelationFilter
    comments?: CommentsListRelationFilter
    notifications?: NotificationsListRelationFilter
  }

  export type storiesOrderByWithRelationInput = {
    id?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    summary?: SortOrderInput | SortOrder
    cover?: SortOrderInput | SortOrder
    author?: SortOrderInput | SortOrder
    status?: SortOrderInput | SortOrder
    rating?: SortOrderInput | SortOrder
    total_views?: SortOrderInput | SortOrder
    bookmark_count?: SortOrderInput | SortOrder
    total_chapters?: SortOrderInput | SortOrder
    created_at?: SortOrderInput | SortOrder
    last_updated?: SortOrderInput | SortOrder
    alternative_title?: SortOrderInput | SortOrder
    story_type?: SortOrder
    rating_average?: SortOrderInput | SortOrder
    chapters?: chaptersOrderByRelationAggregateInput
    story_genres?: story_genresOrderByRelationAggregateInput
    bookmarks?: bookmarksOrderByRelationAggregateInput
    ratings?: ratingsOrderByRelationAggregateInput
    history_reading?: history_readingOrderByRelationAggregateInput
    comments?: commentsOrderByRelationAggregateInput
    notifications?: notificationsOrderByRelationAggregateInput
    _relevance?: storiesOrderByRelevanceInput
  }

  export type storiesWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    slug?: string
    title?: string
    AND?: storiesWhereInput | storiesWhereInput[]
    OR?: storiesWhereInput[]
    NOT?: storiesWhereInput | storiesWhereInput[]
    summary?: StringNullableFilter<"stories"> | string | null
    cover?: StringNullableFilter<"stories"> | string | null
    author?: StringNullableFilter<"stories"> | string | null
    status?: Enumstories_statusNullableFilter<"stories"> | $Enums.stories_status | null
    rating?: DecimalNullableFilter<"stories"> | Decimal | DecimalJsLike | number | string | null
    total_views?: BigIntNullableFilter<"stories"> | bigint | number | null
    bookmark_count?: IntNullableFilter<"stories"> | number | null
    total_chapters?: IntNullableFilter<"stories"> | number | null
    created_at?: DateTimeNullableFilter<"stories"> | Date | string | null
    last_updated?: DateTimeNullableFilter<"stories"> | Date | string | null
    alternative_title?: StringNullableFilter<"stories"> | string | null
    story_type?: Enumstories_story_typeFilter<"stories"> | $Enums.stories_story_type
    rating_average?: DecimalNullableFilter<"stories"> | Decimal | DecimalJsLike | number | string | null
    chapters?: ChaptersListRelationFilter
    story_genres?: Story_genresListRelationFilter
    bookmarks?: BookmarksListRelationFilter
    ratings?: RatingsListRelationFilter
    history_reading?: History_readingListRelationFilter
    comments?: CommentsListRelationFilter
    notifications?: NotificationsListRelationFilter
  }, "id" | "slug" | "title">

  export type storiesOrderByWithAggregationInput = {
    id?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    summary?: SortOrderInput | SortOrder
    cover?: SortOrderInput | SortOrder
    author?: SortOrderInput | SortOrder
    status?: SortOrderInput | SortOrder
    rating?: SortOrderInput | SortOrder
    total_views?: SortOrderInput | SortOrder
    bookmark_count?: SortOrderInput | SortOrder
    total_chapters?: SortOrderInput | SortOrder
    created_at?: SortOrderInput | SortOrder
    last_updated?: SortOrderInput | SortOrder
    alternative_title?: SortOrderInput | SortOrder
    story_type?: SortOrder
    rating_average?: SortOrderInput | SortOrder
    _count?: storiesCountOrderByAggregateInput
    _avg?: storiesAvgOrderByAggregateInput
    _max?: storiesMaxOrderByAggregateInput
    _min?: storiesMinOrderByAggregateInput
    _sum?: storiesSumOrderByAggregateInput
  }

  export type storiesScalarWhereWithAggregatesInput = {
    AND?: storiesScalarWhereWithAggregatesInput | storiesScalarWhereWithAggregatesInput[]
    OR?: storiesScalarWhereWithAggregatesInput[]
    NOT?: storiesScalarWhereWithAggregatesInput | storiesScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"stories"> | string
    slug?: StringWithAggregatesFilter<"stories"> | string
    title?: StringWithAggregatesFilter<"stories"> | string
    summary?: StringNullableWithAggregatesFilter<"stories"> | string | null
    cover?: StringNullableWithAggregatesFilter<"stories"> | string | null
    author?: StringNullableWithAggregatesFilter<"stories"> | string | null
    status?: Enumstories_statusNullableWithAggregatesFilter<"stories"> | $Enums.stories_status | null
    rating?: DecimalNullableWithAggregatesFilter<"stories"> | Decimal | DecimalJsLike | number | string | null
    total_views?: BigIntNullableWithAggregatesFilter<"stories"> | bigint | number | null
    bookmark_count?: IntNullableWithAggregatesFilter<"stories"> | number | null
    total_chapters?: IntNullableWithAggregatesFilter<"stories"> | number | null
    created_at?: DateTimeNullableWithAggregatesFilter<"stories"> | Date | string | null
    last_updated?: DateTimeNullableWithAggregatesFilter<"stories"> | Date | string | null
    alternative_title?: StringNullableWithAggregatesFilter<"stories"> | string | null
    story_type?: Enumstories_story_typeWithAggregatesFilter<"stories"> | $Enums.stories_story_type
    rating_average?: DecimalNullableWithAggregatesFilter<"stories"> | Decimal | DecimalJsLike | number | string | null
  }

  export type story_genresWhereInput = {
    AND?: story_genresWhereInput | story_genresWhereInput[]
    OR?: story_genresWhereInput[]
    NOT?: story_genresWhereInput | story_genresWhereInput[]
    id?: StringFilter<"story_genres"> | string
    story_id?: StringFilter<"story_genres"> | string
    genre_id?: StringFilter<"story_genres"> | string
    stories?: XOR<StoriesScalarRelationFilter, storiesWhereInput>
    genres?: XOR<GenresScalarRelationFilter, genresWhereInput>
  }

  export type story_genresOrderByWithRelationInput = {
    id?: SortOrder
    story_id?: SortOrder
    genre_id?: SortOrder
    stories?: storiesOrderByWithRelationInput
    genres?: genresOrderByWithRelationInput
    _relevance?: story_genresOrderByRelevanceInput
  }

  export type story_genresWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    story_id_genre_id?: story_genresStory_idGenre_idCompoundUniqueInput
    AND?: story_genresWhereInput | story_genresWhereInput[]
    OR?: story_genresWhereInput[]
    NOT?: story_genresWhereInput | story_genresWhereInput[]
    story_id?: StringFilter<"story_genres"> | string
    genre_id?: StringFilter<"story_genres"> | string
    stories?: XOR<StoriesScalarRelationFilter, storiesWhereInput>
    genres?: XOR<GenresScalarRelationFilter, genresWhereInput>
  }, "id" | "story_id_genre_id">

  export type story_genresOrderByWithAggregationInput = {
    id?: SortOrder
    story_id?: SortOrder
    genre_id?: SortOrder
    _count?: story_genresCountOrderByAggregateInput
    _max?: story_genresMaxOrderByAggregateInput
    _min?: story_genresMinOrderByAggregateInput
  }

  export type story_genresScalarWhereWithAggregatesInput = {
    AND?: story_genresScalarWhereWithAggregatesInput | story_genresScalarWhereWithAggregatesInput[]
    OR?: story_genresScalarWhereWithAggregatesInput[]
    NOT?: story_genresScalarWhereWithAggregatesInput | story_genresScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"story_genres"> | string
    story_id?: StringWithAggregatesFilter<"story_genres"> | string
    genre_id?: StringWithAggregatesFilter<"story_genres"> | string
  }

  export type usersWhereInput = {
    AND?: usersWhereInput | usersWhereInput[]
    OR?: usersWhereInput[]
    NOT?: usersWhereInput | usersWhereInput[]
    idUser?: IntFilter<"users"> | number
    userName?: StringFilter<"users"> | string
    email?: StringFilter<"users"> | string
    avatar?: StringNullableFilter<"users"> | string | null
    create_at?: DateTimeFilter<"users"> | Date | string
    last_update?: DateTimeFilter<"users"> | Date | string
    password?: StringFilter<"users"> | string
    role_id?: StringFilter<"users"> | string
    status_id?: StringFilter<"users"> | string
    roles?: XOR<User_rolesScalarRelationFilter, user_rolesWhereInput>
    statuses?: XOR<User_statusScalarRelationFilter, user_statusWhereInput>
    refresh_tokens?: Refresh_tokensListRelationFilter
    history_reading?: History_readingListRelationFilter
    bookmarks?: BookmarksListRelationFilter
    ratings?: RatingsListRelationFilter
    comments?: CommentsListRelationFilter
    notifications?: NotificationsListRelationFilter
    source_notifications?: NotificationsListRelationFilter
  }

  export type usersOrderByWithRelationInput = {
    idUser?: SortOrder
    userName?: SortOrder
    email?: SortOrder
    avatar?: SortOrderInput | SortOrder
    create_at?: SortOrder
    last_update?: SortOrder
    password?: SortOrder
    role_id?: SortOrder
    status_id?: SortOrder
    roles?: user_rolesOrderByWithRelationInput
    statuses?: user_statusOrderByWithRelationInput
    refresh_tokens?: refresh_tokensOrderByRelationAggregateInput
    history_reading?: history_readingOrderByRelationAggregateInput
    bookmarks?: bookmarksOrderByRelationAggregateInput
    ratings?: ratingsOrderByRelationAggregateInput
    comments?: commentsOrderByRelationAggregateInput
    notifications?: notificationsOrderByRelationAggregateInput
    source_notifications?: notificationsOrderByRelationAggregateInput
    _relevance?: usersOrderByRelevanceInput
  }

  export type usersWhereUniqueInput = Prisma.AtLeast<{
    idUser?: number
    userName?: string
    email?: string
    AND?: usersWhereInput | usersWhereInput[]
    OR?: usersWhereInput[]
    NOT?: usersWhereInput | usersWhereInput[]
    avatar?: StringNullableFilter<"users"> | string | null
    create_at?: DateTimeFilter<"users"> | Date | string
    last_update?: DateTimeFilter<"users"> | Date | string
    password?: StringFilter<"users"> | string
    role_id?: StringFilter<"users"> | string
    status_id?: StringFilter<"users"> | string
    roles?: XOR<User_rolesScalarRelationFilter, user_rolesWhereInput>
    statuses?: XOR<User_statusScalarRelationFilter, user_statusWhereInput>
    refresh_tokens?: Refresh_tokensListRelationFilter
    history_reading?: History_readingListRelationFilter
    bookmarks?: BookmarksListRelationFilter
    ratings?: RatingsListRelationFilter
    comments?: CommentsListRelationFilter
    notifications?: NotificationsListRelationFilter
    source_notifications?: NotificationsListRelationFilter
  }, "idUser" | "idUser" | "userName" | "email">

  export type usersOrderByWithAggregationInput = {
    idUser?: SortOrder
    userName?: SortOrder
    email?: SortOrder
    avatar?: SortOrderInput | SortOrder
    create_at?: SortOrder
    last_update?: SortOrder
    password?: SortOrder
    role_id?: SortOrder
    status_id?: SortOrder
    _count?: usersCountOrderByAggregateInput
    _avg?: usersAvgOrderByAggregateInput
    _max?: usersMaxOrderByAggregateInput
    _min?: usersMinOrderByAggregateInput
    _sum?: usersSumOrderByAggregateInput
  }

  export type usersScalarWhereWithAggregatesInput = {
    AND?: usersScalarWhereWithAggregatesInput | usersScalarWhereWithAggregatesInput[]
    OR?: usersScalarWhereWithAggregatesInput[]
    NOT?: usersScalarWhereWithAggregatesInput | usersScalarWhereWithAggregatesInput[]
    idUser?: IntWithAggregatesFilter<"users"> | number
    userName?: StringWithAggregatesFilter<"users"> | string
    email?: StringWithAggregatesFilter<"users"> | string
    avatar?: StringNullableWithAggregatesFilter<"users"> | string | null
    create_at?: DateTimeWithAggregatesFilter<"users"> | Date | string
    last_update?: DateTimeWithAggregatesFilter<"users"> | Date | string
    password?: StringWithAggregatesFilter<"users"> | string
    role_id?: StringWithAggregatesFilter<"users"> | string
    status_id?: StringWithAggregatesFilter<"users"> | string
  }

  export type refresh_tokensWhereInput = {
    AND?: refresh_tokensWhereInput | refresh_tokensWhereInput[]
    OR?: refresh_tokensWhereInput[]
    NOT?: refresh_tokensWhereInput | refresh_tokensWhereInput[]
    id?: StringFilter<"refresh_tokens"> | string
    token_hash?: StringFilter<"refresh_tokens"> | string
    user_id?: IntFilter<"refresh_tokens"> | number
    expires_at?: DateTimeFilter<"refresh_tokens"> | Date | string
    revoked_at?: DateTimeNullableFilter<"refresh_tokens"> | Date | string | null
    created_at?: DateTimeFilter<"refresh_tokens"> | Date | string
    users?: XOR<UsersScalarRelationFilter, usersWhereInput>
  }

  export type refresh_tokensOrderByWithRelationInput = {
    id?: SortOrder
    token_hash?: SortOrder
    user_id?: SortOrder
    expires_at?: SortOrder
    revoked_at?: SortOrderInput | SortOrder
    created_at?: SortOrder
    users?: usersOrderByWithRelationInput
    _relevance?: refresh_tokensOrderByRelevanceInput
  }

  export type refresh_tokensWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: refresh_tokensWhereInput | refresh_tokensWhereInput[]
    OR?: refresh_tokensWhereInput[]
    NOT?: refresh_tokensWhereInput | refresh_tokensWhereInput[]
    token_hash?: StringFilter<"refresh_tokens"> | string
    user_id?: IntFilter<"refresh_tokens"> | number
    expires_at?: DateTimeFilter<"refresh_tokens"> | Date | string
    revoked_at?: DateTimeNullableFilter<"refresh_tokens"> | Date | string | null
    created_at?: DateTimeFilter<"refresh_tokens"> | Date | string
    users?: XOR<UsersScalarRelationFilter, usersWhereInput>
  }, "id">

  export type refresh_tokensOrderByWithAggregationInput = {
    id?: SortOrder
    token_hash?: SortOrder
    user_id?: SortOrder
    expires_at?: SortOrder
    revoked_at?: SortOrderInput | SortOrder
    created_at?: SortOrder
    _count?: refresh_tokensCountOrderByAggregateInput
    _avg?: refresh_tokensAvgOrderByAggregateInput
    _max?: refresh_tokensMaxOrderByAggregateInput
    _min?: refresh_tokensMinOrderByAggregateInput
    _sum?: refresh_tokensSumOrderByAggregateInput
  }

  export type refresh_tokensScalarWhereWithAggregatesInput = {
    AND?: refresh_tokensScalarWhereWithAggregatesInput | refresh_tokensScalarWhereWithAggregatesInput[]
    OR?: refresh_tokensScalarWhereWithAggregatesInput[]
    NOT?: refresh_tokensScalarWhereWithAggregatesInput | refresh_tokensScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"refresh_tokens"> | string
    token_hash?: StringWithAggregatesFilter<"refresh_tokens"> | string
    user_id?: IntWithAggregatesFilter<"refresh_tokens"> | number
    expires_at?: DateTimeWithAggregatesFilter<"refresh_tokens"> | Date | string
    revoked_at?: DateTimeNullableWithAggregatesFilter<"refresh_tokens"> | Date | string | null
    created_at?: DateTimeWithAggregatesFilter<"refresh_tokens"> | Date | string
  }

  export type history_readingWhereInput = {
    AND?: history_readingWhereInput | history_readingWhereInput[]
    OR?: history_readingWhereInput[]
    NOT?: history_readingWhereInput | history_readingWhereInput[]
    id?: StringFilter<"history_reading"> | string
    user_id?: IntFilter<"history_reading"> | number
    story_id?: StringFilter<"history_reading"> | string
    chapter_id?: StringFilter<"history_reading"> | string
    last_read_at?: DateTimeFilter<"history_reading"> | Date | string
    users?: XOR<UsersScalarRelationFilter, usersWhereInput>
    stories?: XOR<StoriesScalarRelationFilter, storiesWhereInput>
    chapters?: XOR<ChaptersScalarRelationFilter, chaptersWhereInput>
  }

  export type history_readingOrderByWithRelationInput = {
    id?: SortOrder
    user_id?: SortOrder
    story_id?: SortOrder
    chapter_id?: SortOrder
    last_read_at?: SortOrder
    users?: usersOrderByWithRelationInput
    stories?: storiesOrderByWithRelationInput
    chapters?: chaptersOrderByWithRelationInput
    _relevance?: history_readingOrderByRelevanceInput
  }

  export type history_readingWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    user_id_story_id?: history_readingUser_idStory_idCompoundUniqueInput
    AND?: history_readingWhereInput | history_readingWhereInput[]
    OR?: history_readingWhereInput[]
    NOT?: history_readingWhereInput | history_readingWhereInput[]
    user_id?: IntFilter<"history_reading"> | number
    story_id?: StringFilter<"history_reading"> | string
    chapter_id?: StringFilter<"history_reading"> | string
    last_read_at?: DateTimeFilter<"history_reading"> | Date | string
    users?: XOR<UsersScalarRelationFilter, usersWhereInput>
    stories?: XOR<StoriesScalarRelationFilter, storiesWhereInput>
    chapters?: XOR<ChaptersScalarRelationFilter, chaptersWhereInput>
  }, "id" | "user_id_story_id">

  export type history_readingOrderByWithAggregationInput = {
    id?: SortOrder
    user_id?: SortOrder
    story_id?: SortOrder
    chapter_id?: SortOrder
    last_read_at?: SortOrder
    _count?: history_readingCountOrderByAggregateInput
    _avg?: history_readingAvgOrderByAggregateInput
    _max?: history_readingMaxOrderByAggregateInput
    _min?: history_readingMinOrderByAggregateInput
    _sum?: history_readingSumOrderByAggregateInput
  }

  export type history_readingScalarWhereWithAggregatesInput = {
    AND?: history_readingScalarWhereWithAggregatesInput | history_readingScalarWhereWithAggregatesInput[]
    OR?: history_readingScalarWhereWithAggregatesInput[]
    NOT?: history_readingScalarWhereWithAggregatesInput | history_readingScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"history_reading"> | string
    user_id?: IntWithAggregatesFilter<"history_reading"> | number
    story_id?: StringWithAggregatesFilter<"history_reading"> | string
    chapter_id?: StringWithAggregatesFilter<"history_reading"> | string
    last_read_at?: DateTimeWithAggregatesFilter<"history_reading"> | Date | string
  }

  export type bookmarksWhereInput = {
    AND?: bookmarksWhereInput | bookmarksWhereInput[]
    OR?: bookmarksWhereInput[]
    NOT?: bookmarksWhereInput | bookmarksWhereInput[]
    id?: StringFilter<"bookmarks"> | string
    user_id?: IntFilter<"bookmarks"> | number
    created_at?: DateTimeFilter<"bookmarks"> | Date | string
    last_updated?: DateTimeFilter<"bookmarks"> | Date | string
    story_id?: StringFilter<"bookmarks"> | string
    users?: XOR<UsersScalarRelationFilter, usersWhereInput>
    stories?: XOR<StoriesScalarRelationFilter, storiesWhereInput>
  }

  export type bookmarksOrderByWithRelationInput = {
    id?: SortOrder
    user_id?: SortOrder
    created_at?: SortOrder
    last_updated?: SortOrder
    story_id?: SortOrder
    users?: usersOrderByWithRelationInput
    stories?: storiesOrderByWithRelationInput
    _relevance?: bookmarksOrderByRelevanceInput
  }

  export type bookmarksWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    user_id_story_id?: bookmarksUser_idStory_idCompoundUniqueInput
    AND?: bookmarksWhereInput | bookmarksWhereInput[]
    OR?: bookmarksWhereInput[]
    NOT?: bookmarksWhereInput | bookmarksWhereInput[]
    user_id?: IntFilter<"bookmarks"> | number
    created_at?: DateTimeFilter<"bookmarks"> | Date | string
    last_updated?: DateTimeFilter<"bookmarks"> | Date | string
    story_id?: StringFilter<"bookmarks"> | string
    users?: XOR<UsersScalarRelationFilter, usersWhereInput>
    stories?: XOR<StoriesScalarRelationFilter, storiesWhereInput>
  }, "id" | "user_id_story_id">

  export type bookmarksOrderByWithAggregationInput = {
    id?: SortOrder
    user_id?: SortOrder
    created_at?: SortOrder
    last_updated?: SortOrder
    story_id?: SortOrder
    _count?: bookmarksCountOrderByAggregateInput
    _avg?: bookmarksAvgOrderByAggregateInput
    _max?: bookmarksMaxOrderByAggregateInput
    _min?: bookmarksMinOrderByAggregateInput
    _sum?: bookmarksSumOrderByAggregateInput
  }

  export type bookmarksScalarWhereWithAggregatesInput = {
    AND?: bookmarksScalarWhereWithAggregatesInput | bookmarksScalarWhereWithAggregatesInput[]
    OR?: bookmarksScalarWhereWithAggregatesInput[]
    NOT?: bookmarksScalarWhereWithAggregatesInput | bookmarksScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"bookmarks"> | string
    user_id?: IntWithAggregatesFilter<"bookmarks"> | number
    created_at?: DateTimeWithAggregatesFilter<"bookmarks"> | Date | string
    last_updated?: DateTimeWithAggregatesFilter<"bookmarks"> | Date | string
    story_id?: StringWithAggregatesFilter<"bookmarks"> | string
  }

  export type ratingsWhereInput = {
    AND?: ratingsWhereInput | ratingsWhereInput[]
    OR?: ratingsWhereInput[]
    NOT?: ratingsWhereInput | ratingsWhereInput[]
    id?: StringFilter<"ratings"> | string
    score?: IntFilter<"ratings"> | number
    created_at?: DateTimeFilter<"ratings"> | Date | string
    last_updated?: DateTimeFilter<"ratings"> | Date | string
    user_id?: IntFilter<"ratings"> | number
    story_id?: StringFilter<"ratings"> | string
    users?: XOR<UsersScalarRelationFilter, usersWhereInput>
    stories?: XOR<StoriesScalarRelationFilter, storiesWhereInput>
  }

  export type ratingsOrderByWithRelationInput = {
    id?: SortOrder
    score?: SortOrder
    created_at?: SortOrder
    last_updated?: SortOrder
    user_id?: SortOrder
    story_id?: SortOrder
    users?: usersOrderByWithRelationInput
    stories?: storiesOrderByWithRelationInput
    _relevance?: ratingsOrderByRelevanceInput
  }

  export type ratingsWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    user_id_story_id?: ratingsUser_idStory_idCompoundUniqueInput
    AND?: ratingsWhereInput | ratingsWhereInput[]
    OR?: ratingsWhereInput[]
    NOT?: ratingsWhereInput | ratingsWhereInput[]
    score?: IntFilter<"ratings"> | number
    created_at?: DateTimeFilter<"ratings"> | Date | string
    last_updated?: DateTimeFilter<"ratings"> | Date | string
    user_id?: IntFilter<"ratings"> | number
    story_id?: StringFilter<"ratings"> | string
    users?: XOR<UsersScalarRelationFilter, usersWhereInput>
    stories?: XOR<StoriesScalarRelationFilter, storiesWhereInput>
  }, "id" | "user_id_story_id">

  export type ratingsOrderByWithAggregationInput = {
    id?: SortOrder
    score?: SortOrder
    created_at?: SortOrder
    last_updated?: SortOrder
    user_id?: SortOrder
    story_id?: SortOrder
    _count?: ratingsCountOrderByAggregateInput
    _avg?: ratingsAvgOrderByAggregateInput
    _max?: ratingsMaxOrderByAggregateInput
    _min?: ratingsMinOrderByAggregateInput
    _sum?: ratingsSumOrderByAggregateInput
  }

  export type ratingsScalarWhereWithAggregatesInput = {
    AND?: ratingsScalarWhereWithAggregatesInput | ratingsScalarWhereWithAggregatesInput[]
    OR?: ratingsScalarWhereWithAggregatesInput[]
    NOT?: ratingsScalarWhereWithAggregatesInput | ratingsScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ratings"> | string
    score?: IntWithAggregatesFilter<"ratings"> | number
    created_at?: DateTimeWithAggregatesFilter<"ratings"> | Date | string
    last_updated?: DateTimeWithAggregatesFilter<"ratings"> | Date | string
    user_id?: IntWithAggregatesFilter<"ratings"> | number
    story_id?: StringWithAggregatesFilter<"ratings"> | string
  }

  export type commentsWhereInput = {
    AND?: commentsWhereInput | commentsWhereInput[]
    OR?: commentsWhereInput[]
    NOT?: commentsWhereInput | commentsWhereInput[]
    id?: StringFilter<"comments"> | string
    user_id?: IntFilter<"comments"> | number
    story_id?: StringFilter<"comments"> | string
    parent_id?: StringNullableFilter<"comments"> | string | null
    content?: StringFilter<"comments"> | string
    created_at?: DateTimeFilter<"comments"> | Date | string
    users?: XOR<UsersScalarRelationFilter, usersWhereInput>
    stories?: XOR<StoriesScalarRelationFilter, storiesWhereInput>
    parent?: XOR<CommentsNullableScalarRelationFilter, commentsWhereInput> | null
    replies?: CommentsListRelationFilter
    notifications?: NotificationsListRelationFilter
  }

  export type commentsOrderByWithRelationInput = {
    id?: SortOrder
    user_id?: SortOrder
    story_id?: SortOrder
    parent_id?: SortOrderInput | SortOrder
    content?: SortOrder
    created_at?: SortOrder
    users?: usersOrderByWithRelationInput
    stories?: storiesOrderByWithRelationInput
    parent?: commentsOrderByWithRelationInput
    replies?: commentsOrderByRelationAggregateInput
    notifications?: notificationsOrderByRelationAggregateInput
    _relevance?: commentsOrderByRelevanceInput
  }

  export type commentsWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: commentsWhereInput | commentsWhereInput[]
    OR?: commentsWhereInput[]
    NOT?: commentsWhereInput | commentsWhereInput[]
    user_id?: IntFilter<"comments"> | number
    story_id?: StringFilter<"comments"> | string
    parent_id?: StringNullableFilter<"comments"> | string | null
    content?: StringFilter<"comments"> | string
    created_at?: DateTimeFilter<"comments"> | Date | string
    users?: XOR<UsersScalarRelationFilter, usersWhereInput>
    stories?: XOR<StoriesScalarRelationFilter, storiesWhereInput>
    parent?: XOR<CommentsNullableScalarRelationFilter, commentsWhereInput> | null
    replies?: CommentsListRelationFilter
    notifications?: NotificationsListRelationFilter
  }, "id">

  export type commentsOrderByWithAggregationInput = {
    id?: SortOrder
    user_id?: SortOrder
    story_id?: SortOrder
    parent_id?: SortOrderInput | SortOrder
    content?: SortOrder
    created_at?: SortOrder
    _count?: commentsCountOrderByAggregateInput
    _avg?: commentsAvgOrderByAggregateInput
    _max?: commentsMaxOrderByAggregateInput
    _min?: commentsMinOrderByAggregateInput
    _sum?: commentsSumOrderByAggregateInput
  }

  export type commentsScalarWhereWithAggregatesInput = {
    AND?: commentsScalarWhereWithAggregatesInput | commentsScalarWhereWithAggregatesInput[]
    OR?: commentsScalarWhereWithAggregatesInput[]
    NOT?: commentsScalarWhereWithAggregatesInput | commentsScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"comments"> | string
    user_id?: IntWithAggregatesFilter<"comments"> | number
    story_id?: StringWithAggregatesFilter<"comments"> | string
    parent_id?: StringNullableWithAggregatesFilter<"comments"> | string | null
    content?: StringWithAggregatesFilter<"comments"> | string
    created_at?: DateTimeWithAggregatesFilter<"comments"> | Date | string
  }

  export type notificationsWhereInput = {
    AND?: notificationsWhereInput | notificationsWhereInput[]
    OR?: notificationsWhereInput[]
    NOT?: notificationsWhereInput | notificationsWhereInput[]
    id?: StringFilter<"notifications"> | string
    user_id?: IntFilter<"notifications"> | number
    source_user_id?: IntNullableFilter<"notifications"> | number | null
    type?: Enumnotifications_typeFilter<"notifications"> | $Enums.notifications_type
    title?: StringFilter<"notifications"> | string
    message?: StringFilter<"notifications"> | string
    is_read?: BoolFilter<"notifications"> | boolean
    created_at?: DateTimeFilter<"notifications"> | Date | string
    related_id?: StringNullableFilter<"notifications"> | string | null
    story_id?: StringNullableFilter<"notifications"> | string | null
    chapter_id?: StringNullableFilter<"notifications"> | string | null
    comment_id?: StringNullableFilter<"notifications"> | string | null
    users?: XOR<UsersScalarRelationFilter, usersWhereInput>
    source_user?: XOR<UsersNullableScalarRelationFilter, usersWhereInput> | null
    stories?: XOR<StoriesNullableScalarRelationFilter, storiesWhereInput> | null
    chapters?: XOR<ChaptersNullableScalarRelationFilter, chaptersWhereInput> | null
    comments?: XOR<CommentsNullableScalarRelationFilter, commentsWhereInput> | null
  }

  export type notificationsOrderByWithRelationInput = {
    id?: SortOrder
    user_id?: SortOrder
    source_user_id?: SortOrderInput | SortOrder
    type?: SortOrder
    title?: SortOrder
    message?: SortOrder
    is_read?: SortOrder
    created_at?: SortOrder
    related_id?: SortOrderInput | SortOrder
    story_id?: SortOrderInput | SortOrder
    chapter_id?: SortOrderInput | SortOrder
    comment_id?: SortOrderInput | SortOrder
    users?: usersOrderByWithRelationInput
    source_user?: usersOrderByWithRelationInput
    stories?: storiesOrderByWithRelationInput
    chapters?: chaptersOrderByWithRelationInput
    comments?: commentsOrderByWithRelationInput
    _relevance?: notificationsOrderByRelevanceInput
  }

  export type notificationsWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: notificationsWhereInput | notificationsWhereInput[]
    OR?: notificationsWhereInput[]
    NOT?: notificationsWhereInput | notificationsWhereInput[]
    user_id?: IntFilter<"notifications"> | number
    source_user_id?: IntNullableFilter<"notifications"> | number | null
    type?: Enumnotifications_typeFilter<"notifications"> | $Enums.notifications_type
    title?: StringFilter<"notifications"> | string
    message?: StringFilter<"notifications"> | string
    is_read?: BoolFilter<"notifications"> | boolean
    created_at?: DateTimeFilter<"notifications"> | Date | string
    related_id?: StringNullableFilter<"notifications"> | string | null
    story_id?: StringNullableFilter<"notifications"> | string | null
    chapter_id?: StringNullableFilter<"notifications"> | string | null
    comment_id?: StringNullableFilter<"notifications"> | string | null
    users?: XOR<UsersScalarRelationFilter, usersWhereInput>
    source_user?: XOR<UsersNullableScalarRelationFilter, usersWhereInput> | null
    stories?: XOR<StoriesNullableScalarRelationFilter, storiesWhereInput> | null
    chapters?: XOR<ChaptersNullableScalarRelationFilter, chaptersWhereInput> | null
    comments?: XOR<CommentsNullableScalarRelationFilter, commentsWhereInput> | null
  }, "id">

  export type notificationsOrderByWithAggregationInput = {
    id?: SortOrder
    user_id?: SortOrder
    source_user_id?: SortOrderInput | SortOrder
    type?: SortOrder
    title?: SortOrder
    message?: SortOrder
    is_read?: SortOrder
    created_at?: SortOrder
    related_id?: SortOrderInput | SortOrder
    story_id?: SortOrderInput | SortOrder
    chapter_id?: SortOrderInput | SortOrder
    comment_id?: SortOrderInput | SortOrder
    _count?: notificationsCountOrderByAggregateInput
    _avg?: notificationsAvgOrderByAggregateInput
    _max?: notificationsMaxOrderByAggregateInput
    _min?: notificationsMinOrderByAggregateInput
    _sum?: notificationsSumOrderByAggregateInput
  }

  export type notificationsScalarWhereWithAggregatesInput = {
    AND?: notificationsScalarWhereWithAggregatesInput | notificationsScalarWhereWithAggregatesInput[]
    OR?: notificationsScalarWhereWithAggregatesInput[]
    NOT?: notificationsScalarWhereWithAggregatesInput | notificationsScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"notifications"> | string
    user_id?: IntWithAggregatesFilter<"notifications"> | number
    source_user_id?: IntNullableWithAggregatesFilter<"notifications"> | number | null
    type?: Enumnotifications_typeWithAggregatesFilter<"notifications"> | $Enums.notifications_type
    title?: StringWithAggregatesFilter<"notifications"> | string
    message?: StringWithAggregatesFilter<"notifications"> | string
    is_read?: BoolWithAggregatesFilter<"notifications"> | boolean
    created_at?: DateTimeWithAggregatesFilter<"notifications"> | Date | string
    related_id?: StringNullableWithAggregatesFilter<"notifications"> | string | null
    story_id?: StringNullableWithAggregatesFilter<"notifications"> | string | null
    chapter_id?: StringNullableWithAggregatesFilter<"notifications"> | string | null
    comment_id?: StringNullableWithAggregatesFilter<"notifications"> | string | null
  }

  export type user_rolesWhereInput = {
    AND?: user_rolesWhereInput | user_rolesWhereInput[]
    OR?: user_rolesWhereInput[]
    NOT?: user_rolesWhereInput | user_rolesWhereInput[]
    id?: StringFilter<"user_roles"> | string
    name?: Enumuser_roles_nameFilter<"user_roles"> | $Enums.user_roles_name
    users?: UsersListRelationFilter
  }

  export type user_rolesOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    users?: usersOrderByRelationAggregateInput
    _relevance?: user_rolesOrderByRelevanceInput
  }

  export type user_rolesWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    name?: $Enums.user_roles_name
    AND?: user_rolesWhereInput | user_rolesWhereInput[]
    OR?: user_rolesWhereInput[]
    NOT?: user_rolesWhereInput | user_rolesWhereInput[]
    users?: UsersListRelationFilter
  }, "id" | "name">

  export type user_rolesOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    _count?: user_rolesCountOrderByAggregateInput
    _max?: user_rolesMaxOrderByAggregateInput
    _min?: user_rolesMinOrderByAggregateInput
  }

  export type user_rolesScalarWhereWithAggregatesInput = {
    AND?: user_rolesScalarWhereWithAggregatesInput | user_rolesScalarWhereWithAggregatesInput[]
    OR?: user_rolesScalarWhereWithAggregatesInput[]
    NOT?: user_rolesScalarWhereWithAggregatesInput | user_rolesScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"user_roles"> | string
    name?: Enumuser_roles_nameWithAggregatesFilter<"user_roles"> | $Enums.user_roles_name
  }

  export type user_statusWhereInput = {
    AND?: user_statusWhereInput | user_statusWhereInput[]
    OR?: user_statusWhereInput[]
    NOT?: user_statusWhereInput | user_statusWhereInput[]
    id?: StringFilter<"user_status"> | string
    name?: Enumuser_status_nameFilter<"user_status"> | $Enums.user_status_name
    users?: UsersListRelationFilter
  }

  export type user_statusOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    users?: usersOrderByRelationAggregateInput
    _relevance?: user_statusOrderByRelevanceInput
  }

  export type user_statusWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    name?: $Enums.user_status_name
    AND?: user_statusWhereInput | user_statusWhereInput[]
    OR?: user_statusWhereInput[]
    NOT?: user_statusWhereInput | user_statusWhereInput[]
    users?: UsersListRelationFilter
  }, "id" | "name">

  export type user_statusOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    _count?: user_statusCountOrderByAggregateInput
    _max?: user_statusMaxOrderByAggregateInput
    _min?: user_statusMinOrderByAggregateInput
  }

  export type user_statusScalarWhereWithAggregatesInput = {
    AND?: user_statusScalarWhereWithAggregatesInput | user_statusScalarWhereWithAggregatesInput[]
    OR?: user_statusScalarWhereWithAggregatesInput[]
    NOT?: user_statusScalarWhereWithAggregatesInput | user_statusScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"user_status"> | string
    name?: Enumuser_status_nameWithAggregatesFilter<"user_status"> | $Enums.user_status_name
  }

  export type chaptersCreateInput = {
    id: string
    number: number
    title?: string | null
    pages: JsonNullValueInput | InputJsonValue
    created_at?: Date | string | null
    last_updated?: Date | string | null
    content: string
    stories: storiesCreateNestedOneWithoutChaptersInput
    history_reading?: history_readingCreateNestedManyWithoutChaptersInput
    notifications?: notificationsCreateNestedManyWithoutChaptersInput
  }

  export type chaptersUncheckedCreateInput = {
    id: string
    story_id: string
    number: number
    title?: string | null
    pages: JsonNullValueInput | InputJsonValue
    created_at?: Date | string | null
    last_updated?: Date | string | null
    content: string
    history_reading?: history_readingUncheckedCreateNestedManyWithoutChaptersInput
    notifications?: notificationsUncheckedCreateNestedManyWithoutChaptersInput
  }

  export type chaptersUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    number?: IntFieldUpdateOperationsInput | number
    title?: NullableStringFieldUpdateOperationsInput | string | null
    pages?: JsonNullValueInput | InputJsonValue
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    last_updated?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    content?: StringFieldUpdateOperationsInput | string
    stories?: storiesUpdateOneRequiredWithoutChaptersNestedInput
    history_reading?: history_readingUpdateManyWithoutChaptersNestedInput
    notifications?: notificationsUpdateManyWithoutChaptersNestedInput
  }

  export type chaptersUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    story_id?: StringFieldUpdateOperationsInput | string
    number?: IntFieldUpdateOperationsInput | number
    title?: NullableStringFieldUpdateOperationsInput | string | null
    pages?: JsonNullValueInput | InputJsonValue
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    last_updated?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    content?: StringFieldUpdateOperationsInput | string
    history_reading?: history_readingUncheckedUpdateManyWithoutChaptersNestedInput
    notifications?: notificationsUncheckedUpdateManyWithoutChaptersNestedInput
  }

  export type chaptersCreateManyInput = {
    id: string
    story_id: string
    number: number
    title?: string | null
    pages: JsonNullValueInput | InputJsonValue
    created_at?: Date | string | null
    last_updated?: Date | string | null
    content: string
  }

  export type chaptersUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    number?: IntFieldUpdateOperationsInput | number
    title?: NullableStringFieldUpdateOperationsInput | string | null
    pages?: JsonNullValueInput | InputJsonValue
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    last_updated?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    content?: StringFieldUpdateOperationsInput | string
  }

  export type chaptersUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    story_id?: StringFieldUpdateOperationsInput | string
    number?: IntFieldUpdateOperationsInput | number
    title?: NullableStringFieldUpdateOperationsInput | string | null
    pages?: JsonNullValueInput | InputJsonValue
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    last_updated?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    content?: StringFieldUpdateOperationsInput | string
  }

  export type genresCreateInput = {
    id: string
    name: string
    slug: string
    story_genres?: story_genresCreateNestedManyWithoutGenresInput
  }

  export type genresUncheckedCreateInput = {
    id: string
    name: string
    slug: string
    story_genres?: story_genresUncheckedCreateNestedManyWithoutGenresInput
  }

  export type genresUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    story_genres?: story_genresUpdateManyWithoutGenresNestedInput
  }

  export type genresUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    story_genres?: story_genresUncheckedUpdateManyWithoutGenresNestedInput
  }

  export type genresCreateManyInput = {
    id: string
    name: string
    slug: string
  }

  export type genresUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
  }

  export type genresUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
  }

  export type storiesCreateInput = {
    id: string
    slug: string
    title: string
    summary?: string | null
    cover?: string | null
    author?: string | null
    status?: $Enums.stories_status | null
    rating?: Decimal | DecimalJsLike | number | string | null
    total_views?: bigint | number | null
    bookmark_count?: number | null
    total_chapters?: number | null
    created_at?: Date | string | null
    last_updated?: Date | string | null
    alternative_title?: string | null
    story_type: $Enums.stories_story_type
    rating_average?: Decimal | DecimalJsLike | number | string | null
    chapters?: chaptersCreateNestedManyWithoutStoriesInput
    story_genres?: story_genresCreateNestedManyWithoutStoriesInput
    bookmarks?: bookmarksCreateNestedManyWithoutStoriesInput
    ratings?: ratingsCreateNestedManyWithoutStoriesInput
    history_reading?: history_readingCreateNestedManyWithoutStoriesInput
    comments?: commentsCreateNestedManyWithoutStoriesInput
    notifications?: notificationsCreateNestedManyWithoutStoriesInput
  }

  export type storiesUncheckedCreateInput = {
    id: string
    slug: string
    title: string
    summary?: string | null
    cover?: string | null
    author?: string | null
    status?: $Enums.stories_status | null
    rating?: Decimal | DecimalJsLike | number | string | null
    total_views?: bigint | number | null
    bookmark_count?: number | null
    total_chapters?: number | null
    created_at?: Date | string | null
    last_updated?: Date | string | null
    alternative_title?: string | null
    story_type: $Enums.stories_story_type
    rating_average?: Decimal | DecimalJsLike | number | string | null
    chapters?: chaptersUncheckedCreateNestedManyWithoutStoriesInput
    story_genres?: story_genresUncheckedCreateNestedManyWithoutStoriesInput
    bookmarks?: bookmarksUncheckedCreateNestedManyWithoutStoriesInput
    ratings?: ratingsUncheckedCreateNestedManyWithoutStoriesInput
    history_reading?: history_readingUncheckedCreateNestedManyWithoutStoriesInput
    comments?: commentsUncheckedCreateNestedManyWithoutStoriesInput
    notifications?: notificationsUncheckedCreateNestedManyWithoutStoriesInput
  }

  export type storiesUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    cover?: NullableStringFieldUpdateOperationsInput | string | null
    author?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumstories_statusFieldUpdateOperationsInput | $Enums.stories_status | null
    rating?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    total_views?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    bookmark_count?: NullableIntFieldUpdateOperationsInput | number | null
    total_chapters?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    last_updated?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    alternative_title?: NullableStringFieldUpdateOperationsInput | string | null
    story_type?: Enumstories_story_typeFieldUpdateOperationsInput | $Enums.stories_story_type
    rating_average?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    chapters?: chaptersUpdateManyWithoutStoriesNestedInput
    story_genres?: story_genresUpdateManyWithoutStoriesNestedInput
    bookmarks?: bookmarksUpdateManyWithoutStoriesNestedInput
    ratings?: ratingsUpdateManyWithoutStoriesNestedInput
    history_reading?: history_readingUpdateManyWithoutStoriesNestedInput
    comments?: commentsUpdateManyWithoutStoriesNestedInput
    notifications?: notificationsUpdateManyWithoutStoriesNestedInput
  }

  export type storiesUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    cover?: NullableStringFieldUpdateOperationsInput | string | null
    author?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumstories_statusFieldUpdateOperationsInput | $Enums.stories_status | null
    rating?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    total_views?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    bookmark_count?: NullableIntFieldUpdateOperationsInput | number | null
    total_chapters?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    last_updated?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    alternative_title?: NullableStringFieldUpdateOperationsInput | string | null
    story_type?: Enumstories_story_typeFieldUpdateOperationsInput | $Enums.stories_story_type
    rating_average?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    chapters?: chaptersUncheckedUpdateManyWithoutStoriesNestedInput
    story_genres?: story_genresUncheckedUpdateManyWithoutStoriesNestedInput
    bookmarks?: bookmarksUncheckedUpdateManyWithoutStoriesNestedInput
    ratings?: ratingsUncheckedUpdateManyWithoutStoriesNestedInput
    history_reading?: history_readingUncheckedUpdateManyWithoutStoriesNestedInput
    comments?: commentsUncheckedUpdateManyWithoutStoriesNestedInput
    notifications?: notificationsUncheckedUpdateManyWithoutStoriesNestedInput
  }

  export type storiesCreateManyInput = {
    id: string
    slug: string
    title: string
    summary?: string | null
    cover?: string | null
    author?: string | null
    status?: $Enums.stories_status | null
    rating?: Decimal | DecimalJsLike | number | string | null
    total_views?: bigint | number | null
    bookmark_count?: number | null
    total_chapters?: number | null
    created_at?: Date | string | null
    last_updated?: Date | string | null
    alternative_title?: string | null
    story_type: $Enums.stories_story_type
    rating_average?: Decimal | DecimalJsLike | number | string | null
  }

  export type storiesUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    cover?: NullableStringFieldUpdateOperationsInput | string | null
    author?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumstories_statusFieldUpdateOperationsInput | $Enums.stories_status | null
    rating?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    total_views?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    bookmark_count?: NullableIntFieldUpdateOperationsInput | number | null
    total_chapters?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    last_updated?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    alternative_title?: NullableStringFieldUpdateOperationsInput | string | null
    story_type?: Enumstories_story_typeFieldUpdateOperationsInput | $Enums.stories_story_type
    rating_average?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
  }

  export type storiesUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    cover?: NullableStringFieldUpdateOperationsInput | string | null
    author?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumstories_statusFieldUpdateOperationsInput | $Enums.stories_status | null
    rating?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    total_views?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    bookmark_count?: NullableIntFieldUpdateOperationsInput | number | null
    total_chapters?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    last_updated?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    alternative_title?: NullableStringFieldUpdateOperationsInput | string | null
    story_type?: Enumstories_story_typeFieldUpdateOperationsInput | $Enums.stories_story_type
    rating_average?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
  }

  export type story_genresCreateInput = {
    id: string
    stories: storiesCreateNestedOneWithoutStory_genresInput
    genres: genresCreateNestedOneWithoutStory_genresInput
  }

  export type story_genresUncheckedCreateInput = {
    id: string
    story_id: string
    genre_id: string
  }

  export type story_genresUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    stories?: storiesUpdateOneRequiredWithoutStory_genresNestedInput
    genres?: genresUpdateOneRequiredWithoutStory_genresNestedInput
  }

  export type story_genresUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    story_id?: StringFieldUpdateOperationsInput | string
    genre_id?: StringFieldUpdateOperationsInput | string
  }

  export type story_genresCreateManyInput = {
    id: string
    story_id: string
    genre_id: string
  }

  export type story_genresUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
  }

  export type story_genresUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    story_id?: StringFieldUpdateOperationsInput | string
    genre_id?: StringFieldUpdateOperationsInput | string
  }

  export type usersCreateInput = {
    userName: string
    email: string
    avatar?: string | null
    create_at: Date | string
    last_update: Date | string
    password: string
    roles: user_rolesCreateNestedOneWithoutUsersInput
    statuses: user_statusCreateNestedOneWithoutUsersInput
    refresh_tokens?: refresh_tokensCreateNestedManyWithoutUsersInput
    history_reading?: history_readingCreateNestedManyWithoutUsersInput
    bookmarks?: bookmarksCreateNestedManyWithoutUsersInput
    ratings?: ratingsCreateNestedManyWithoutUsersInput
    comments?: commentsCreateNestedManyWithoutUsersInput
    notifications?: notificationsCreateNestedManyWithoutUsersInput
    source_notifications?: notificationsCreateNestedManyWithoutSource_userInput
  }

  export type usersUncheckedCreateInput = {
    idUser?: number
    userName: string
    email: string
    avatar?: string | null
    create_at: Date | string
    last_update: Date | string
    password: string
    role_id: string
    status_id: string
    refresh_tokens?: refresh_tokensUncheckedCreateNestedManyWithoutUsersInput
    history_reading?: history_readingUncheckedCreateNestedManyWithoutUsersInput
    bookmarks?: bookmarksUncheckedCreateNestedManyWithoutUsersInput
    ratings?: ratingsUncheckedCreateNestedManyWithoutUsersInput
    comments?: commentsUncheckedCreateNestedManyWithoutUsersInput
    notifications?: notificationsUncheckedCreateNestedManyWithoutUsersInput
    source_notifications?: notificationsUncheckedCreateNestedManyWithoutSource_userInput
  }

  export type usersUpdateInput = {
    userName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    create_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_update?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
    roles?: user_rolesUpdateOneRequiredWithoutUsersNestedInput
    statuses?: user_statusUpdateOneRequiredWithoutUsersNestedInput
    refresh_tokens?: refresh_tokensUpdateManyWithoutUsersNestedInput
    history_reading?: history_readingUpdateManyWithoutUsersNestedInput
    bookmarks?: bookmarksUpdateManyWithoutUsersNestedInput
    ratings?: ratingsUpdateManyWithoutUsersNestedInput
    comments?: commentsUpdateManyWithoutUsersNestedInput
    notifications?: notificationsUpdateManyWithoutUsersNestedInput
    source_notifications?: notificationsUpdateManyWithoutSource_userNestedInput
  }

  export type usersUncheckedUpdateInput = {
    idUser?: IntFieldUpdateOperationsInput | number
    userName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    create_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_update?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
    role_id?: StringFieldUpdateOperationsInput | string
    status_id?: StringFieldUpdateOperationsInput | string
    refresh_tokens?: refresh_tokensUncheckedUpdateManyWithoutUsersNestedInput
    history_reading?: history_readingUncheckedUpdateManyWithoutUsersNestedInput
    bookmarks?: bookmarksUncheckedUpdateManyWithoutUsersNestedInput
    ratings?: ratingsUncheckedUpdateManyWithoutUsersNestedInput
    comments?: commentsUncheckedUpdateManyWithoutUsersNestedInput
    notifications?: notificationsUncheckedUpdateManyWithoutUsersNestedInput
    source_notifications?: notificationsUncheckedUpdateManyWithoutSource_userNestedInput
  }

  export type usersCreateManyInput = {
    idUser?: number
    userName: string
    email: string
    avatar?: string | null
    create_at: Date | string
    last_update: Date | string
    password: string
    role_id: string
    status_id: string
  }

  export type usersUpdateManyMutationInput = {
    userName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    create_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_update?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
  }

  export type usersUncheckedUpdateManyInput = {
    idUser?: IntFieldUpdateOperationsInput | number
    userName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    create_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_update?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
    role_id?: StringFieldUpdateOperationsInput | string
    status_id?: StringFieldUpdateOperationsInput | string
  }

  export type refresh_tokensCreateInput = {
    id: string
    token_hash: string
    expires_at: Date | string
    revoked_at?: Date | string | null
    created_at?: Date | string
    users: usersCreateNestedOneWithoutRefresh_tokensInput
  }

  export type refresh_tokensUncheckedCreateInput = {
    id: string
    token_hash: string
    user_id: number
    expires_at: Date | string
    revoked_at?: Date | string | null
    created_at?: Date | string
  }

  export type refresh_tokensUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    token_hash?: StringFieldUpdateOperationsInput | string
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    revoked_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: usersUpdateOneRequiredWithoutRefresh_tokensNestedInput
  }

  export type refresh_tokensUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    token_hash?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    revoked_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type refresh_tokensCreateManyInput = {
    id: string
    token_hash: string
    user_id: number
    expires_at: Date | string
    revoked_at?: Date | string | null
    created_at?: Date | string
  }

  export type refresh_tokensUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    token_hash?: StringFieldUpdateOperationsInput | string
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    revoked_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type refresh_tokensUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    token_hash?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    revoked_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type history_readingCreateInput = {
    id: string
    last_read_at: Date | string
    users: usersCreateNestedOneWithoutHistory_readingInput
    stories: storiesCreateNestedOneWithoutHistory_readingInput
    chapters: chaptersCreateNestedOneWithoutHistory_readingInput
  }

  export type history_readingUncheckedCreateInput = {
    id: string
    user_id: number
    story_id: string
    chapter_id: string
    last_read_at: Date | string
  }

  export type history_readingUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    last_read_at?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: usersUpdateOneRequiredWithoutHistory_readingNestedInput
    stories?: storiesUpdateOneRequiredWithoutHistory_readingNestedInput
    chapters?: chaptersUpdateOneRequiredWithoutHistory_readingNestedInput
  }

  export type history_readingUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    story_id?: StringFieldUpdateOperationsInput | string
    chapter_id?: StringFieldUpdateOperationsInput | string
    last_read_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type history_readingCreateManyInput = {
    id: string
    user_id: number
    story_id: string
    chapter_id: string
    last_read_at: Date | string
  }

  export type history_readingUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    last_read_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type history_readingUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    story_id?: StringFieldUpdateOperationsInput | string
    chapter_id?: StringFieldUpdateOperationsInput | string
    last_read_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type bookmarksCreateInput = {
    id: string
    created_at?: Date | string
    last_updated?: Date | string
    users: usersCreateNestedOneWithoutBookmarksInput
    stories: storiesCreateNestedOneWithoutBookmarksInput
  }

  export type bookmarksUncheckedCreateInput = {
    id: string
    user_id: number
    created_at?: Date | string
    last_updated?: Date | string
    story_id: string
  }

  export type bookmarksUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_updated?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: usersUpdateOneRequiredWithoutBookmarksNestedInput
    stories?: storiesUpdateOneRequiredWithoutBookmarksNestedInput
  }

  export type bookmarksUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_updated?: DateTimeFieldUpdateOperationsInput | Date | string
    story_id?: StringFieldUpdateOperationsInput | string
  }

  export type bookmarksCreateManyInput = {
    id: string
    user_id: number
    created_at?: Date | string
    last_updated?: Date | string
    story_id: string
  }

  export type bookmarksUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_updated?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type bookmarksUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_updated?: DateTimeFieldUpdateOperationsInput | Date | string
    story_id?: StringFieldUpdateOperationsInput | string
  }

  export type ratingsCreateInput = {
    id: string
    score: number
    created_at?: Date | string
    last_updated?: Date | string
    users: usersCreateNestedOneWithoutRatingsInput
    stories: storiesCreateNestedOneWithoutRatingsInput
  }

  export type ratingsUncheckedCreateInput = {
    id: string
    score: number
    created_at?: Date | string
    last_updated?: Date | string
    user_id: number
    story_id: string
  }

  export type ratingsUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    score?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_updated?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: usersUpdateOneRequiredWithoutRatingsNestedInput
    stories?: storiesUpdateOneRequiredWithoutRatingsNestedInput
  }

  export type ratingsUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    score?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_updated?: DateTimeFieldUpdateOperationsInput | Date | string
    user_id?: IntFieldUpdateOperationsInput | number
    story_id?: StringFieldUpdateOperationsInput | string
  }

  export type ratingsCreateManyInput = {
    id: string
    score: number
    created_at?: Date | string
    last_updated?: Date | string
    user_id: number
    story_id: string
  }

  export type ratingsUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    score?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_updated?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ratingsUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    score?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_updated?: DateTimeFieldUpdateOperationsInput | Date | string
    user_id?: IntFieldUpdateOperationsInput | number
    story_id?: StringFieldUpdateOperationsInput | string
  }

  export type commentsCreateInput = {
    id: string
    content: string
    created_at?: Date | string
    users: usersCreateNestedOneWithoutCommentsInput
    stories: storiesCreateNestedOneWithoutCommentsInput
    parent?: commentsCreateNestedOneWithoutRepliesInput
    replies?: commentsCreateNestedManyWithoutParentInput
    notifications?: notificationsCreateNestedManyWithoutCommentsInput
  }

  export type commentsUncheckedCreateInput = {
    id: string
    user_id: number
    story_id: string
    parent_id?: string | null
    content: string
    created_at?: Date | string
    replies?: commentsUncheckedCreateNestedManyWithoutParentInput
    notifications?: notificationsUncheckedCreateNestedManyWithoutCommentsInput
  }

  export type commentsUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: usersUpdateOneRequiredWithoutCommentsNestedInput
    stories?: storiesUpdateOneRequiredWithoutCommentsNestedInput
    parent?: commentsUpdateOneWithoutRepliesNestedInput
    replies?: commentsUpdateManyWithoutParentNestedInput
    notifications?: notificationsUpdateManyWithoutCommentsNestedInput
  }

  export type commentsUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    story_id?: StringFieldUpdateOperationsInput | string
    parent_id?: NullableStringFieldUpdateOperationsInput | string | null
    content?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    replies?: commentsUncheckedUpdateManyWithoutParentNestedInput
    notifications?: notificationsUncheckedUpdateManyWithoutCommentsNestedInput
  }

  export type commentsCreateManyInput = {
    id: string
    user_id: number
    story_id: string
    parent_id?: string | null
    content: string
    created_at?: Date | string
  }

  export type commentsUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type commentsUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    story_id?: StringFieldUpdateOperationsInput | string
    parent_id?: NullableStringFieldUpdateOperationsInput | string | null
    content?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type notificationsCreateInput = {
    id: string
    type: $Enums.notifications_type
    title: string
    message: string
    is_read?: boolean
    created_at?: Date | string
    related_id?: string | null
    users: usersCreateNestedOneWithoutNotificationsInput
    source_user?: usersCreateNestedOneWithoutSource_notificationsInput
    stories?: storiesCreateNestedOneWithoutNotificationsInput
    chapters?: chaptersCreateNestedOneWithoutNotificationsInput
    comments?: commentsCreateNestedOneWithoutNotificationsInput
  }

  export type notificationsUncheckedCreateInput = {
    id: string
    user_id: number
    source_user_id?: number | null
    type: $Enums.notifications_type
    title: string
    message: string
    is_read?: boolean
    created_at?: Date | string
    related_id?: string | null
    story_id?: string | null
    chapter_id?: string | null
    comment_id?: string | null
  }

  export type notificationsUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    is_read?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    related_id?: NullableStringFieldUpdateOperationsInput | string | null
    users?: usersUpdateOneRequiredWithoutNotificationsNestedInput
    source_user?: usersUpdateOneWithoutSource_notificationsNestedInput
    stories?: storiesUpdateOneWithoutNotificationsNestedInput
    chapters?: chaptersUpdateOneWithoutNotificationsNestedInput
    comments?: commentsUpdateOneWithoutNotificationsNestedInput
  }

  export type notificationsUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    source_user_id?: NullableIntFieldUpdateOperationsInput | number | null
    type?: Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    is_read?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    related_id?: NullableStringFieldUpdateOperationsInput | string | null
    story_id?: NullableStringFieldUpdateOperationsInput | string | null
    chapter_id?: NullableStringFieldUpdateOperationsInput | string | null
    comment_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type notificationsCreateManyInput = {
    id: string
    user_id: number
    source_user_id?: number | null
    type: $Enums.notifications_type
    title: string
    message: string
    is_read?: boolean
    created_at?: Date | string
    related_id?: string | null
    story_id?: string | null
    chapter_id?: string | null
    comment_id?: string | null
  }

  export type notificationsUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    is_read?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    related_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type notificationsUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    source_user_id?: NullableIntFieldUpdateOperationsInput | number | null
    type?: Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    is_read?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    related_id?: NullableStringFieldUpdateOperationsInput | string | null
    story_id?: NullableStringFieldUpdateOperationsInput | string | null
    chapter_id?: NullableStringFieldUpdateOperationsInput | string | null
    comment_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type user_rolesCreateInput = {
    id: string
    name: $Enums.user_roles_name
    users?: usersCreateNestedManyWithoutRolesInput
  }

  export type user_rolesUncheckedCreateInput = {
    id: string
    name: $Enums.user_roles_name
    users?: usersUncheckedCreateNestedManyWithoutRolesInput
  }

  export type user_rolesUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: Enumuser_roles_nameFieldUpdateOperationsInput | $Enums.user_roles_name
    users?: usersUpdateManyWithoutRolesNestedInput
  }

  export type user_rolesUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: Enumuser_roles_nameFieldUpdateOperationsInput | $Enums.user_roles_name
    users?: usersUncheckedUpdateManyWithoutRolesNestedInput
  }

  export type user_rolesCreateManyInput = {
    id: string
    name: $Enums.user_roles_name
  }

  export type user_rolesUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: Enumuser_roles_nameFieldUpdateOperationsInput | $Enums.user_roles_name
  }

  export type user_rolesUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: Enumuser_roles_nameFieldUpdateOperationsInput | $Enums.user_roles_name
  }

  export type user_statusCreateInput = {
    id: string
    name: $Enums.user_status_name
    users?: usersCreateNestedManyWithoutStatusesInput
  }

  export type user_statusUncheckedCreateInput = {
    id: string
    name: $Enums.user_status_name
    users?: usersUncheckedCreateNestedManyWithoutStatusesInput
  }

  export type user_statusUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: Enumuser_status_nameFieldUpdateOperationsInput | $Enums.user_status_name
    users?: usersUpdateManyWithoutStatusesNestedInput
  }

  export type user_statusUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: Enumuser_status_nameFieldUpdateOperationsInput | $Enums.user_status_name
    users?: usersUncheckedUpdateManyWithoutStatusesNestedInput
  }

  export type user_statusCreateManyInput = {
    id: string
    name: $Enums.user_status_name
  }

  export type user_statusUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: Enumuser_status_nameFieldUpdateOperationsInput | $Enums.user_status_name
  }

  export type user_statusUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: Enumuser_status_nameFieldUpdateOperationsInput | $Enums.user_status_name
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue
    lte?: InputJsonValue
    gt?: InputJsonValue
    gte?: InputJsonValue
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type StoriesScalarRelationFilter = {
    is?: storiesWhereInput
    isNot?: storiesWhereInput
  }

  export type History_readingListRelationFilter = {
    every?: history_readingWhereInput
    some?: history_readingWhereInput
    none?: history_readingWhereInput
  }

  export type NotificationsListRelationFilter = {
    every?: notificationsWhereInput
    some?: notificationsWhereInput
    none?: notificationsWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type history_readingOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type notificationsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type chaptersOrderByRelevanceInput = {
    fields: chaptersOrderByRelevanceFieldEnum | chaptersOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type chaptersStory_idNumberCompoundUniqueInput = {
    story_id: string
    number: number
  }

  export type chaptersCountOrderByAggregateInput = {
    id?: SortOrder
    story_id?: SortOrder
    number?: SortOrder
    title?: SortOrder
    pages?: SortOrder
    created_at?: SortOrder
    last_updated?: SortOrder
    content?: SortOrder
  }

  export type chaptersAvgOrderByAggregateInput = {
    number?: SortOrder
  }

  export type chaptersMaxOrderByAggregateInput = {
    id?: SortOrder
    story_id?: SortOrder
    number?: SortOrder
    title?: SortOrder
    created_at?: SortOrder
    last_updated?: SortOrder
    content?: SortOrder
  }

  export type chaptersMinOrderByAggregateInput = {
    id?: SortOrder
    story_id?: SortOrder
    number?: SortOrder
    title?: SortOrder
    created_at?: SortOrder
    last_updated?: SortOrder
    content?: SortOrder
  }

  export type chaptersSumOrderByAggregateInput = {
    number?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue
    lte?: InputJsonValue
    gt?: InputJsonValue
    gte?: InputJsonValue
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type Story_genresListRelationFilter = {
    every?: story_genresWhereInput
    some?: story_genresWhereInput
    none?: story_genresWhereInput
  }

  export type story_genresOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type genresOrderByRelevanceInput = {
    fields: genresOrderByRelevanceFieldEnum | genresOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type genresCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
  }

  export type genresMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
  }

  export type genresMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    slug?: SortOrder
  }

  export type Enumstories_statusNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.stories_status | Enumstories_statusFieldRefInput<$PrismaModel> | null
    in?: $Enums.stories_status[] | null
    notIn?: $Enums.stories_status[] | null
    not?: NestedEnumstories_statusNullableFilter<$PrismaModel> | $Enums.stories_status | null
  }

  export type DecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type BigIntNullableFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | null
    notIn?: bigint[] | number[] | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableFilter<$PrismaModel> | bigint | number | null
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type Enumstories_story_typeFilter<$PrismaModel = never> = {
    equals?: $Enums.stories_story_type | Enumstories_story_typeFieldRefInput<$PrismaModel>
    in?: $Enums.stories_story_type[]
    notIn?: $Enums.stories_story_type[]
    not?: NestedEnumstories_story_typeFilter<$PrismaModel> | $Enums.stories_story_type
  }

  export type ChaptersListRelationFilter = {
    every?: chaptersWhereInput
    some?: chaptersWhereInput
    none?: chaptersWhereInput
  }

  export type BookmarksListRelationFilter = {
    every?: bookmarksWhereInput
    some?: bookmarksWhereInput
    none?: bookmarksWhereInput
  }

  export type RatingsListRelationFilter = {
    every?: ratingsWhereInput
    some?: ratingsWhereInput
    none?: ratingsWhereInput
  }

  export type CommentsListRelationFilter = {
    every?: commentsWhereInput
    some?: commentsWhereInput
    none?: commentsWhereInput
  }

  export type chaptersOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type bookmarksOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ratingsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type commentsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type storiesOrderByRelevanceInput = {
    fields: storiesOrderByRelevanceFieldEnum | storiesOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type storiesCountOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    summary?: SortOrder
    cover?: SortOrder
    author?: SortOrder
    status?: SortOrder
    rating?: SortOrder
    total_views?: SortOrder
    bookmark_count?: SortOrder
    total_chapters?: SortOrder
    created_at?: SortOrder
    last_updated?: SortOrder
    alternative_title?: SortOrder
    story_type?: SortOrder
    rating_average?: SortOrder
  }

  export type storiesAvgOrderByAggregateInput = {
    rating?: SortOrder
    total_views?: SortOrder
    bookmark_count?: SortOrder
    total_chapters?: SortOrder
    rating_average?: SortOrder
  }

  export type storiesMaxOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    summary?: SortOrder
    cover?: SortOrder
    author?: SortOrder
    status?: SortOrder
    rating?: SortOrder
    total_views?: SortOrder
    bookmark_count?: SortOrder
    total_chapters?: SortOrder
    created_at?: SortOrder
    last_updated?: SortOrder
    alternative_title?: SortOrder
    story_type?: SortOrder
    rating_average?: SortOrder
  }

  export type storiesMinOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    summary?: SortOrder
    cover?: SortOrder
    author?: SortOrder
    status?: SortOrder
    rating?: SortOrder
    total_views?: SortOrder
    bookmark_count?: SortOrder
    total_chapters?: SortOrder
    created_at?: SortOrder
    last_updated?: SortOrder
    alternative_title?: SortOrder
    story_type?: SortOrder
    rating_average?: SortOrder
  }

  export type storiesSumOrderByAggregateInput = {
    rating?: SortOrder
    total_views?: SortOrder
    bookmark_count?: SortOrder
    total_chapters?: SortOrder
    rating_average?: SortOrder
  }

  export type Enumstories_statusNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.stories_status | Enumstories_statusFieldRefInput<$PrismaModel> | null
    in?: $Enums.stories_status[] | null
    notIn?: $Enums.stories_status[] | null
    not?: NestedEnumstories_statusNullableWithAggregatesFilter<$PrismaModel> | $Enums.stories_status | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumstories_statusNullableFilter<$PrismaModel>
    _max?: NestedEnumstories_statusNullableFilter<$PrismaModel>
  }

  export type DecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type BigIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | null
    notIn?: bigint[] | number[] | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableWithAggregatesFilter<$PrismaModel> | bigint | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedBigIntNullableFilter<$PrismaModel>
    _min?: NestedBigIntNullableFilter<$PrismaModel>
    _max?: NestedBigIntNullableFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type Enumstories_story_typeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.stories_story_type | Enumstories_story_typeFieldRefInput<$PrismaModel>
    in?: $Enums.stories_story_type[]
    notIn?: $Enums.stories_story_type[]
    not?: NestedEnumstories_story_typeWithAggregatesFilter<$PrismaModel> | $Enums.stories_story_type
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumstories_story_typeFilter<$PrismaModel>
    _max?: NestedEnumstories_story_typeFilter<$PrismaModel>
  }

  export type GenresScalarRelationFilter = {
    is?: genresWhereInput
    isNot?: genresWhereInput
  }

  export type story_genresOrderByRelevanceInput = {
    fields: story_genresOrderByRelevanceFieldEnum | story_genresOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type story_genresStory_idGenre_idCompoundUniqueInput = {
    story_id: string
    genre_id: string
  }

  export type story_genresCountOrderByAggregateInput = {
    id?: SortOrder
    story_id?: SortOrder
    genre_id?: SortOrder
  }

  export type story_genresMaxOrderByAggregateInput = {
    id?: SortOrder
    story_id?: SortOrder
    genre_id?: SortOrder
  }

  export type story_genresMinOrderByAggregateInput = {
    id?: SortOrder
    story_id?: SortOrder
    genre_id?: SortOrder
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type User_rolesScalarRelationFilter = {
    is?: user_rolesWhereInput
    isNot?: user_rolesWhereInput
  }

  export type User_statusScalarRelationFilter = {
    is?: user_statusWhereInput
    isNot?: user_statusWhereInput
  }

  export type Refresh_tokensListRelationFilter = {
    every?: refresh_tokensWhereInput
    some?: refresh_tokensWhereInput
    none?: refresh_tokensWhereInput
  }

  export type refresh_tokensOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type usersOrderByRelevanceInput = {
    fields: usersOrderByRelevanceFieldEnum | usersOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type usersCountOrderByAggregateInput = {
    idUser?: SortOrder
    userName?: SortOrder
    email?: SortOrder
    avatar?: SortOrder
    create_at?: SortOrder
    last_update?: SortOrder
    password?: SortOrder
    role_id?: SortOrder
    status_id?: SortOrder
  }

  export type usersAvgOrderByAggregateInput = {
    idUser?: SortOrder
  }

  export type usersMaxOrderByAggregateInput = {
    idUser?: SortOrder
    userName?: SortOrder
    email?: SortOrder
    avatar?: SortOrder
    create_at?: SortOrder
    last_update?: SortOrder
    password?: SortOrder
    role_id?: SortOrder
    status_id?: SortOrder
  }

  export type usersMinOrderByAggregateInput = {
    idUser?: SortOrder
    userName?: SortOrder
    email?: SortOrder
    avatar?: SortOrder
    create_at?: SortOrder
    last_update?: SortOrder
    password?: SortOrder
    role_id?: SortOrder
    status_id?: SortOrder
  }

  export type usersSumOrderByAggregateInput = {
    idUser?: SortOrder
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type UsersScalarRelationFilter = {
    is?: usersWhereInput
    isNot?: usersWhereInput
  }

  export type refresh_tokensOrderByRelevanceInput = {
    fields: refresh_tokensOrderByRelevanceFieldEnum | refresh_tokensOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type refresh_tokensCountOrderByAggregateInput = {
    id?: SortOrder
    token_hash?: SortOrder
    user_id?: SortOrder
    expires_at?: SortOrder
    revoked_at?: SortOrder
    created_at?: SortOrder
  }

  export type refresh_tokensAvgOrderByAggregateInput = {
    user_id?: SortOrder
  }

  export type refresh_tokensMaxOrderByAggregateInput = {
    id?: SortOrder
    token_hash?: SortOrder
    user_id?: SortOrder
    expires_at?: SortOrder
    revoked_at?: SortOrder
    created_at?: SortOrder
  }

  export type refresh_tokensMinOrderByAggregateInput = {
    id?: SortOrder
    token_hash?: SortOrder
    user_id?: SortOrder
    expires_at?: SortOrder
    revoked_at?: SortOrder
    created_at?: SortOrder
  }

  export type refresh_tokensSumOrderByAggregateInput = {
    user_id?: SortOrder
  }

  export type ChaptersScalarRelationFilter = {
    is?: chaptersWhereInput
    isNot?: chaptersWhereInput
  }

  export type history_readingOrderByRelevanceInput = {
    fields: history_readingOrderByRelevanceFieldEnum | history_readingOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type history_readingUser_idStory_idCompoundUniqueInput = {
    user_id: number
    story_id: string
  }

  export type history_readingCountOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    story_id?: SortOrder
    chapter_id?: SortOrder
    last_read_at?: SortOrder
  }

  export type history_readingAvgOrderByAggregateInput = {
    user_id?: SortOrder
  }

  export type history_readingMaxOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    story_id?: SortOrder
    chapter_id?: SortOrder
    last_read_at?: SortOrder
  }

  export type history_readingMinOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    story_id?: SortOrder
    chapter_id?: SortOrder
    last_read_at?: SortOrder
  }

  export type history_readingSumOrderByAggregateInput = {
    user_id?: SortOrder
  }

  export type bookmarksOrderByRelevanceInput = {
    fields: bookmarksOrderByRelevanceFieldEnum | bookmarksOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type bookmarksUser_idStory_idCompoundUniqueInput = {
    user_id: number
    story_id: string
  }

  export type bookmarksCountOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    created_at?: SortOrder
    last_updated?: SortOrder
    story_id?: SortOrder
  }

  export type bookmarksAvgOrderByAggregateInput = {
    user_id?: SortOrder
  }

  export type bookmarksMaxOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    created_at?: SortOrder
    last_updated?: SortOrder
    story_id?: SortOrder
  }

  export type bookmarksMinOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    created_at?: SortOrder
    last_updated?: SortOrder
    story_id?: SortOrder
  }

  export type bookmarksSumOrderByAggregateInput = {
    user_id?: SortOrder
  }

  export type ratingsOrderByRelevanceInput = {
    fields: ratingsOrderByRelevanceFieldEnum | ratingsOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type ratingsUser_idStory_idCompoundUniqueInput = {
    user_id: number
    story_id: string
  }

  export type ratingsCountOrderByAggregateInput = {
    id?: SortOrder
    score?: SortOrder
    created_at?: SortOrder
    last_updated?: SortOrder
    user_id?: SortOrder
    story_id?: SortOrder
  }

  export type ratingsAvgOrderByAggregateInput = {
    score?: SortOrder
    user_id?: SortOrder
  }

  export type ratingsMaxOrderByAggregateInput = {
    id?: SortOrder
    score?: SortOrder
    created_at?: SortOrder
    last_updated?: SortOrder
    user_id?: SortOrder
    story_id?: SortOrder
  }

  export type ratingsMinOrderByAggregateInput = {
    id?: SortOrder
    score?: SortOrder
    created_at?: SortOrder
    last_updated?: SortOrder
    user_id?: SortOrder
    story_id?: SortOrder
  }

  export type ratingsSumOrderByAggregateInput = {
    score?: SortOrder
    user_id?: SortOrder
  }

  export type CommentsNullableScalarRelationFilter = {
    is?: commentsWhereInput | null
    isNot?: commentsWhereInput | null
  }

  export type commentsOrderByRelevanceInput = {
    fields: commentsOrderByRelevanceFieldEnum | commentsOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type commentsCountOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    story_id?: SortOrder
    parent_id?: SortOrder
    content?: SortOrder
    created_at?: SortOrder
  }

  export type commentsAvgOrderByAggregateInput = {
    user_id?: SortOrder
  }

  export type commentsMaxOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    story_id?: SortOrder
    parent_id?: SortOrder
    content?: SortOrder
    created_at?: SortOrder
  }

  export type commentsMinOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    story_id?: SortOrder
    parent_id?: SortOrder
    content?: SortOrder
    created_at?: SortOrder
  }

  export type commentsSumOrderByAggregateInput = {
    user_id?: SortOrder
  }

  export type Enumnotifications_typeFilter<$PrismaModel = never> = {
    equals?: $Enums.notifications_type | Enumnotifications_typeFieldRefInput<$PrismaModel>
    in?: $Enums.notifications_type[]
    notIn?: $Enums.notifications_type[]
    not?: NestedEnumnotifications_typeFilter<$PrismaModel> | $Enums.notifications_type
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type UsersNullableScalarRelationFilter = {
    is?: usersWhereInput | null
    isNot?: usersWhereInput | null
  }

  export type StoriesNullableScalarRelationFilter = {
    is?: storiesWhereInput | null
    isNot?: storiesWhereInput | null
  }

  export type ChaptersNullableScalarRelationFilter = {
    is?: chaptersWhereInput | null
    isNot?: chaptersWhereInput | null
  }

  export type notificationsOrderByRelevanceInput = {
    fields: notificationsOrderByRelevanceFieldEnum | notificationsOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type notificationsCountOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    source_user_id?: SortOrder
    type?: SortOrder
    title?: SortOrder
    message?: SortOrder
    is_read?: SortOrder
    created_at?: SortOrder
    related_id?: SortOrder
    story_id?: SortOrder
    chapter_id?: SortOrder
    comment_id?: SortOrder
  }

  export type notificationsAvgOrderByAggregateInput = {
    user_id?: SortOrder
    source_user_id?: SortOrder
  }

  export type notificationsMaxOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    source_user_id?: SortOrder
    type?: SortOrder
    title?: SortOrder
    message?: SortOrder
    is_read?: SortOrder
    created_at?: SortOrder
    related_id?: SortOrder
    story_id?: SortOrder
    chapter_id?: SortOrder
    comment_id?: SortOrder
  }

  export type notificationsMinOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    source_user_id?: SortOrder
    type?: SortOrder
    title?: SortOrder
    message?: SortOrder
    is_read?: SortOrder
    created_at?: SortOrder
    related_id?: SortOrder
    story_id?: SortOrder
    chapter_id?: SortOrder
    comment_id?: SortOrder
  }

  export type notificationsSumOrderByAggregateInput = {
    user_id?: SortOrder
    source_user_id?: SortOrder
  }

  export type Enumnotifications_typeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.notifications_type | Enumnotifications_typeFieldRefInput<$PrismaModel>
    in?: $Enums.notifications_type[]
    notIn?: $Enums.notifications_type[]
    not?: NestedEnumnotifications_typeWithAggregatesFilter<$PrismaModel> | $Enums.notifications_type
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumnotifications_typeFilter<$PrismaModel>
    _max?: NestedEnumnotifications_typeFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type Enumuser_roles_nameFilter<$PrismaModel = never> = {
    equals?: $Enums.user_roles_name | Enumuser_roles_nameFieldRefInput<$PrismaModel>
    in?: $Enums.user_roles_name[]
    notIn?: $Enums.user_roles_name[]
    not?: NestedEnumuser_roles_nameFilter<$PrismaModel> | $Enums.user_roles_name
  }

  export type UsersListRelationFilter = {
    every?: usersWhereInput
    some?: usersWhereInput
    none?: usersWhereInput
  }

  export type usersOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type user_rolesOrderByRelevanceInput = {
    fields: user_rolesOrderByRelevanceFieldEnum | user_rolesOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type user_rolesCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type user_rolesMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type user_rolesMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type Enumuser_roles_nameWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.user_roles_name | Enumuser_roles_nameFieldRefInput<$PrismaModel>
    in?: $Enums.user_roles_name[]
    notIn?: $Enums.user_roles_name[]
    not?: NestedEnumuser_roles_nameWithAggregatesFilter<$PrismaModel> | $Enums.user_roles_name
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumuser_roles_nameFilter<$PrismaModel>
    _max?: NestedEnumuser_roles_nameFilter<$PrismaModel>
  }

  export type Enumuser_status_nameFilter<$PrismaModel = never> = {
    equals?: $Enums.user_status_name | Enumuser_status_nameFieldRefInput<$PrismaModel>
    in?: $Enums.user_status_name[]
    notIn?: $Enums.user_status_name[]
    not?: NestedEnumuser_status_nameFilter<$PrismaModel> | $Enums.user_status_name
  }

  export type user_statusOrderByRelevanceInput = {
    fields: user_statusOrderByRelevanceFieldEnum | user_statusOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type user_statusCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type user_statusMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type user_statusMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type Enumuser_status_nameWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.user_status_name | Enumuser_status_nameFieldRefInput<$PrismaModel>
    in?: $Enums.user_status_name[]
    notIn?: $Enums.user_status_name[]
    not?: NestedEnumuser_status_nameWithAggregatesFilter<$PrismaModel> | $Enums.user_status_name
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumuser_status_nameFilter<$PrismaModel>
    _max?: NestedEnumuser_status_nameFilter<$PrismaModel>
  }

  export type storiesCreateNestedOneWithoutChaptersInput = {
    create?: XOR<storiesCreateWithoutChaptersInput, storiesUncheckedCreateWithoutChaptersInput>
    connectOrCreate?: storiesCreateOrConnectWithoutChaptersInput
    connect?: storiesWhereUniqueInput
  }

  export type history_readingCreateNestedManyWithoutChaptersInput = {
    create?: XOR<history_readingCreateWithoutChaptersInput, history_readingUncheckedCreateWithoutChaptersInput> | history_readingCreateWithoutChaptersInput[] | history_readingUncheckedCreateWithoutChaptersInput[]
    connectOrCreate?: history_readingCreateOrConnectWithoutChaptersInput | history_readingCreateOrConnectWithoutChaptersInput[]
    createMany?: history_readingCreateManyChaptersInputEnvelope
    connect?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
  }

  export type notificationsCreateNestedManyWithoutChaptersInput = {
    create?: XOR<notificationsCreateWithoutChaptersInput, notificationsUncheckedCreateWithoutChaptersInput> | notificationsCreateWithoutChaptersInput[] | notificationsUncheckedCreateWithoutChaptersInput[]
    connectOrCreate?: notificationsCreateOrConnectWithoutChaptersInput | notificationsCreateOrConnectWithoutChaptersInput[]
    createMany?: notificationsCreateManyChaptersInputEnvelope
    connect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
  }

  export type history_readingUncheckedCreateNestedManyWithoutChaptersInput = {
    create?: XOR<history_readingCreateWithoutChaptersInput, history_readingUncheckedCreateWithoutChaptersInput> | history_readingCreateWithoutChaptersInput[] | history_readingUncheckedCreateWithoutChaptersInput[]
    connectOrCreate?: history_readingCreateOrConnectWithoutChaptersInput | history_readingCreateOrConnectWithoutChaptersInput[]
    createMany?: history_readingCreateManyChaptersInputEnvelope
    connect?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
  }

  export type notificationsUncheckedCreateNestedManyWithoutChaptersInput = {
    create?: XOR<notificationsCreateWithoutChaptersInput, notificationsUncheckedCreateWithoutChaptersInput> | notificationsCreateWithoutChaptersInput[] | notificationsUncheckedCreateWithoutChaptersInput[]
    connectOrCreate?: notificationsCreateOrConnectWithoutChaptersInput | notificationsCreateOrConnectWithoutChaptersInput[]
    createMany?: notificationsCreateManyChaptersInputEnvelope
    connect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type storiesUpdateOneRequiredWithoutChaptersNestedInput = {
    create?: XOR<storiesCreateWithoutChaptersInput, storiesUncheckedCreateWithoutChaptersInput>
    connectOrCreate?: storiesCreateOrConnectWithoutChaptersInput
    upsert?: storiesUpsertWithoutChaptersInput
    connect?: storiesWhereUniqueInput
    update?: XOR<XOR<storiesUpdateToOneWithWhereWithoutChaptersInput, storiesUpdateWithoutChaptersInput>, storiesUncheckedUpdateWithoutChaptersInput>
  }

  export type history_readingUpdateManyWithoutChaptersNestedInput = {
    create?: XOR<history_readingCreateWithoutChaptersInput, history_readingUncheckedCreateWithoutChaptersInput> | history_readingCreateWithoutChaptersInput[] | history_readingUncheckedCreateWithoutChaptersInput[]
    connectOrCreate?: history_readingCreateOrConnectWithoutChaptersInput | history_readingCreateOrConnectWithoutChaptersInput[]
    upsert?: history_readingUpsertWithWhereUniqueWithoutChaptersInput | history_readingUpsertWithWhereUniqueWithoutChaptersInput[]
    createMany?: history_readingCreateManyChaptersInputEnvelope
    set?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
    disconnect?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
    delete?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
    connect?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
    update?: history_readingUpdateWithWhereUniqueWithoutChaptersInput | history_readingUpdateWithWhereUniqueWithoutChaptersInput[]
    updateMany?: history_readingUpdateManyWithWhereWithoutChaptersInput | history_readingUpdateManyWithWhereWithoutChaptersInput[]
    deleteMany?: history_readingScalarWhereInput | history_readingScalarWhereInput[]
  }

  export type notificationsUpdateManyWithoutChaptersNestedInput = {
    create?: XOR<notificationsCreateWithoutChaptersInput, notificationsUncheckedCreateWithoutChaptersInput> | notificationsCreateWithoutChaptersInput[] | notificationsUncheckedCreateWithoutChaptersInput[]
    connectOrCreate?: notificationsCreateOrConnectWithoutChaptersInput | notificationsCreateOrConnectWithoutChaptersInput[]
    upsert?: notificationsUpsertWithWhereUniqueWithoutChaptersInput | notificationsUpsertWithWhereUniqueWithoutChaptersInput[]
    createMany?: notificationsCreateManyChaptersInputEnvelope
    set?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    disconnect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    delete?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    connect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    update?: notificationsUpdateWithWhereUniqueWithoutChaptersInput | notificationsUpdateWithWhereUniqueWithoutChaptersInput[]
    updateMany?: notificationsUpdateManyWithWhereWithoutChaptersInput | notificationsUpdateManyWithWhereWithoutChaptersInput[]
    deleteMany?: notificationsScalarWhereInput | notificationsScalarWhereInput[]
  }

  export type history_readingUncheckedUpdateManyWithoutChaptersNestedInput = {
    create?: XOR<history_readingCreateWithoutChaptersInput, history_readingUncheckedCreateWithoutChaptersInput> | history_readingCreateWithoutChaptersInput[] | history_readingUncheckedCreateWithoutChaptersInput[]
    connectOrCreate?: history_readingCreateOrConnectWithoutChaptersInput | history_readingCreateOrConnectWithoutChaptersInput[]
    upsert?: history_readingUpsertWithWhereUniqueWithoutChaptersInput | history_readingUpsertWithWhereUniqueWithoutChaptersInput[]
    createMany?: history_readingCreateManyChaptersInputEnvelope
    set?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
    disconnect?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
    delete?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
    connect?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
    update?: history_readingUpdateWithWhereUniqueWithoutChaptersInput | history_readingUpdateWithWhereUniqueWithoutChaptersInput[]
    updateMany?: history_readingUpdateManyWithWhereWithoutChaptersInput | history_readingUpdateManyWithWhereWithoutChaptersInput[]
    deleteMany?: history_readingScalarWhereInput | history_readingScalarWhereInput[]
  }

  export type notificationsUncheckedUpdateManyWithoutChaptersNestedInput = {
    create?: XOR<notificationsCreateWithoutChaptersInput, notificationsUncheckedCreateWithoutChaptersInput> | notificationsCreateWithoutChaptersInput[] | notificationsUncheckedCreateWithoutChaptersInput[]
    connectOrCreate?: notificationsCreateOrConnectWithoutChaptersInput | notificationsCreateOrConnectWithoutChaptersInput[]
    upsert?: notificationsUpsertWithWhereUniqueWithoutChaptersInput | notificationsUpsertWithWhereUniqueWithoutChaptersInput[]
    createMany?: notificationsCreateManyChaptersInputEnvelope
    set?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    disconnect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    delete?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    connect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    update?: notificationsUpdateWithWhereUniqueWithoutChaptersInput | notificationsUpdateWithWhereUniqueWithoutChaptersInput[]
    updateMany?: notificationsUpdateManyWithWhereWithoutChaptersInput | notificationsUpdateManyWithWhereWithoutChaptersInput[]
    deleteMany?: notificationsScalarWhereInput | notificationsScalarWhereInput[]
  }

  export type story_genresCreateNestedManyWithoutGenresInput = {
    create?: XOR<story_genresCreateWithoutGenresInput, story_genresUncheckedCreateWithoutGenresInput> | story_genresCreateWithoutGenresInput[] | story_genresUncheckedCreateWithoutGenresInput[]
    connectOrCreate?: story_genresCreateOrConnectWithoutGenresInput | story_genresCreateOrConnectWithoutGenresInput[]
    createMany?: story_genresCreateManyGenresInputEnvelope
    connect?: story_genresWhereUniqueInput | story_genresWhereUniqueInput[]
  }

  export type story_genresUncheckedCreateNestedManyWithoutGenresInput = {
    create?: XOR<story_genresCreateWithoutGenresInput, story_genresUncheckedCreateWithoutGenresInput> | story_genresCreateWithoutGenresInput[] | story_genresUncheckedCreateWithoutGenresInput[]
    connectOrCreate?: story_genresCreateOrConnectWithoutGenresInput | story_genresCreateOrConnectWithoutGenresInput[]
    createMany?: story_genresCreateManyGenresInputEnvelope
    connect?: story_genresWhereUniqueInput | story_genresWhereUniqueInput[]
  }

  export type story_genresUpdateManyWithoutGenresNestedInput = {
    create?: XOR<story_genresCreateWithoutGenresInput, story_genresUncheckedCreateWithoutGenresInput> | story_genresCreateWithoutGenresInput[] | story_genresUncheckedCreateWithoutGenresInput[]
    connectOrCreate?: story_genresCreateOrConnectWithoutGenresInput | story_genresCreateOrConnectWithoutGenresInput[]
    upsert?: story_genresUpsertWithWhereUniqueWithoutGenresInput | story_genresUpsertWithWhereUniqueWithoutGenresInput[]
    createMany?: story_genresCreateManyGenresInputEnvelope
    set?: story_genresWhereUniqueInput | story_genresWhereUniqueInput[]
    disconnect?: story_genresWhereUniqueInput | story_genresWhereUniqueInput[]
    delete?: story_genresWhereUniqueInput | story_genresWhereUniqueInput[]
    connect?: story_genresWhereUniqueInput | story_genresWhereUniqueInput[]
    update?: story_genresUpdateWithWhereUniqueWithoutGenresInput | story_genresUpdateWithWhereUniqueWithoutGenresInput[]
    updateMany?: story_genresUpdateManyWithWhereWithoutGenresInput | story_genresUpdateManyWithWhereWithoutGenresInput[]
    deleteMany?: story_genresScalarWhereInput | story_genresScalarWhereInput[]
  }

  export type story_genresUncheckedUpdateManyWithoutGenresNestedInput = {
    create?: XOR<story_genresCreateWithoutGenresInput, story_genresUncheckedCreateWithoutGenresInput> | story_genresCreateWithoutGenresInput[] | story_genresUncheckedCreateWithoutGenresInput[]
    connectOrCreate?: story_genresCreateOrConnectWithoutGenresInput | story_genresCreateOrConnectWithoutGenresInput[]
    upsert?: story_genresUpsertWithWhereUniqueWithoutGenresInput | story_genresUpsertWithWhereUniqueWithoutGenresInput[]
    createMany?: story_genresCreateManyGenresInputEnvelope
    set?: story_genresWhereUniqueInput | story_genresWhereUniqueInput[]
    disconnect?: story_genresWhereUniqueInput | story_genresWhereUniqueInput[]
    delete?: story_genresWhereUniqueInput | story_genresWhereUniqueInput[]
    connect?: story_genresWhereUniqueInput | story_genresWhereUniqueInput[]
    update?: story_genresUpdateWithWhereUniqueWithoutGenresInput | story_genresUpdateWithWhereUniqueWithoutGenresInput[]
    updateMany?: story_genresUpdateManyWithWhereWithoutGenresInput | story_genresUpdateManyWithWhereWithoutGenresInput[]
    deleteMany?: story_genresScalarWhereInput | story_genresScalarWhereInput[]
  }

  export type chaptersCreateNestedManyWithoutStoriesInput = {
    create?: XOR<chaptersCreateWithoutStoriesInput, chaptersUncheckedCreateWithoutStoriesInput> | chaptersCreateWithoutStoriesInput[] | chaptersUncheckedCreateWithoutStoriesInput[]
    connectOrCreate?: chaptersCreateOrConnectWithoutStoriesInput | chaptersCreateOrConnectWithoutStoriesInput[]
    createMany?: chaptersCreateManyStoriesInputEnvelope
    connect?: chaptersWhereUniqueInput | chaptersWhereUniqueInput[]
  }

  export type story_genresCreateNestedManyWithoutStoriesInput = {
    create?: XOR<story_genresCreateWithoutStoriesInput, story_genresUncheckedCreateWithoutStoriesInput> | story_genresCreateWithoutStoriesInput[] | story_genresUncheckedCreateWithoutStoriesInput[]
    connectOrCreate?: story_genresCreateOrConnectWithoutStoriesInput | story_genresCreateOrConnectWithoutStoriesInput[]
    createMany?: story_genresCreateManyStoriesInputEnvelope
    connect?: story_genresWhereUniqueInput | story_genresWhereUniqueInput[]
  }

  export type bookmarksCreateNestedManyWithoutStoriesInput = {
    create?: XOR<bookmarksCreateWithoutStoriesInput, bookmarksUncheckedCreateWithoutStoriesInput> | bookmarksCreateWithoutStoriesInput[] | bookmarksUncheckedCreateWithoutStoriesInput[]
    connectOrCreate?: bookmarksCreateOrConnectWithoutStoriesInput | bookmarksCreateOrConnectWithoutStoriesInput[]
    createMany?: bookmarksCreateManyStoriesInputEnvelope
    connect?: bookmarksWhereUniqueInput | bookmarksWhereUniqueInput[]
  }

  export type ratingsCreateNestedManyWithoutStoriesInput = {
    create?: XOR<ratingsCreateWithoutStoriesInput, ratingsUncheckedCreateWithoutStoriesInput> | ratingsCreateWithoutStoriesInput[] | ratingsUncheckedCreateWithoutStoriesInput[]
    connectOrCreate?: ratingsCreateOrConnectWithoutStoriesInput | ratingsCreateOrConnectWithoutStoriesInput[]
    createMany?: ratingsCreateManyStoriesInputEnvelope
    connect?: ratingsWhereUniqueInput | ratingsWhereUniqueInput[]
  }

  export type history_readingCreateNestedManyWithoutStoriesInput = {
    create?: XOR<history_readingCreateWithoutStoriesInput, history_readingUncheckedCreateWithoutStoriesInput> | history_readingCreateWithoutStoriesInput[] | history_readingUncheckedCreateWithoutStoriesInput[]
    connectOrCreate?: history_readingCreateOrConnectWithoutStoriesInput | history_readingCreateOrConnectWithoutStoriesInput[]
    createMany?: history_readingCreateManyStoriesInputEnvelope
    connect?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
  }

  export type commentsCreateNestedManyWithoutStoriesInput = {
    create?: XOR<commentsCreateWithoutStoriesInput, commentsUncheckedCreateWithoutStoriesInput> | commentsCreateWithoutStoriesInput[] | commentsUncheckedCreateWithoutStoriesInput[]
    connectOrCreate?: commentsCreateOrConnectWithoutStoriesInput | commentsCreateOrConnectWithoutStoriesInput[]
    createMany?: commentsCreateManyStoriesInputEnvelope
    connect?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
  }

  export type notificationsCreateNestedManyWithoutStoriesInput = {
    create?: XOR<notificationsCreateWithoutStoriesInput, notificationsUncheckedCreateWithoutStoriesInput> | notificationsCreateWithoutStoriesInput[] | notificationsUncheckedCreateWithoutStoriesInput[]
    connectOrCreate?: notificationsCreateOrConnectWithoutStoriesInput | notificationsCreateOrConnectWithoutStoriesInput[]
    createMany?: notificationsCreateManyStoriesInputEnvelope
    connect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
  }

  export type chaptersUncheckedCreateNestedManyWithoutStoriesInput = {
    create?: XOR<chaptersCreateWithoutStoriesInput, chaptersUncheckedCreateWithoutStoriesInput> | chaptersCreateWithoutStoriesInput[] | chaptersUncheckedCreateWithoutStoriesInput[]
    connectOrCreate?: chaptersCreateOrConnectWithoutStoriesInput | chaptersCreateOrConnectWithoutStoriesInput[]
    createMany?: chaptersCreateManyStoriesInputEnvelope
    connect?: chaptersWhereUniqueInput | chaptersWhereUniqueInput[]
  }

  export type story_genresUncheckedCreateNestedManyWithoutStoriesInput = {
    create?: XOR<story_genresCreateWithoutStoriesInput, story_genresUncheckedCreateWithoutStoriesInput> | story_genresCreateWithoutStoriesInput[] | story_genresUncheckedCreateWithoutStoriesInput[]
    connectOrCreate?: story_genresCreateOrConnectWithoutStoriesInput | story_genresCreateOrConnectWithoutStoriesInput[]
    createMany?: story_genresCreateManyStoriesInputEnvelope
    connect?: story_genresWhereUniqueInput | story_genresWhereUniqueInput[]
  }

  export type bookmarksUncheckedCreateNestedManyWithoutStoriesInput = {
    create?: XOR<bookmarksCreateWithoutStoriesInput, bookmarksUncheckedCreateWithoutStoriesInput> | bookmarksCreateWithoutStoriesInput[] | bookmarksUncheckedCreateWithoutStoriesInput[]
    connectOrCreate?: bookmarksCreateOrConnectWithoutStoriesInput | bookmarksCreateOrConnectWithoutStoriesInput[]
    createMany?: bookmarksCreateManyStoriesInputEnvelope
    connect?: bookmarksWhereUniqueInput | bookmarksWhereUniqueInput[]
  }

  export type ratingsUncheckedCreateNestedManyWithoutStoriesInput = {
    create?: XOR<ratingsCreateWithoutStoriesInput, ratingsUncheckedCreateWithoutStoriesInput> | ratingsCreateWithoutStoriesInput[] | ratingsUncheckedCreateWithoutStoriesInput[]
    connectOrCreate?: ratingsCreateOrConnectWithoutStoriesInput | ratingsCreateOrConnectWithoutStoriesInput[]
    createMany?: ratingsCreateManyStoriesInputEnvelope
    connect?: ratingsWhereUniqueInput | ratingsWhereUniqueInput[]
  }

  export type history_readingUncheckedCreateNestedManyWithoutStoriesInput = {
    create?: XOR<history_readingCreateWithoutStoriesInput, history_readingUncheckedCreateWithoutStoriesInput> | history_readingCreateWithoutStoriesInput[] | history_readingUncheckedCreateWithoutStoriesInput[]
    connectOrCreate?: history_readingCreateOrConnectWithoutStoriesInput | history_readingCreateOrConnectWithoutStoriesInput[]
    createMany?: history_readingCreateManyStoriesInputEnvelope
    connect?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
  }

  export type commentsUncheckedCreateNestedManyWithoutStoriesInput = {
    create?: XOR<commentsCreateWithoutStoriesInput, commentsUncheckedCreateWithoutStoriesInput> | commentsCreateWithoutStoriesInput[] | commentsUncheckedCreateWithoutStoriesInput[]
    connectOrCreate?: commentsCreateOrConnectWithoutStoriesInput | commentsCreateOrConnectWithoutStoriesInput[]
    createMany?: commentsCreateManyStoriesInputEnvelope
    connect?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
  }

  export type notificationsUncheckedCreateNestedManyWithoutStoriesInput = {
    create?: XOR<notificationsCreateWithoutStoriesInput, notificationsUncheckedCreateWithoutStoriesInput> | notificationsCreateWithoutStoriesInput[] | notificationsUncheckedCreateWithoutStoriesInput[]
    connectOrCreate?: notificationsCreateOrConnectWithoutStoriesInput | notificationsCreateOrConnectWithoutStoriesInput[]
    createMany?: notificationsCreateManyStoriesInputEnvelope
    connect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
  }

  export type NullableEnumstories_statusFieldUpdateOperationsInput = {
    set?: $Enums.stories_status | null
  }

  export type NullableDecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string | null
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type NullableBigIntFieldUpdateOperationsInput = {
    set?: bigint | number | null
    increment?: bigint | number
    decrement?: bigint | number
    multiply?: bigint | number
    divide?: bigint | number
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type Enumstories_story_typeFieldUpdateOperationsInput = {
    set?: $Enums.stories_story_type
  }

  export type chaptersUpdateManyWithoutStoriesNestedInput = {
    create?: XOR<chaptersCreateWithoutStoriesInput, chaptersUncheckedCreateWithoutStoriesInput> | chaptersCreateWithoutStoriesInput[] | chaptersUncheckedCreateWithoutStoriesInput[]
    connectOrCreate?: chaptersCreateOrConnectWithoutStoriesInput | chaptersCreateOrConnectWithoutStoriesInput[]
    upsert?: chaptersUpsertWithWhereUniqueWithoutStoriesInput | chaptersUpsertWithWhereUniqueWithoutStoriesInput[]
    createMany?: chaptersCreateManyStoriesInputEnvelope
    set?: chaptersWhereUniqueInput | chaptersWhereUniqueInput[]
    disconnect?: chaptersWhereUniqueInput | chaptersWhereUniqueInput[]
    delete?: chaptersWhereUniqueInput | chaptersWhereUniqueInput[]
    connect?: chaptersWhereUniqueInput | chaptersWhereUniqueInput[]
    update?: chaptersUpdateWithWhereUniqueWithoutStoriesInput | chaptersUpdateWithWhereUniqueWithoutStoriesInput[]
    updateMany?: chaptersUpdateManyWithWhereWithoutStoriesInput | chaptersUpdateManyWithWhereWithoutStoriesInput[]
    deleteMany?: chaptersScalarWhereInput | chaptersScalarWhereInput[]
  }

  export type story_genresUpdateManyWithoutStoriesNestedInput = {
    create?: XOR<story_genresCreateWithoutStoriesInput, story_genresUncheckedCreateWithoutStoriesInput> | story_genresCreateWithoutStoriesInput[] | story_genresUncheckedCreateWithoutStoriesInput[]
    connectOrCreate?: story_genresCreateOrConnectWithoutStoriesInput | story_genresCreateOrConnectWithoutStoriesInput[]
    upsert?: story_genresUpsertWithWhereUniqueWithoutStoriesInput | story_genresUpsertWithWhereUniqueWithoutStoriesInput[]
    createMany?: story_genresCreateManyStoriesInputEnvelope
    set?: story_genresWhereUniqueInput | story_genresWhereUniqueInput[]
    disconnect?: story_genresWhereUniqueInput | story_genresWhereUniqueInput[]
    delete?: story_genresWhereUniqueInput | story_genresWhereUniqueInput[]
    connect?: story_genresWhereUniqueInput | story_genresWhereUniqueInput[]
    update?: story_genresUpdateWithWhereUniqueWithoutStoriesInput | story_genresUpdateWithWhereUniqueWithoutStoriesInput[]
    updateMany?: story_genresUpdateManyWithWhereWithoutStoriesInput | story_genresUpdateManyWithWhereWithoutStoriesInput[]
    deleteMany?: story_genresScalarWhereInput | story_genresScalarWhereInput[]
  }

  export type bookmarksUpdateManyWithoutStoriesNestedInput = {
    create?: XOR<bookmarksCreateWithoutStoriesInput, bookmarksUncheckedCreateWithoutStoriesInput> | bookmarksCreateWithoutStoriesInput[] | bookmarksUncheckedCreateWithoutStoriesInput[]
    connectOrCreate?: bookmarksCreateOrConnectWithoutStoriesInput | bookmarksCreateOrConnectWithoutStoriesInput[]
    upsert?: bookmarksUpsertWithWhereUniqueWithoutStoriesInput | bookmarksUpsertWithWhereUniqueWithoutStoriesInput[]
    createMany?: bookmarksCreateManyStoriesInputEnvelope
    set?: bookmarksWhereUniqueInput | bookmarksWhereUniqueInput[]
    disconnect?: bookmarksWhereUniqueInput | bookmarksWhereUniqueInput[]
    delete?: bookmarksWhereUniqueInput | bookmarksWhereUniqueInput[]
    connect?: bookmarksWhereUniqueInput | bookmarksWhereUniqueInput[]
    update?: bookmarksUpdateWithWhereUniqueWithoutStoriesInput | bookmarksUpdateWithWhereUniqueWithoutStoriesInput[]
    updateMany?: bookmarksUpdateManyWithWhereWithoutStoriesInput | bookmarksUpdateManyWithWhereWithoutStoriesInput[]
    deleteMany?: bookmarksScalarWhereInput | bookmarksScalarWhereInput[]
  }

  export type ratingsUpdateManyWithoutStoriesNestedInput = {
    create?: XOR<ratingsCreateWithoutStoriesInput, ratingsUncheckedCreateWithoutStoriesInput> | ratingsCreateWithoutStoriesInput[] | ratingsUncheckedCreateWithoutStoriesInput[]
    connectOrCreate?: ratingsCreateOrConnectWithoutStoriesInput | ratingsCreateOrConnectWithoutStoriesInput[]
    upsert?: ratingsUpsertWithWhereUniqueWithoutStoriesInput | ratingsUpsertWithWhereUniqueWithoutStoriesInput[]
    createMany?: ratingsCreateManyStoriesInputEnvelope
    set?: ratingsWhereUniqueInput | ratingsWhereUniqueInput[]
    disconnect?: ratingsWhereUniqueInput | ratingsWhereUniqueInput[]
    delete?: ratingsWhereUniqueInput | ratingsWhereUniqueInput[]
    connect?: ratingsWhereUniqueInput | ratingsWhereUniqueInput[]
    update?: ratingsUpdateWithWhereUniqueWithoutStoriesInput | ratingsUpdateWithWhereUniqueWithoutStoriesInput[]
    updateMany?: ratingsUpdateManyWithWhereWithoutStoriesInput | ratingsUpdateManyWithWhereWithoutStoriesInput[]
    deleteMany?: ratingsScalarWhereInput | ratingsScalarWhereInput[]
  }

  export type history_readingUpdateManyWithoutStoriesNestedInput = {
    create?: XOR<history_readingCreateWithoutStoriesInput, history_readingUncheckedCreateWithoutStoriesInput> | history_readingCreateWithoutStoriesInput[] | history_readingUncheckedCreateWithoutStoriesInput[]
    connectOrCreate?: history_readingCreateOrConnectWithoutStoriesInput | history_readingCreateOrConnectWithoutStoriesInput[]
    upsert?: history_readingUpsertWithWhereUniqueWithoutStoriesInput | history_readingUpsertWithWhereUniqueWithoutStoriesInput[]
    createMany?: history_readingCreateManyStoriesInputEnvelope
    set?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
    disconnect?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
    delete?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
    connect?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
    update?: history_readingUpdateWithWhereUniqueWithoutStoriesInput | history_readingUpdateWithWhereUniqueWithoutStoriesInput[]
    updateMany?: history_readingUpdateManyWithWhereWithoutStoriesInput | history_readingUpdateManyWithWhereWithoutStoriesInput[]
    deleteMany?: history_readingScalarWhereInput | history_readingScalarWhereInput[]
  }

  export type commentsUpdateManyWithoutStoriesNestedInput = {
    create?: XOR<commentsCreateWithoutStoriesInput, commentsUncheckedCreateWithoutStoriesInput> | commentsCreateWithoutStoriesInput[] | commentsUncheckedCreateWithoutStoriesInput[]
    connectOrCreate?: commentsCreateOrConnectWithoutStoriesInput | commentsCreateOrConnectWithoutStoriesInput[]
    upsert?: commentsUpsertWithWhereUniqueWithoutStoriesInput | commentsUpsertWithWhereUniqueWithoutStoriesInput[]
    createMany?: commentsCreateManyStoriesInputEnvelope
    set?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
    disconnect?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
    delete?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
    connect?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
    update?: commentsUpdateWithWhereUniqueWithoutStoriesInput | commentsUpdateWithWhereUniqueWithoutStoriesInput[]
    updateMany?: commentsUpdateManyWithWhereWithoutStoriesInput | commentsUpdateManyWithWhereWithoutStoriesInput[]
    deleteMany?: commentsScalarWhereInput | commentsScalarWhereInput[]
  }

  export type notificationsUpdateManyWithoutStoriesNestedInput = {
    create?: XOR<notificationsCreateWithoutStoriesInput, notificationsUncheckedCreateWithoutStoriesInput> | notificationsCreateWithoutStoriesInput[] | notificationsUncheckedCreateWithoutStoriesInput[]
    connectOrCreate?: notificationsCreateOrConnectWithoutStoriesInput | notificationsCreateOrConnectWithoutStoriesInput[]
    upsert?: notificationsUpsertWithWhereUniqueWithoutStoriesInput | notificationsUpsertWithWhereUniqueWithoutStoriesInput[]
    createMany?: notificationsCreateManyStoriesInputEnvelope
    set?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    disconnect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    delete?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    connect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    update?: notificationsUpdateWithWhereUniqueWithoutStoriesInput | notificationsUpdateWithWhereUniqueWithoutStoriesInput[]
    updateMany?: notificationsUpdateManyWithWhereWithoutStoriesInput | notificationsUpdateManyWithWhereWithoutStoriesInput[]
    deleteMany?: notificationsScalarWhereInput | notificationsScalarWhereInput[]
  }

  export type chaptersUncheckedUpdateManyWithoutStoriesNestedInput = {
    create?: XOR<chaptersCreateWithoutStoriesInput, chaptersUncheckedCreateWithoutStoriesInput> | chaptersCreateWithoutStoriesInput[] | chaptersUncheckedCreateWithoutStoriesInput[]
    connectOrCreate?: chaptersCreateOrConnectWithoutStoriesInput | chaptersCreateOrConnectWithoutStoriesInput[]
    upsert?: chaptersUpsertWithWhereUniqueWithoutStoriesInput | chaptersUpsertWithWhereUniqueWithoutStoriesInput[]
    createMany?: chaptersCreateManyStoriesInputEnvelope
    set?: chaptersWhereUniqueInput | chaptersWhereUniqueInput[]
    disconnect?: chaptersWhereUniqueInput | chaptersWhereUniqueInput[]
    delete?: chaptersWhereUniqueInput | chaptersWhereUniqueInput[]
    connect?: chaptersWhereUniqueInput | chaptersWhereUniqueInput[]
    update?: chaptersUpdateWithWhereUniqueWithoutStoriesInput | chaptersUpdateWithWhereUniqueWithoutStoriesInput[]
    updateMany?: chaptersUpdateManyWithWhereWithoutStoriesInput | chaptersUpdateManyWithWhereWithoutStoriesInput[]
    deleteMany?: chaptersScalarWhereInput | chaptersScalarWhereInput[]
  }

  export type story_genresUncheckedUpdateManyWithoutStoriesNestedInput = {
    create?: XOR<story_genresCreateWithoutStoriesInput, story_genresUncheckedCreateWithoutStoriesInput> | story_genresCreateWithoutStoriesInput[] | story_genresUncheckedCreateWithoutStoriesInput[]
    connectOrCreate?: story_genresCreateOrConnectWithoutStoriesInput | story_genresCreateOrConnectWithoutStoriesInput[]
    upsert?: story_genresUpsertWithWhereUniqueWithoutStoriesInput | story_genresUpsertWithWhereUniqueWithoutStoriesInput[]
    createMany?: story_genresCreateManyStoriesInputEnvelope
    set?: story_genresWhereUniqueInput | story_genresWhereUniqueInput[]
    disconnect?: story_genresWhereUniqueInput | story_genresWhereUniqueInput[]
    delete?: story_genresWhereUniqueInput | story_genresWhereUniqueInput[]
    connect?: story_genresWhereUniqueInput | story_genresWhereUniqueInput[]
    update?: story_genresUpdateWithWhereUniqueWithoutStoriesInput | story_genresUpdateWithWhereUniqueWithoutStoriesInput[]
    updateMany?: story_genresUpdateManyWithWhereWithoutStoriesInput | story_genresUpdateManyWithWhereWithoutStoriesInput[]
    deleteMany?: story_genresScalarWhereInput | story_genresScalarWhereInput[]
  }

  export type bookmarksUncheckedUpdateManyWithoutStoriesNestedInput = {
    create?: XOR<bookmarksCreateWithoutStoriesInput, bookmarksUncheckedCreateWithoutStoriesInput> | bookmarksCreateWithoutStoriesInput[] | bookmarksUncheckedCreateWithoutStoriesInput[]
    connectOrCreate?: bookmarksCreateOrConnectWithoutStoriesInput | bookmarksCreateOrConnectWithoutStoriesInput[]
    upsert?: bookmarksUpsertWithWhereUniqueWithoutStoriesInput | bookmarksUpsertWithWhereUniqueWithoutStoriesInput[]
    createMany?: bookmarksCreateManyStoriesInputEnvelope
    set?: bookmarksWhereUniqueInput | bookmarksWhereUniqueInput[]
    disconnect?: bookmarksWhereUniqueInput | bookmarksWhereUniqueInput[]
    delete?: bookmarksWhereUniqueInput | bookmarksWhereUniqueInput[]
    connect?: bookmarksWhereUniqueInput | bookmarksWhereUniqueInput[]
    update?: bookmarksUpdateWithWhereUniqueWithoutStoriesInput | bookmarksUpdateWithWhereUniqueWithoutStoriesInput[]
    updateMany?: bookmarksUpdateManyWithWhereWithoutStoriesInput | bookmarksUpdateManyWithWhereWithoutStoriesInput[]
    deleteMany?: bookmarksScalarWhereInput | bookmarksScalarWhereInput[]
  }

  export type ratingsUncheckedUpdateManyWithoutStoriesNestedInput = {
    create?: XOR<ratingsCreateWithoutStoriesInput, ratingsUncheckedCreateWithoutStoriesInput> | ratingsCreateWithoutStoriesInput[] | ratingsUncheckedCreateWithoutStoriesInput[]
    connectOrCreate?: ratingsCreateOrConnectWithoutStoriesInput | ratingsCreateOrConnectWithoutStoriesInput[]
    upsert?: ratingsUpsertWithWhereUniqueWithoutStoriesInput | ratingsUpsertWithWhereUniqueWithoutStoriesInput[]
    createMany?: ratingsCreateManyStoriesInputEnvelope
    set?: ratingsWhereUniqueInput | ratingsWhereUniqueInput[]
    disconnect?: ratingsWhereUniqueInput | ratingsWhereUniqueInput[]
    delete?: ratingsWhereUniqueInput | ratingsWhereUniqueInput[]
    connect?: ratingsWhereUniqueInput | ratingsWhereUniqueInput[]
    update?: ratingsUpdateWithWhereUniqueWithoutStoriesInput | ratingsUpdateWithWhereUniqueWithoutStoriesInput[]
    updateMany?: ratingsUpdateManyWithWhereWithoutStoriesInput | ratingsUpdateManyWithWhereWithoutStoriesInput[]
    deleteMany?: ratingsScalarWhereInput | ratingsScalarWhereInput[]
  }

  export type history_readingUncheckedUpdateManyWithoutStoriesNestedInput = {
    create?: XOR<history_readingCreateWithoutStoriesInput, history_readingUncheckedCreateWithoutStoriesInput> | history_readingCreateWithoutStoriesInput[] | history_readingUncheckedCreateWithoutStoriesInput[]
    connectOrCreate?: history_readingCreateOrConnectWithoutStoriesInput | history_readingCreateOrConnectWithoutStoriesInput[]
    upsert?: history_readingUpsertWithWhereUniqueWithoutStoriesInput | history_readingUpsertWithWhereUniqueWithoutStoriesInput[]
    createMany?: history_readingCreateManyStoriesInputEnvelope
    set?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
    disconnect?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
    delete?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
    connect?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
    update?: history_readingUpdateWithWhereUniqueWithoutStoriesInput | history_readingUpdateWithWhereUniqueWithoutStoriesInput[]
    updateMany?: history_readingUpdateManyWithWhereWithoutStoriesInput | history_readingUpdateManyWithWhereWithoutStoriesInput[]
    deleteMany?: history_readingScalarWhereInput | history_readingScalarWhereInput[]
  }

  export type commentsUncheckedUpdateManyWithoutStoriesNestedInput = {
    create?: XOR<commentsCreateWithoutStoriesInput, commentsUncheckedCreateWithoutStoriesInput> | commentsCreateWithoutStoriesInput[] | commentsUncheckedCreateWithoutStoriesInput[]
    connectOrCreate?: commentsCreateOrConnectWithoutStoriesInput | commentsCreateOrConnectWithoutStoriesInput[]
    upsert?: commentsUpsertWithWhereUniqueWithoutStoriesInput | commentsUpsertWithWhereUniqueWithoutStoriesInput[]
    createMany?: commentsCreateManyStoriesInputEnvelope
    set?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
    disconnect?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
    delete?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
    connect?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
    update?: commentsUpdateWithWhereUniqueWithoutStoriesInput | commentsUpdateWithWhereUniqueWithoutStoriesInput[]
    updateMany?: commentsUpdateManyWithWhereWithoutStoriesInput | commentsUpdateManyWithWhereWithoutStoriesInput[]
    deleteMany?: commentsScalarWhereInput | commentsScalarWhereInput[]
  }

  export type notificationsUncheckedUpdateManyWithoutStoriesNestedInput = {
    create?: XOR<notificationsCreateWithoutStoriesInput, notificationsUncheckedCreateWithoutStoriesInput> | notificationsCreateWithoutStoriesInput[] | notificationsUncheckedCreateWithoutStoriesInput[]
    connectOrCreate?: notificationsCreateOrConnectWithoutStoriesInput | notificationsCreateOrConnectWithoutStoriesInput[]
    upsert?: notificationsUpsertWithWhereUniqueWithoutStoriesInput | notificationsUpsertWithWhereUniqueWithoutStoriesInput[]
    createMany?: notificationsCreateManyStoriesInputEnvelope
    set?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    disconnect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    delete?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    connect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    update?: notificationsUpdateWithWhereUniqueWithoutStoriesInput | notificationsUpdateWithWhereUniqueWithoutStoriesInput[]
    updateMany?: notificationsUpdateManyWithWhereWithoutStoriesInput | notificationsUpdateManyWithWhereWithoutStoriesInput[]
    deleteMany?: notificationsScalarWhereInput | notificationsScalarWhereInput[]
  }

  export type storiesCreateNestedOneWithoutStory_genresInput = {
    create?: XOR<storiesCreateWithoutStory_genresInput, storiesUncheckedCreateWithoutStory_genresInput>
    connectOrCreate?: storiesCreateOrConnectWithoutStory_genresInput
    connect?: storiesWhereUniqueInput
  }

  export type genresCreateNestedOneWithoutStory_genresInput = {
    create?: XOR<genresCreateWithoutStory_genresInput, genresUncheckedCreateWithoutStory_genresInput>
    connectOrCreate?: genresCreateOrConnectWithoutStory_genresInput
    connect?: genresWhereUniqueInput
  }

  export type storiesUpdateOneRequiredWithoutStory_genresNestedInput = {
    create?: XOR<storiesCreateWithoutStory_genresInput, storiesUncheckedCreateWithoutStory_genresInput>
    connectOrCreate?: storiesCreateOrConnectWithoutStory_genresInput
    upsert?: storiesUpsertWithoutStory_genresInput
    connect?: storiesWhereUniqueInput
    update?: XOR<XOR<storiesUpdateToOneWithWhereWithoutStory_genresInput, storiesUpdateWithoutStory_genresInput>, storiesUncheckedUpdateWithoutStory_genresInput>
  }

  export type genresUpdateOneRequiredWithoutStory_genresNestedInput = {
    create?: XOR<genresCreateWithoutStory_genresInput, genresUncheckedCreateWithoutStory_genresInput>
    connectOrCreate?: genresCreateOrConnectWithoutStory_genresInput
    upsert?: genresUpsertWithoutStory_genresInput
    connect?: genresWhereUniqueInput
    update?: XOR<XOR<genresUpdateToOneWithWhereWithoutStory_genresInput, genresUpdateWithoutStory_genresInput>, genresUncheckedUpdateWithoutStory_genresInput>
  }

  export type user_rolesCreateNestedOneWithoutUsersInput = {
    create?: XOR<user_rolesCreateWithoutUsersInput, user_rolesUncheckedCreateWithoutUsersInput>
    connectOrCreate?: user_rolesCreateOrConnectWithoutUsersInput
    connect?: user_rolesWhereUniqueInput
  }

  export type user_statusCreateNestedOneWithoutUsersInput = {
    create?: XOR<user_statusCreateWithoutUsersInput, user_statusUncheckedCreateWithoutUsersInput>
    connectOrCreate?: user_statusCreateOrConnectWithoutUsersInput
    connect?: user_statusWhereUniqueInput
  }

  export type refresh_tokensCreateNestedManyWithoutUsersInput = {
    create?: XOR<refresh_tokensCreateWithoutUsersInput, refresh_tokensUncheckedCreateWithoutUsersInput> | refresh_tokensCreateWithoutUsersInput[] | refresh_tokensUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: refresh_tokensCreateOrConnectWithoutUsersInput | refresh_tokensCreateOrConnectWithoutUsersInput[]
    createMany?: refresh_tokensCreateManyUsersInputEnvelope
    connect?: refresh_tokensWhereUniqueInput | refresh_tokensWhereUniqueInput[]
  }

  export type history_readingCreateNestedManyWithoutUsersInput = {
    create?: XOR<history_readingCreateWithoutUsersInput, history_readingUncheckedCreateWithoutUsersInput> | history_readingCreateWithoutUsersInput[] | history_readingUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: history_readingCreateOrConnectWithoutUsersInput | history_readingCreateOrConnectWithoutUsersInput[]
    createMany?: history_readingCreateManyUsersInputEnvelope
    connect?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
  }

  export type bookmarksCreateNestedManyWithoutUsersInput = {
    create?: XOR<bookmarksCreateWithoutUsersInput, bookmarksUncheckedCreateWithoutUsersInput> | bookmarksCreateWithoutUsersInput[] | bookmarksUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: bookmarksCreateOrConnectWithoutUsersInput | bookmarksCreateOrConnectWithoutUsersInput[]
    createMany?: bookmarksCreateManyUsersInputEnvelope
    connect?: bookmarksWhereUniqueInput | bookmarksWhereUniqueInput[]
  }

  export type ratingsCreateNestedManyWithoutUsersInput = {
    create?: XOR<ratingsCreateWithoutUsersInput, ratingsUncheckedCreateWithoutUsersInput> | ratingsCreateWithoutUsersInput[] | ratingsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: ratingsCreateOrConnectWithoutUsersInput | ratingsCreateOrConnectWithoutUsersInput[]
    createMany?: ratingsCreateManyUsersInputEnvelope
    connect?: ratingsWhereUniqueInput | ratingsWhereUniqueInput[]
  }

  export type commentsCreateNestedManyWithoutUsersInput = {
    create?: XOR<commentsCreateWithoutUsersInput, commentsUncheckedCreateWithoutUsersInput> | commentsCreateWithoutUsersInput[] | commentsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: commentsCreateOrConnectWithoutUsersInput | commentsCreateOrConnectWithoutUsersInput[]
    createMany?: commentsCreateManyUsersInputEnvelope
    connect?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
  }

  export type notificationsCreateNestedManyWithoutUsersInput = {
    create?: XOR<notificationsCreateWithoutUsersInput, notificationsUncheckedCreateWithoutUsersInput> | notificationsCreateWithoutUsersInput[] | notificationsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: notificationsCreateOrConnectWithoutUsersInput | notificationsCreateOrConnectWithoutUsersInput[]
    createMany?: notificationsCreateManyUsersInputEnvelope
    connect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
  }

  export type notificationsCreateNestedManyWithoutSource_userInput = {
    create?: XOR<notificationsCreateWithoutSource_userInput, notificationsUncheckedCreateWithoutSource_userInput> | notificationsCreateWithoutSource_userInput[] | notificationsUncheckedCreateWithoutSource_userInput[]
    connectOrCreate?: notificationsCreateOrConnectWithoutSource_userInput | notificationsCreateOrConnectWithoutSource_userInput[]
    createMany?: notificationsCreateManySource_userInputEnvelope
    connect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
  }

  export type refresh_tokensUncheckedCreateNestedManyWithoutUsersInput = {
    create?: XOR<refresh_tokensCreateWithoutUsersInput, refresh_tokensUncheckedCreateWithoutUsersInput> | refresh_tokensCreateWithoutUsersInput[] | refresh_tokensUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: refresh_tokensCreateOrConnectWithoutUsersInput | refresh_tokensCreateOrConnectWithoutUsersInput[]
    createMany?: refresh_tokensCreateManyUsersInputEnvelope
    connect?: refresh_tokensWhereUniqueInput | refresh_tokensWhereUniqueInput[]
  }

  export type history_readingUncheckedCreateNestedManyWithoutUsersInput = {
    create?: XOR<history_readingCreateWithoutUsersInput, history_readingUncheckedCreateWithoutUsersInput> | history_readingCreateWithoutUsersInput[] | history_readingUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: history_readingCreateOrConnectWithoutUsersInput | history_readingCreateOrConnectWithoutUsersInput[]
    createMany?: history_readingCreateManyUsersInputEnvelope
    connect?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
  }

  export type bookmarksUncheckedCreateNestedManyWithoutUsersInput = {
    create?: XOR<bookmarksCreateWithoutUsersInput, bookmarksUncheckedCreateWithoutUsersInput> | bookmarksCreateWithoutUsersInput[] | bookmarksUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: bookmarksCreateOrConnectWithoutUsersInput | bookmarksCreateOrConnectWithoutUsersInput[]
    createMany?: bookmarksCreateManyUsersInputEnvelope
    connect?: bookmarksWhereUniqueInput | bookmarksWhereUniqueInput[]
  }

  export type ratingsUncheckedCreateNestedManyWithoutUsersInput = {
    create?: XOR<ratingsCreateWithoutUsersInput, ratingsUncheckedCreateWithoutUsersInput> | ratingsCreateWithoutUsersInput[] | ratingsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: ratingsCreateOrConnectWithoutUsersInput | ratingsCreateOrConnectWithoutUsersInput[]
    createMany?: ratingsCreateManyUsersInputEnvelope
    connect?: ratingsWhereUniqueInput | ratingsWhereUniqueInput[]
  }

  export type commentsUncheckedCreateNestedManyWithoutUsersInput = {
    create?: XOR<commentsCreateWithoutUsersInput, commentsUncheckedCreateWithoutUsersInput> | commentsCreateWithoutUsersInput[] | commentsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: commentsCreateOrConnectWithoutUsersInput | commentsCreateOrConnectWithoutUsersInput[]
    createMany?: commentsCreateManyUsersInputEnvelope
    connect?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
  }

  export type notificationsUncheckedCreateNestedManyWithoutUsersInput = {
    create?: XOR<notificationsCreateWithoutUsersInput, notificationsUncheckedCreateWithoutUsersInput> | notificationsCreateWithoutUsersInput[] | notificationsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: notificationsCreateOrConnectWithoutUsersInput | notificationsCreateOrConnectWithoutUsersInput[]
    createMany?: notificationsCreateManyUsersInputEnvelope
    connect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
  }

  export type notificationsUncheckedCreateNestedManyWithoutSource_userInput = {
    create?: XOR<notificationsCreateWithoutSource_userInput, notificationsUncheckedCreateWithoutSource_userInput> | notificationsCreateWithoutSource_userInput[] | notificationsUncheckedCreateWithoutSource_userInput[]
    connectOrCreate?: notificationsCreateOrConnectWithoutSource_userInput | notificationsCreateOrConnectWithoutSource_userInput[]
    createMany?: notificationsCreateManySource_userInputEnvelope
    connect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type user_rolesUpdateOneRequiredWithoutUsersNestedInput = {
    create?: XOR<user_rolesCreateWithoutUsersInput, user_rolesUncheckedCreateWithoutUsersInput>
    connectOrCreate?: user_rolesCreateOrConnectWithoutUsersInput
    upsert?: user_rolesUpsertWithoutUsersInput
    connect?: user_rolesWhereUniqueInput
    update?: XOR<XOR<user_rolesUpdateToOneWithWhereWithoutUsersInput, user_rolesUpdateWithoutUsersInput>, user_rolesUncheckedUpdateWithoutUsersInput>
  }

  export type user_statusUpdateOneRequiredWithoutUsersNestedInput = {
    create?: XOR<user_statusCreateWithoutUsersInput, user_statusUncheckedCreateWithoutUsersInput>
    connectOrCreate?: user_statusCreateOrConnectWithoutUsersInput
    upsert?: user_statusUpsertWithoutUsersInput
    connect?: user_statusWhereUniqueInput
    update?: XOR<XOR<user_statusUpdateToOneWithWhereWithoutUsersInput, user_statusUpdateWithoutUsersInput>, user_statusUncheckedUpdateWithoutUsersInput>
  }

  export type refresh_tokensUpdateManyWithoutUsersNestedInput = {
    create?: XOR<refresh_tokensCreateWithoutUsersInput, refresh_tokensUncheckedCreateWithoutUsersInput> | refresh_tokensCreateWithoutUsersInput[] | refresh_tokensUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: refresh_tokensCreateOrConnectWithoutUsersInput | refresh_tokensCreateOrConnectWithoutUsersInput[]
    upsert?: refresh_tokensUpsertWithWhereUniqueWithoutUsersInput | refresh_tokensUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: refresh_tokensCreateManyUsersInputEnvelope
    set?: refresh_tokensWhereUniqueInput | refresh_tokensWhereUniqueInput[]
    disconnect?: refresh_tokensWhereUniqueInput | refresh_tokensWhereUniqueInput[]
    delete?: refresh_tokensWhereUniqueInput | refresh_tokensWhereUniqueInput[]
    connect?: refresh_tokensWhereUniqueInput | refresh_tokensWhereUniqueInput[]
    update?: refresh_tokensUpdateWithWhereUniqueWithoutUsersInput | refresh_tokensUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: refresh_tokensUpdateManyWithWhereWithoutUsersInput | refresh_tokensUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: refresh_tokensScalarWhereInput | refresh_tokensScalarWhereInput[]
  }

  export type history_readingUpdateManyWithoutUsersNestedInput = {
    create?: XOR<history_readingCreateWithoutUsersInput, history_readingUncheckedCreateWithoutUsersInput> | history_readingCreateWithoutUsersInput[] | history_readingUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: history_readingCreateOrConnectWithoutUsersInput | history_readingCreateOrConnectWithoutUsersInput[]
    upsert?: history_readingUpsertWithWhereUniqueWithoutUsersInput | history_readingUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: history_readingCreateManyUsersInputEnvelope
    set?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
    disconnect?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
    delete?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
    connect?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
    update?: history_readingUpdateWithWhereUniqueWithoutUsersInput | history_readingUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: history_readingUpdateManyWithWhereWithoutUsersInput | history_readingUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: history_readingScalarWhereInput | history_readingScalarWhereInput[]
  }

  export type bookmarksUpdateManyWithoutUsersNestedInput = {
    create?: XOR<bookmarksCreateWithoutUsersInput, bookmarksUncheckedCreateWithoutUsersInput> | bookmarksCreateWithoutUsersInput[] | bookmarksUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: bookmarksCreateOrConnectWithoutUsersInput | bookmarksCreateOrConnectWithoutUsersInput[]
    upsert?: bookmarksUpsertWithWhereUniqueWithoutUsersInput | bookmarksUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: bookmarksCreateManyUsersInputEnvelope
    set?: bookmarksWhereUniqueInput | bookmarksWhereUniqueInput[]
    disconnect?: bookmarksWhereUniqueInput | bookmarksWhereUniqueInput[]
    delete?: bookmarksWhereUniqueInput | bookmarksWhereUniqueInput[]
    connect?: bookmarksWhereUniqueInput | bookmarksWhereUniqueInput[]
    update?: bookmarksUpdateWithWhereUniqueWithoutUsersInput | bookmarksUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: bookmarksUpdateManyWithWhereWithoutUsersInput | bookmarksUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: bookmarksScalarWhereInput | bookmarksScalarWhereInput[]
  }

  export type ratingsUpdateManyWithoutUsersNestedInput = {
    create?: XOR<ratingsCreateWithoutUsersInput, ratingsUncheckedCreateWithoutUsersInput> | ratingsCreateWithoutUsersInput[] | ratingsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: ratingsCreateOrConnectWithoutUsersInput | ratingsCreateOrConnectWithoutUsersInput[]
    upsert?: ratingsUpsertWithWhereUniqueWithoutUsersInput | ratingsUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: ratingsCreateManyUsersInputEnvelope
    set?: ratingsWhereUniqueInput | ratingsWhereUniqueInput[]
    disconnect?: ratingsWhereUniqueInput | ratingsWhereUniqueInput[]
    delete?: ratingsWhereUniqueInput | ratingsWhereUniqueInput[]
    connect?: ratingsWhereUniqueInput | ratingsWhereUniqueInput[]
    update?: ratingsUpdateWithWhereUniqueWithoutUsersInput | ratingsUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: ratingsUpdateManyWithWhereWithoutUsersInput | ratingsUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: ratingsScalarWhereInput | ratingsScalarWhereInput[]
  }

  export type commentsUpdateManyWithoutUsersNestedInput = {
    create?: XOR<commentsCreateWithoutUsersInput, commentsUncheckedCreateWithoutUsersInput> | commentsCreateWithoutUsersInput[] | commentsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: commentsCreateOrConnectWithoutUsersInput | commentsCreateOrConnectWithoutUsersInput[]
    upsert?: commentsUpsertWithWhereUniqueWithoutUsersInput | commentsUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: commentsCreateManyUsersInputEnvelope
    set?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
    disconnect?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
    delete?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
    connect?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
    update?: commentsUpdateWithWhereUniqueWithoutUsersInput | commentsUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: commentsUpdateManyWithWhereWithoutUsersInput | commentsUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: commentsScalarWhereInput | commentsScalarWhereInput[]
  }

  export type notificationsUpdateManyWithoutUsersNestedInput = {
    create?: XOR<notificationsCreateWithoutUsersInput, notificationsUncheckedCreateWithoutUsersInput> | notificationsCreateWithoutUsersInput[] | notificationsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: notificationsCreateOrConnectWithoutUsersInput | notificationsCreateOrConnectWithoutUsersInput[]
    upsert?: notificationsUpsertWithWhereUniqueWithoutUsersInput | notificationsUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: notificationsCreateManyUsersInputEnvelope
    set?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    disconnect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    delete?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    connect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    update?: notificationsUpdateWithWhereUniqueWithoutUsersInput | notificationsUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: notificationsUpdateManyWithWhereWithoutUsersInput | notificationsUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: notificationsScalarWhereInput | notificationsScalarWhereInput[]
  }

  export type notificationsUpdateManyWithoutSource_userNestedInput = {
    create?: XOR<notificationsCreateWithoutSource_userInput, notificationsUncheckedCreateWithoutSource_userInput> | notificationsCreateWithoutSource_userInput[] | notificationsUncheckedCreateWithoutSource_userInput[]
    connectOrCreate?: notificationsCreateOrConnectWithoutSource_userInput | notificationsCreateOrConnectWithoutSource_userInput[]
    upsert?: notificationsUpsertWithWhereUniqueWithoutSource_userInput | notificationsUpsertWithWhereUniqueWithoutSource_userInput[]
    createMany?: notificationsCreateManySource_userInputEnvelope
    set?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    disconnect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    delete?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    connect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    update?: notificationsUpdateWithWhereUniqueWithoutSource_userInput | notificationsUpdateWithWhereUniqueWithoutSource_userInput[]
    updateMany?: notificationsUpdateManyWithWhereWithoutSource_userInput | notificationsUpdateManyWithWhereWithoutSource_userInput[]
    deleteMany?: notificationsScalarWhereInput | notificationsScalarWhereInput[]
  }

  export type refresh_tokensUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: XOR<refresh_tokensCreateWithoutUsersInput, refresh_tokensUncheckedCreateWithoutUsersInput> | refresh_tokensCreateWithoutUsersInput[] | refresh_tokensUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: refresh_tokensCreateOrConnectWithoutUsersInput | refresh_tokensCreateOrConnectWithoutUsersInput[]
    upsert?: refresh_tokensUpsertWithWhereUniqueWithoutUsersInput | refresh_tokensUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: refresh_tokensCreateManyUsersInputEnvelope
    set?: refresh_tokensWhereUniqueInput | refresh_tokensWhereUniqueInput[]
    disconnect?: refresh_tokensWhereUniqueInput | refresh_tokensWhereUniqueInput[]
    delete?: refresh_tokensWhereUniqueInput | refresh_tokensWhereUniqueInput[]
    connect?: refresh_tokensWhereUniqueInput | refresh_tokensWhereUniqueInput[]
    update?: refresh_tokensUpdateWithWhereUniqueWithoutUsersInput | refresh_tokensUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: refresh_tokensUpdateManyWithWhereWithoutUsersInput | refresh_tokensUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: refresh_tokensScalarWhereInput | refresh_tokensScalarWhereInput[]
  }

  export type history_readingUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: XOR<history_readingCreateWithoutUsersInput, history_readingUncheckedCreateWithoutUsersInput> | history_readingCreateWithoutUsersInput[] | history_readingUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: history_readingCreateOrConnectWithoutUsersInput | history_readingCreateOrConnectWithoutUsersInput[]
    upsert?: history_readingUpsertWithWhereUniqueWithoutUsersInput | history_readingUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: history_readingCreateManyUsersInputEnvelope
    set?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
    disconnect?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
    delete?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
    connect?: history_readingWhereUniqueInput | history_readingWhereUniqueInput[]
    update?: history_readingUpdateWithWhereUniqueWithoutUsersInput | history_readingUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: history_readingUpdateManyWithWhereWithoutUsersInput | history_readingUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: history_readingScalarWhereInput | history_readingScalarWhereInput[]
  }

  export type bookmarksUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: XOR<bookmarksCreateWithoutUsersInput, bookmarksUncheckedCreateWithoutUsersInput> | bookmarksCreateWithoutUsersInput[] | bookmarksUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: bookmarksCreateOrConnectWithoutUsersInput | bookmarksCreateOrConnectWithoutUsersInput[]
    upsert?: bookmarksUpsertWithWhereUniqueWithoutUsersInput | bookmarksUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: bookmarksCreateManyUsersInputEnvelope
    set?: bookmarksWhereUniqueInput | bookmarksWhereUniqueInput[]
    disconnect?: bookmarksWhereUniqueInput | bookmarksWhereUniqueInput[]
    delete?: bookmarksWhereUniqueInput | bookmarksWhereUniqueInput[]
    connect?: bookmarksWhereUniqueInput | bookmarksWhereUniqueInput[]
    update?: bookmarksUpdateWithWhereUniqueWithoutUsersInput | bookmarksUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: bookmarksUpdateManyWithWhereWithoutUsersInput | bookmarksUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: bookmarksScalarWhereInput | bookmarksScalarWhereInput[]
  }

  export type ratingsUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: XOR<ratingsCreateWithoutUsersInput, ratingsUncheckedCreateWithoutUsersInput> | ratingsCreateWithoutUsersInput[] | ratingsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: ratingsCreateOrConnectWithoutUsersInput | ratingsCreateOrConnectWithoutUsersInput[]
    upsert?: ratingsUpsertWithWhereUniqueWithoutUsersInput | ratingsUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: ratingsCreateManyUsersInputEnvelope
    set?: ratingsWhereUniqueInput | ratingsWhereUniqueInput[]
    disconnect?: ratingsWhereUniqueInput | ratingsWhereUniqueInput[]
    delete?: ratingsWhereUniqueInput | ratingsWhereUniqueInput[]
    connect?: ratingsWhereUniqueInput | ratingsWhereUniqueInput[]
    update?: ratingsUpdateWithWhereUniqueWithoutUsersInput | ratingsUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: ratingsUpdateManyWithWhereWithoutUsersInput | ratingsUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: ratingsScalarWhereInput | ratingsScalarWhereInput[]
  }

  export type commentsUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: XOR<commentsCreateWithoutUsersInput, commentsUncheckedCreateWithoutUsersInput> | commentsCreateWithoutUsersInput[] | commentsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: commentsCreateOrConnectWithoutUsersInput | commentsCreateOrConnectWithoutUsersInput[]
    upsert?: commentsUpsertWithWhereUniqueWithoutUsersInput | commentsUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: commentsCreateManyUsersInputEnvelope
    set?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
    disconnect?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
    delete?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
    connect?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
    update?: commentsUpdateWithWhereUniqueWithoutUsersInput | commentsUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: commentsUpdateManyWithWhereWithoutUsersInput | commentsUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: commentsScalarWhereInput | commentsScalarWhereInput[]
  }

  export type notificationsUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: XOR<notificationsCreateWithoutUsersInput, notificationsUncheckedCreateWithoutUsersInput> | notificationsCreateWithoutUsersInput[] | notificationsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: notificationsCreateOrConnectWithoutUsersInput | notificationsCreateOrConnectWithoutUsersInput[]
    upsert?: notificationsUpsertWithWhereUniqueWithoutUsersInput | notificationsUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: notificationsCreateManyUsersInputEnvelope
    set?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    disconnect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    delete?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    connect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    update?: notificationsUpdateWithWhereUniqueWithoutUsersInput | notificationsUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: notificationsUpdateManyWithWhereWithoutUsersInput | notificationsUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: notificationsScalarWhereInput | notificationsScalarWhereInput[]
  }

  export type notificationsUncheckedUpdateManyWithoutSource_userNestedInput = {
    create?: XOR<notificationsCreateWithoutSource_userInput, notificationsUncheckedCreateWithoutSource_userInput> | notificationsCreateWithoutSource_userInput[] | notificationsUncheckedCreateWithoutSource_userInput[]
    connectOrCreate?: notificationsCreateOrConnectWithoutSource_userInput | notificationsCreateOrConnectWithoutSource_userInput[]
    upsert?: notificationsUpsertWithWhereUniqueWithoutSource_userInput | notificationsUpsertWithWhereUniqueWithoutSource_userInput[]
    createMany?: notificationsCreateManySource_userInputEnvelope
    set?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    disconnect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    delete?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    connect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    update?: notificationsUpdateWithWhereUniqueWithoutSource_userInput | notificationsUpdateWithWhereUniqueWithoutSource_userInput[]
    updateMany?: notificationsUpdateManyWithWhereWithoutSource_userInput | notificationsUpdateManyWithWhereWithoutSource_userInput[]
    deleteMany?: notificationsScalarWhereInput | notificationsScalarWhereInput[]
  }

  export type usersCreateNestedOneWithoutRefresh_tokensInput = {
    create?: XOR<usersCreateWithoutRefresh_tokensInput, usersUncheckedCreateWithoutRefresh_tokensInput>
    connectOrCreate?: usersCreateOrConnectWithoutRefresh_tokensInput
    connect?: usersWhereUniqueInput
  }

  export type usersUpdateOneRequiredWithoutRefresh_tokensNestedInput = {
    create?: XOR<usersCreateWithoutRefresh_tokensInput, usersUncheckedCreateWithoutRefresh_tokensInput>
    connectOrCreate?: usersCreateOrConnectWithoutRefresh_tokensInput
    upsert?: usersUpsertWithoutRefresh_tokensInput
    connect?: usersWhereUniqueInput
    update?: XOR<XOR<usersUpdateToOneWithWhereWithoutRefresh_tokensInput, usersUpdateWithoutRefresh_tokensInput>, usersUncheckedUpdateWithoutRefresh_tokensInput>
  }

  export type usersCreateNestedOneWithoutHistory_readingInput = {
    create?: XOR<usersCreateWithoutHistory_readingInput, usersUncheckedCreateWithoutHistory_readingInput>
    connectOrCreate?: usersCreateOrConnectWithoutHistory_readingInput
    connect?: usersWhereUniqueInput
  }

  export type storiesCreateNestedOneWithoutHistory_readingInput = {
    create?: XOR<storiesCreateWithoutHistory_readingInput, storiesUncheckedCreateWithoutHistory_readingInput>
    connectOrCreate?: storiesCreateOrConnectWithoutHistory_readingInput
    connect?: storiesWhereUniqueInput
  }

  export type chaptersCreateNestedOneWithoutHistory_readingInput = {
    create?: XOR<chaptersCreateWithoutHistory_readingInput, chaptersUncheckedCreateWithoutHistory_readingInput>
    connectOrCreate?: chaptersCreateOrConnectWithoutHistory_readingInput
    connect?: chaptersWhereUniqueInput
  }

  export type usersUpdateOneRequiredWithoutHistory_readingNestedInput = {
    create?: XOR<usersCreateWithoutHistory_readingInput, usersUncheckedCreateWithoutHistory_readingInput>
    connectOrCreate?: usersCreateOrConnectWithoutHistory_readingInput
    upsert?: usersUpsertWithoutHistory_readingInput
    connect?: usersWhereUniqueInput
    update?: XOR<XOR<usersUpdateToOneWithWhereWithoutHistory_readingInput, usersUpdateWithoutHistory_readingInput>, usersUncheckedUpdateWithoutHistory_readingInput>
  }

  export type storiesUpdateOneRequiredWithoutHistory_readingNestedInput = {
    create?: XOR<storiesCreateWithoutHistory_readingInput, storiesUncheckedCreateWithoutHistory_readingInput>
    connectOrCreate?: storiesCreateOrConnectWithoutHistory_readingInput
    upsert?: storiesUpsertWithoutHistory_readingInput
    connect?: storiesWhereUniqueInput
    update?: XOR<XOR<storiesUpdateToOneWithWhereWithoutHistory_readingInput, storiesUpdateWithoutHistory_readingInput>, storiesUncheckedUpdateWithoutHistory_readingInput>
  }

  export type chaptersUpdateOneRequiredWithoutHistory_readingNestedInput = {
    create?: XOR<chaptersCreateWithoutHistory_readingInput, chaptersUncheckedCreateWithoutHistory_readingInput>
    connectOrCreate?: chaptersCreateOrConnectWithoutHistory_readingInput
    upsert?: chaptersUpsertWithoutHistory_readingInput
    connect?: chaptersWhereUniqueInput
    update?: XOR<XOR<chaptersUpdateToOneWithWhereWithoutHistory_readingInput, chaptersUpdateWithoutHistory_readingInput>, chaptersUncheckedUpdateWithoutHistory_readingInput>
  }

  export type usersCreateNestedOneWithoutBookmarksInput = {
    create?: XOR<usersCreateWithoutBookmarksInput, usersUncheckedCreateWithoutBookmarksInput>
    connectOrCreate?: usersCreateOrConnectWithoutBookmarksInput
    connect?: usersWhereUniqueInput
  }

  export type storiesCreateNestedOneWithoutBookmarksInput = {
    create?: XOR<storiesCreateWithoutBookmarksInput, storiesUncheckedCreateWithoutBookmarksInput>
    connectOrCreate?: storiesCreateOrConnectWithoutBookmarksInput
    connect?: storiesWhereUniqueInput
  }

  export type usersUpdateOneRequiredWithoutBookmarksNestedInput = {
    create?: XOR<usersCreateWithoutBookmarksInput, usersUncheckedCreateWithoutBookmarksInput>
    connectOrCreate?: usersCreateOrConnectWithoutBookmarksInput
    upsert?: usersUpsertWithoutBookmarksInput
    connect?: usersWhereUniqueInput
    update?: XOR<XOR<usersUpdateToOneWithWhereWithoutBookmarksInput, usersUpdateWithoutBookmarksInput>, usersUncheckedUpdateWithoutBookmarksInput>
  }

  export type storiesUpdateOneRequiredWithoutBookmarksNestedInput = {
    create?: XOR<storiesCreateWithoutBookmarksInput, storiesUncheckedCreateWithoutBookmarksInput>
    connectOrCreate?: storiesCreateOrConnectWithoutBookmarksInput
    upsert?: storiesUpsertWithoutBookmarksInput
    connect?: storiesWhereUniqueInput
    update?: XOR<XOR<storiesUpdateToOneWithWhereWithoutBookmarksInput, storiesUpdateWithoutBookmarksInput>, storiesUncheckedUpdateWithoutBookmarksInput>
  }

  export type usersCreateNestedOneWithoutRatingsInput = {
    create?: XOR<usersCreateWithoutRatingsInput, usersUncheckedCreateWithoutRatingsInput>
    connectOrCreate?: usersCreateOrConnectWithoutRatingsInput
    connect?: usersWhereUniqueInput
  }

  export type storiesCreateNestedOneWithoutRatingsInput = {
    create?: XOR<storiesCreateWithoutRatingsInput, storiesUncheckedCreateWithoutRatingsInput>
    connectOrCreate?: storiesCreateOrConnectWithoutRatingsInput
    connect?: storiesWhereUniqueInput
  }

  export type usersUpdateOneRequiredWithoutRatingsNestedInput = {
    create?: XOR<usersCreateWithoutRatingsInput, usersUncheckedCreateWithoutRatingsInput>
    connectOrCreate?: usersCreateOrConnectWithoutRatingsInput
    upsert?: usersUpsertWithoutRatingsInput
    connect?: usersWhereUniqueInput
    update?: XOR<XOR<usersUpdateToOneWithWhereWithoutRatingsInput, usersUpdateWithoutRatingsInput>, usersUncheckedUpdateWithoutRatingsInput>
  }

  export type storiesUpdateOneRequiredWithoutRatingsNestedInput = {
    create?: XOR<storiesCreateWithoutRatingsInput, storiesUncheckedCreateWithoutRatingsInput>
    connectOrCreate?: storiesCreateOrConnectWithoutRatingsInput
    upsert?: storiesUpsertWithoutRatingsInput
    connect?: storiesWhereUniqueInput
    update?: XOR<XOR<storiesUpdateToOneWithWhereWithoutRatingsInput, storiesUpdateWithoutRatingsInput>, storiesUncheckedUpdateWithoutRatingsInput>
  }

  export type usersCreateNestedOneWithoutCommentsInput = {
    create?: XOR<usersCreateWithoutCommentsInput, usersUncheckedCreateWithoutCommentsInput>
    connectOrCreate?: usersCreateOrConnectWithoutCommentsInput
    connect?: usersWhereUniqueInput
  }

  export type storiesCreateNestedOneWithoutCommentsInput = {
    create?: XOR<storiesCreateWithoutCommentsInput, storiesUncheckedCreateWithoutCommentsInput>
    connectOrCreate?: storiesCreateOrConnectWithoutCommentsInput
    connect?: storiesWhereUniqueInput
  }

  export type commentsCreateNestedOneWithoutRepliesInput = {
    create?: XOR<commentsCreateWithoutRepliesInput, commentsUncheckedCreateWithoutRepliesInput>
    connectOrCreate?: commentsCreateOrConnectWithoutRepliesInput
    connect?: commentsWhereUniqueInput
  }

  export type commentsCreateNestedManyWithoutParentInput = {
    create?: XOR<commentsCreateWithoutParentInput, commentsUncheckedCreateWithoutParentInput> | commentsCreateWithoutParentInput[] | commentsUncheckedCreateWithoutParentInput[]
    connectOrCreate?: commentsCreateOrConnectWithoutParentInput | commentsCreateOrConnectWithoutParentInput[]
    createMany?: commentsCreateManyParentInputEnvelope
    connect?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
  }

  export type notificationsCreateNestedManyWithoutCommentsInput = {
    create?: XOR<notificationsCreateWithoutCommentsInput, notificationsUncheckedCreateWithoutCommentsInput> | notificationsCreateWithoutCommentsInput[] | notificationsUncheckedCreateWithoutCommentsInput[]
    connectOrCreate?: notificationsCreateOrConnectWithoutCommentsInput | notificationsCreateOrConnectWithoutCommentsInput[]
    createMany?: notificationsCreateManyCommentsInputEnvelope
    connect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
  }

  export type commentsUncheckedCreateNestedManyWithoutParentInput = {
    create?: XOR<commentsCreateWithoutParentInput, commentsUncheckedCreateWithoutParentInput> | commentsCreateWithoutParentInput[] | commentsUncheckedCreateWithoutParentInput[]
    connectOrCreate?: commentsCreateOrConnectWithoutParentInput | commentsCreateOrConnectWithoutParentInput[]
    createMany?: commentsCreateManyParentInputEnvelope
    connect?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
  }

  export type notificationsUncheckedCreateNestedManyWithoutCommentsInput = {
    create?: XOR<notificationsCreateWithoutCommentsInput, notificationsUncheckedCreateWithoutCommentsInput> | notificationsCreateWithoutCommentsInput[] | notificationsUncheckedCreateWithoutCommentsInput[]
    connectOrCreate?: notificationsCreateOrConnectWithoutCommentsInput | notificationsCreateOrConnectWithoutCommentsInput[]
    createMany?: notificationsCreateManyCommentsInputEnvelope
    connect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
  }

  export type usersUpdateOneRequiredWithoutCommentsNestedInput = {
    create?: XOR<usersCreateWithoutCommentsInput, usersUncheckedCreateWithoutCommentsInput>
    connectOrCreate?: usersCreateOrConnectWithoutCommentsInput
    upsert?: usersUpsertWithoutCommentsInput
    connect?: usersWhereUniqueInput
    update?: XOR<XOR<usersUpdateToOneWithWhereWithoutCommentsInput, usersUpdateWithoutCommentsInput>, usersUncheckedUpdateWithoutCommentsInput>
  }

  export type storiesUpdateOneRequiredWithoutCommentsNestedInput = {
    create?: XOR<storiesCreateWithoutCommentsInput, storiesUncheckedCreateWithoutCommentsInput>
    connectOrCreate?: storiesCreateOrConnectWithoutCommentsInput
    upsert?: storiesUpsertWithoutCommentsInput
    connect?: storiesWhereUniqueInput
    update?: XOR<XOR<storiesUpdateToOneWithWhereWithoutCommentsInput, storiesUpdateWithoutCommentsInput>, storiesUncheckedUpdateWithoutCommentsInput>
  }

  export type commentsUpdateOneWithoutRepliesNestedInput = {
    create?: XOR<commentsCreateWithoutRepliesInput, commentsUncheckedCreateWithoutRepliesInput>
    connectOrCreate?: commentsCreateOrConnectWithoutRepliesInput
    upsert?: commentsUpsertWithoutRepliesInput
    disconnect?: commentsWhereInput | boolean
    delete?: commentsWhereInput | boolean
    connect?: commentsWhereUniqueInput
    update?: XOR<XOR<commentsUpdateToOneWithWhereWithoutRepliesInput, commentsUpdateWithoutRepliesInput>, commentsUncheckedUpdateWithoutRepliesInput>
  }

  export type commentsUpdateManyWithoutParentNestedInput = {
    create?: XOR<commentsCreateWithoutParentInput, commentsUncheckedCreateWithoutParentInput> | commentsCreateWithoutParentInput[] | commentsUncheckedCreateWithoutParentInput[]
    connectOrCreate?: commentsCreateOrConnectWithoutParentInput | commentsCreateOrConnectWithoutParentInput[]
    upsert?: commentsUpsertWithWhereUniqueWithoutParentInput | commentsUpsertWithWhereUniqueWithoutParentInput[]
    createMany?: commentsCreateManyParentInputEnvelope
    set?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
    disconnect?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
    delete?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
    connect?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
    update?: commentsUpdateWithWhereUniqueWithoutParentInput | commentsUpdateWithWhereUniqueWithoutParentInput[]
    updateMany?: commentsUpdateManyWithWhereWithoutParentInput | commentsUpdateManyWithWhereWithoutParentInput[]
    deleteMany?: commentsScalarWhereInput | commentsScalarWhereInput[]
  }

  export type notificationsUpdateManyWithoutCommentsNestedInput = {
    create?: XOR<notificationsCreateWithoutCommentsInput, notificationsUncheckedCreateWithoutCommentsInput> | notificationsCreateWithoutCommentsInput[] | notificationsUncheckedCreateWithoutCommentsInput[]
    connectOrCreate?: notificationsCreateOrConnectWithoutCommentsInput | notificationsCreateOrConnectWithoutCommentsInput[]
    upsert?: notificationsUpsertWithWhereUniqueWithoutCommentsInput | notificationsUpsertWithWhereUniqueWithoutCommentsInput[]
    createMany?: notificationsCreateManyCommentsInputEnvelope
    set?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    disconnect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    delete?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    connect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    update?: notificationsUpdateWithWhereUniqueWithoutCommentsInput | notificationsUpdateWithWhereUniqueWithoutCommentsInput[]
    updateMany?: notificationsUpdateManyWithWhereWithoutCommentsInput | notificationsUpdateManyWithWhereWithoutCommentsInput[]
    deleteMany?: notificationsScalarWhereInput | notificationsScalarWhereInput[]
  }

  export type commentsUncheckedUpdateManyWithoutParentNestedInput = {
    create?: XOR<commentsCreateWithoutParentInput, commentsUncheckedCreateWithoutParentInput> | commentsCreateWithoutParentInput[] | commentsUncheckedCreateWithoutParentInput[]
    connectOrCreate?: commentsCreateOrConnectWithoutParentInput | commentsCreateOrConnectWithoutParentInput[]
    upsert?: commentsUpsertWithWhereUniqueWithoutParentInput | commentsUpsertWithWhereUniqueWithoutParentInput[]
    createMany?: commentsCreateManyParentInputEnvelope
    set?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
    disconnect?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
    delete?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
    connect?: commentsWhereUniqueInput | commentsWhereUniqueInput[]
    update?: commentsUpdateWithWhereUniqueWithoutParentInput | commentsUpdateWithWhereUniqueWithoutParentInput[]
    updateMany?: commentsUpdateManyWithWhereWithoutParentInput | commentsUpdateManyWithWhereWithoutParentInput[]
    deleteMany?: commentsScalarWhereInput | commentsScalarWhereInput[]
  }

  export type notificationsUncheckedUpdateManyWithoutCommentsNestedInput = {
    create?: XOR<notificationsCreateWithoutCommentsInput, notificationsUncheckedCreateWithoutCommentsInput> | notificationsCreateWithoutCommentsInput[] | notificationsUncheckedCreateWithoutCommentsInput[]
    connectOrCreate?: notificationsCreateOrConnectWithoutCommentsInput | notificationsCreateOrConnectWithoutCommentsInput[]
    upsert?: notificationsUpsertWithWhereUniqueWithoutCommentsInput | notificationsUpsertWithWhereUniqueWithoutCommentsInput[]
    createMany?: notificationsCreateManyCommentsInputEnvelope
    set?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    disconnect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    delete?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    connect?: notificationsWhereUniqueInput | notificationsWhereUniqueInput[]
    update?: notificationsUpdateWithWhereUniqueWithoutCommentsInput | notificationsUpdateWithWhereUniqueWithoutCommentsInput[]
    updateMany?: notificationsUpdateManyWithWhereWithoutCommentsInput | notificationsUpdateManyWithWhereWithoutCommentsInput[]
    deleteMany?: notificationsScalarWhereInput | notificationsScalarWhereInput[]
  }

  export type usersCreateNestedOneWithoutNotificationsInput = {
    create?: XOR<usersCreateWithoutNotificationsInput, usersUncheckedCreateWithoutNotificationsInput>
    connectOrCreate?: usersCreateOrConnectWithoutNotificationsInput
    connect?: usersWhereUniqueInput
  }

  export type usersCreateNestedOneWithoutSource_notificationsInput = {
    create?: XOR<usersCreateWithoutSource_notificationsInput, usersUncheckedCreateWithoutSource_notificationsInput>
    connectOrCreate?: usersCreateOrConnectWithoutSource_notificationsInput
    connect?: usersWhereUniqueInput
  }

  export type storiesCreateNestedOneWithoutNotificationsInput = {
    create?: XOR<storiesCreateWithoutNotificationsInput, storiesUncheckedCreateWithoutNotificationsInput>
    connectOrCreate?: storiesCreateOrConnectWithoutNotificationsInput
    connect?: storiesWhereUniqueInput
  }

  export type chaptersCreateNestedOneWithoutNotificationsInput = {
    create?: XOR<chaptersCreateWithoutNotificationsInput, chaptersUncheckedCreateWithoutNotificationsInput>
    connectOrCreate?: chaptersCreateOrConnectWithoutNotificationsInput
    connect?: chaptersWhereUniqueInput
  }

  export type commentsCreateNestedOneWithoutNotificationsInput = {
    create?: XOR<commentsCreateWithoutNotificationsInput, commentsUncheckedCreateWithoutNotificationsInput>
    connectOrCreate?: commentsCreateOrConnectWithoutNotificationsInput
    connect?: commentsWhereUniqueInput
  }

  export type Enumnotifications_typeFieldUpdateOperationsInput = {
    set?: $Enums.notifications_type
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type usersUpdateOneRequiredWithoutNotificationsNestedInput = {
    create?: XOR<usersCreateWithoutNotificationsInput, usersUncheckedCreateWithoutNotificationsInput>
    connectOrCreate?: usersCreateOrConnectWithoutNotificationsInput
    upsert?: usersUpsertWithoutNotificationsInput
    connect?: usersWhereUniqueInput
    update?: XOR<XOR<usersUpdateToOneWithWhereWithoutNotificationsInput, usersUpdateWithoutNotificationsInput>, usersUncheckedUpdateWithoutNotificationsInput>
  }

  export type usersUpdateOneWithoutSource_notificationsNestedInput = {
    create?: XOR<usersCreateWithoutSource_notificationsInput, usersUncheckedCreateWithoutSource_notificationsInput>
    connectOrCreate?: usersCreateOrConnectWithoutSource_notificationsInput
    upsert?: usersUpsertWithoutSource_notificationsInput
    disconnect?: usersWhereInput | boolean
    delete?: usersWhereInput | boolean
    connect?: usersWhereUniqueInput
    update?: XOR<XOR<usersUpdateToOneWithWhereWithoutSource_notificationsInput, usersUpdateWithoutSource_notificationsInput>, usersUncheckedUpdateWithoutSource_notificationsInput>
  }

  export type storiesUpdateOneWithoutNotificationsNestedInput = {
    create?: XOR<storiesCreateWithoutNotificationsInput, storiesUncheckedCreateWithoutNotificationsInput>
    connectOrCreate?: storiesCreateOrConnectWithoutNotificationsInput
    upsert?: storiesUpsertWithoutNotificationsInput
    disconnect?: storiesWhereInput | boolean
    delete?: storiesWhereInput | boolean
    connect?: storiesWhereUniqueInput
    update?: XOR<XOR<storiesUpdateToOneWithWhereWithoutNotificationsInput, storiesUpdateWithoutNotificationsInput>, storiesUncheckedUpdateWithoutNotificationsInput>
  }

  export type chaptersUpdateOneWithoutNotificationsNestedInput = {
    create?: XOR<chaptersCreateWithoutNotificationsInput, chaptersUncheckedCreateWithoutNotificationsInput>
    connectOrCreate?: chaptersCreateOrConnectWithoutNotificationsInput
    upsert?: chaptersUpsertWithoutNotificationsInput
    disconnect?: chaptersWhereInput | boolean
    delete?: chaptersWhereInput | boolean
    connect?: chaptersWhereUniqueInput
    update?: XOR<XOR<chaptersUpdateToOneWithWhereWithoutNotificationsInput, chaptersUpdateWithoutNotificationsInput>, chaptersUncheckedUpdateWithoutNotificationsInput>
  }

  export type commentsUpdateOneWithoutNotificationsNestedInput = {
    create?: XOR<commentsCreateWithoutNotificationsInput, commentsUncheckedCreateWithoutNotificationsInput>
    connectOrCreate?: commentsCreateOrConnectWithoutNotificationsInput
    upsert?: commentsUpsertWithoutNotificationsInput
    disconnect?: commentsWhereInput | boolean
    delete?: commentsWhereInput | boolean
    connect?: commentsWhereUniqueInput
    update?: XOR<XOR<commentsUpdateToOneWithWhereWithoutNotificationsInput, commentsUpdateWithoutNotificationsInput>, commentsUncheckedUpdateWithoutNotificationsInput>
  }

  export type usersCreateNestedManyWithoutRolesInput = {
    create?: XOR<usersCreateWithoutRolesInput, usersUncheckedCreateWithoutRolesInput> | usersCreateWithoutRolesInput[] | usersUncheckedCreateWithoutRolesInput[]
    connectOrCreate?: usersCreateOrConnectWithoutRolesInput | usersCreateOrConnectWithoutRolesInput[]
    createMany?: usersCreateManyRolesInputEnvelope
    connect?: usersWhereUniqueInput | usersWhereUniqueInput[]
  }

  export type usersUncheckedCreateNestedManyWithoutRolesInput = {
    create?: XOR<usersCreateWithoutRolesInput, usersUncheckedCreateWithoutRolesInput> | usersCreateWithoutRolesInput[] | usersUncheckedCreateWithoutRolesInput[]
    connectOrCreate?: usersCreateOrConnectWithoutRolesInput | usersCreateOrConnectWithoutRolesInput[]
    createMany?: usersCreateManyRolesInputEnvelope
    connect?: usersWhereUniqueInput | usersWhereUniqueInput[]
  }

  export type Enumuser_roles_nameFieldUpdateOperationsInput = {
    set?: $Enums.user_roles_name
  }

  export type usersUpdateManyWithoutRolesNestedInput = {
    create?: XOR<usersCreateWithoutRolesInput, usersUncheckedCreateWithoutRolesInput> | usersCreateWithoutRolesInput[] | usersUncheckedCreateWithoutRolesInput[]
    connectOrCreate?: usersCreateOrConnectWithoutRolesInput | usersCreateOrConnectWithoutRolesInput[]
    upsert?: usersUpsertWithWhereUniqueWithoutRolesInput | usersUpsertWithWhereUniqueWithoutRolesInput[]
    createMany?: usersCreateManyRolesInputEnvelope
    set?: usersWhereUniqueInput | usersWhereUniqueInput[]
    disconnect?: usersWhereUniqueInput | usersWhereUniqueInput[]
    delete?: usersWhereUniqueInput | usersWhereUniqueInput[]
    connect?: usersWhereUniqueInput | usersWhereUniqueInput[]
    update?: usersUpdateWithWhereUniqueWithoutRolesInput | usersUpdateWithWhereUniqueWithoutRolesInput[]
    updateMany?: usersUpdateManyWithWhereWithoutRolesInput | usersUpdateManyWithWhereWithoutRolesInput[]
    deleteMany?: usersScalarWhereInput | usersScalarWhereInput[]
  }

  export type usersUncheckedUpdateManyWithoutRolesNestedInput = {
    create?: XOR<usersCreateWithoutRolesInput, usersUncheckedCreateWithoutRolesInput> | usersCreateWithoutRolesInput[] | usersUncheckedCreateWithoutRolesInput[]
    connectOrCreate?: usersCreateOrConnectWithoutRolesInput | usersCreateOrConnectWithoutRolesInput[]
    upsert?: usersUpsertWithWhereUniqueWithoutRolesInput | usersUpsertWithWhereUniqueWithoutRolesInput[]
    createMany?: usersCreateManyRolesInputEnvelope
    set?: usersWhereUniqueInput | usersWhereUniqueInput[]
    disconnect?: usersWhereUniqueInput | usersWhereUniqueInput[]
    delete?: usersWhereUniqueInput | usersWhereUniqueInput[]
    connect?: usersWhereUniqueInput | usersWhereUniqueInput[]
    update?: usersUpdateWithWhereUniqueWithoutRolesInput | usersUpdateWithWhereUniqueWithoutRolesInput[]
    updateMany?: usersUpdateManyWithWhereWithoutRolesInput | usersUpdateManyWithWhereWithoutRolesInput[]
    deleteMany?: usersScalarWhereInput | usersScalarWhereInput[]
  }

  export type usersCreateNestedManyWithoutStatusesInput = {
    create?: XOR<usersCreateWithoutStatusesInput, usersUncheckedCreateWithoutStatusesInput> | usersCreateWithoutStatusesInput[] | usersUncheckedCreateWithoutStatusesInput[]
    connectOrCreate?: usersCreateOrConnectWithoutStatusesInput | usersCreateOrConnectWithoutStatusesInput[]
    createMany?: usersCreateManyStatusesInputEnvelope
    connect?: usersWhereUniqueInput | usersWhereUniqueInput[]
  }

  export type usersUncheckedCreateNestedManyWithoutStatusesInput = {
    create?: XOR<usersCreateWithoutStatusesInput, usersUncheckedCreateWithoutStatusesInput> | usersCreateWithoutStatusesInput[] | usersUncheckedCreateWithoutStatusesInput[]
    connectOrCreate?: usersCreateOrConnectWithoutStatusesInput | usersCreateOrConnectWithoutStatusesInput[]
    createMany?: usersCreateManyStatusesInputEnvelope
    connect?: usersWhereUniqueInput | usersWhereUniqueInput[]
  }

  export type Enumuser_status_nameFieldUpdateOperationsInput = {
    set?: $Enums.user_status_name
  }

  export type usersUpdateManyWithoutStatusesNestedInput = {
    create?: XOR<usersCreateWithoutStatusesInput, usersUncheckedCreateWithoutStatusesInput> | usersCreateWithoutStatusesInput[] | usersUncheckedCreateWithoutStatusesInput[]
    connectOrCreate?: usersCreateOrConnectWithoutStatusesInput | usersCreateOrConnectWithoutStatusesInput[]
    upsert?: usersUpsertWithWhereUniqueWithoutStatusesInput | usersUpsertWithWhereUniqueWithoutStatusesInput[]
    createMany?: usersCreateManyStatusesInputEnvelope
    set?: usersWhereUniqueInput | usersWhereUniqueInput[]
    disconnect?: usersWhereUniqueInput | usersWhereUniqueInput[]
    delete?: usersWhereUniqueInput | usersWhereUniqueInput[]
    connect?: usersWhereUniqueInput | usersWhereUniqueInput[]
    update?: usersUpdateWithWhereUniqueWithoutStatusesInput | usersUpdateWithWhereUniqueWithoutStatusesInput[]
    updateMany?: usersUpdateManyWithWhereWithoutStatusesInput | usersUpdateManyWithWhereWithoutStatusesInput[]
    deleteMany?: usersScalarWhereInput | usersScalarWhereInput[]
  }

  export type usersUncheckedUpdateManyWithoutStatusesNestedInput = {
    create?: XOR<usersCreateWithoutStatusesInput, usersUncheckedCreateWithoutStatusesInput> | usersCreateWithoutStatusesInput[] | usersUncheckedCreateWithoutStatusesInput[]
    connectOrCreate?: usersCreateOrConnectWithoutStatusesInput | usersCreateOrConnectWithoutStatusesInput[]
    upsert?: usersUpsertWithWhereUniqueWithoutStatusesInput | usersUpsertWithWhereUniqueWithoutStatusesInput[]
    createMany?: usersCreateManyStatusesInputEnvelope
    set?: usersWhereUniqueInput | usersWhereUniqueInput[]
    disconnect?: usersWhereUniqueInput | usersWhereUniqueInput[]
    delete?: usersWhereUniqueInput | usersWhereUniqueInput[]
    connect?: usersWhereUniqueInput | usersWhereUniqueInput[]
    update?: usersUpdateWithWhereUniqueWithoutStatusesInput | usersUpdateWithWhereUniqueWithoutStatusesInput[]
    updateMany?: usersUpdateManyWithWhereWithoutStatusesInput | usersUpdateManyWithWhereWithoutStatusesInput[]
    deleteMany?: usersScalarWhereInput | usersScalarWhereInput[]
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue
    lte?: InputJsonValue
    gt?: InputJsonValue
    gte?: InputJsonValue
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedEnumstories_statusNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.stories_status | Enumstories_statusFieldRefInput<$PrismaModel> | null
    in?: $Enums.stories_status[] | null
    notIn?: $Enums.stories_status[] | null
    not?: NestedEnumstories_statusNullableFilter<$PrismaModel> | $Enums.stories_status | null
  }

  export type NestedDecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type NestedBigIntNullableFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | null
    notIn?: bigint[] | number[] | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableFilter<$PrismaModel> | bigint | number | null
  }

  export type NestedEnumstories_story_typeFilter<$PrismaModel = never> = {
    equals?: $Enums.stories_story_type | Enumstories_story_typeFieldRefInput<$PrismaModel>
    in?: $Enums.stories_story_type[]
    notIn?: $Enums.stories_story_type[]
    not?: NestedEnumstories_story_typeFilter<$PrismaModel> | $Enums.stories_story_type
  }

  export type NestedEnumstories_statusNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.stories_status | Enumstories_statusFieldRefInput<$PrismaModel> | null
    in?: $Enums.stories_status[] | null
    notIn?: $Enums.stories_status[] | null
    not?: NestedEnumstories_statusNullableWithAggregatesFilter<$PrismaModel> | $Enums.stories_status | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumstories_statusNullableFilter<$PrismaModel>
    _max?: NestedEnumstories_statusNullableFilter<$PrismaModel>
  }

  export type NestedDecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type NestedBigIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | null
    notIn?: bigint[] | number[] | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableWithAggregatesFilter<$PrismaModel> | bigint | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedBigIntNullableFilter<$PrismaModel>
    _min?: NestedBigIntNullableFilter<$PrismaModel>
    _max?: NestedBigIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedEnumstories_story_typeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.stories_story_type | Enumstories_story_typeFieldRefInput<$PrismaModel>
    in?: $Enums.stories_story_type[]
    notIn?: $Enums.stories_story_type[]
    not?: NestedEnumstories_story_typeWithAggregatesFilter<$PrismaModel> | $Enums.stories_story_type
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumstories_story_typeFilter<$PrismaModel>
    _max?: NestedEnumstories_story_typeFilter<$PrismaModel>
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumnotifications_typeFilter<$PrismaModel = never> = {
    equals?: $Enums.notifications_type | Enumnotifications_typeFieldRefInput<$PrismaModel>
    in?: $Enums.notifications_type[]
    notIn?: $Enums.notifications_type[]
    not?: NestedEnumnotifications_typeFilter<$PrismaModel> | $Enums.notifications_type
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedEnumnotifications_typeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.notifications_type | Enumnotifications_typeFieldRefInput<$PrismaModel>
    in?: $Enums.notifications_type[]
    notIn?: $Enums.notifications_type[]
    not?: NestedEnumnotifications_typeWithAggregatesFilter<$PrismaModel> | $Enums.notifications_type
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumnotifications_typeFilter<$PrismaModel>
    _max?: NestedEnumnotifications_typeFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedEnumuser_roles_nameFilter<$PrismaModel = never> = {
    equals?: $Enums.user_roles_name | Enumuser_roles_nameFieldRefInput<$PrismaModel>
    in?: $Enums.user_roles_name[]
    notIn?: $Enums.user_roles_name[]
    not?: NestedEnumuser_roles_nameFilter<$PrismaModel> | $Enums.user_roles_name
  }

  export type NestedEnumuser_roles_nameWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.user_roles_name | Enumuser_roles_nameFieldRefInput<$PrismaModel>
    in?: $Enums.user_roles_name[]
    notIn?: $Enums.user_roles_name[]
    not?: NestedEnumuser_roles_nameWithAggregatesFilter<$PrismaModel> | $Enums.user_roles_name
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumuser_roles_nameFilter<$PrismaModel>
    _max?: NestedEnumuser_roles_nameFilter<$PrismaModel>
  }

  export type NestedEnumuser_status_nameFilter<$PrismaModel = never> = {
    equals?: $Enums.user_status_name | Enumuser_status_nameFieldRefInput<$PrismaModel>
    in?: $Enums.user_status_name[]
    notIn?: $Enums.user_status_name[]
    not?: NestedEnumuser_status_nameFilter<$PrismaModel> | $Enums.user_status_name
  }

  export type NestedEnumuser_status_nameWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.user_status_name | Enumuser_status_nameFieldRefInput<$PrismaModel>
    in?: $Enums.user_status_name[]
    notIn?: $Enums.user_status_name[]
    not?: NestedEnumuser_status_nameWithAggregatesFilter<$PrismaModel> | $Enums.user_status_name
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumuser_status_nameFilter<$PrismaModel>
    _max?: NestedEnumuser_status_nameFilter<$PrismaModel>
  }

  export type storiesCreateWithoutChaptersInput = {
    id: string
    slug: string
    title: string
    summary?: string | null
    cover?: string | null
    author?: string | null
    status?: $Enums.stories_status | null
    rating?: Decimal | DecimalJsLike | number | string | null
    total_views?: bigint | number | null
    bookmark_count?: number | null
    total_chapters?: number | null
    created_at?: Date | string | null
    last_updated?: Date | string | null
    alternative_title?: string | null
    story_type: $Enums.stories_story_type
    rating_average?: Decimal | DecimalJsLike | number | string | null
    story_genres?: story_genresCreateNestedManyWithoutStoriesInput
    bookmarks?: bookmarksCreateNestedManyWithoutStoriesInput
    ratings?: ratingsCreateNestedManyWithoutStoriesInput
    history_reading?: history_readingCreateNestedManyWithoutStoriesInput
    comments?: commentsCreateNestedManyWithoutStoriesInput
    notifications?: notificationsCreateNestedManyWithoutStoriesInput
  }

  export type storiesUncheckedCreateWithoutChaptersInput = {
    id: string
    slug: string
    title: string
    summary?: string | null
    cover?: string | null
    author?: string | null
    status?: $Enums.stories_status | null
    rating?: Decimal | DecimalJsLike | number | string | null
    total_views?: bigint | number | null
    bookmark_count?: number | null
    total_chapters?: number | null
    created_at?: Date | string | null
    last_updated?: Date | string | null
    alternative_title?: string | null
    story_type: $Enums.stories_story_type
    rating_average?: Decimal | DecimalJsLike | number | string | null
    story_genres?: story_genresUncheckedCreateNestedManyWithoutStoriesInput
    bookmarks?: bookmarksUncheckedCreateNestedManyWithoutStoriesInput
    ratings?: ratingsUncheckedCreateNestedManyWithoutStoriesInput
    history_reading?: history_readingUncheckedCreateNestedManyWithoutStoriesInput
    comments?: commentsUncheckedCreateNestedManyWithoutStoriesInput
    notifications?: notificationsUncheckedCreateNestedManyWithoutStoriesInput
  }

  export type storiesCreateOrConnectWithoutChaptersInput = {
    where: storiesWhereUniqueInput
    create: XOR<storiesCreateWithoutChaptersInput, storiesUncheckedCreateWithoutChaptersInput>
  }

  export type history_readingCreateWithoutChaptersInput = {
    id: string
    last_read_at: Date | string
    users: usersCreateNestedOneWithoutHistory_readingInput
    stories: storiesCreateNestedOneWithoutHistory_readingInput
  }

  export type history_readingUncheckedCreateWithoutChaptersInput = {
    id: string
    user_id: number
    story_id: string
    last_read_at: Date | string
  }

  export type history_readingCreateOrConnectWithoutChaptersInput = {
    where: history_readingWhereUniqueInput
    create: XOR<history_readingCreateWithoutChaptersInput, history_readingUncheckedCreateWithoutChaptersInput>
  }

  export type history_readingCreateManyChaptersInputEnvelope = {
    data: history_readingCreateManyChaptersInput | history_readingCreateManyChaptersInput[]
    skipDuplicates?: boolean
  }

  export type notificationsCreateWithoutChaptersInput = {
    id: string
    type: $Enums.notifications_type
    title: string
    message: string
    is_read?: boolean
    created_at?: Date | string
    related_id?: string | null
    users: usersCreateNestedOneWithoutNotificationsInput
    source_user?: usersCreateNestedOneWithoutSource_notificationsInput
    stories?: storiesCreateNestedOneWithoutNotificationsInput
    comments?: commentsCreateNestedOneWithoutNotificationsInput
  }

  export type notificationsUncheckedCreateWithoutChaptersInput = {
    id: string
    user_id: number
    source_user_id?: number | null
    type: $Enums.notifications_type
    title: string
    message: string
    is_read?: boolean
    created_at?: Date | string
    related_id?: string | null
    story_id?: string | null
    comment_id?: string | null
  }

  export type notificationsCreateOrConnectWithoutChaptersInput = {
    where: notificationsWhereUniqueInput
    create: XOR<notificationsCreateWithoutChaptersInput, notificationsUncheckedCreateWithoutChaptersInput>
  }

  export type notificationsCreateManyChaptersInputEnvelope = {
    data: notificationsCreateManyChaptersInput | notificationsCreateManyChaptersInput[]
    skipDuplicates?: boolean
  }

  export type storiesUpsertWithoutChaptersInput = {
    update: XOR<storiesUpdateWithoutChaptersInput, storiesUncheckedUpdateWithoutChaptersInput>
    create: XOR<storiesCreateWithoutChaptersInput, storiesUncheckedCreateWithoutChaptersInput>
    where?: storiesWhereInput
  }

  export type storiesUpdateToOneWithWhereWithoutChaptersInput = {
    where?: storiesWhereInput
    data: XOR<storiesUpdateWithoutChaptersInput, storiesUncheckedUpdateWithoutChaptersInput>
  }

  export type storiesUpdateWithoutChaptersInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    cover?: NullableStringFieldUpdateOperationsInput | string | null
    author?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumstories_statusFieldUpdateOperationsInput | $Enums.stories_status | null
    rating?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    total_views?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    bookmark_count?: NullableIntFieldUpdateOperationsInput | number | null
    total_chapters?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    last_updated?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    alternative_title?: NullableStringFieldUpdateOperationsInput | string | null
    story_type?: Enumstories_story_typeFieldUpdateOperationsInput | $Enums.stories_story_type
    rating_average?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    story_genres?: story_genresUpdateManyWithoutStoriesNestedInput
    bookmarks?: bookmarksUpdateManyWithoutStoriesNestedInput
    ratings?: ratingsUpdateManyWithoutStoriesNestedInput
    history_reading?: history_readingUpdateManyWithoutStoriesNestedInput
    comments?: commentsUpdateManyWithoutStoriesNestedInput
    notifications?: notificationsUpdateManyWithoutStoriesNestedInput
  }

  export type storiesUncheckedUpdateWithoutChaptersInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    cover?: NullableStringFieldUpdateOperationsInput | string | null
    author?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumstories_statusFieldUpdateOperationsInput | $Enums.stories_status | null
    rating?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    total_views?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    bookmark_count?: NullableIntFieldUpdateOperationsInput | number | null
    total_chapters?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    last_updated?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    alternative_title?: NullableStringFieldUpdateOperationsInput | string | null
    story_type?: Enumstories_story_typeFieldUpdateOperationsInput | $Enums.stories_story_type
    rating_average?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    story_genres?: story_genresUncheckedUpdateManyWithoutStoriesNestedInput
    bookmarks?: bookmarksUncheckedUpdateManyWithoutStoriesNestedInput
    ratings?: ratingsUncheckedUpdateManyWithoutStoriesNestedInput
    history_reading?: history_readingUncheckedUpdateManyWithoutStoriesNestedInput
    comments?: commentsUncheckedUpdateManyWithoutStoriesNestedInput
    notifications?: notificationsUncheckedUpdateManyWithoutStoriesNestedInput
  }

  export type history_readingUpsertWithWhereUniqueWithoutChaptersInput = {
    where: history_readingWhereUniqueInput
    update: XOR<history_readingUpdateWithoutChaptersInput, history_readingUncheckedUpdateWithoutChaptersInput>
    create: XOR<history_readingCreateWithoutChaptersInput, history_readingUncheckedCreateWithoutChaptersInput>
  }

  export type history_readingUpdateWithWhereUniqueWithoutChaptersInput = {
    where: history_readingWhereUniqueInput
    data: XOR<history_readingUpdateWithoutChaptersInput, history_readingUncheckedUpdateWithoutChaptersInput>
  }

  export type history_readingUpdateManyWithWhereWithoutChaptersInput = {
    where: history_readingScalarWhereInput
    data: XOR<history_readingUpdateManyMutationInput, history_readingUncheckedUpdateManyWithoutChaptersInput>
  }

  export type history_readingScalarWhereInput = {
    AND?: history_readingScalarWhereInput | history_readingScalarWhereInput[]
    OR?: history_readingScalarWhereInput[]
    NOT?: history_readingScalarWhereInput | history_readingScalarWhereInput[]
    id?: StringFilter<"history_reading"> | string
    user_id?: IntFilter<"history_reading"> | number
    story_id?: StringFilter<"history_reading"> | string
    chapter_id?: StringFilter<"history_reading"> | string
    last_read_at?: DateTimeFilter<"history_reading"> | Date | string
  }

  export type notificationsUpsertWithWhereUniqueWithoutChaptersInput = {
    where: notificationsWhereUniqueInput
    update: XOR<notificationsUpdateWithoutChaptersInput, notificationsUncheckedUpdateWithoutChaptersInput>
    create: XOR<notificationsCreateWithoutChaptersInput, notificationsUncheckedCreateWithoutChaptersInput>
  }

  export type notificationsUpdateWithWhereUniqueWithoutChaptersInput = {
    where: notificationsWhereUniqueInput
    data: XOR<notificationsUpdateWithoutChaptersInput, notificationsUncheckedUpdateWithoutChaptersInput>
  }

  export type notificationsUpdateManyWithWhereWithoutChaptersInput = {
    where: notificationsScalarWhereInput
    data: XOR<notificationsUpdateManyMutationInput, notificationsUncheckedUpdateManyWithoutChaptersInput>
  }

  export type notificationsScalarWhereInput = {
    AND?: notificationsScalarWhereInput | notificationsScalarWhereInput[]
    OR?: notificationsScalarWhereInput[]
    NOT?: notificationsScalarWhereInput | notificationsScalarWhereInput[]
    id?: StringFilter<"notifications"> | string
    user_id?: IntFilter<"notifications"> | number
    source_user_id?: IntNullableFilter<"notifications"> | number | null
    type?: Enumnotifications_typeFilter<"notifications"> | $Enums.notifications_type
    title?: StringFilter<"notifications"> | string
    message?: StringFilter<"notifications"> | string
    is_read?: BoolFilter<"notifications"> | boolean
    created_at?: DateTimeFilter<"notifications"> | Date | string
    related_id?: StringNullableFilter<"notifications"> | string | null
    story_id?: StringNullableFilter<"notifications"> | string | null
    chapter_id?: StringNullableFilter<"notifications"> | string | null
    comment_id?: StringNullableFilter<"notifications"> | string | null
  }

  export type story_genresCreateWithoutGenresInput = {
    id: string
    stories: storiesCreateNestedOneWithoutStory_genresInput
  }

  export type story_genresUncheckedCreateWithoutGenresInput = {
    id: string
    story_id: string
  }

  export type story_genresCreateOrConnectWithoutGenresInput = {
    where: story_genresWhereUniqueInput
    create: XOR<story_genresCreateWithoutGenresInput, story_genresUncheckedCreateWithoutGenresInput>
  }

  export type story_genresCreateManyGenresInputEnvelope = {
    data: story_genresCreateManyGenresInput | story_genresCreateManyGenresInput[]
    skipDuplicates?: boolean
  }

  export type story_genresUpsertWithWhereUniqueWithoutGenresInput = {
    where: story_genresWhereUniqueInput
    update: XOR<story_genresUpdateWithoutGenresInput, story_genresUncheckedUpdateWithoutGenresInput>
    create: XOR<story_genresCreateWithoutGenresInput, story_genresUncheckedCreateWithoutGenresInput>
  }

  export type story_genresUpdateWithWhereUniqueWithoutGenresInput = {
    where: story_genresWhereUniqueInput
    data: XOR<story_genresUpdateWithoutGenresInput, story_genresUncheckedUpdateWithoutGenresInput>
  }

  export type story_genresUpdateManyWithWhereWithoutGenresInput = {
    where: story_genresScalarWhereInput
    data: XOR<story_genresUpdateManyMutationInput, story_genresUncheckedUpdateManyWithoutGenresInput>
  }

  export type story_genresScalarWhereInput = {
    AND?: story_genresScalarWhereInput | story_genresScalarWhereInput[]
    OR?: story_genresScalarWhereInput[]
    NOT?: story_genresScalarWhereInput | story_genresScalarWhereInput[]
    id?: StringFilter<"story_genres"> | string
    story_id?: StringFilter<"story_genres"> | string
    genre_id?: StringFilter<"story_genres"> | string
  }

  export type chaptersCreateWithoutStoriesInput = {
    id: string
    number: number
    title?: string | null
    pages: JsonNullValueInput | InputJsonValue
    created_at?: Date | string | null
    last_updated?: Date | string | null
    content: string
    history_reading?: history_readingCreateNestedManyWithoutChaptersInput
    notifications?: notificationsCreateNestedManyWithoutChaptersInput
  }

  export type chaptersUncheckedCreateWithoutStoriesInput = {
    id: string
    number: number
    title?: string | null
    pages: JsonNullValueInput | InputJsonValue
    created_at?: Date | string | null
    last_updated?: Date | string | null
    content: string
    history_reading?: history_readingUncheckedCreateNestedManyWithoutChaptersInput
    notifications?: notificationsUncheckedCreateNestedManyWithoutChaptersInput
  }

  export type chaptersCreateOrConnectWithoutStoriesInput = {
    where: chaptersWhereUniqueInput
    create: XOR<chaptersCreateWithoutStoriesInput, chaptersUncheckedCreateWithoutStoriesInput>
  }

  export type chaptersCreateManyStoriesInputEnvelope = {
    data: chaptersCreateManyStoriesInput | chaptersCreateManyStoriesInput[]
    skipDuplicates?: boolean
  }

  export type story_genresCreateWithoutStoriesInput = {
    id: string
    genres: genresCreateNestedOneWithoutStory_genresInput
  }

  export type story_genresUncheckedCreateWithoutStoriesInput = {
    id: string
    genre_id: string
  }

  export type story_genresCreateOrConnectWithoutStoriesInput = {
    where: story_genresWhereUniqueInput
    create: XOR<story_genresCreateWithoutStoriesInput, story_genresUncheckedCreateWithoutStoriesInput>
  }

  export type story_genresCreateManyStoriesInputEnvelope = {
    data: story_genresCreateManyStoriesInput | story_genresCreateManyStoriesInput[]
    skipDuplicates?: boolean
  }

  export type bookmarksCreateWithoutStoriesInput = {
    id: string
    created_at?: Date | string
    last_updated?: Date | string
    users: usersCreateNestedOneWithoutBookmarksInput
  }

  export type bookmarksUncheckedCreateWithoutStoriesInput = {
    id: string
    user_id: number
    created_at?: Date | string
    last_updated?: Date | string
  }

  export type bookmarksCreateOrConnectWithoutStoriesInput = {
    where: bookmarksWhereUniqueInput
    create: XOR<bookmarksCreateWithoutStoriesInput, bookmarksUncheckedCreateWithoutStoriesInput>
  }

  export type bookmarksCreateManyStoriesInputEnvelope = {
    data: bookmarksCreateManyStoriesInput | bookmarksCreateManyStoriesInput[]
    skipDuplicates?: boolean
  }

  export type ratingsCreateWithoutStoriesInput = {
    id: string
    score: number
    created_at?: Date | string
    last_updated?: Date | string
    users: usersCreateNestedOneWithoutRatingsInput
  }

  export type ratingsUncheckedCreateWithoutStoriesInput = {
    id: string
    score: number
    created_at?: Date | string
    last_updated?: Date | string
    user_id: number
  }

  export type ratingsCreateOrConnectWithoutStoriesInput = {
    where: ratingsWhereUniqueInput
    create: XOR<ratingsCreateWithoutStoriesInput, ratingsUncheckedCreateWithoutStoriesInput>
  }

  export type ratingsCreateManyStoriesInputEnvelope = {
    data: ratingsCreateManyStoriesInput | ratingsCreateManyStoriesInput[]
    skipDuplicates?: boolean
  }

  export type history_readingCreateWithoutStoriesInput = {
    id: string
    last_read_at: Date | string
    users: usersCreateNestedOneWithoutHistory_readingInput
    chapters: chaptersCreateNestedOneWithoutHistory_readingInput
  }

  export type history_readingUncheckedCreateWithoutStoriesInput = {
    id: string
    user_id: number
    chapter_id: string
    last_read_at: Date | string
  }

  export type history_readingCreateOrConnectWithoutStoriesInput = {
    where: history_readingWhereUniqueInput
    create: XOR<history_readingCreateWithoutStoriesInput, history_readingUncheckedCreateWithoutStoriesInput>
  }

  export type history_readingCreateManyStoriesInputEnvelope = {
    data: history_readingCreateManyStoriesInput | history_readingCreateManyStoriesInput[]
    skipDuplicates?: boolean
  }

  export type commentsCreateWithoutStoriesInput = {
    id: string
    content: string
    created_at?: Date | string
    users: usersCreateNestedOneWithoutCommentsInput
    parent?: commentsCreateNestedOneWithoutRepliesInput
    replies?: commentsCreateNestedManyWithoutParentInput
    notifications?: notificationsCreateNestedManyWithoutCommentsInput
  }

  export type commentsUncheckedCreateWithoutStoriesInput = {
    id: string
    user_id: number
    parent_id?: string | null
    content: string
    created_at?: Date | string
    replies?: commentsUncheckedCreateNestedManyWithoutParentInput
    notifications?: notificationsUncheckedCreateNestedManyWithoutCommentsInput
  }

  export type commentsCreateOrConnectWithoutStoriesInput = {
    where: commentsWhereUniqueInput
    create: XOR<commentsCreateWithoutStoriesInput, commentsUncheckedCreateWithoutStoriesInput>
  }

  export type commentsCreateManyStoriesInputEnvelope = {
    data: commentsCreateManyStoriesInput | commentsCreateManyStoriesInput[]
    skipDuplicates?: boolean
  }

  export type notificationsCreateWithoutStoriesInput = {
    id: string
    type: $Enums.notifications_type
    title: string
    message: string
    is_read?: boolean
    created_at?: Date | string
    related_id?: string | null
    users: usersCreateNestedOneWithoutNotificationsInput
    source_user?: usersCreateNestedOneWithoutSource_notificationsInput
    chapters?: chaptersCreateNestedOneWithoutNotificationsInput
    comments?: commentsCreateNestedOneWithoutNotificationsInput
  }

  export type notificationsUncheckedCreateWithoutStoriesInput = {
    id: string
    user_id: number
    source_user_id?: number | null
    type: $Enums.notifications_type
    title: string
    message: string
    is_read?: boolean
    created_at?: Date | string
    related_id?: string | null
    chapter_id?: string | null
    comment_id?: string | null
  }

  export type notificationsCreateOrConnectWithoutStoriesInput = {
    where: notificationsWhereUniqueInput
    create: XOR<notificationsCreateWithoutStoriesInput, notificationsUncheckedCreateWithoutStoriesInput>
  }

  export type notificationsCreateManyStoriesInputEnvelope = {
    data: notificationsCreateManyStoriesInput | notificationsCreateManyStoriesInput[]
    skipDuplicates?: boolean
  }

  export type chaptersUpsertWithWhereUniqueWithoutStoriesInput = {
    where: chaptersWhereUniqueInput
    update: XOR<chaptersUpdateWithoutStoriesInput, chaptersUncheckedUpdateWithoutStoriesInput>
    create: XOR<chaptersCreateWithoutStoriesInput, chaptersUncheckedCreateWithoutStoriesInput>
  }

  export type chaptersUpdateWithWhereUniqueWithoutStoriesInput = {
    where: chaptersWhereUniqueInput
    data: XOR<chaptersUpdateWithoutStoriesInput, chaptersUncheckedUpdateWithoutStoriesInput>
  }

  export type chaptersUpdateManyWithWhereWithoutStoriesInput = {
    where: chaptersScalarWhereInput
    data: XOR<chaptersUpdateManyMutationInput, chaptersUncheckedUpdateManyWithoutStoriesInput>
  }

  export type chaptersScalarWhereInput = {
    AND?: chaptersScalarWhereInput | chaptersScalarWhereInput[]
    OR?: chaptersScalarWhereInput[]
    NOT?: chaptersScalarWhereInput | chaptersScalarWhereInput[]
    id?: StringFilter<"chapters"> | string
    story_id?: StringFilter<"chapters"> | string
    number?: IntFilter<"chapters"> | number
    title?: StringNullableFilter<"chapters"> | string | null
    pages?: JsonFilter<"chapters">
    created_at?: DateTimeNullableFilter<"chapters"> | Date | string | null
    last_updated?: DateTimeNullableFilter<"chapters"> | Date | string | null
    content?: StringFilter<"chapters"> | string
  }

  export type story_genresUpsertWithWhereUniqueWithoutStoriesInput = {
    where: story_genresWhereUniqueInput
    update: XOR<story_genresUpdateWithoutStoriesInput, story_genresUncheckedUpdateWithoutStoriesInput>
    create: XOR<story_genresCreateWithoutStoriesInput, story_genresUncheckedCreateWithoutStoriesInput>
  }

  export type story_genresUpdateWithWhereUniqueWithoutStoriesInput = {
    where: story_genresWhereUniqueInput
    data: XOR<story_genresUpdateWithoutStoriesInput, story_genresUncheckedUpdateWithoutStoriesInput>
  }

  export type story_genresUpdateManyWithWhereWithoutStoriesInput = {
    where: story_genresScalarWhereInput
    data: XOR<story_genresUpdateManyMutationInput, story_genresUncheckedUpdateManyWithoutStoriesInput>
  }

  export type bookmarksUpsertWithWhereUniqueWithoutStoriesInput = {
    where: bookmarksWhereUniqueInput
    update: XOR<bookmarksUpdateWithoutStoriesInput, bookmarksUncheckedUpdateWithoutStoriesInput>
    create: XOR<bookmarksCreateWithoutStoriesInput, bookmarksUncheckedCreateWithoutStoriesInput>
  }

  export type bookmarksUpdateWithWhereUniqueWithoutStoriesInput = {
    where: bookmarksWhereUniqueInput
    data: XOR<bookmarksUpdateWithoutStoriesInput, bookmarksUncheckedUpdateWithoutStoriesInput>
  }

  export type bookmarksUpdateManyWithWhereWithoutStoriesInput = {
    where: bookmarksScalarWhereInput
    data: XOR<bookmarksUpdateManyMutationInput, bookmarksUncheckedUpdateManyWithoutStoriesInput>
  }

  export type bookmarksScalarWhereInput = {
    AND?: bookmarksScalarWhereInput | bookmarksScalarWhereInput[]
    OR?: bookmarksScalarWhereInput[]
    NOT?: bookmarksScalarWhereInput | bookmarksScalarWhereInput[]
    id?: StringFilter<"bookmarks"> | string
    user_id?: IntFilter<"bookmarks"> | number
    created_at?: DateTimeFilter<"bookmarks"> | Date | string
    last_updated?: DateTimeFilter<"bookmarks"> | Date | string
    story_id?: StringFilter<"bookmarks"> | string
  }

  export type ratingsUpsertWithWhereUniqueWithoutStoriesInput = {
    where: ratingsWhereUniqueInput
    update: XOR<ratingsUpdateWithoutStoriesInput, ratingsUncheckedUpdateWithoutStoriesInput>
    create: XOR<ratingsCreateWithoutStoriesInput, ratingsUncheckedCreateWithoutStoriesInput>
  }

  export type ratingsUpdateWithWhereUniqueWithoutStoriesInput = {
    where: ratingsWhereUniqueInput
    data: XOR<ratingsUpdateWithoutStoriesInput, ratingsUncheckedUpdateWithoutStoriesInput>
  }

  export type ratingsUpdateManyWithWhereWithoutStoriesInput = {
    where: ratingsScalarWhereInput
    data: XOR<ratingsUpdateManyMutationInput, ratingsUncheckedUpdateManyWithoutStoriesInput>
  }

  export type ratingsScalarWhereInput = {
    AND?: ratingsScalarWhereInput | ratingsScalarWhereInput[]
    OR?: ratingsScalarWhereInput[]
    NOT?: ratingsScalarWhereInput | ratingsScalarWhereInput[]
    id?: StringFilter<"ratings"> | string
    score?: IntFilter<"ratings"> | number
    created_at?: DateTimeFilter<"ratings"> | Date | string
    last_updated?: DateTimeFilter<"ratings"> | Date | string
    user_id?: IntFilter<"ratings"> | number
    story_id?: StringFilter<"ratings"> | string
  }

  export type history_readingUpsertWithWhereUniqueWithoutStoriesInput = {
    where: history_readingWhereUniqueInput
    update: XOR<history_readingUpdateWithoutStoriesInput, history_readingUncheckedUpdateWithoutStoriesInput>
    create: XOR<history_readingCreateWithoutStoriesInput, history_readingUncheckedCreateWithoutStoriesInput>
  }

  export type history_readingUpdateWithWhereUniqueWithoutStoriesInput = {
    where: history_readingWhereUniqueInput
    data: XOR<history_readingUpdateWithoutStoriesInput, history_readingUncheckedUpdateWithoutStoriesInput>
  }

  export type history_readingUpdateManyWithWhereWithoutStoriesInput = {
    where: history_readingScalarWhereInput
    data: XOR<history_readingUpdateManyMutationInput, history_readingUncheckedUpdateManyWithoutStoriesInput>
  }

  export type commentsUpsertWithWhereUniqueWithoutStoriesInput = {
    where: commentsWhereUniqueInput
    update: XOR<commentsUpdateWithoutStoriesInput, commentsUncheckedUpdateWithoutStoriesInput>
    create: XOR<commentsCreateWithoutStoriesInput, commentsUncheckedCreateWithoutStoriesInput>
  }

  export type commentsUpdateWithWhereUniqueWithoutStoriesInput = {
    where: commentsWhereUniqueInput
    data: XOR<commentsUpdateWithoutStoriesInput, commentsUncheckedUpdateWithoutStoriesInput>
  }

  export type commentsUpdateManyWithWhereWithoutStoriesInput = {
    where: commentsScalarWhereInput
    data: XOR<commentsUpdateManyMutationInput, commentsUncheckedUpdateManyWithoutStoriesInput>
  }

  export type commentsScalarWhereInput = {
    AND?: commentsScalarWhereInput | commentsScalarWhereInput[]
    OR?: commentsScalarWhereInput[]
    NOT?: commentsScalarWhereInput | commentsScalarWhereInput[]
    id?: StringFilter<"comments"> | string
    user_id?: IntFilter<"comments"> | number
    story_id?: StringFilter<"comments"> | string
    parent_id?: StringNullableFilter<"comments"> | string | null
    content?: StringFilter<"comments"> | string
    created_at?: DateTimeFilter<"comments"> | Date | string
  }

  export type notificationsUpsertWithWhereUniqueWithoutStoriesInput = {
    where: notificationsWhereUniqueInput
    update: XOR<notificationsUpdateWithoutStoriesInput, notificationsUncheckedUpdateWithoutStoriesInput>
    create: XOR<notificationsCreateWithoutStoriesInput, notificationsUncheckedCreateWithoutStoriesInput>
  }

  export type notificationsUpdateWithWhereUniqueWithoutStoriesInput = {
    where: notificationsWhereUniqueInput
    data: XOR<notificationsUpdateWithoutStoriesInput, notificationsUncheckedUpdateWithoutStoriesInput>
  }

  export type notificationsUpdateManyWithWhereWithoutStoriesInput = {
    where: notificationsScalarWhereInput
    data: XOR<notificationsUpdateManyMutationInput, notificationsUncheckedUpdateManyWithoutStoriesInput>
  }

  export type storiesCreateWithoutStory_genresInput = {
    id: string
    slug: string
    title: string
    summary?: string | null
    cover?: string | null
    author?: string | null
    status?: $Enums.stories_status | null
    rating?: Decimal | DecimalJsLike | number | string | null
    total_views?: bigint | number | null
    bookmark_count?: number | null
    total_chapters?: number | null
    created_at?: Date | string | null
    last_updated?: Date | string | null
    alternative_title?: string | null
    story_type: $Enums.stories_story_type
    rating_average?: Decimal | DecimalJsLike | number | string | null
    chapters?: chaptersCreateNestedManyWithoutStoriesInput
    bookmarks?: bookmarksCreateNestedManyWithoutStoriesInput
    ratings?: ratingsCreateNestedManyWithoutStoriesInput
    history_reading?: history_readingCreateNestedManyWithoutStoriesInput
    comments?: commentsCreateNestedManyWithoutStoriesInput
    notifications?: notificationsCreateNestedManyWithoutStoriesInput
  }

  export type storiesUncheckedCreateWithoutStory_genresInput = {
    id: string
    slug: string
    title: string
    summary?: string | null
    cover?: string | null
    author?: string | null
    status?: $Enums.stories_status | null
    rating?: Decimal | DecimalJsLike | number | string | null
    total_views?: bigint | number | null
    bookmark_count?: number | null
    total_chapters?: number | null
    created_at?: Date | string | null
    last_updated?: Date | string | null
    alternative_title?: string | null
    story_type: $Enums.stories_story_type
    rating_average?: Decimal | DecimalJsLike | number | string | null
    chapters?: chaptersUncheckedCreateNestedManyWithoutStoriesInput
    bookmarks?: bookmarksUncheckedCreateNestedManyWithoutStoriesInput
    ratings?: ratingsUncheckedCreateNestedManyWithoutStoriesInput
    history_reading?: history_readingUncheckedCreateNestedManyWithoutStoriesInput
    comments?: commentsUncheckedCreateNestedManyWithoutStoriesInput
    notifications?: notificationsUncheckedCreateNestedManyWithoutStoriesInput
  }

  export type storiesCreateOrConnectWithoutStory_genresInput = {
    where: storiesWhereUniqueInput
    create: XOR<storiesCreateWithoutStory_genresInput, storiesUncheckedCreateWithoutStory_genresInput>
  }

  export type genresCreateWithoutStory_genresInput = {
    id: string
    name: string
    slug: string
  }

  export type genresUncheckedCreateWithoutStory_genresInput = {
    id: string
    name: string
    slug: string
  }

  export type genresCreateOrConnectWithoutStory_genresInput = {
    where: genresWhereUniqueInput
    create: XOR<genresCreateWithoutStory_genresInput, genresUncheckedCreateWithoutStory_genresInput>
  }

  export type storiesUpsertWithoutStory_genresInput = {
    update: XOR<storiesUpdateWithoutStory_genresInput, storiesUncheckedUpdateWithoutStory_genresInput>
    create: XOR<storiesCreateWithoutStory_genresInput, storiesUncheckedCreateWithoutStory_genresInput>
    where?: storiesWhereInput
  }

  export type storiesUpdateToOneWithWhereWithoutStory_genresInput = {
    where?: storiesWhereInput
    data: XOR<storiesUpdateWithoutStory_genresInput, storiesUncheckedUpdateWithoutStory_genresInput>
  }

  export type storiesUpdateWithoutStory_genresInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    cover?: NullableStringFieldUpdateOperationsInput | string | null
    author?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumstories_statusFieldUpdateOperationsInput | $Enums.stories_status | null
    rating?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    total_views?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    bookmark_count?: NullableIntFieldUpdateOperationsInput | number | null
    total_chapters?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    last_updated?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    alternative_title?: NullableStringFieldUpdateOperationsInput | string | null
    story_type?: Enumstories_story_typeFieldUpdateOperationsInput | $Enums.stories_story_type
    rating_average?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    chapters?: chaptersUpdateManyWithoutStoriesNestedInput
    bookmarks?: bookmarksUpdateManyWithoutStoriesNestedInput
    ratings?: ratingsUpdateManyWithoutStoriesNestedInput
    history_reading?: history_readingUpdateManyWithoutStoriesNestedInput
    comments?: commentsUpdateManyWithoutStoriesNestedInput
    notifications?: notificationsUpdateManyWithoutStoriesNestedInput
  }

  export type storiesUncheckedUpdateWithoutStory_genresInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    cover?: NullableStringFieldUpdateOperationsInput | string | null
    author?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumstories_statusFieldUpdateOperationsInput | $Enums.stories_status | null
    rating?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    total_views?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    bookmark_count?: NullableIntFieldUpdateOperationsInput | number | null
    total_chapters?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    last_updated?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    alternative_title?: NullableStringFieldUpdateOperationsInput | string | null
    story_type?: Enumstories_story_typeFieldUpdateOperationsInput | $Enums.stories_story_type
    rating_average?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    chapters?: chaptersUncheckedUpdateManyWithoutStoriesNestedInput
    bookmarks?: bookmarksUncheckedUpdateManyWithoutStoriesNestedInput
    ratings?: ratingsUncheckedUpdateManyWithoutStoriesNestedInput
    history_reading?: history_readingUncheckedUpdateManyWithoutStoriesNestedInput
    comments?: commentsUncheckedUpdateManyWithoutStoriesNestedInput
    notifications?: notificationsUncheckedUpdateManyWithoutStoriesNestedInput
  }

  export type genresUpsertWithoutStory_genresInput = {
    update: XOR<genresUpdateWithoutStory_genresInput, genresUncheckedUpdateWithoutStory_genresInput>
    create: XOR<genresCreateWithoutStory_genresInput, genresUncheckedCreateWithoutStory_genresInput>
    where?: genresWhereInput
  }

  export type genresUpdateToOneWithWhereWithoutStory_genresInput = {
    where?: genresWhereInput
    data: XOR<genresUpdateWithoutStory_genresInput, genresUncheckedUpdateWithoutStory_genresInput>
  }

  export type genresUpdateWithoutStory_genresInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
  }

  export type genresUncheckedUpdateWithoutStory_genresInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
  }

  export type user_rolesCreateWithoutUsersInput = {
    id: string
    name: $Enums.user_roles_name
  }

  export type user_rolesUncheckedCreateWithoutUsersInput = {
    id: string
    name: $Enums.user_roles_name
  }

  export type user_rolesCreateOrConnectWithoutUsersInput = {
    where: user_rolesWhereUniqueInput
    create: XOR<user_rolesCreateWithoutUsersInput, user_rolesUncheckedCreateWithoutUsersInput>
  }

  export type user_statusCreateWithoutUsersInput = {
    id: string
    name: $Enums.user_status_name
  }

  export type user_statusUncheckedCreateWithoutUsersInput = {
    id: string
    name: $Enums.user_status_name
  }

  export type user_statusCreateOrConnectWithoutUsersInput = {
    where: user_statusWhereUniqueInput
    create: XOR<user_statusCreateWithoutUsersInput, user_statusUncheckedCreateWithoutUsersInput>
  }

  export type refresh_tokensCreateWithoutUsersInput = {
    id: string
    token_hash: string
    expires_at: Date | string
    revoked_at?: Date | string | null
    created_at?: Date | string
  }

  export type refresh_tokensUncheckedCreateWithoutUsersInput = {
    id: string
    token_hash: string
    expires_at: Date | string
    revoked_at?: Date | string | null
    created_at?: Date | string
  }

  export type refresh_tokensCreateOrConnectWithoutUsersInput = {
    where: refresh_tokensWhereUniqueInput
    create: XOR<refresh_tokensCreateWithoutUsersInput, refresh_tokensUncheckedCreateWithoutUsersInput>
  }

  export type refresh_tokensCreateManyUsersInputEnvelope = {
    data: refresh_tokensCreateManyUsersInput | refresh_tokensCreateManyUsersInput[]
    skipDuplicates?: boolean
  }

  export type history_readingCreateWithoutUsersInput = {
    id: string
    last_read_at: Date | string
    stories: storiesCreateNestedOneWithoutHistory_readingInput
    chapters: chaptersCreateNestedOneWithoutHistory_readingInput
  }

  export type history_readingUncheckedCreateWithoutUsersInput = {
    id: string
    story_id: string
    chapter_id: string
    last_read_at: Date | string
  }

  export type history_readingCreateOrConnectWithoutUsersInput = {
    where: history_readingWhereUniqueInput
    create: XOR<history_readingCreateWithoutUsersInput, history_readingUncheckedCreateWithoutUsersInput>
  }

  export type history_readingCreateManyUsersInputEnvelope = {
    data: history_readingCreateManyUsersInput | history_readingCreateManyUsersInput[]
    skipDuplicates?: boolean
  }

  export type bookmarksCreateWithoutUsersInput = {
    id: string
    created_at?: Date | string
    last_updated?: Date | string
    stories: storiesCreateNestedOneWithoutBookmarksInput
  }

  export type bookmarksUncheckedCreateWithoutUsersInput = {
    id: string
    created_at?: Date | string
    last_updated?: Date | string
    story_id: string
  }

  export type bookmarksCreateOrConnectWithoutUsersInput = {
    where: bookmarksWhereUniqueInput
    create: XOR<bookmarksCreateWithoutUsersInput, bookmarksUncheckedCreateWithoutUsersInput>
  }

  export type bookmarksCreateManyUsersInputEnvelope = {
    data: bookmarksCreateManyUsersInput | bookmarksCreateManyUsersInput[]
    skipDuplicates?: boolean
  }

  export type ratingsCreateWithoutUsersInput = {
    id: string
    score: number
    created_at?: Date | string
    last_updated?: Date | string
    stories: storiesCreateNestedOneWithoutRatingsInput
  }

  export type ratingsUncheckedCreateWithoutUsersInput = {
    id: string
    score: number
    created_at?: Date | string
    last_updated?: Date | string
    story_id: string
  }

  export type ratingsCreateOrConnectWithoutUsersInput = {
    where: ratingsWhereUniqueInput
    create: XOR<ratingsCreateWithoutUsersInput, ratingsUncheckedCreateWithoutUsersInput>
  }

  export type ratingsCreateManyUsersInputEnvelope = {
    data: ratingsCreateManyUsersInput | ratingsCreateManyUsersInput[]
    skipDuplicates?: boolean
  }

  export type commentsCreateWithoutUsersInput = {
    id: string
    content: string
    created_at?: Date | string
    stories: storiesCreateNestedOneWithoutCommentsInput
    parent?: commentsCreateNestedOneWithoutRepliesInput
    replies?: commentsCreateNestedManyWithoutParentInput
    notifications?: notificationsCreateNestedManyWithoutCommentsInput
  }

  export type commentsUncheckedCreateWithoutUsersInput = {
    id: string
    story_id: string
    parent_id?: string | null
    content: string
    created_at?: Date | string
    replies?: commentsUncheckedCreateNestedManyWithoutParentInput
    notifications?: notificationsUncheckedCreateNestedManyWithoutCommentsInput
  }

  export type commentsCreateOrConnectWithoutUsersInput = {
    where: commentsWhereUniqueInput
    create: XOR<commentsCreateWithoutUsersInput, commentsUncheckedCreateWithoutUsersInput>
  }

  export type commentsCreateManyUsersInputEnvelope = {
    data: commentsCreateManyUsersInput | commentsCreateManyUsersInput[]
    skipDuplicates?: boolean
  }

  export type notificationsCreateWithoutUsersInput = {
    id: string
    type: $Enums.notifications_type
    title: string
    message: string
    is_read?: boolean
    created_at?: Date | string
    related_id?: string | null
    source_user?: usersCreateNestedOneWithoutSource_notificationsInput
    stories?: storiesCreateNestedOneWithoutNotificationsInput
    chapters?: chaptersCreateNestedOneWithoutNotificationsInput
    comments?: commentsCreateNestedOneWithoutNotificationsInput
  }

  export type notificationsUncheckedCreateWithoutUsersInput = {
    id: string
    source_user_id?: number | null
    type: $Enums.notifications_type
    title: string
    message: string
    is_read?: boolean
    created_at?: Date | string
    related_id?: string | null
    story_id?: string | null
    chapter_id?: string | null
    comment_id?: string | null
  }

  export type notificationsCreateOrConnectWithoutUsersInput = {
    where: notificationsWhereUniqueInput
    create: XOR<notificationsCreateWithoutUsersInput, notificationsUncheckedCreateWithoutUsersInput>
  }

  export type notificationsCreateManyUsersInputEnvelope = {
    data: notificationsCreateManyUsersInput | notificationsCreateManyUsersInput[]
    skipDuplicates?: boolean
  }

  export type notificationsCreateWithoutSource_userInput = {
    id: string
    type: $Enums.notifications_type
    title: string
    message: string
    is_read?: boolean
    created_at?: Date | string
    related_id?: string | null
    users: usersCreateNestedOneWithoutNotificationsInput
    stories?: storiesCreateNestedOneWithoutNotificationsInput
    chapters?: chaptersCreateNestedOneWithoutNotificationsInput
    comments?: commentsCreateNestedOneWithoutNotificationsInput
  }

  export type notificationsUncheckedCreateWithoutSource_userInput = {
    id: string
    user_id: number
    type: $Enums.notifications_type
    title: string
    message: string
    is_read?: boolean
    created_at?: Date | string
    related_id?: string | null
    story_id?: string | null
    chapter_id?: string | null
    comment_id?: string | null
  }

  export type notificationsCreateOrConnectWithoutSource_userInput = {
    where: notificationsWhereUniqueInput
    create: XOR<notificationsCreateWithoutSource_userInput, notificationsUncheckedCreateWithoutSource_userInput>
  }

  export type notificationsCreateManySource_userInputEnvelope = {
    data: notificationsCreateManySource_userInput | notificationsCreateManySource_userInput[]
    skipDuplicates?: boolean
  }

  export type user_rolesUpsertWithoutUsersInput = {
    update: XOR<user_rolesUpdateWithoutUsersInput, user_rolesUncheckedUpdateWithoutUsersInput>
    create: XOR<user_rolesCreateWithoutUsersInput, user_rolesUncheckedCreateWithoutUsersInput>
    where?: user_rolesWhereInput
  }

  export type user_rolesUpdateToOneWithWhereWithoutUsersInput = {
    where?: user_rolesWhereInput
    data: XOR<user_rolesUpdateWithoutUsersInput, user_rolesUncheckedUpdateWithoutUsersInput>
  }

  export type user_rolesUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: Enumuser_roles_nameFieldUpdateOperationsInput | $Enums.user_roles_name
  }

  export type user_rolesUncheckedUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: Enumuser_roles_nameFieldUpdateOperationsInput | $Enums.user_roles_name
  }

  export type user_statusUpsertWithoutUsersInput = {
    update: XOR<user_statusUpdateWithoutUsersInput, user_statusUncheckedUpdateWithoutUsersInput>
    create: XOR<user_statusCreateWithoutUsersInput, user_statusUncheckedCreateWithoutUsersInput>
    where?: user_statusWhereInput
  }

  export type user_statusUpdateToOneWithWhereWithoutUsersInput = {
    where?: user_statusWhereInput
    data: XOR<user_statusUpdateWithoutUsersInput, user_statusUncheckedUpdateWithoutUsersInput>
  }

  export type user_statusUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: Enumuser_status_nameFieldUpdateOperationsInput | $Enums.user_status_name
  }

  export type user_statusUncheckedUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: Enumuser_status_nameFieldUpdateOperationsInput | $Enums.user_status_name
  }

  export type refresh_tokensUpsertWithWhereUniqueWithoutUsersInput = {
    where: refresh_tokensWhereUniqueInput
    update: XOR<refresh_tokensUpdateWithoutUsersInput, refresh_tokensUncheckedUpdateWithoutUsersInput>
    create: XOR<refresh_tokensCreateWithoutUsersInput, refresh_tokensUncheckedCreateWithoutUsersInput>
  }

  export type refresh_tokensUpdateWithWhereUniqueWithoutUsersInput = {
    where: refresh_tokensWhereUniqueInput
    data: XOR<refresh_tokensUpdateWithoutUsersInput, refresh_tokensUncheckedUpdateWithoutUsersInput>
  }

  export type refresh_tokensUpdateManyWithWhereWithoutUsersInput = {
    where: refresh_tokensScalarWhereInput
    data: XOR<refresh_tokensUpdateManyMutationInput, refresh_tokensUncheckedUpdateManyWithoutUsersInput>
  }

  export type refresh_tokensScalarWhereInput = {
    AND?: refresh_tokensScalarWhereInput | refresh_tokensScalarWhereInput[]
    OR?: refresh_tokensScalarWhereInput[]
    NOT?: refresh_tokensScalarWhereInput | refresh_tokensScalarWhereInput[]
    id?: StringFilter<"refresh_tokens"> | string
    token_hash?: StringFilter<"refresh_tokens"> | string
    user_id?: IntFilter<"refresh_tokens"> | number
    expires_at?: DateTimeFilter<"refresh_tokens"> | Date | string
    revoked_at?: DateTimeNullableFilter<"refresh_tokens"> | Date | string | null
    created_at?: DateTimeFilter<"refresh_tokens"> | Date | string
  }

  export type history_readingUpsertWithWhereUniqueWithoutUsersInput = {
    where: history_readingWhereUniqueInput
    update: XOR<history_readingUpdateWithoutUsersInput, history_readingUncheckedUpdateWithoutUsersInput>
    create: XOR<history_readingCreateWithoutUsersInput, history_readingUncheckedCreateWithoutUsersInput>
  }

  export type history_readingUpdateWithWhereUniqueWithoutUsersInput = {
    where: history_readingWhereUniqueInput
    data: XOR<history_readingUpdateWithoutUsersInput, history_readingUncheckedUpdateWithoutUsersInput>
  }

  export type history_readingUpdateManyWithWhereWithoutUsersInput = {
    where: history_readingScalarWhereInput
    data: XOR<history_readingUpdateManyMutationInput, history_readingUncheckedUpdateManyWithoutUsersInput>
  }

  export type bookmarksUpsertWithWhereUniqueWithoutUsersInput = {
    where: bookmarksWhereUniqueInput
    update: XOR<bookmarksUpdateWithoutUsersInput, bookmarksUncheckedUpdateWithoutUsersInput>
    create: XOR<bookmarksCreateWithoutUsersInput, bookmarksUncheckedCreateWithoutUsersInput>
  }

  export type bookmarksUpdateWithWhereUniqueWithoutUsersInput = {
    where: bookmarksWhereUniqueInput
    data: XOR<bookmarksUpdateWithoutUsersInput, bookmarksUncheckedUpdateWithoutUsersInput>
  }

  export type bookmarksUpdateManyWithWhereWithoutUsersInput = {
    where: bookmarksScalarWhereInput
    data: XOR<bookmarksUpdateManyMutationInput, bookmarksUncheckedUpdateManyWithoutUsersInput>
  }

  export type ratingsUpsertWithWhereUniqueWithoutUsersInput = {
    where: ratingsWhereUniqueInput
    update: XOR<ratingsUpdateWithoutUsersInput, ratingsUncheckedUpdateWithoutUsersInput>
    create: XOR<ratingsCreateWithoutUsersInput, ratingsUncheckedCreateWithoutUsersInput>
  }

  export type ratingsUpdateWithWhereUniqueWithoutUsersInput = {
    where: ratingsWhereUniqueInput
    data: XOR<ratingsUpdateWithoutUsersInput, ratingsUncheckedUpdateWithoutUsersInput>
  }

  export type ratingsUpdateManyWithWhereWithoutUsersInput = {
    where: ratingsScalarWhereInput
    data: XOR<ratingsUpdateManyMutationInput, ratingsUncheckedUpdateManyWithoutUsersInput>
  }

  export type commentsUpsertWithWhereUniqueWithoutUsersInput = {
    where: commentsWhereUniqueInput
    update: XOR<commentsUpdateWithoutUsersInput, commentsUncheckedUpdateWithoutUsersInput>
    create: XOR<commentsCreateWithoutUsersInput, commentsUncheckedCreateWithoutUsersInput>
  }

  export type commentsUpdateWithWhereUniqueWithoutUsersInput = {
    where: commentsWhereUniqueInput
    data: XOR<commentsUpdateWithoutUsersInput, commentsUncheckedUpdateWithoutUsersInput>
  }

  export type commentsUpdateManyWithWhereWithoutUsersInput = {
    where: commentsScalarWhereInput
    data: XOR<commentsUpdateManyMutationInput, commentsUncheckedUpdateManyWithoutUsersInput>
  }

  export type notificationsUpsertWithWhereUniqueWithoutUsersInput = {
    where: notificationsWhereUniqueInput
    update: XOR<notificationsUpdateWithoutUsersInput, notificationsUncheckedUpdateWithoutUsersInput>
    create: XOR<notificationsCreateWithoutUsersInput, notificationsUncheckedCreateWithoutUsersInput>
  }

  export type notificationsUpdateWithWhereUniqueWithoutUsersInput = {
    where: notificationsWhereUniqueInput
    data: XOR<notificationsUpdateWithoutUsersInput, notificationsUncheckedUpdateWithoutUsersInput>
  }

  export type notificationsUpdateManyWithWhereWithoutUsersInput = {
    where: notificationsScalarWhereInput
    data: XOR<notificationsUpdateManyMutationInput, notificationsUncheckedUpdateManyWithoutUsersInput>
  }

  export type notificationsUpsertWithWhereUniqueWithoutSource_userInput = {
    where: notificationsWhereUniqueInput
    update: XOR<notificationsUpdateWithoutSource_userInput, notificationsUncheckedUpdateWithoutSource_userInput>
    create: XOR<notificationsCreateWithoutSource_userInput, notificationsUncheckedCreateWithoutSource_userInput>
  }

  export type notificationsUpdateWithWhereUniqueWithoutSource_userInput = {
    where: notificationsWhereUniqueInput
    data: XOR<notificationsUpdateWithoutSource_userInput, notificationsUncheckedUpdateWithoutSource_userInput>
  }

  export type notificationsUpdateManyWithWhereWithoutSource_userInput = {
    where: notificationsScalarWhereInput
    data: XOR<notificationsUpdateManyMutationInput, notificationsUncheckedUpdateManyWithoutSource_userInput>
  }

  export type usersCreateWithoutRefresh_tokensInput = {
    userName: string
    email: string
    avatar?: string | null
    create_at: Date | string
    last_update: Date | string
    password: string
    roles: user_rolesCreateNestedOneWithoutUsersInput
    statuses: user_statusCreateNestedOneWithoutUsersInput
    history_reading?: history_readingCreateNestedManyWithoutUsersInput
    bookmarks?: bookmarksCreateNestedManyWithoutUsersInput
    ratings?: ratingsCreateNestedManyWithoutUsersInput
    comments?: commentsCreateNestedManyWithoutUsersInput
    notifications?: notificationsCreateNestedManyWithoutUsersInput
    source_notifications?: notificationsCreateNestedManyWithoutSource_userInput
  }

  export type usersUncheckedCreateWithoutRefresh_tokensInput = {
    idUser?: number
    userName: string
    email: string
    avatar?: string | null
    create_at: Date | string
    last_update: Date | string
    password: string
    role_id: string
    status_id: string
    history_reading?: history_readingUncheckedCreateNestedManyWithoutUsersInput
    bookmarks?: bookmarksUncheckedCreateNestedManyWithoutUsersInput
    ratings?: ratingsUncheckedCreateNestedManyWithoutUsersInput
    comments?: commentsUncheckedCreateNestedManyWithoutUsersInput
    notifications?: notificationsUncheckedCreateNestedManyWithoutUsersInput
    source_notifications?: notificationsUncheckedCreateNestedManyWithoutSource_userInput
  }

  export type usersCreateOrConnectWithoutRefresh_tokensInput = {
    where: usersWhereUniqueInput
    create: XOR<usersCreateWithoutRefresh_tokensInput, usersUncheckedCreateWithoutRefresh_tokensInput>
  }

  export type usersUpsertWithoutRefresh_tokensInput = {
    update: XOR<usersUpdateWithoutRefresh_tokensInput, usersUncheckedUpdateWithoutRefresh_tokensInput>
    create: XOR<usersCreateWithoutRefresh_tokensInput, usersUncheckedCreateWithoutRefresh_tokensInput>
    where?: usersWhereInput
  }

  export type usersUpdateToOneWithWhereWithoutRefresh_tokensInput = {
    where?: usersWhereInput
    data: XOR<usersUpdateWithoutRefresh_tokensInput, usersUncheckedUpdateWithoutRefresh_tokensInput>
  }

  export type usersUpdateWithoutRefresh_tokensInput = {
    userName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    create_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_update?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
    roles?: user_rolesUpdateOneRequiredWithoutUsersNestedInput
    statuses?: user_statusUpdateOneRequiredWithoutUsersNestedInput
    history_reading?: history_readingUpdateManyWithoutUsersNestedInput
    bookmarks?: bookmarksUpdateManyWithoutUsersNestedInput
    ratings?: ratingsUpdateManyWithoutUsersNestedInput
    comments?: commentsUpdateManyWithoutUsersNestedInput
    notifications?: notificationsUpdateManyWithoutUsersNestedInput
    source_notifications?: notificationsUpdateManyWithoutSource_userNestedInput
  }

  export type usersUncheckedUpdateWithoutRefresh_tokensInput = {
    idUser?: IntFieldUpdateOperationsInput | number
    userName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    create_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_update?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
    role_id?: StringFieldUpdateOperationsInput | string
    status_id?: StringFieldUpdateOperationsInput | string
    history_reading?: history_readingUncheckedUpdateManyWithoutUsersNestedInput
    bookmarks?: bookmarksUncheckedUpdateManyWithoutUsersNestedInput
    ratings?: ratingsUncheckedUpdateManyWithoutUsersNestedInput
    comments?: commentsUncheckedUpdateManyWithoutUsersNestedInput
    notifications?: notificationsUncheckedUpdateManyWithoutUsersNestedInput
    source_notifications?: notificationsUncheckedUpdateManyWithoutSource_userNestedInput
  }

  export type usersCreateWithoutHistory_readingInput = {
    userName: string
    email: string
    avatar?: string | null
    create_at: Date | string
    last_update: Date | string
    password: string
    roles: user_rolesCreateNestedOneWithoutUsersInput
    statuses: user_statusCreateNestedOneWithoutUsersInput
    refresh_tokens?: refresh_tokensCreateNestedManyWithoutUsersInput
    bookmarks?: bookmarksCreateNestedManyWithoutUsersInput
    ratings?: ratingsCreateNestedManyWithoutUsersInput
    comments?: commentsCreateNestedManyWithoutUsersInput
    notifications?: notificationsCreateNestedManyWithoutUsersInput
    source_notifications?: notificationsCreateNestedManyWithoutSource_userInput
  }

  export type usersUncheckedCreateWithoutHistory_readingInput = {
    idUser?: number
    userName: string
    email: string
    avatar?: string | null
    create_at: Date | string
    last_update: Date | string
    password: string
    role_id: string
    status_id: string
    refresh_tokens?: refresh_tokensUncheckedCreateNestedManyWithoutUsersInput
    bookmarks?: bookmarksUncheckedCreateNestedManyWithoutUsersInput
    ratings?: ratingsUncheckedCreateNestedManyWithoutUsersInput
    comments?: commentsUncheckedCreateNestedManyWithoutUsersInput
    notifications?: notificationsUncheckedCreateNestedManyWithoutUsersInput
    source_notifications?: notificationsUncheckedCreateNestedManyWithoutSource_userInput
  }

  export type usersCreateOrConnectWithoutHistory_readingInput = {
    where: usersWhereUniqueInput
    create: XOR<usersCreateWithoutHistory_readingInput, usersUncheckedCreateWithoutHistory_readingInput>
  }

  export type storiesCreateWithoutHistory_readingInput = {
    id: string
    slug: string
    title: string
    summary?: string | null
    cover?: string | null
    author?: string | null
    status?: $Enums.stories_status | null
    rating?: Decimal | DecimalJsLike | number | string | null
    total_views?: bigint | number | null
    bookmark_count?: number | null
    total_chapters?: number | null
    created_at?: Date | string | null
    last_updated?: Date | string | null
    alternative_title?: string | null
    story_type: $Enums.stories_story_type
    rating_average?: Decimal | DecimalJsLike | number | string | null
    chapters?: chaptersCreateNestedManyWithoutStoriesInput
    story_genres?: story_genresCreateNestedManyWithoutStoriesInput
    bookmarks?: bookmarksCreateNestedManyWithoutStoriesInput
    ratings?: ratingsCreateNestedManyWithoutStoriesInput
    comments?: commentsCreateNestedManyWithoutStoriesInput
    notifications?: notificationsCreateNestedManyWithoutStoriesInput
  }

  export type storiesUncheckedCreateWithoutHistory_readingInput = {
    id: string
    slug: string
    title: string
    summary?: string | null
    cover?: string | null
    author?: string | null
    status?: $Enums.stories_status | null
    rating?: Decimal | DecimalJsLike | number | string | null
    total_views?: bigint | number | null
    bookmark_count?: number | null
    total_chapters?: number | null
    created_at?: Date | string | null
    last_updated?: Date | string | null
    alternative_title?: string | null
    story_type: $Enums.stories_story_type
    rating_average?: Decimal | DecimalJsLike | number | string | null
    chapters?: chaptersUncheckedCreateNestedManyWithoutStoriesInput
    story_genres?: story_genresUncheckedCreateNestedManyWithoutStoriesInput
    bookmarks?: bookmarksUncheckedCreateNestedManyWithoutStoriesInput
    ratings?: ratingsUncheckedCreateNestedManyWithoutStoriesInput
    comments?: commentsUncheckedCreateNestedManyWithoutStoriesInput
    notifications?: notificationsUncheckedCreateNestedManyWithoutStoriesInput
  }

  export type storiesCreateOrConnectWithoutHistory_readingInput = {
    where: storiesWhereUniqueInput
    create: XOR<storiesCreateWithoutHistory_readingInput, storiesUncheckedCreateWithoutHistory_readingInput>
  }

  export type chaptersCreateWithoutHistory_readingInput = {
    id: string
    number: number
    title?: string | null
    pages: JsonNullValueInput | InputJsonValue
    created_at?: Date | string | null
    last_updated?: Date | string | null
    content: string
    stories: storiesCreateNestedOneWithoutChaptersInput
    notifications?: notificationsCreateNestedManyWithoutChaptersInput
  }

  export type chaptersUncheckedCreateWithoutHistory_readingInput = {
    id: string
    story_id: string
    number: number
    title?: string | null
    pages: JsonNullValueInput | InputJsonValue
    created_at?: Date | string | null
    last_updated?: Date | string | null
    content: string
    notifications?: notificationsUncheckedCreateNestedManyWithoutChaptersInput
  }

  export type chaptersCreateOrConnectWithoutHistory_readingInput = {
    where: chaptersWhereUniqueInput
    create: XOR<chaptersCreateWithoutHistory_readingInput, chaptersUncheckedCreateWithoutHistory_readingInput>
  }

  export type usersUpsertWithoutHistory_readingInput = {
    update: XOR<usersUpdateWithoutHistory_readingInput, usersUncheckedUpdateWithoutHistory_readingInput>
    create: XOR<usersCreateWithoutHistory_readingInput, usersUncheckedCreateWithoutHistory_readingInput>
    where?: usersWhereInput
  }

  export type usersUpdateToOneWithWhereWithoutHistory_readingInput = {
    where?: usersWhereInput
    data: XOR<usersUpdateWithoutHistory_readingInput, usersUncheckedUpdateWithoutHistory_readingInput>
  }

  export type usersUpdateWithoutHistory_readingInput = {
    userName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    create_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_update?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
    roles?: user_rolesUpdateOneRequiredWithoutUsersNestedInput
    statuses?: user_statusUpdateOneRequiredWithoutUsersNestedInput
    refresh_tokens?: refresh_tokensUpdateManyWithoutUsersNestedInput
    bookmarks?: bookmarksUpdateManyWithoutUsersNestedInput
    ratings?: ratingsUpdateManyWithoutUsersNestedInput
    comments?: commentsUpdateManyWithoutUsersNestedInput
    notifications?: notificationsUpdateManyWithoutUsersNestedInput
    source_notifications?: notificationsUpdateManyWithoutSource_userNestedInput
  }

  export type usersUncheckedUpdateWithoutHistory_readingInput = {
    idUser?: IntFieldUpdateOperationsInput | number
    userName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    create_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_update?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
    role_id?: StringFieldUpdateOperationsInput | string
    status_id?: StringFieldUpdateOperationsInput | string
    refresh_tokens?: refresh_tokensUncheckedUpdateManyWithoutUsersNestedInput
    bookmarks?: bookmarksUncheckedUpdateManyWithoutUsersNestedInput
    ratings?: ratingsUncheckedUpdateManyWithoutUsersNestedInput
    comments?: commentsUncheckedUpdateManyWithoutUsersNestedInput
    notifications?: notificationsUncheckedUpdateManyWithoutUsersNestedInput
    source_notifications?: notificationsUncheckedUpdateManyWithoutSource_userNestedInput
  }

  export type storiesUpsertWithoutHistory_readingInput = {
    update: XOR<storiesUpdateWithoutHistory_readingInput, storiesUncheckedUpdateWithoutHistory_readingInput>
    create: XOR<storiesCreateWithoutHistory_readingInput, storiesUncheckedCreateWithoutHistory_readingInput>
    where?: storiesWhereInput
  }

  export type storiesUpdateToOneWithWhereWithoutHistory_readingInput = {
    where?: storiesWhereInput
    data: XOR<storiesUpdateWithoutHistory_readingInput, storiesUncheckedUpdateWithoutHistory_readingInput>
  }

  export type storiesUpdateWithoutHistory_readingInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    cover?: NullableStringFieldUpdateOperationsInput | string | null
    author?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumstories_statusFieldUpdateOperationsInput | $Enums.stories_status | null
    rating?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    total_views?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    bookmark_count?: NullableIntFieldUpdateOperationsInput | number | null
    total_chapters?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    last_updated?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    alternative_title?: NullableStringFieldUpdateOperationsInput | string | null
    story_type?: Enumstories_story_typeFieldUpdateOperationsInput | $Enums.stories_story_type
    rating_average?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    chapters?: chaptersUpdateManyWithoutStoriesNestedInput
    story_genres?: story_genresUpdateManyWithoutStoriesNestedInput
    bookmarks?: bookmarksUpdateManyWithoutStoriesNestedInput
    ratings?: ratingsUpdateManyWithoutStoriesNestedInput
    comments?: commentsUpdateManyWithoutStoriesNestedInput
    notifications?: notificationsUpdateManyWithoutStoriesNestedInput
  }

  export type storiesUncheckedUpdateWithoutHistory_readingInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    cover?: NullableStringFieldUpdateOperationsInput | string | null
    author?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumstories_statusFieldUpdateOperationsInput | $Enums.stories_status | null
    rating?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    total_views?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    bookmark_count?: NullableIntFieldUpdateOperationsInput | number | null
    total_chapters?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    last_updated?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    alternative_title?: NullableStringFieldUpdateOperationsInput | string | null
    story_type?: Enumstories_story_typeFieldUpdateOperationsInput | $Enums.stories_story_type
    rating_average?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    chapters?: chaptersUncheckedUpdateManyWithoutStoriesNestedInput
    story_genres?: story_genresUncheckedUpdateManyWithoutStoriesNestedInput
    bookmarks?: bookmarksUncheckedUpdateManyWithoutStoriesNestedInput
    ratings?: ratingsUncheckedUpdateManyWithoutStoriesNestedInput
    comments?: commentsUncheckedUpdateManyWithoutStoriesNestedInput
    notifications?: notificationsUncheckedUpdateManyWithoutStoriesNestedInput
  }

  export type chaptersUpsertWithoutHistory_readingInput = {
    update: XOR<chaptersUpdateWithoutHistory_readingInput, chaptersUncheckedUpdateWithoutHistory_readingInput>
    create: XOR<chaptersCreateWithoutHistory_readingInput, chaptersUncheckedCreateWithoutHistory_readingInput>
    where?: chaptersWhereInput
  }

  export type chaptersUpdateToOneWithWhereWithoutHistory_readingInput = {
    where?: chaptersWhereInput
    data: XOR<chaptersUpdateWithoutHistory_readingInput, chaptersUncheckedUpdateWithoutHistory_readingInput>
  }

  export type chaptersUpdateWithoutHistory_readingInput = {
    id?: StringFieldUpdateOperationsInput | string
    number?: IntFieldUpdateOperationsInput | number
    title?: NullableStringFieldUpdateOperationsInput | string | null
    pages?: JsonNullValueInput | InputJsonValue
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    last_updated?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    content?: StringFieldUpdateOperationsInput | string
    stories?: storiesUpdateOneRequiredWithoutChaptersNestedInput
    notifications?: notificationsUpdateManyWithoutChaptersNestedInput
  }

  export type chaptersUncheckedUpdateWithoutHistory_readingInput = {
    id?: StringFieldUpdateOperationsInput | string
    story_id?: StringFieldUpdateOperationsInput | string
    number?: IntFieldUpdateOperationsInput | number
    title?: NullableStringFieldUpdateOperationsInput | string | null
    pages?: JsonNullValueInput | InputJsonValue
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    last_updated?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    content?: StringFieldUpdateOperationsInput | string
    notifications?: notificationsUncheckedUpdateManyWithoutChaptersNestedInput
  }

  export type usersCreateWithoutBookmarksInput = {
    userName: string
    email: string
    avatar?: string | null
    create_at: Date | string
    last_update: Date | string
    password: string
    roles: user_rolesCreateNestedOneWithoutUsersInput
    statuses: user_statusCreateNestedOneWithoutUsersInput
    refresh_tokens?: refresh_tokensCreateNestedManyWithoutUsersInput
    history_reading?: history_readingCreateNestedManyWithoutUsersInput
    ratings?: ratingsCreateNestedManyWithoutUsersInput
    comments?: commentsCreateNestedManyWithoutUsersInput
    notifications?: notificationsCreateNestedManyWithoutUsersInput
    source_notifications?: notificationsCreateNestedManyWithoutSource_userInput
  }

  export type usersUncheckedCreateWithoutBookmarksInput = {
    idUser?: number
    userName: string
    email: string
    avatar?: string | null
    create_at: Date | string
    last_update: Date | string
    password: string
    role_id: string
    status_id: string
    refresh_tokens?: refresh_tokensUncheckedCreateNestedManyWithoutUsersInput
    history_reading?: history_readingUncheckedCreateNestedManyWithoutUsersInput
    ratings?: ratingsUncheckedCreateNestedManyWithoutUsersInput
    comments?: commentsUncheckedCreateNestedManyWithoutUsersInput
    notifications?: notificationsUncheckedCreateNestedManyWithoutUsersInput
    source_notifications?: notificationsUncheckedCreateNestedManyWithoutSource_userInput
  }

  export type usersCreateOrConnectWithoutBookmarksInput = {
    where: usersWhereUniqueInput
    create: XOR<usersCreateWithoutBookmarksInput, usersUncheckedCreateWithoutBookmarksInput>
  }

  export type storiesCreateWithoutBookmarksInput = {
    id: string
    slug: string
    title: string
    summary?: string | null
    cover?: string | null
    author?: string | null
    status?: $Enums.stories_status | null
    rating?: Decimal | DecimalJsLike | number | string | null
    total_views?: bigint | number | null
    bookmark_count?: number | null
    total_chapters?: number | null
    created_at?: Date | string | null
    last_updated?: Date | string | null
    alternative_title?: string | null
    story_type: $Enums.stories_story_type
    rating_average?: Decimal | DecimalJsLike | number | string | null
    chapters?: chaptersCreateNestedManyWithoutStoriesInput
    story_genres?: story_genresCreateNestedManyWithoutStoriesInput
    ratings?: ratingsCreateNestedManyWithoutStoriesInput
    history_reading?: history_readingCreateNestedManyWithoutStoriesInput
    comments?: commentsCreateNestedManyWithoutStoriesInput
    notifications?: notificationsCreateNestedManyWithoutStoriesInput
  }

  export type storiesUncheckedCreateWithoutBookmarksInput = {
    id: string
    slug: string
    title: string
    summary?: string | null
    cover?: string | null
    author?: string | null
    status?: $Enums.stories_status | null
    rating?: Decimal | DecimalJsLike | number | string | null
    total_views?: bigint | number | null
    bookmark_count?: number | null
    total_chapters?: number | null
    created_at?: Date | string | null
    last_updated?: Date | string | null
    alternative_title?: string | null
    story_type: $Enums.stories_story_type
    rating_average?: Decimal | DecimalJsLike | number | string | null
    chapters?: chaptersUncheckedCreateNestedManyWithoutStoriesInput
    story_genres?: story_genresUncheckedCreateNestedManyWithoutStoriesInput
    ratings?: ratingsUncheckedCreateNestedManyWithoutStoriesInput
    history_reading?: history_readingUncheckedCreateNestedManyWithoutStoriesInput
    comments?: commentsUncheckedCreateNestedManyWithoutStoriesInput
    notifications?: notificationsUncheckedCreateNestedManyWithoutStoriesInput
  }

  export type storiesCreateOrConnectWithoutBookmarksInput = {
    where: storiesWhereUniqueInput
    create: XOR<storiesCreateWithoutBookmarksInput, storiesUncheckedCreateWithoutBookmarksInput>
  }

  export type usersUpsertWithoutBookmarksInput = {
    update: XOR<usersUpdateWithoutBookmarksInput, usersUncheckedUpdateWithoutBookmarksInput>
    create: XOR<usersCreateWithoutBookmarksInput, usersUncheckedCreateWithoutBookmarksInput>
    where?: usersWhereInput
  }

  export type usersUpdateToOneWithWhereWithoutBookmarksInput = {
    where?: usersWhereInput
    data: XOR<usersUpdateWithoutBookmarksInput, usersUncheckedUpdateWithoutBookmarksInput>
  }

  export type usersUpdateWithoutBookmarksInput = {
    userName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    create_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_update?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
    roles?: user_rolesUpdateOneRequiredWithoutUsersNestedInput
    statuses?: user_statusUpdateOneRequiredWithoutUsersNestedInput
    refresh_tokens?: refresh_tokensUpdateManyWithoutUsersNestedInput
    history_reading?: history_readingUpdateManyWithoutUsersNestedInput
    ratings?: ratingsUpdateManyWithoutUsersNestedInput
    comments?: commentsUpdateManyWithoutUsersNestedInput
    notifications?: notificationsUpdateManyWithoutUsersNestedInput
    source_notifications?: notificationsUpdateManyWithoutSource_userNestedInput
  }

  export type usersUncheckedUpdateWithoutBookmarksInput = {
    idUser?: IntFieldUpdateOperationsInput | number
    userName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    create_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_update?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
    role_id?: StringFieldUpdateOperationsInput | string
    status_id?: StringFieldUpdateOperationsInput | string
    refresh_tokens?: refresh_tokensUncheckedUpdateManyWithoutUsersNestedInput
    history_reading?: history_readingUncheckedUpdateManyWithoutUsersNestedInput
    ratings?: ratingsUncheckedUpdateManyWithoutUsersNestedInput
    comments?: commentsUncheckedUpdateManyWithoutUsersNestedInput
    notifications?: notificationsUncheckedUpdateManyWithoutUsersNestedInput
    source_notifications?: notificationsUncheckedUpdateManyWithoutSource_userNestedInput
  }

  export type storiesUpsertWithoutBookmarksInput = {
    update: XOR<storiesUpdateWithoutBookmarksInput, storiesUncheckedUpdateWithoutBookmarksInput>
    create: XOR<storiesCreateWithoutBookmarksInput, storiesUncheckedCreateWithoutBookmarksInput>
    where?: storiesWhereInput
  }

  export type storiesUpdateToOneWithWhereWithoutBookmarksInput = {
    where?: storiesWhereInput
    data: XOR<storiesUpdateWithoutBookmarksInput, storiesUncheckedUpdateWithoutBookmarksInput>
  }

  export type storiesUpdateWithoutBookmarksInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    cover?: NullableStringFieldUpdateOperationsInput | string | null
    author?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumstories_statusFieldUpdateOperationsInput | $Enums.stories_status | null
    rating?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    total_views?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    bookmark_count?: NullableIntFieldUpdateOperationsInput | number | null
    total_chapters?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    last_updated?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    alternative_title?: NullableStringFieldUpdateOperationsInput | string | null
    story_type?: Enumstories_story_typeFieldUpdateOperationsInput | $Enums.stories_story_type
    rating_average?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    chapters?: chaptersUpdateManyWithoutStoriesNestedInput
    story_genres?: story_genresUpdateManyWithoutStoriesNestedInput
    ratings?: ratingsUpdateManyWithoutStoriesNestedInput
    history_reading?: history_readingUpdateManyWithoutStoriesNestedInput
    comments?: commentsUpdateManyWithoutStoriesNestedInput
    notifications?: notificationsUpdateManyWithoutStoriesNestedInput
  }

  export type storiesUncheckedUpdateWithoutBookmarksInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    cover?: NullableStringFieldUpdateOperationsInput | string | null
    author?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumstories_statusFieldUpdateOperationsInput | $Enums.stories_status | null
    rating?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    total_views?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    bookmark_count?: NullableIntFieldUpdateOperationsInput | number | null
    total_chapters?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    last_updated?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    alternative_title?: NullableStringFieldUpdateOperationsInput | string | null
    story_type?: Enumstories_story_typeFieldUpdateOperationsInput | $Enums.stories_story_type
    rating_average?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    chapters?: chaptersUncheckedUpdateManyWithoutStoriesNestedInput
    story_genres?: story_genresUncheckedUpdateManyWithoutStoriesNestedInput
    ratings?: ratingsUncheckedUpdateManyWithoutStoriesNestedInput
    history_reading?: history_readingUncheckedUpdateManyWithoutStoriesNestedInput
    comments?: commentsUncheckedUpdateManyWithoutStoriesNestedInput
    notifications?: notificationsUncheckedUpdateManyWithoutStoriesNestedInput
  }

  export type usersCreateWithoutRatingsInput = {
    userName: string
    email: string
    avatar?: string | null
    create_at: Date | string
    last_update: Date | string
    password: string
    roles: user_rolesCreateNestedOneWithoutUsersInput
    statuses: user_statusCreateNestedOneWithoutUsersInput
    refresh_tokens?: refresh_tokensCreateNestedManyWithoutUsersInput
    history_reading?: history_readingCreateNestedManyWithoutUsersInput
    bookmarks?: bookmarksCreateNestedManyWithoutUsersInput
    comments?: commentsCreateNestedManyWithoutUsersInput
    notifications?: notificationsCreateNestedManyWithoutUsersInput
    source_notifications?: notificationsCreateNestedManyWithoutSource_userInput
  }

  export type usersUncheckedCreateWithoutRatingsInput = {
    idUser?: number
    userName: string
    email: string
    avatar?: string | null
    create_at: Date | string
    last_update: Date | string
    password: string
    role_id: string
    status_id: string
    refresh_tokens?: refresh_tokensUncheckedCreateNestedManyWithoutUsersInput
    history_reading?: history_readingUncheckedCreateNestedManyWithoutUsersInput
    bookmarks?: bookmarksUncheckedCreateNestedManyWithoutUsersInput
    comments?: commentsUncheckedCreateNestedManyWithoutUsersInput
    notifications?: notificationsUncheckedCreateNestedManyWithoutUsersInput
    source_notifications?: notificationsUncheckedCreateNestedManyWithoutSource_userInput
  }

  export type usersCreateOrConnectWithoutRatingsInput = {
    where: usersWhereUniqueInput
    create: XOR<usersCreateWithoutRatingsInput, usersUncheckedCreateWithoutRatingsInput>
  }

  export type storiesCreateWithoutRatingsInput = {
    id: string
    slug: string
    title: string
    summary?: string | null
    cover?: string | null
    author?: string | null
    status?: $Enums.stories_status | null
    rating?: Decimal | DecimalJsLike | number | string | null
    total_views?: bigint | number | null
    bookmark_count?: number | null
    total_chapters?: number | null
    created_at?: Date | string | null
    last_updated?: Date | string | null
    alternative_title?: string | null
    story_type: $Enums.stories_story_type
    rating_average?: Decimal | DecimalJsLike | number | string | null
    chapters?: chaptersCreateNestedManyWithoutStoriesInput
    story_genres?: story_genresCreateNestedManyWithoutStoriesInput
    bookmarks?: bookmarksCreateNestedManyWithoutStoriesInput
    history_reading?: history_readingCreateNestedManyWithoutStoriesInput
    comments?: commentsCreateNestedManyWithoutStoriesInput
    notifications?: notificationsCreateNestedManyWithoutStoriesInput
  }

  export type storiesUncheckedCreateWithoutRatingsInput = {
    id: string
    slug: string
    title: string
    summary?: string | null
    cover?: string | null
    author?: string | null
    status?: $Enums.stories_status | null
    rating?: Decimal | DecimalJsLike | number | string | null
    total_views?: bigint | number | null
    bookmark_count?: number | null
    total_chapters?: number | null
    created_at?: Date | string | null
    last_updated?: Date | string | null
    alternative_title?: string | null
    story_type: $Enums.stories_story_type
    rating_average?: Decimal | DecimalJsLike | number | string | null
    chapters?: chaptersUncheckedCreateNestedManyWithoutStoriesInput
    story_genres?: story_genresUncheckedCreateNestedManyWithoutStoriesInput
    bookmarks?: bookmarksUncheckedCreateNestedManyWithoutStoriesInput
    history_reading?: history_readingUncheckedCreateNestedManyWithoutStoriesInput
    comments?: commentsUncheckedCreateNestedManyWithoutStoriesInput
    notifications?: notificationsUncheckedCreateNestedManyWithoutStoriesInput
  }

  export type storiesCreateOrConnectWithoutRatingsInput = {
    where: storiesWhereUniqueInput
    create: XOR<storiesCreateWithoutRatingsInput, storiesUncheckedCreateWithoutRatingsInput>
  }

  export type usersUpsertWithoutRatingsInput = {
    update: XOR<usersUpdateWithoutRatingsInput, usersUncheckedUpdateWithoutRatingsInput>
    create: XOR<usersCreateWithoutRatingsInput, usersUncheckedCreateWithoutRatingsInput>
    where?: usersWhereInput
  }

  export type usersUpdateToOneWithWhereWithoutRatingsInput = {
    where?: usersWhereInput
    data: XOR<usersUpdateWithoutRatingsInput, usersUncheckedUpdateWithoutRatingsInput>
  }

  export type usersUpdateWithoutRatingsInput = {
    userName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    create_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_update?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
    roles?: user_rolesUpdateOneRequiredWithoutUsersNestedInput
    statuses?: user_statusUpdateOneRequiredWithoutUsersNestedInput
    refresh_tokens?: refresh_tokensUpdateManyWithoutUsersNestedInput
    history_reading?: history_readingUpdateManyWithoutUsersNestedInput
    bookmarks?: bookmarksUpdateManyWithoutUsersNestedInput
    comments?: commentsUpdateManyWithoutUsersNestedInput
    notifications?: notificationsUpdateManyWithoutUsersNestedInput
    source_notifications?: notificationsUpdateManyWithoutSource_userNestedInput
  }

  export type usersUncheckedUpdateWithoutRatingsInput = {
    idUser?: IntFieldUpdateOperationsInput | number
    userName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    create_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_update?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
    role_id?: StringFieldUpdateOperationsInput | string
    status_id?: StringFieldUpdateOperationsInput | string
    refresh_tokens?: refresh_tokensUncheckedUpdateManyWithoutUsersNestedInput
    history_reading?: history_readingUncheckedUpdateManyWithoutUsersNestedInput
    bookmarks?: bookmarksUncheckedUpdateManyWithoutUsersNestedInput
    comments?: commentsUncheckedUpdateManyWithoutUsersNestedInput
    notifications?: notificationsUncheckedUpdateManyWithoutUsersNestedInput
    source_notifications?: notificationsUncheckedUpdateManyWithoutSource_userNestedInput
  }

  export type storiesUpsertWithoutRatingsInput = {
    update: XOR<storiesUpdateWithoutRatingsInput, storiesUncheckedUpdateWithoutRatingsInput>
    create: XOR<storiesCreateWithoutRatingsInput, storiesUncheckedCreateWithoutRatingsInput>
    where?: storiesWhereInput
  }

  export type storiesUpdateToOneWithWhereWithoutRatingsInput = {
    where?: storiesWhereInput
    data: XOR<storiesUpdateWithoutRatingsInput, storiesUncheckedUpdateWithoutRatingsInput>
  }

  export type storiesUpdateWithoutRatingsInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    cover?: NullableStringFieldUpdateOperationsInput | string | null
    author?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumstories_statusFieldUpdateOperationsInput | $Enums.stories_status | null
    rating?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    total_views?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    bookmark_count?: NullableIntFieldUpdateOperationsInput | number | null
    total_chapters?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    last_updated?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    alternative_title?: NullableStringFieldUpdateOperationsInput | string | null
    story_type?: Enumstories_story_typeFieldUpdateOperationsInput | $Enums.stories_story_type
    rating_average?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    chapters?: chaptersUpdateManyWithoutStoriesNestedInput
    story_genres?: story_genresUpdateManyWithoutStoriesNestedInput
    bookmarks?: bookmarksUpdateManyWithoutStoriesNestedInput
    history_reading?: history_readingUpdateManyWithoutStoriesNestedInput
    comments?: commentsUpdateManyWithoutStoriesNestedInput
    notifications?: notificationsUpdateManyWithoutStoriesNestedInput
  }

  export type storiesUncheckedUpdateWithoutRatingsInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    cover?: NullableStringFieldUpdateOperationsInput | string | null
    author?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumstories_statusFieldUpdateOperationsInput | $Enums.stories_status | null
    rating?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    total_views?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    bookmark_count?: NullableIntFieldUpdateOperationsInput | number | null
    total_chapters?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    last_updated?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    alternative_title?: NullableStringFieldUpdateOperationsInput | string | null
    story_type?: Enumstories_story_typeFieldUpdateOperationsInput | $Enums.stories_story_type
    rating_average?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    chapters?: chaptersUncheckedUpdateManyWithoutStoriesNestedInput
    story_genres?: story_genresUncheckedUpdateManyWithoutStoriesNestedInput
    bookmarks?: bookmarksUncheckedUpdateManyWithoutStoriesNestedInput
    history_reading?: history_readingUncheckedUpdateManyWithoutStoriesNestedInput
    comments?: commentsUncheckedUpdateManyWithoutStoriesNestedInput
    notifications?: notificationsUncheckedUpdateManyWithoutStoriesNestedInput
  }

  export type usersCreateWithoutCommentsInput = {
    userName: string
    email: string
    avatar?: string | null
    create_at: Date | string
    last_update: Date | string
    password: string
    roles: user_rolesCreateNestedOneWithoutUsersInput
    statuses: user_statusCreateNestedOneWithoutUsersInput
    refresh_tokens?: refresh_tokensCreateNestedManyWithoutUsersInput
    history_reading?: history_readingCreateNestedManyWithoutUsersInput
    bookmarks?: bookmarksCreateNestedManyWithoutUsersInput
    ratings?: ratingsCreateNestedManyWithoutUsersInput
    notifications?: notificationsCreateNestedManyWithoutUsersInput
    source_notifications?: notificationsCreateNestedManyWithoutSource_userInput
  }

  export type usersUncheckedCreateWithoutCommentsInput = {
    idUser?: number
    userName: string
    email: string
    avatar?: string | null
    create_at: Date | string
    last_update: Date | string
    password: string
    role_id: string
    status_id: string
    refresh_tokens?: refresh_tokensUncheckedCreateNestedManyWithoutUsersInput
    history_reading?: history_readingUncheckedCreateNestedManyWithoutUsersInput
    bookmarks?: bookmarksUncheckedCreateNestedManyWithoutUsersInput
    ratings?: ratingsUncheckedCreateNestedManyWithoutUsersInput
    notifications?: notificationsUncheckedCreateNestedManyWithoutUsersInput
    source_notifications?: notificationsUncheckedCreateNestedManyWithoutSource_userInput
  }

  export type usersCreateOrConnectWithoutCommentsInput = {
    where: usersWhereUniqueInput
    create: XOR<usersCreateWithoutCommentsInput, usersUncheckedCreateWithoutCommentsInput>
  }

  export type storiesCreateWithoutCommentsInput = {
    id: string
    slug: string
    title: string
    summary?: string | null
    cover?: string | null
    author?: string | null
    status?: $Enums.stories_status | null
    rating?: Decimal | DecimalJsLike | number | string | null
    total_views?: bigint | number | null
    bookmark_count?: number | null
    total_chapters?: number | null
    created_at?: Date | string | null
    last_updated?: Date | string | null
    alternative_title?: string | null
    story_type: $Enums.stories_story_type
    rating_average?: Decimal | DecimalJsLike | number | string | null
    chapters?: chaptersCreateNestedManyWithoutStoriesInput
    story_genres?: story_genresCreateNestedManyWithoutStoriesInput
    bookmarks?: bookmarksCreateNestedManyWithoutStoriesInput
    ratings?: ratingsCreateNestedManyWithoutStoriesInput
    history_reading?: history_readingCreateNestedManyWithoutStoriesInput
    notifications?: notificationsCreateNestedManyWithoutStoriesInput
  }

  export type storiesUncheckedCreateWithoutCommentsInput = {
    id: string
    slug: string
    title: string
    summary?: string | null
    cover?: string | null
    author?: string | null
    status?: $Enums.stories_status | null
    rating?: Decimal | DecimalJsLike | number | string | null
    total_views?: bigint | number | null
    bookmark_count?: number | null
    total_chapters?: number | null
    created_at?: Date | string | null
    last_updated?: Date | string | null
    alternative_title?: string | null
    story_type: $Enums.stories_story_type
    rating_average?: Decimal | DecimalJsLike | number | string | null
    chapters?: chaptersUncheckedCreateNestedManyWithoutStoriesInput
    story_genres?: story_genresUncheckedCreateNestedManyWithoutStoriesInput
    bookmarks?: bookmarksUncheckedCreateNestedManyWithoutStoriesInput
    ratings?: ratingsUncheckedCreateNestedManyWithoutStoriesInput
    history_reading?: history_readingUncheckedCreateNestedManyWithoutStoriesInput
    notifications?: notificationsUncheckedCreateNestedManyWithoutStoriesInput
  }

  export type storiesCreateOrConnectWithoutCommentsInput = {
    where: storiesWhereUniqueInput
    create: XOR<storiesCreateWithoutCommentsInput, storiesUncheckedCreateWithoutCommentsInput>
  }

  export type commentsCreateWithoutRepliesInput = {
    id: string
    content: string
    created_at?: Date | string
    users: usersCreateNestedOneWithoutCommentsInput
    stories: storiesCreateNestedOneWithoutCommentsInput
    parent?: commentsCreateNestedOneWithoutRepliesInput
    notifications?: notificationsCreateNestedManyWithoutCommentsInput
  }

  export type commentsUncheckedCreateWithoutRepliesInput = {
    id: string
    user_id: number
    story_id: string
    parent_id?: string | null
    content: string
    created_at?: Date | string
    notifications?: notificationsUncheckedCreateNestedManyWithoutCommentsInput
  }

  export type commentsCreateOrConnectWithoutRepliesInput = {
    where: commentsWhereUniqueInput
    create: XOR<commentsCreateWithoutRepliesInput, commentsUncheckedCreateWithoutRepliesInput>
  }

  export type commentsCreateWithoutParentInput = {
    id: string
    content: string
    created_at?: Date | string
    users: usersCreateNestedOneWithoutCommentsInput
    stories: storiesCreateNestedOneWithoutCommentsInput
    replies?: commentsCreateNestedManyWithoutParentInput
    notifications?: notificationsCreateNestedManyWithoutCommentsInput
  }

  export type commentsUncheckedCreateWithoutParentInput = {
    id: string
    user_id: number
    story_id: string
    content: string
    created_at?: Date | string
    replies?: commentsUncheckedCreateNestedManyWithoutParentInput
    notifications?: notificationsUncheckedCreateNestedManyWithoutCommentsInput
  }

  export type commentsCreateOrConnectWithoutParentInput = {
    where: commentsWhereUniqueInput
    create: XOR<commentsCreateWithoutParentInput, commentsUncheckedCreateWithoutParentInput>
  }

  export type commentsCreateManyParentInputEnvelope = {
    data: commentsCreateManyParentInput | commentsCreateManyParentInput[]
    skipDuplicates?: boolean
  }

  export type notificationsCreateWithoutCommentsInput = {
    id: string
    type: $Enums.notifications_type
    title: string
    message: string
    is_read?: boolean
    created_at?: Date | string
    related_id?: string | null
    users: usersCreateNestedOneWithoutNotificationsInput
    source_user?: usersCreateNestedOneWithoutSource_notificationsInput
    stories?: storiesCreateNestedOneWithoutNotificationsInput
    chapters?: chaptersCreateNestedOneWithoutNotificationsInput
  }

  export type notificationsUncheckedCreateWithoutCommentsInput = {
    id: string
    user_id: number
    source_user_id?: number | null
    type: $Enums.notifications_type
    title: string
    message: string
    is_read?: boolean
    created_at?: Date | string
    related_id?: string | null
    story_id?: string | null
    chapter_id?: string | null
  }

  export type notificationsCreateOrConnectWithoutCommentsInput = {
    where: notificationsWhereUniqueInput
    create: XOR<notificationsCreateWithoutCommentsInput, notificationsUncheckedCreateWithoutCommentsInput>
  }

  export type notificationsCreateManyCommentsInputEnvelope = {
    data: notificationsCreateManyCommentsInput | notificationsCreateManyCommentsInput[]
    skipDuplicates?: boolean
  }

  export type usersUpsertWithoutCommentsInput = {
    update: XOR<usersUpdateWithoutCommentsInput, usersUncheckedUpdateWithoutCommentsInput>
    create: XOR<usersCreateWithoutCommentsInput, usersUncheckedCreateWithoutCommentsInput>
    where?: usersWhereInput
  }

  export type usersUpdateToOneWithWhereWithoutCommentsInput = {
    where?: usersWhereInput
    data: XOR<usersUpdateWithoutCommentsInput, usersUncheckedUpdateWithoutCommentsInput>
  }

  export type usersUpdateWithoutCommentsInput = {
    userName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    create_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_update?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
    roles?: user_rolesUpdateOneRequiredWithoutUsersNestedInput
    statuses?: user_statusUpdateOneRequiredWithoutUsersNestedInput
    refresh_tokens?: refresh_tokensUpdateManyWithoutUsersNestedInput
    history_reading?: history_readingUpdateManyWithoutUsersNestedInput
    bookmarks?: bookmarksUpdateManyWithoutUsersNestedInput
    ratings?: ratingsUpdateManyWithoutUsersNestedInput
    notifications?: notificationsUpdateManyWithoutUsersNestedInput
    source_notifications?: notificationsUpdateManyWithoutSource_userNestedInput
  }

  export type usersUncheckedUpdateWithoutCommentsInput = {
    idUser?: IntFieldUpdateOperationsInput | number
    userName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    create_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_update?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
    role_id?: StringFieldUpdateOperationsInput | string
    status_id?: StringFieldUpdateOperationsInput | string
    refresh_tokens?: refresh_tokensUncheckedUpdateManyWithoutUsersNestedInput
    history_reading?: history_readingUncheckedUpdateManyWithoutUsersNestedInput
    bookmarks?: bookmarksUncheckedUpdateManyWithoutUsersNestedInput
    ratings?: ratingsUncheckedUpdateManyWithoutUsersNestedInput
    notifications?: notificationsUncheckedUpdateManyWithoutUsersNestedInput
    source_notifications?: notificationsUncheckedUpdateManyWithoutSource_userNestedInput
  }

  export type storiesUpsertWithoutCommentsInput = {
    update: XOR<storiesUpdateWithoutCommentsInput, storiesUncheckedUpdateWithoutCommentsInput>
    create: XOR<storiesCreateWithoutCommentsInput, storiesUncheckedCreateWithoutCommentsInput>
    where?: storiesWhereInput
  }

  export type storiesUpdateToOneWithWhereWithoutCommentsInput = {
    where?: storiesWhereInput
    data: XOR<storiesUpdateWithoutCommentsInput, storiesUncheckedUpdateWithoutCommentsInput>
  }

  export type storiesUpdateWithoutCommentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    cover?: NullableStringFieldUpdateOperationsInput | string | null
    author?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumstories_statusFieldUpdateOperationsInput | $Enums.stories_status | null
    rating?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    total_views?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    bookmark_count?: NullableIntFieldUpdateOperationsInput | number | null
    total_chapters?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    last_updated?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    alternative_title?: NullableStringFieldUpdateOperationsInput | string | null
    story_type?: Enumstories_story_typeFieldUpdateOperationsInput | $Enums.stories_story_type
    rating_average?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    chapters?: chaptersUpdateManyWithoutStoriesNestedInput
    story_genres?: story_genresUpdateManyWithoutStoriesNestedInput
    bookmarks?: bookmarksUpdateManyWithoutStoriesNestedInput
    ratings?: ratingsUpdateManyWithoutStoriesNestedInput
    history_reading?: history_readingUpdateManyWithoutStoriesNestedInput
    notifications?: notificationsUpdateManyWithoutStoriesNestedInput
  }

  export type storiesUncheckedUpdateWithoutCommentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    cover?: NullableStringFieldUpdateOperationsInput | string | null
    author?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumstories_statusFieldUpdateOperationsInput | $Enums.stories_status | null
    rating?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    total_views?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    bookmark_count?: NullableIntFieldUpdateOperationsInput | number | null
    total_chapters?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    last_updated?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    alternative_title?: NullableStringFieldUpdateOperationsInput | string | null
    story_type?: Enumstories_story_typeFieldUpdateOperationsInput | $Enums.stories_story_type
    rating_average?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    chapters?: chaptersUncheckedUpdateManyWithoutStoriesNestedInput
    story_genres?: story_genresUncheckedUpdateManyWithoutStoriesNestedInput
    bookmarks?: bookmarksUncheckedUpdateManyWithoutStoriesNestedInput
    ratings?: ratingsUncheckedUpdateManyWithoutStoriesNestedInput
    history_reading?: history_readingUncheckedUpdateManyWithoutStoriesNestedInput
    notifications?: notificationsUncheckedUpdateManyWithoutStoriesNestedInput
  }

  export type commentsUpsertWithoutRepliesInput = {
    update: XOR<commentsUpdateWithoutRepliesInput, commentsUncheckedUpdateWithoutRepliesInput>
    create: XOR<commentsCreateWithoutRepliesInput, commentsUncheckedCreateWithoutRepliesInput>
    where?: commentsWhereInput
  }

  export type commentsUpdateToOneWithWhereWithoutRepliesInput = {
    where?: commentsWhereInput
    data: XOR<commentsUpdateWithoutRepliesInput, commentsUncheckedUpdateWithoutRepliesInput>
  }

  export type commentsUpdateWithoutRepliesInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: usersUpdateOneRequiredWithoutCommentsNestedInput
    stories?: storiesUpdateOneRequiredWithoutCommentsNestedInput
    parent?: commentsUpdateOneWithoutRepliesNestedInput
    notifications?: notificationsUpdateManyWithoutCommentsNestedInput
  }

  export type commentsUncheckedUpdateWithoutRepliesInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    story_id?: StringFieldUpdateOperationsInput | string
    parent_id?: NullableStringFieldUpdateOperationsInput | string | null
    content?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    notifications?: notificationsUncheckedUpdateManyWithoutCommentsNestedInput
  }

  export type commentsUpsertWithWhereUniqueWithoutParentInput = {
    where: commentsWhereUniqueInput
    update: XOR<commentsUpdateWithoutParentInput, commentsUncheckedUpdateWithoutParentInput>
    create: XOR<commentsCreateWithoutParentInput, commentsUncheckedCreateWithoutParentInput>
  }

  export type commentsUpdateWithWhereUniqueWithoutParentInput = {
    where: commentsWhereUniqueInput
    data: XOR<commentsUpdateWithoutParentInput, commentsUncheckedUpdateWithoutParentInput>
  }

  export type commentsUpdateManyWithWhereWithoutParentInput = {
    where: commentsScalarWhereInput
    data: XOR<commentsUpdateManyMutationInput, commentsUncheckedUpdateManyWithoutParentInput>
  }

  export type notificationsUpsertWithWhereUniqueWithoutCommentsInput = {
    where: notificationsWhereUniqueInput
    update: XOR<notificationsUpdateWithoutCommentsInput, notificationsUncheckedUpdateWithoutCommentsInput>
    create: XOR<notificationsCreateWithoutCommentsInput, notificationsUncheckedCreateWithoutCommentsInput>
  }

  export type notificationsUpdateWithWhereUniqueWithoutCommentsInput = {
    where: notificationsWhereUniqueInput
    data: XOR<notificationsUpdateWithoutCommentsInput, notificationsUncheckedUpdateWithoutCommentsInput>
  }

  export type notificationsUpdateManyWithWhereWithoutCommentsInput = {
    where: notificationsScalarWhereInput
    data: XOR<notificationsUpdateManyMutationInput, notificationsUncheckedUpdateManyWithoutCommentsInput>
  }

  export type usersCreateWithoutNotificationsInput = {
    userName: string
    email: string
    avatar?: string | null
    create_at: Date | string
    last_update: Date | string
    password: string
    roles: user_rolesCreateNestedOneWithoutUsersInput
    statuses: user_statusCreateNestedOneWithoutUsersInput
    refresh_tokens?: refresh_tokensCreateNestedManyWithoutUsersInput
    history_reading?: history_readingCreateNestedManyWithoutUsersInput
    bookmarks?: bookmarksCreateNestedManyWithoutUsersInput
    ratings?: ratingsCreateNestedManyWithoutUsersInput
    comments?: commentsCreateNestedManyWithoutUsersInput
    source_notifications?: notificationsCreateNestedManyWithoutSource_userInput
  }

  export type usersUncheckedCreateWithoutNotificationsInput = {
    idUser?: number
    userName: string
    email: string
    avatar?: string | null
    create_at: Date | string
    last_update: Date | string
    password: string
    role_id: string
    status_id: string
    refresh_tokens?: refresh_tokensUncheckedCreateNestedManyWithoutUsersInput
    history_reading?: history_readingUncheckedCreateNestedManyWithoutUsersInput
    bookmarks?: bookmarksUncheckedCreateNestedManyWithoutUsersInput
    ratings?: ratingsUncheckedCreateNestedManyWithoutUsersInput
    comments?: commentsUncheckedCreateNestedManyWithoutUsersInput
    source_notifications?: notificationsUncheckedCreateNestedManyWithoutSource_userInput
  }

  export type usersCreateOrConnectWithoutNotificationsInput = {
    where: usersWhereUniqueInput
    create: XOR<usersCreateWithoutNotificationsInput, usersUncheckedCreateWithoutNotificationsInput>
  }

  export type usersCreateWithoutSource_notificationsInput = {
    userName: string
    email: string
    avatar?: string | null
    create_at: Date | string
    last_update: Date | string
    password: string
    roles: user_rolesCreateNestedOneWithoutUsersInput
    statuses: user_statusCreateNestedOneWithoutUsersInput
    refresh_tokens?: refresh_tokensCreateNestedManyWithoutUsersInput
    history_reading?: history_readingCreateNestedManyWithoutUsersInput
    bookmarks?: bookmarksCreateNestedManyWithoutUsersInput
    ratings?: ratingsCreateNestedManyWithoutUsersInput
    comments?: commentsCreateNestedManyWithoutUsersInput
    notifications?: notificationsCreateNestedManyWithoutUsersInput
  }

  export type usersUncheckedCreateWithoutSource_notificationsInput = {
    idUser?: number
    userName: string
    email: string
    avatar?: string | null
    create_at: Date | string
    last_update: Date | string
    password: string
    role_id: string
    status_id: string
    refresh_tokens?: refresh_tokensUncheckedCreateNestedManyWithoutUsersInput
    history_reading?: history_readingUncheckedCreateNestedManyWithoutUsersInput
    bookmarks?: bookmarksUncheckedCreateNestedManyWithoutUsersInput
    ratings?: ratingsUncheckedCreateNestedManyWithoutUsersInput
    comments?: commentsUncheckedCreateNestedManyWithoutUsersInput
    notifications?: notificationsUncheckedCreateNestedManyWithoutUsersInput
  }

  export type usersCreateOrConnectWithoutSource_notificationsInput = {
    where: usersWhereUniqueInput
    create: XOR<usersCreateWithoutSource_notificationsInput, usersUncheckedCreateWithoutSource_notificationsInput>
  }

  export type storiesCreateWithoutNotificationsInput = {
    id: string
    slug: string
    title: string
    summary?: string | null
    cover?: string | null
    author?: string | null
    status?: $Enums.stories_status | null
    rating?: Decimal | DecimalJsLike | number | string | null
    total_views?: bigint | number | null
    bookmark_count?: number | null
    total_chapters?: number | null
    created_at?: Date | string | null
    last_updated?: Date | string | null
    alternative_title?: string | null
    story_type: $Enums.stories_story_type
    rating_average?: Decimal | DecimalJsLike | number | string | null
    chapters?: chaptersCreateNestedManyWithoutStoriesInput
    story_genres?: story_genresCreateNestedManyWithoutStoriesInput
    bookmarks?: bookmarksCreateNestedManyWithoutStoriesInput
    ratings?: ratingsCreateNestedManyWithoutStoriesInput
    history_reading?: history_readingCreateNestedManyWithoutStoriesInput
    comments?: commentsCreateNestedManyWithoutStoriesInput
  }

  export type storiesUncheckedCreateWithoutNotificationsInput = {
    id: string
    slug: string
    title: string
    summary?: string | null
    cover?: string | null
    author?: string | null
    status?: $Enums.stories_status | null
    rating?: Decimal | DecimalJsLike | number | string | null
    total_views?: bigint | number | null
    bookmark_count?: number | null
    total_chapters?: number | null
    created_at?: Date | string | null
    last_updated?: Date | string | null
    alternative_title?: string | null
    story_type: $Enums.stories_story_type
    rating_average?: Decimal | DecimalJsLike | number | string | null
    chapters?: chaptersUncheckedCreateNestedManyWithoutStoriesInput
    story_genres?: story_genresUncheckedCreateNestedManyWithoutStoriesInput
    bookmarks?: bookmarksUncheckedCreateNestedManyWithoutStoriesInput
    ratings?: ratingsUncheckedCreateNestedManyWithoutStoriesInput
    history_reading?: history_readingUncheckedCreateNestedManyWithoutStoriesInput
    comments?: commentsUncheckedCreateNestedManyWithoutStoriesInput
  }

  export type storiesCreateOrConnectWithoutNotificationsInput = {
    where: storiesWhereUniqueInput
    create: XOR<storiesCreateWithoutNotificationsInput, storiesUncheckedCreateWithoutNotificationsInput>
  }

  export type chaptersCreateWithoutNotificationsInput = {
    id: string
    number: number
    title?: string | null
    pages: JsonNullValueInput | InputJsonValue
    created_at?: Date | string | null
    last_updated?: Date | string | null
    content: string
    stories: storiesCreateNestedOneWithoutChaptersInput
    history_reading?: history_readingCreateNestedManyWithoutChaptersInput
  }

  export type chaptersUncheckedCreateWithoutNotificationsInput = {
    id: string
    story_id: string
    number: number
    title?: string | null
    pages: JsonNullValueInput | InputJsonValue
    created_at?: Date | string | null
    last_updated?: Date | string | null
    content: string
    history_reading?: history_readingUncheckedCreateNestedManyWithoutChaptersInput
  }

  export type chaptersCreateOrConnectWithoutNotificationsInput = {
    where: chaptersWhereUniqueInput
    create: XOR<chaptersCreateWithoutNotificationsInput, chaptersUncheckedCreateWithoutNotificationsInput>
  }

  export type commentsCreateWithoutNotificationsInput = {
    id: string
    content: string
    created_at?: Date | string
    users: usersCreateNestedOneWithoutCommentsInput
    stories: storiesCreateNestedOneWithoutCommentsInput
    parent?: commentsCreateNestedOneWithoutRepliesInput
    replies?: commentsCreateNestedManyWithoutParentInput
  }

  export type commentsUncheckedCreateWithoutNotificationsInput = {
    id: string
    user_id: number
    story_id: string
    parent_id?: string | null
    content: string
    created_at?: Date | string
    replies?: commentsUncheckedCreateNestedManyWithoutParentInput
  }

  export type commentsCreateOrConnectWithoutNotificationsInput = {
    where: commentsWhereUniqueInput
    create: XOR<commentsCreateWithoutNotificationsInput, commentsUncheckedCreateWithoutNotificationsInput>
  }

  export type usersUpsertWithoutNotificationsInput = {
    update: XOR<usersUpdateWithoutNotificationsInput, usersUncheckedUpdateWithoutNotificationsInput>
    create: XOR<usersCreateWithoutNotificationsInput, usersUncheckedCreateWithoutNotificationsInput>
    where?: usersWhereInput
  }

  export type usersUpdateToOneWithWhereWithoutNotificationsInput = {
    where?: usersWhereInput
    data: XOR<usersUpdateWithoutNotificationsInput, usersUncheckedUpdateWithoutNotificationsInput>
  }

  export type usersUpdateWithoutNotificationsInput = {
    userName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    create_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_update?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
    roles?: user_rolesUpdateOneRequiredWithoutUsersNestedInput
    statuses?: user_statusUpdateOneRequiredWithoutUsersNestedInput
    refresh_tokens?: refresh_tokensUpdateManyWithoutUsersNestedInput
    history_reading?: history_readingUpdateManyWithoutUsersNestedInput
    bookmarks?: bookmarksUpdateManyWithoutUsersNestedInput
    ratings?: ratingsUpdateManyWithoutUsersNestedInput
    comments?: commentsUpdateManyWithoutUsersNestedInput
    source_notifications?: notificationsUpdateManyWithoutSource_userNestedInput
  }

  export type usersUncheckedUpdateWithoutNotificationsInput = {
    idUser?: IntFieldUpdateOperationsInput | number
    userName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    create_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_update?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
    role_id?: StringFieldUpdateOperationsInput | string
    status_id?: StringFieldUpdateOperationsInput | string
    refresh_tokens?: refresh_tokensUncheckedUpdateManyWithoutUsersNestedInput
    history_reading?: history_readingUncheckedUpdateManyWithoutUsersNestedInput
    bookmarks?: bookmarksUncheckedUpdateManyWithoutUsersNestedInput
    ratings?: ratingsUncheckedUpdateManyWithoutUsersNestedInput
    comments?: commentsUncheckedUpdateManyWithoutUsersNestedInput
    source_notifications?: notificationsUncheckedUpdateManyWithoutSource_userNestedInput
  }

  export type usersUpsertWithoutSource_notificationsInput = {
    update: XOR<usersUpdateWithoutSource_notificationsInput, usersUncheckedUpdateWithoutSource_notificationsInput>
    create: XOR<usersCreateWithoutSource_notificationsInput, usersUncheckedCreateWithoutSource_notificationsInput>
    where?: usersWhereInput
  }

  export type usersUpdateToOneWithWhereWithoutSource_notificationsInput = {
    where?: usersWhereInput
    data: XOR<usersUpdateWithoutSource_notificationsInput, usersUncheckedUpdateWithoutSource_notificationsInput>
  }

  export type usersUpdateWithoutSource_notificationsInput = {
    userName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    create_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_update?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
    roles?: user_rolesUpdateOneRequiredWithoutUsersNestedInput
    statuses?: user_statusUpdateOneRequiredWithoutUsersNestedInput
    refresh_tokens?: refresh_tokensUpdateManyWithoutUsersNestedInput
    history_reading?: history_readingUpdateManyWithoutUsersNestedInput
    bookmarks?: bookmarksUpdateManyWithoutUsersNestedInput
    ratings?: ratingsUpdateManyWithoutUsersNestedInput
    comments?: commentsUpdateManyWithoutUsersNestedInput
    notifications?: notificationsUpdateManyWithoutUsersNestedInput
  }

  export type usersUncheckedUpdateWithoutSource_notificationsInput = {
    idUser?: IntFieldUpdateOperationsInput | number
    userName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    create_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_update?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
    role_id?: StringFieldUpdateOperationsInput | string
    status_id?: StringFieldUpdateOperationsInput | string
    refresh_tokens?: refresh_tokensUncheckedUpdateManyWithoutUsersNestedInput
    history_reading?: history_readingUncheckedUpdateManyWithoutUsersNestedInput
    bookmarks?: bookmarksUncheckedUpdateManyWithoutUsersNestedInput
    ratings?: ratingsUncheckedUpdateManyWithoutUsersNestedInput
    comments?: commentsUncheckedUpdateManyWithoutUsersNestedInput
    notifications?: notificationsUncheckedUpdateManyWithoutUsersNestedInput
  }

  export type storiesUpsertWithoutNotificationsInput = {
    update: XOR<storiesUpdateWithoutNotificationsInput, storiesUncheckedUpdateWithoutNotificationsInput>
    create: XOR<storiesCreateWithoutNotificationsInput, storiesUncheckedCreateWithoutNotificationsInput>
    where?: storiesWhereInput
  }

  export type storiesUpdateToOneWithWhereWithoutNotificationsInput = {
    where?: storiesWhereInput
    data: XOR<storiesUpdateWithoutNotificationsInput, storiesUncheckedUpdateWithoutNotificationsInput>
  }

  export type storiesUpdateWithoutNotificationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    cover?: NullableStringFieldUpdateOperationsInput | string | null
    author?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumstories_statusFieldUpdateOperationsInput | $Enums.stories_status | null
    rating?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    total_views?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    bookmark_count?: NullableIntFieldUpdateOperationsInput | number | null
    total_chapters?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    last_updated?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    alternative_title?: NullableStringFieldUpdateOperationsInput | string | null
    story_type?: Enumstories_story_typeFieldUpdateOperationsInput | $Enums.stories_story_type
    rating_average?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    chapters?: chaptersUpdateManyWithoutStoriesNestedInput
    story_genres?: story_genresUpdateManyWithoutStoriesNestedInput
    bookmarks?: bookmarksUpdateManyWithoutStoriesNestedInput
    ratings?: ratingsUpdateManyWithoutStoriesNestedInput
    history_reading?: history_readingUpdateManyWithoutStoriesNestedInput
    comments?: commentsUpdateManyWithoutStoriesNestedInput
  }

  export type storiesUncheckedUpdateWithoutNotificationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    summary?: NullableStringFieldUpdateOperationsInput | string | null
    cover?: NullableStringFieldUpdateOperationsInput | string | null
    author?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumstories_statusFieldUpdateOperationsInput | $Enums.stories_status | null
    rating?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    total_views?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    bookmark_count?: NullableIntFieldUpdateOperationsInput | number | null
    total_chapters?: NullableIntFieldUpdateOperationsInput | number | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    last_updated?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    alternative_title?: NullableStringFieldUpdateOperationsInput | string | null
    story_type?: Enumstories_story_typeFieldUpdateOperationsInput | $Enums.stories_story_type
    rating_average?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    chapters?: chaptersUncheckedUpdateManyWithoutStoriesNestedInput
    story_genres?: story_genresUncheckedUpdateManyWithoutStoriesNestedInput
    bookmarks?: bookmarksUncheckedUpdateManyWithoutStoriesNestedInput
    ratings?: ratingsUncheckedUpdateManyWithoutStoriesNestedInput
    history_reading?: history_readingUncheckedUpdateManyWithoutStoriesNestedInput
    comments?: commentsUncheckedUpdateManyWithoutStoriesNestedInput
  }

  export type chaptersUpsertWithoutNotificationsInput = {
    update: XOR<chaptersUpdateWithoutNotificationsInput, chaptersUncheckedUpdateWithoutNotificationsInput>
    create: XOR<chaptersCreateWithoutNotificationsInput, chaptersUncheckedCreateWithoutNotificationsInput>
    where?: chaptersWhereInput
  }

  export type chaptersUpdateToOneWithWhereWithoutNotificationsInput = {
    where?: chaptersWhereInput
    data: XOR<chaptersUpdateWithoutNotificationsInput, chaptersUncheckedUpdateWithoutNotificationsInput>
  }

  export type chaptersUpdateWithoutNotificationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    number?: IntFieldUpdateOperationsInput | number
    title?: NullableStringFieldUpdateOperationsInput | string | null
    pages?: JsonNullValueInput | InputJsonValue
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    last_updated?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    content?: StringFieldUpdateOperationsInput | string
    stories?: storiesUpdateOneRequiredWithoutChaptersNestedInput
    history_reading?: history_readingUpdateManyWithoutChaptersNestedInput
  }

  export type chaptersUncheckedUpdateWithoutNotificationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    story_id?: StringFieldUpdateOperationsInput | string
    number?: IntFieldUpdateOperationsInput | number
    title?: NullableStringFieldUpdateOperationsInput | string | null
    pages?: JsonNullValueInput | InputJsonValue
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    last_updated?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    content?: StringFieldUpdateOperationsInput | string
    history_reading?: history_readingUncheckedUpdateManyWithoutChaptersNestedInput
  }

  export type commentsUpsertWithoutNotificationsInput = {
    update: XOR<commentsUpdateWithoutNotificationsInput, commentsUncheckedUpdateWithoutNotificationsInput>
    create: XOR<commentsCreateWithoutNotificationsInput, commentsUncheckedCreateWithoutNotificationsInput>
    where?: commentsWhereInput
  }

  export type commentsUpdateToOneWithWhereWithoutNotificationsInput = {
    where?: commentsWhereInput
    data: XOR<commentsUpdateWithoutNotificationsInput, commentsUncheckedUpdateWithoutNotificationsInput>
  }

  export type commentsUpdateWithoutNotificationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: usersUpdateOneRequiredWithoutCommentsNestedInput
    stories?: storiesUpdateOneRequiredWithoutCommentsNestedInput
    parent?: commentsUpdateOneWithoutRepliesNestedInput
    replies?: commentsUpdateManyWithoutParentNestedInput
  }

  export type commentsUncheckedUpdateWithoutNotificationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    story_id?: StringFieldUpdateOperationsInput | string
    parent_id?: NullableStringFieldUpdateOperationsInput | string | null
    content?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    replies?: commentsUncheckedUpdateManyWithoutParentNestedInput
  }

  export type usersCreateWithoutRolesInput = {
    userName: string
    email: string
    avatar?: string | null
    create_at: Date | string
    last_update: Date | string
    password: string
    statuses: user_statusCreateNestedOneWithoutUsersInput
    refresh_tokens?: refresh_tokensCreateNestedManyWithoutUsersInput
    history_reading?: history_readingCreateNestedManyWithoutUsersInput
    bookmarks?: bookmarksCreateNestedManyWithoutUsersInput
    ratings?: ratingsCreateNestedManyWithoutUsersInput
    comments?: commentsCreateNestedManyWithoutUsersInput
    notifications?: notificationsCreateNestedManyWithoutUsersInput
    source_notifications?: notificationsCreateNestedManyWithoutSource_userInput
  }

  export type usersUncheckedCreateWithoutRolesInput = {
    idUser?: number
    userName: string
    email: string
    avatar?: string | null
    create_at: Date | string
    last_update: Date | string
    password: string
    status_id: string
    refresh_tokens?: refresh_tokensUncheckedCreateNestedManyWithoutUsersInput
    history_reading?: history_readingUncheckedCreateNestedManyWithoutUsersInput
    bookmarks?: bookmarksUncheckedCreateNestedManyWithoutUsersInput
    ratings?: ratingsUncheckedCreateNestedManyWithoutUsersInput
    comments?: commentsUncheckedCreateNestedManyWithoutUsersInput
    notifications?: notificationsUncheckedCreateNestedManyWithoutUsersInput
    source_notifications?: notificationsUncheckedCreateNestedManyWithoutSource_userInput
  }

  export type usersCreateOrConnectWithoutRolesInput = {
    where: usersWhereUniqueInput
    create: XOR<usersCreateWithoutRolesInput, usersUncheckedCreateWithoutRolesInput>
  }

  export type usersCreateManyRolesInputEnvelope = {
    data: usersCreateManyRolesInput | usersCreateManyRolesInput[]
    skipDuplicates?: boolean
  }

  export type usersUpsertWithWhereUniqueWithoutRolesInput = {
    where: usersWhereUniqueInput
    update: XOR<usersUpdateWithoutRolesInput, usersUncheckedUpdateWithoutRolesInput>
    create: XOR<usersCreateWithoutRolesInput, usersUncheckedCreateWithoutRolesInput>
  }

  export type usersUpdateWithWhereUniqueWithoutRolesInput = {
    where: usersWhereUniqueInput
    data: XOR<usersUpdateWithoutRolesInput, usersUncheckedUpdateWithoutRolesInput>
  }

  export type usersUpdateManyWithWhereWithoutRolesInput = {
    where: usersScalarWhereInput
    data: XOR<usersUpdateManyMutationInput, usersUncheckedUpdateManyWithoutRolesInput>
  }

  export type usersScalarWhereInput = {
    AND?: usersScalarWhereInput | usersScalarWhereInput[]
    OR?: usersScalarWhereInput[]
    NOT?: usersScalarWhereInput | usersScalarWhereInput[]
    idUser?: IntFilter<"users"> | number
    userName?: StringFilter<"users"> | string
    email?: StringFilter<"users"> | string
    avatar?: StringNullableFilter<"users"> | string | null
    create_at?: DateTimeFilter<"users"> | Date | string
    last_update?: DateTimeFilter<"users"> | Date | string
    password?: StringFilter<"users"> | string
    role_id?: StringFilter<"users"> | string
    status_id?: StringFilter<"users"> | string
  }

  export type usersCreateWithoutStatusesInput = {
    userName: string
    email: string
    avatar?: string | null
    create_at: Date | string
    last_update: Date | string
    password: string
    roles: user_rolesCreateNestedOneWithoutUsersInput
    refresh_tokens?: refresh_tokensCreateNestedManyWithoutUsersInput
    history_reading?: history_readingCreateNestedManyWithoutUsersInput
    bookmarks?: bookmarksCreateNestedManyWithoutUsersInput
    ratings?: ratingsCreateNestedManyWithoutUsersInput
    comments?: commentsCreateNestedManyWithoutUsersInput
    notifications?: notificationsCreateNestedManyWithoutUsersInput
    source_notifications?: notificationsCreateNestedManyWithoutSource_userInput
  }

  export type usersUncheckedCreateWithoutStatusesInput = {
    idUser?: number
    userName: string
    email: string
    avatar?: string | null
    create_at: Date | string
    last_update: Date | string
    password: string
    role_id: string
    refresh_tokens?: refresh_tokensUncheckedCreateNestedManyWithoutUsersInput
    history_reading?: history_readingUncheckedCreateNestedManyWithoutUsersInput
    bookmarks?: bookmarksUncheckedCreateNestedManyWithoutUsersInput
    ratings?: ratingsUncheckedCreateNestedManyWithoutUsersInput
    comments?: commentsUncheckedCreateNestedManyWithoutUsersInput
    notifications?: notificationsUncheckedCreateNestedManyWithoutUsersInput
    source_notifications?: notificationsUncheckedCreateNestedManyWithoutSource_userInput
  }

  export type usersCreateOrConnectWithoutStatusesInput = {
    where: usersWhereUniqueInput
    create: XOR<usersCreateWithoutStatusesInput, usersUncheckedCreateWithoutStatusesInput>
  }

  export type usersCreateManyStatusesInputEnvelope = {
    data: usersCreateManyStatusesInput | usersCreateManyStatusesInput[]
    skipDuplicates?: boolean
  }

  export type usersUpsertWithWhereUniqueWithoutStatusesInput = {
    where: usersWhereUniqueInput
    update: XOR<usersUpdateWithoutStatusesInput, usersUncheckedUpdateWithoutStatusesInput>
    create: XOR<usersCreateWithoutStatusesInput, usersUncheckedCreateWithoutStatusesInput>
  }

  export type usersUpdateWithWhereUniqueWithoutStatusesInput = {
    where: usersWhereUniqueInput
    data: XOR<usersUpdateWithoutStatusesInput, usersUncheckedUpdateWithoutStatusesInput>
  }

  export type usersUpdateManyWithWhereWithoutStatusesInput = {
    where: usersScalarWhereInput
    data: XOR<usersUpdateManyMutationInput, usersUncheckedUpdateManyWithoutStatusesInput>
  }

  export type history_readingCreateManyChaptersInput = {
    id: string
    user_id: number
    story_id: string
    last_read_at: Date | string
  }

  export type notificationsCreateManyChaptersInput = {
    id: string
    user_id: number
    source_user_id?: number | null
    type: $Enums.notifications_type
    title: string
    message: string
    is_read?: boolean
    created_at?: Date | string
    related_id?: string | null
    story_id?: string | null
    comment_id?: string | null
  }

  export type history_readingUpdateWithoutChaptersInput = {
    id?: StringFieldUpdateOperationsInput | string
    last_read_at?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: usersUpdateOneRequiredWithoutHistory_readingNestedInput
    stories?: storiesUpdateOneRequiredWithoutHistory_readingNestedInput
  }

  export type history_readingUncheckedUpdateWithoutChaptersInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    story_id?: StringFieldUpdateOperationsInput | string
    last_read_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type history_readingUncheckedUpdateManyWithoutChaptersInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    story_id?: StringFieldUpdateOperationsInput | string
    last_read_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type notificationsUpdateWithoutChaptersInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    is_read?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    related_id?: NullableStringFieldUpdateOperationsInput | string | null
    users?: usersUpdateOneRequiredWithoutNotificationsNestedInput
    source_user?: usersUpdateOneWithoutSource_notificationsNestedInput
    stories?: storiesUpdateOneWithoutNotificationsNestedInput
    comments?: commentsUpdateOneWithoutNotificationsNestedInput
  }

  export type notificationsUncheckedUpdateWithoutChaptersInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    source_user_id?: NullableIntFieldUpdateOperationsInput | number | null
    type?: Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    is_read?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    related_id?: NullableStringFieldUpdateOperationsInput | string | null
    story_id?: NullableStringFieldUpdateOperationsInput | string | null
    comment_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type notificationsUncheckedUpdateManyWithoutChaptersInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    source_user_id?: NullableIntFieldUpdateOperationsInput | number | null
    type?: Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    is_read?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    related_id?: NullableStringFieldUpdateOperationsInput | string | null
    story_id?: NullableStringFieldUpdateOperationsInput | string | null
    comment_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type story_genresCreateManyGenresInput = {
    id: string
    story_id: string
  }

  export type story_genresUpdateWithoutGenresInput = {
    id?: StringFieldUpdateOperationsInput | string
    stories?: storiesUpdateOneRequiredWithoutStory_genresNestedInput
  }

  export type story_genresUncheckedUpdateWithoutGenresInput = {
    id?: StringFieldUpdateOperationsInput | string
    story_id?: StringFieldUpdateOperationsInput | string
  }

  export type story_genresUncheckedUpdateManyWithoutGenresInput = {
    id?: StringFieldUpdateOperationsInput | string
    story_id?: StringFieldUpdateOperationsInput | string
  }

  export type chaptersCreateManyStoriesInput = {
    id: string
    number: number
    title?: string | null
    pages: JsonNullValueInput | InputJsonValue
    created_at?: Date | string | null
    last_updated?: Date | string | null
    content: string
  }

  export type story_genresCreateManyStoriesInput = {
    id: string
    genre_id: string
  }

  export type bookmarksCreateManyStoriesInput = {
    id: string
    user_id: number
    created_at?: Date | string
    last_updated?: Date | string
  }

  export type ratingsCreateManyStoriesInput = {
    id: string
    score: number
    created_at?: Date | string
    last_updated?: Date | string
    user_id: number
  }

  export type history_readingCreateManyStoriesInput = {
    id: string
    user_id: number
    chapter_id: string
    last_read_at: Date | string
  }

  export type commentsCreateManyStoriesInput = {
    id: string
    user_id: number
    parent_id?: string | null
    content: string
    created_at?: Date | string
  }

  export type notificationsCreateManyStoriesInput = {
    id: string
    user_id: number
    source_user_id?: number | null
    type: $Enums.notifications_type
    title: string
    message: string
    is_read?: boolean
    created_at?: Date | string
    related_id?: string | null
    chapter_id?: string | null
    comment_id?: string | null
  }

  export type chaptersUpdateWithoutStoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    number?: IntFieldUpdateOperationsInput | number
    title?: NullableStringFieldUpdateOperationsInput | string | null
    pages?: JsonNullValueInput | InputJsonValue
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    last_updated?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    content?: StringFieldUpdateOperationsInput | string
    history_reading?: history_readingUpdateManyWithoutChaptersNestedInput
    notifications?: notificationsUpdateManyWithoutChaptersNestedInput
  }

  export type chaptersUncheckedUpdateWithoutStoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    number?: IntFieldUpdateOperationsInput | number
    title?: NullableStringFieldUpdateOperationsInput | string | null
    pages?: JsonNullValueInput | InputJsonValue
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    last_updated?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    content?: StringFieldUpdateOperationsInput | string
    history_reading?: history_readingUncheckedUpdateManyWithoutChaptersNestedInput
    notifications?: notificationsUncheckedUpdateManyWithoutChaptersNestedInput
  }

  export type chaptersUncheckedUpdateManyWithoutStoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    number?: IntFieldUpdateOperationsInput | number
    title?: NullableStringFieldUpdateOperationsInput | string | null
    pages?: JsonNullValueInput | InputJsonValue
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    last_updated?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    content?: StringFieldUpdateOperationsInput | string
  }

  export type story_genresUpdateWithoutStoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    genres?: genresUpdateOneRequiredWithoutStory_genresNestedInput
  }

  export type story_genresUncheckedUpdateWithoutStoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    genre_id?: StringFieldUpdateOperationsInput | string
  }

  export type story_genresUncheckedUpdateManyWithoutStoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    genre_id?: StringFieldUpdateOperationsInput | string
  }

  export type bookmarksUpdateWithoutStoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_updated?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: usersUpdateOneRequiredWithoutBookmarksNestedInput
  }

  export type bookmarksUncheckedUpdateWithoutStoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_updated?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type bookmarksUncheckedUpdateManyWithoutStoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_updated?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ratingsUpdateWithoutStoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    score?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_updated?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: usersUpdateOneRequiredWithoutRatingsNestedInput
  }

  export type ratingsUncheckedUpdateWithoutStoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    score?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_updated?: DateTimeFieldUpdateOperationsInput | Date | string
    user_id?: IntFieldUpdateOperationsInput | number
  }

  export type ratingsUncheckedUpdateManyWithoutStoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    score?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_updated?: DateTimeFieldUpdateOperationsInput | Date | string
    user_id?: IntFieldUpdateOperationsInput | number
  }

  export type history_readingUpdateWithoutStoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    last_read_at?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: usersUpdateOneRequiredWithoutHistory_readingNestedInput
    chapters?: chaptersUpdateOneRequiredWithoutHistory_readingNestedInput
  }

  export type history_readingUncheckedUpdateWithoutStoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    chapter_id?: StringFieldUpdateOperationsInput | string
    last_read_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type history_readingUncheckedUpdateManyWithoutStoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    chapter_id?: StringFieldUpdateOperationsInput | string
    last_read_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type commentsUpdateWithoutStoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: usersUpdateOneRequiredWithoutCommentsNestedInput
    parent?: commentsUpdateOneWithoutRepliesNestedInput
    replies?: commentsUpdateManyWithoutParentNestedInput
    notifications?: notificationsUpdateManyWithoutCommentsNestedInput
  }

  export type commentsUncheckedUpdateWithoutStoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    parent_id?: NullableStringFieldUpdateOperationsInput | string | null
    content?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    replies?: commentsUncheckedUpdateManyWithoutParentNestedInput
    notifications?: notificationsUncheckedUpdateManyWithoutCommentsNestedInput
  }

  export type commentsUncheckedUpdateManyWithoutStoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    parent_id?: NullableStringFieldUpdateOperationsInput | string | null
    content?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type notificationsUpdateWithoutStoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    is_read?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    related_id?: NullableStringFieldUpdateOperationsInput | string | null
    users?: usersUpdateOneRequiredWithoutNotificationsNestedInput
    source_user?: usersUpdateOneWithoutSource_notificationsNestedInput
    chapters?: chaptersUpdateOneWithoutNotificationsNestedInput
    comments?: commentsUpdateOneWithoutNotificationsNestedInput
  }

  export type notificationsUncheckedUpdateWithoutStoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    source_user_id?: NullableIntFieldUpdateOperationsInput | number | null
    type?: Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    is_read?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    related_id?: NullableStringFieldUpdateOperationsInput | string | null
    chapter_id?: NullableStringFieldUpdateOperationsInput | string | null
    comment_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type notificationsUncheckedUpdateManyWithoutStoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    source_user_id?: NullableIntFieldUpdateOperationsInput | number | null
    type?: Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    is_read?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    related_id?: NullableStringFieldUpdateOperationsInput | string | null
    chapter_id?: NullableStringFieldUpdateOperationsInput | string | null
    comment_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type refresh_tokensCreateManyUsersInput = {
    id: string
    token_hash: string
    expires_at: Date | string
    revoked_at?: Date | string | null
    created_at?: Date | string
  }

  export type history_readingCreateManyUsersInput = {
    id: string
    story_id: string
    chapter_id: string
    last_read_at: Date | string
  }

  export type bookmarksCreateManyUsersInput = {
    id: string
    created_at?: Date | string
    last_updated?: Date | string
    story_id: string
  }

  export type ratingsCreateManyUsersInput = {
    id: string
    score: number
    created_at?: Date | string
    last_updated?: Date | string
    story_id: string
  }

  export type commentsCreateManyUsersInput = {
    id: string
    story_id: string
    parent_id?: string | null
    content: string
    created_at?: Date | string
  }

  export type notificationsCreateManyUsersInput = {
    id: string
    source_user_id?: number | null
    type: $Enums.notifications_type
    title: string
    message: string
    is_read?: boolean
    created_at?: Date | string
    related_id?: string | null
    story_id?: string | null
    chapter_id?: string | null
    comment_id?: string | null
  }

  export type notificationsCreateManySource_userInput = {
    id: string
    user_id: number
    type: $Enums.notifications_type
    title: string
    message: string
    is_read?: boolean
    created_at?: Date | string
    related_id?: string | null
    story_id?: string | null
    chapter_id?: string | null
    comment_id?: string | null
  }

  export type refresh_tokensUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    token_hash?: StringFieldUpdateOperationsInput | string
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    revoked_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type refresh_tokensUncheckedUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    token_hash?: StringFieldUpdateOperationsInput | string
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    revoked_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type refresh_tokensUncheckedUpdateManyWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    token_hash?: StringFieldUpdateOperationsInput | string
    expires_at?: DateTimeFieldUpdateOperationsInput | Date | string
    revoked_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type history_readingUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    last_read_at?: DateTimeFieldUpdateOperationsInput | Date | string
    stories?: storiesUpdateOneRequiredWithoutHistory_readingNestedInput
    chapters?: chaptersUpdateOneRequiredWithoutHistory_readingNestedInput
  }

  export type history_readingUncheckedUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    story_id?: StringFieldUpdateOperationsInput | string
    chapter_id?: StringFieldUpdateOperationsInput | string
    last_read_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type history_readingUncheckedUpdateManyWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    story_id?: StringFieldUpdateOperationsInput | string
    chapter_id?: StringFieldUpdateOperationsInput | string
    last_read_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type bookmarksUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_updated?: DateTimeFieldUpdateOperationsInput | Date | string
    stories?: storiesUpdateOneRequiredWithoutBookmarksNestedInput
  }

  export type bookmarksUncheckedUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_updated?: DateTimeFieldUpdateOperationsInput | Date | string
    story_id?: StringFieldUpdateOperationsInput | string
  }

  export type bookmarksUncheckedUpdateManyWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_updated?: DateTimeFieldUpdateOperationsInput | Date | string
    story_id?: StringFieldUpdateOperationsInput | string
  }

  export type ratingsUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    score?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_updated?: DateTimeFieldUpdateOperationsInput | Date | string
    stories?: storiesUpdateOneRequiredWithoutRatingsNestedInput
  }

  export type ratingsUncheckedUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    score?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_updated?: DateTimeFieldUpdateOperationsInput | Date | string
    story_id?: StringFieldUpdateOperationsInput | string
  }

  export type ratingsUncheckedUpdateManyWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    score?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_updated?: DateTimeFieldUpdateOperationsInput | Date | string
    story_id?: StringFieldUpdateOperationsInput | string
  }

  export type commentsUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    stories?: storiesUpdateOneRequiredWithoutCommentsNestedInput
    parent?: commentsUpdateOneWithoutRepliesNestedInput
    replies?: commentsUpdateManyWithoutParentNestedInput
    notifications?: notificationsUpdateManyWithoutCommentsNestedInput
  }

  export type commentsUncheckedUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    story_id?: StringFieldUpdateOperationsInput | string
    parent_id?: NullableStringFieldUpdateOperationsInput | string | null
    content?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    replies?: commentsUncheckedUpdateManyWithoutParentNestedInput
    notifications?: notificationsUncheckedUpdateManyWithoutCommentsNestedInput
  }

  export type commentsUncheckedUpdateManyWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    story_id?: StringFieldUpdateOperationsInput | string
    parent_id?: NullableStringFieldUpdateOperationsInput | string | null
    content?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type notificationsUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    is_read?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    related_id?: NullableStringFieldUpdateOperationsInput | string | null
    source_user?: usersUpdateOneWithoutSource_notificationsNestedInput
    stories?: storiesUpdateOneWithoutNotificationsNestedInput
    chapters?: chaptersUpdateOneWithoutNotificationsNestedInput
    comments?: commentsUpdateOneWithoutNotificationsNestedInput
  }

  export type notificationsUncheckedUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    source_user_id?: NullableIntFieldUpdateOperationsInput | number | null
    type?: Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    is_read?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    related_id?: NullableStringFieldUpdateOperationsInput | string | null
    story_id?: NullableStringFieldUpdateOperationsInput | string | null
    chapter_id?: NullableStringFieldUpdateOperationsInput | string | null
    comment_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type notificationsUncheckedUpdateManyWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    source_user_id?: NullableIntFieldUpdateOperationsInput | number | null
    type?: Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    is_read?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    related_id?: NullableStringFieldUpdateOperationsInput | string | null
    story_id?: NullableStringFieldUpdateOperationsInput | string | null
    chapter_id?: NullableStringFieldUpdateOperationsInput | string | null
    comment_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type notificationsUpdateWithoutSource_userInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    is_read?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    related_id?: NullableStringFieldUpdateOperationsInput | string | null
    users?: usersUpdateOneRequiredWithoutNotificationsNestedInput
    stories?: storiesUpdateOneWithoutNotificationsNestedInput
    chapters?: chaptersUpdateOneWithoutNotificationsNestedInput
    comments?: commentsUpdateOneWithoutNotificationsNestedInput
  }

  export type notificationsUncheckedUpdateWithoutSource_userInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    type?: Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    is_read?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    related_id?: NullableStringFieldUpdateOperationsInput | string | null
    story_id?: NullableStringFieldUpdateOperationsInput | string | null
    chapter_id?: NullableStringFieldUpdateOperationsInput | string | null
    comment_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type notificationsUncheckedUpdateManyWithoutSource_userInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    type?: Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    is_read?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    related_id?: NullableStringFieldUpdateOperationsInput | string | null
    story_id?: NullableStringFieldUpdateOperationsInput | string | null
    chapter_id?: NullableStringFieldUpdateOperationsInput | string | null
    comment_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type commentsCreateManyParentInput = {
    id: string
    user_id: number
    story_id: string
    content: string
    created_at?: Date | string
  }

  export type notificationsCreateManyCommentsInput = {
    id: string
    user_id: number
    source_user_id?: number | null
    type: $Enums.notifications_type
    title: string
    message: string
    is_read?: boolean
    created_at?: Date | string
    related_id?: string | null
    story_id?: string | null
    chapter_id?: string | null
  }

  export type commentsUpdateWithoutParentInput = {
    id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: usersUpdateOneRequiredWithoutCommentsNestedInput
    stories?: storiesUpdateOneRequiredWithoutCommentsNestedInput
    replies?: commentsUpdateManyWithoutParentNestedInput
    notifications?: notificationsUpdateManyWithoutCommentsNestedInput
  }

  export type commentsUncheckedUpdateWithoutParentInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    story_id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    replies?: commentsUncheckedUpdateManyWithoutParentNestedInput
    notifications?: notificationsUncheckedUpdateManyWithoutCommentsNestedInput
  }

  export type commentsUncheckedUpdateManyWithoutParentInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    story_id?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type notificationsUpdateWithoutCommentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    is_read?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    related_id?: NullableStringFieldUpdateOperationsInput | string | null
    users?: usersUpdateOneRequiredWithoutNotificationsNestedInput
    source_user?: usersUpdateOneWithoutSource_notificationsNestedInput
    stories?: storiesUpdateOneWithoutNotificationsNestedInput
    chapters?: chaptersUpdateOneWithoutNotificationsNestedInput
  }

  export type notificationsUncheckedUpdateWithoutCommentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    source_user_id?: NullableIntFieldUpdateOperationsInput | number | null
    type?: Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    is_read?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    related_id?: NullableStringFieldUpdateOperationsInput | string | null
    story_id?: NullableStringFieldUpdateOperationsInput | string | null
    chapter_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type notificationsUncheckedUpdateManyWithoutCommentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    user_id?: IntFieldUpdateOperationsInput | number
    source_user_id?: NullableIntFieldUpdateOperationsInput | number | null
    type?: Enumnotifications_typeFieldUpdateOperationsInput | $Enums.notifications_type
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    is_read?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    related_id?: NullableStringFieldUpdateOperationsInput | string | null
    story_id?: NullableStringFieldUpdateOperationsInput | string | null
    chapter_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type usersCreateManyRolesInput = {
    idUser?: number
    userName: string
    email: string
    avatar?: string | null
    create_at: Date | string
    last_update: Date | string
    password: string
    status_id: string
  }

  export type usersUpdateWithoutRolesInput = {
    userName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    create_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_update?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
    statuses?: user_statusUpdateOneRequiredWithoutUsersNestedInput
    refresh_tokens?: refresh_tokensUpdateManyWithoutUsersNestedInput
    history_reading?: history_readingUpdateManyWithoutUsersNestedInput
    bookmarks?: bookmarksUpdateManyWithoutUsersNestedInput
    ratings?: ratingsUpdateManyWithoutUsersNestedInput
    comments?: commentsUpdateManyWithoutUsersNestedInput
    notifications?: notificationsUpdateManyWithoutUsersNestedInput
    source_notifications?: notificationsUpdateManyWithoutSource_userNestedInput
  }

  export type usersUncheckedUpdateWithoutRolesInput = {
    idUser?: IntFieldUpdateOperationsInput | number
    userName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    create_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_update?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
    status_id?: StringFieldUpdateOperationsInput | string
    refresh_tokens?: refresh_tokensUncheckedUpdateManyWithoutUsersNestedInput
    history_reading?: history_readingUncheckedUpdateManyWithoutUsersNestedInput
    bookmarks?: bookmarksUncheckedUpdateManyWithoutUsersNestedInput
    ratings?: ratingsUncheckedUpdateManyWithoutUsersNestedInput
    comments?: commentsUncheckedUpdateManyWithoutUsersNestedInput
    notifications?: notificationsUncheckedUpdateManyWithoutUsersNestedInput
    source_notifications?: notificationsUncheckedUpdateManyWithoutSource_userNestedInput
  }

  export type usersUncheckedUpdateManyWithoutRolesInput = {
    idUser?: IntFieldUpdateOperationsInput | number
    userName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    create_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_update?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
    status_id?: StringFieldUpdateOperationsInput | string
  }

  export type usersCreateManyStatusesInput = {
    idUser?: number
    userName: string
    email: string
    avatar?: string | null
    create_at: Date | string
    last_update: Date | string
    password: string
    role_id: string
  }

  export type usersUpdateWithoutStatusesInput = {
    userName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    create_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_update?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
    roles?: user_rolesUpdateOneRequiredWithoutUsersNestedInput
    refresh_tokens?: refresh_tokensUpdateManyWithoutUsersNestedInput
    history_reading?: history_readingUpdateManyWithoutUsersNestedInput
    bookmarks?: bookmarksUpdateManyWithoutUsersNestedInput
    ratings?: ratingsUpdateManyWithoutUsersNestedInput
    comments?: commentsUpdateManyWithoutUsersNestedInput
    notifications?: notificationsUpdateManyWithoutUsersNestedInput
    source_notifications?: notificationsUpdateManyWithoutSource_userNestedInput
  }

  export type usersUncheckedUpdateWithoutStatusesInput = {
    idUser?: IntFieldUpdateOperationsInput | number
    userName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    create_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_update?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
    role_id?: StringFieldUpdateOperationsInput | string
    refresh_tokens?: refresh_tokensUncheckedUpdateManyWithoutUsersNestedInput
    history_reading?: history_readingUncheckedUpdateManyWithoutUsersNestedInput
    bookmarks?: bookmarksUncheckedUpdateManyWithoutUsersNestedInput
    ratings?: ratingsUncheckedUpdateManyWithoutUsersNestedInput
    comments?: commentsUncheckedUpdateManyWithoutUsersNestedInput
    notifications?: notificationsUncheckedUpdateManyWithoutUsersNestedInput
    source_notifications?: notificationsUncheckedUpdateManyWithoutSource_userNestedInput
  }

  export type usersUncheckedUpdateManyWithoutStatusesInput = {
    idUser?: IntFieldUpdateOperationsInput | number
    userName?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    create_at?: DateTimeFieldUpdateOperationsInput | Date | string
    last_update?: DateTimeFieldUpdateOperationsInput | Date | string
    password?: StringFieldUpdateOperationsInput | string
    role_id?: StringFieldUpdateOperationsInput | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}