
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model OtpVerification
 * 
 */
export type OtpVerification = $Result.DefaultSelection<Prisma.$OtpVerificationPayload>
/**
 * Model Donation
 * 
 */
export type Donation = $Result.DefaultSelection<Prisma.$DonationPayload>
/**
 * Model Slide
 * 
 */
export type Slide = $Result.DefaultSelection<Prisma.$SlidePayload>
/**
 * Model MonthlyMission
 * 
 */
export type MonthlyMission = $Result.DefaultSelection<Prisma.$MonthlyMissionPayload>
/**
 * Model Fundraiser
 * 
 */
export type Fundraiser = $Result.DefaultSelection<Prisma.$FundraiserPayload>
/**
 * Model Cause
 * 
 */
export type Cause = $Result.DefaultSelection<Prisma.$CausePayload>
/**
 * Model BeneficiaryAnalytics
 * 
 */
export type BeneficiaryAnalytics = $Result.DefaultSelection<Prisma.$BeneficiaryAnalyticsPayload>
/**
 * Model FinancialDashboard
 * 
 */
export type FinancialDashboard = $Result.DefaultSelection<Prisma.$FinancialDashboardPayload>
/**
 * Model TrafficAnalytics
 * 
 */
export type TrafficAnalytics = $Result.DefaultSelection<Prisma.$TrafficAnalyticsPayload>
/**
 * Model VolunteerDashboard
 * 
 */
export type VolunteerDashboard = $Result.DefaultSelection<Prisma.$VolunteerDashboardPayload>
/**
 * Model Volunteer
 * 
 */
export type Volunteer = $Result.DefaultSelection<Prisma.$VolunteerPayload>
/**
 * Model BlogPost
 * 
 */
export type BlogPost = $Result.DefaultSelection<Prisma.$BlogPostPayload>
/**
 * Model FAQ
 * 
 */
export type FAQ = $Result.DefaultSelection<Prisma.$FAQPayload>
/**
 * Model Partner
 * 
 */
export type Partner = $Result.DefaultSelection<Prisma.$PartnerPayload>
/**
 * Model FundingRequest
 * 
 */
export type FundingRequest = $Result.DefaultSelection<Prisma.$FundingRequestPayload>

/**
 * ##  Prisma Client ʲˢ
 * 
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 * 
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   * 
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): void;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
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
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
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
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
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
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb, ExtArgs>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs>;

  /**
   * `prisma.otpVerification`: Exposes CRUD operations for the **OtpVerification** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more OtpVerifications
    * const otpVerifications = await prisma.otpVerification.findMany()
    * ```
    */
  get otpVerification(): Prisma.OtpVerificationDelegate<ExtArgs>;

  /**
   * `prisma.donation`: Exposes CRUD operations for the **Donation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Donations
    * const donations = await prisma.donation.findMany()
    * ```
    */
  get donation(): Prisma.DonationDelegate<ExtArgs>;

  /**
   * `prisma.slide`: Exposes CRUD operations for the **Slide** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Slides
    * const slides = await prisma.slide.findMany()
    * ```
    */
  get slide(): Prisma.SlideDelegate<ExtArgs>;

  /**
   * `prisma.monthlyMission`: Exposes CRUD operations for the **MonthlyMission** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MonthlyMissions
    * const monthlyMissions = await prisma.monthlyMission.findMany()
    * ```
    */
  get monthlyMission(): Prisma.MonthlyMissionDelegate<ExtArgs>;

  /**
   * `prisma.fundraiser`: Exposes CRUD operations for the **Fundraiser** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Fundraisers
    * const fundraisers = await prisma.fundraiser.findMany()
    * ```
    */
  get fundraiser(): Prisma.FundraiserDelegate<ExtArgs>;

  /**
   * `prisma.cause`: Exposes CRUD operations for the **Cause** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Causes
    * const causes = await prisma.cause.findMany()
    * ```
    */
  get cause(): Prisma.CauseDelegate<ExtArgs>;

  /**
   * `prisma.beneficiaryAnalytics`: Exposes CRUD operations for the **BeneficiaryAnalytics** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more BeneficiaryAnalytics
    * const beneficiaryAnalytics = await prisma.beneficiaryAnalytics.findMany()
    * ```
    */
  get beneficiaryAnalytics(): Prisma.BeneficiaryAnalyticsDelegate<ExtArgs>;

  /**
   * `prisma.financialDashboard`: Exposes CRUD operations for the **FinancialDashboard** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FinancialDashboards
    * const financialDashboards = await prisma.financialDashboard.findMany()
    * ```
    */
  get financialDashboard(): Prisma.FinancialDashboardDelegate<ExtArgs>;

  /**
   * `prisma.trafficAnalytics`: Exposes CRUD operations for the **TrafficAnalytics** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TrafficAnalytics
    * const trafficAnalytics = await prisma.trafficAnalytics.findMany()
    * ```
    */
  get trafficAnalytics(): Prisma.TrafficAnalyticsDelegate<ExtArgs>;

  /**
   * `prisma.volunteerDashboard`: Exposes CRUD operations for the **VolunteerDashboard** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more VolunteerDashboards
    * const volunteerDashboards = await prisma.volunteerDashboard.findMany()
    * ```
    */
  get volunteerDashboard(): Prisma.VolunteerDashboardDelegate<ExtArgs>;

  /**
   * `prisma.volunteer`: Exposes CRUD operations for the **Volunteer** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Volunteers
    * const volunteers = await prisma.volunteer.findMany()
    * ```
    */
  get volunteer(): Prisma.VolunteerDelegate<ExtArgs>;

  /**
   * `prisma.blogPost`: Exposes CRUD operations for the **BlogPost** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more BlogPosts
    * const blogPosts = await prisma.blogPost.findMany()
    * ```
    */
  get blogPost(): Prisma.BlogPostDelegate<ExtArgs>;

  /**
   * `prisma.fAQ`: Exposes CRUD operations for the **FAQ** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FAQS
    * const fAQS = await prisma.fAQ.findMany()
    * ```
    */
  get fAQ(): Prisma.FAQDelegate<ExtArgs>;

  /**
   * `prisma.partner`: Exposes CRUD operations for the **Partner** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Partners
    * const partners = await prisma.partner.findMany()
    * ```
    */
  get partner(): Prisma.PartnerDelegate<ExtArgs>;

  /**
   * `prisma.fundingRequest`: Exposes CRUD operations for the **FundingRequest** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FundingRequests
    * const fundingRequests = await prisma.fundingRequest.findMany()
    * ```
    */
  get fundingRequest(): Prisma.FundingRequestDelegate<ExtArgs>;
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
  export import NotFoundError = runtime.NotFoundError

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
   * Metrics 
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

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
   * Prisma Client JS version: 5.22.0
   * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion 

  /**
   * Utility Types
   */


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
      (Without<T, U> & U) | (Without<U, T> & T)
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
      | {[P in keyof O as P extends K ? K : never]-?: O[P]} & O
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
    User: 'User',
    OtpVerification: 'OtpVerification',
    Donation: 'Donation',
    Slide: 'Slide',
    MonthlyMission: 'MonthlyMission',
    Fundraiser: 'Fundraiser',
    Cause: 'Cause',
    BeneficiaryAnalytics: 'BeneficiaryAnalytics',
    FinancialDashboard: 'FinancialDashboard',
    TrafficAnalytics: 'TrafficAnalytics',
    VolunteerDashboard: 'VolunteerDashboard',
    Volunteer: 'Volunteer',
    BlogPost: 'BlogPost',
    FAQ: 'FAQ',
    Partner: 'Partner',
    FundingRequest: 'FundingRequest'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb extends $Utils.Fn<{extArgs: $Extensions.InternalArgs, clientOptions: PrismaClientOptions }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], this['params']['clientOptions']>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> = {
    meta: {
      modelProps: "user" | "otpVerification" | "donation" | "slide" | "monthlyMission" | "fundraiser" | "cause" | "beneficiaryAnalytics" | "financialDashboard" | "trafficAnalytics" | "volunteerDashboard" | "volunteer" | "blogPost" | "fAQ" | "partner" | "fundingRequest"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      OtpVerification: {
        payload: Prisma.$OtpVerificationPayload<ExtArgs>
        fields: Prisma.OtpVerificationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OtpVerificationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OtpVerificationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OtpVerificationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OtpVerificationPayload>
          }
          findFirst: {
            args: Prisma.OtpVerificationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OtpVerificationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OtpVerificationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OtpVerificationPayload>
          }
          findMany: {
            args: Prisma.OtpVerificationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OtpVerificationPayload>[]
          }
          create: {
            args: Prisma.OtpVerificationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OtpVerificationPayload>
          }
          createMany: {
            args: Prisma.OtpVerificationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OtpVerificationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OtpVerificationPayload>[]
          }
          delete: {
            args: Prisma.OtpVerificationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OtpVerificationPayload>
          }
          update: {
            args: Prisma.OtpVerificationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OtpVerificationPayload>
          }
          deleteMany: {
            args: Prisma.OtpVerificationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OtpVerificationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.OtpVerificationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OtpVerificationPayload>
          }
          aggregate: {
            args: Prisma.OtpVerificationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOtpVerification>
          }
          groupBy: {
            args: Prisma.OtpVerificationGroupByArgs<ExtArgs>
            result: $Utils.Optional<OtpVerificationGroupByOutputType>[]
          }
          count: {
            args: Prisma.OtpVerificationCountArgs<ExtArgs>
            result: $Utils.Optional<OtpVerificationCountAggregateOutputType> | number
          }
        }
      }
      Donation: {
        payload: Prisma.$DonationPayload<ExtArgs>
        fields: Prisma.DonationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DonationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DonationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DonationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DonationPayload>
          }
          findFirst: {
            args: Prisma.DonationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DonationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DonationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DonationPayload>
          }
          findMany: {
            args: Prisma.DonationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DonationPayload>[]
          }
          create: {
            args: Prisma.DonationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DonationPayload>
          }
          createMany: {
            args: Prisma.DonationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DonationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DonationPayload>[]
          }
          delete: {
            args: Prisma.DonationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DonationPayload>
          }
          update: {
            args: Prisma.DonationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DonationPayload>
          }
          deleteMany: {
            args: Prisma.DonationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DonationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.DonationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DonationPayload>
          }
          aggregate: {
            args: Prisma.DonationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDonation>
          }
          groupBy: {
            args: Prisma.DonationGroupByArgs<ExtArgs>
            result: $Utils.Optional<DonationGroupByOutputType>[]
          }
          count: {
            args: Prisma.DonationCountArgs<ExtArgs>
            result: $Utils.Optional<DonationCountAggregateOutputType> | number
          }
        }
      }
      Slide: {
        payload: Prisma.$SlidePayload<ExtArgs>
        fields: Prisma.SlideFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SlideFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlidePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SlideFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlidePayload>
          }
          findFirst: {
            args: Prisma.SlideFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlidePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SlideFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlidePayload>
          }
          findMany: {
            args: Prisma.SlideFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlidePayload>[]
          }
          create: {
            args: Prisma.SlideCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlidePayload>
          }
          createMany: {
            args: Prisma.SlideCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SlideCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlidePayload>[]
          }
          delete: {
            args: Prisma.SlideDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlidePayload>
          }
          update: {
            args: Prisma.SlideUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlidePayload>
          }
          deleteMany: {
            args: Prisma.SlideDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SlideUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.SlideUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SlidePayload>
          }
          aggregate: {
            args: Prisma.SlideAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSlide>
          }
          groupBy: {
            args: Prisma.SlideGroupByArgs<ExtArgs>
            result: $Utils.Optional<SlideGroupByOutputType>[]
          }
          count: {
            args: Prisma.SlideCountArgs<ExtArgs>
            result: $Utils.Optional<SlideCountAggregateOutputType> | number
          }
        }
      }
      MonthlyMission: {
        payload: Prisma.$MonthlyMissionPayload<ExtArgs>
        fields: Prisma.MonthlyMissionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MonthlyMissionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonthlyMissionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MonthlyMissionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonthlyMissionPayload>
          }
          findFirst: {
            args: Prisma.MonthlyMissionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonthlyMissionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MonthlyMissionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonthlyMissionPayload>
          }
          findMany: {
            args: Prisma.MonthlyMissionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonthlyMissionPayload>[]
          }
          create: {
            args: Prisma.MonthlyMissionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonthlyMissionPayload>
          }
          createMany: {
            args: Prisma.MonthlyMissionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MonthlyMissionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonthlyMissionPayload>[]
          }
          delete: {
            args: Prisma.MonthlyMissionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonthlyMissionPayload>
          }
          update: {
            args: Prisma.MonthlyMissionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonthlyMissionPayload>
          }
          deleteMany: {
            args: Prisma.MonthlyMissionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MonthlyMissionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.MonthlyMissionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MonthlyMissionPayload>
          }
          aggregate: {
            args: Prisma.MonthlyMissionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMonthlyMission>
          }
          groupBy: {
            args: Prisma.MonthlyMissionGroupByArgs<ExtArgs>
            result: $Utils.Optional<MonthlyMissionGroupByOutputType>[]
          }
          count: {
            args: Prisma.MonthlyMissionCountArgs<ExtArgs>
            result: $Utils.Optional<MonthlyMissionCountAggregateOutputType> | number
          }
        }
      }
      Fundraiser: {
        payload: Prisma.$FundraiserPayload<ExtArgs>
        fields: Prisma.FundraiserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FundraiserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FundraiserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FundraiserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FundraiserPayload>
          }
          findFirst: {
            args: Prisma.FundraiserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FundraiserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FundraiserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FundraiserPayload>
          }
          findMany: {
            args: Prisma.FundraiserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FundraiserPayload>[]
          }
          create: {
            args: Prisma.FundraiserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FundraiserPayload>
          }
          createMany: {
            args: Prisma.FundraiserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FundraiserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FundraiserPayload>[]
          }
          delete: {
            args: Prisma.FundraiserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FundraiserPayload>
          }
          update: {
            args: Prisma.FundraiserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FundraiserPayload>
          }
          deleteMany: {
            args: Prisma.FundraiserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FundraiserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.FundraiserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FundraiserPayload>
          }
          aggregate: {
            args: Prisma.FundraiserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFundraiser>
          }
          groupBy: {
            args: Prisma.FundraiserGroupByArgs<ExtArgs>
            result: $Utils.Optional<FundraiserGroupByOutputType>[]
          }
          count: {
            args: Prisma.FundraiserCountArgs<ExtArgs>
            result: $Utils.Optional<FundraiserCountAggregateOutputType> | number
          }
        }
      }
      Cause: {
        payload: Prisma.$CausePayload<ExtArgs>
        fields: Prisma.CauseFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CauseFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CausePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CauseFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CausePayload>
          }
          findFirst: {
            args: Prisma.CauseFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CausePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CauseFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CausePayload>
          }
          findMany: {
            args: Prisma.CauseFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CausePayload>[]
          }
          create: {
            args: Prisma.CauseCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CausePayload>
          }
          createMany: {
            args: Prisma.CauseCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CauseCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CausePayload>[]
          }
          delete: {
            args: Prisma.CauseDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CausePayload>
          }
          update: {
            args: Prisma.CauseUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CausePayload>
          }
          deleteMany: {
            args: Prisma.CauseDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CauseUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.CauseUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CausePayload>
          }
          aggregate: {
            args: Prisma.CauseAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCause>
          }
          groupBy: {
            args: Prisma.CauseGroupByArgs<ExtArgs>
            result: $Utils.Optional<CauseGroupByOutputType>[]
          }
          count: {
            args: Prisma.CauseCountArgs<ExtArgs>
            result: $Utils.Optional<CauseCountAggregateOutputType> | number
          }
        }
      }
      BeneficiaryAnalytics: {
        payload: Prisma.$BeneficiaryAnalyticsPayload<ExtArgs>
        fields: Prisma.BeneficiaryAnalyticsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BeneficiaryAnalyticsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BeneficiaryAnalyticsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BeneficiaryAnalyticsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BeneficiaryAnalyticsPayload>
          }
          findFirst: {
            args: Prisma.BeneficiaryAnalyticsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BeneficiaryAnalyticsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BeneficiaryAnalyticsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BeneficiaryAnalyticsPayload>
          }
          findMany: {
            args: Prisma.BeneficiaryAnalyticsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BeneficiaryAnalyticsPayload>[]
          }
          create: {
            args: Prisma.BeneficiaryAnalyticsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BeneficiaryAnalyticsPayload>
          }
          createMany: {
            args: Prisma.BeneficiaryAnalyticsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BeneficiaryAnalyticsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BeneficiaryAnalyticsPayload>[]
          }
          delete: {
            args: Prisma.BeneficiaryAnalyticsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BeneficiaryAnalyticsPayload>
          }
          update: {
            args: Prisma.BeneficiaryAnalyticsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BeneficiaryAnalyticsPayload>
          }
          deleteMany: {
            args: Prisma.BeneficiaryAnalyticsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BeneficiaryAnalyticsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.BeneficiaryAnalyticsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BeneficiaryAnalyticsPayload>
          }
          aggregate: {
            args: Prisma.BeneficiaryAnalyticsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBeneficiaryAnalytics>
          }
          groupBy: {
            args: Prisma.BeneficiaryAnalyticsGroupByArgs<ExtArgs>
            result: $Utils.Optional<BeneficiaryAnalyticsGroupByOutputType>[]
          }
          count: {
            args: Prisma.BeneficiaryAnalyticsCountArgs<ExtArgs>
            result: $Utils.Optional<BeneficiaryAnalyticsCountAggregateOutputType> | number
          }
        }
      }
      FinancialDashboard: {
        payload: Prisma.$FinancialDashboardPayload<ExtArgs>
        fields: Prisma.FinancialDashboardFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FinancialDashboardFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinancialDashboardPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FinancialDashboardFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinancialDashboardPayload>
          }
          findFirst: {
            args: Prisma.FinancialDashboardFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinancialDashboardPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FinancialDashboardFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinancialDashboardPayload>
          }
          findMany: {
            args: Prisma.FinancialDashboardFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinancialDashboardPayload>[]
          }
          create: {
            args: Prisma.FinancialDashboardCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinancialDashboardPayload>
          }
          createMany: {
            args: Prisma.FinancialDashboardCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FinancialDashboardCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinancialDashboardPayload>[]
          }
          delete: {
            args: Prisma.FinancialDashboardDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinancialDashboardPayload>
          }
          update: {
            args: Prisma.FinancialDashboardUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinancialDashboardPayload>
          }
          deleteMany: {
            args: Prisma.FinancialDashboardDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FinancialDashboardUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.FinancialDashboardUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinancialDashboardPayload>
          }
          aggregate: {
            args: Prisma.FinancialDashboardAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFinancialDashboard>
          }
          groupBy: {
            args: Prisma.FinancialDashboardGroupByArgs<ExtArgs>
            result: $Utils.Optional<FinancialDashboardGroupByOutputType>[]
          }
          count: {
            args: Prisma.FinancialDashboardCountArgs<ExtArgs>
            result: $Utils.Optional<FinancialDashboardCountAggregateOutputType> | number
          }
        }
      }
      TrafficAnalytics: {
        payload: Prisma.$TrafficAnalyticsPayload<ExtArgs>
        fields: Prisma.TrafficAnalyticsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TrafficAnalyticsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TrafficAnalyticsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TrafficAnalyticsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TrafficAnalyticsPayload>
          }
          findFirst: {
            args: Prisma.TrafficAnalyticsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TrafficAnalyticsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TrafficAnalyticsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TrafficAnalyticsPayload>
          }
          findMany: {
            args: Prisma.TrafficAnalyticsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TrafficAnalyticsPayload>[]
          }
          create: {
            args: Prisma.TrafficAnalyticsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TrafficAnalyticsPayload>
          }
          createMany: {
            args: Prisma.TrafficAnalyticsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TrafficAnalyticsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TrafficAnalyticsPayload>[]
          }
          delete: {
            args: Prisma.TrafficAnalyticsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TrafficAnalyticsPayload>
          }
          update: {
            args: Prisma.TrafficAnalyticsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TrafficAnalyticsPayload>
          }
          deleteMany: {
            args: Prisma.TrafficAnalyticsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TrafficAnalyticsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.TrafficAnalyticsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TrafficAnalyticsPayload>
          }
          aggregate: {
            args: Prisma.TrafficAnalyticsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTrafficAnalytics>
          }
          groupBy: {
            args: Prisma.TrafficAnalyticsGroupByArgs<ExtArgs>
            result: $Utils.Optional<TrafficAnalyticsGroupByOutputType>[]
          }
          count: {
            args: Prisma.TrafficAnalyticsCountArgs<ExtArgs>
            result: $Utils.Optional<TrafficAnalyticsCountAggregateOutputType> | number
          }
        }
      }
      VolunteerDashboard: {
        payload: Prisma.$VolunteerDashboardPayload<ExtArgs>
        fields: Prisma.VolunteerDashboardFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VolunteerDashboardFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerDashboardPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VolunteerDashboardFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerDashboardPayload>
          }
          findFirst: {
            args: Prisma.VolunteerDashboardFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerDashboardPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VolunteerDashboardFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerDashboardPayload>
          }
          findMany: {
            args: Prisma.VolunteerDashboardFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerDashboardPayload>[]
          }
          create: {
            args: Prisma.VolunteerDashboardCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerDashboardPayload>
          }
          createMany: {
            args: Prisma.VolunteerDashboardCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VolunteerDashboardCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerDashboardPayload>[]
          }
          delete: {
            args: Prisma.VolunteerDashboardDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerDashboardPayload>
          }
          update: {
            args: Prisma.VolunteerDashboardUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerDashboardPayload>
          }
          deleteMany: {
            args: Prisma.VolunteerDashboardDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VolunteerDashboardUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.VolunteerDashboardUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerDashboardPayload>
          }
          aggregate: {
            args: Prisma.VolunteerDashboardAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVolunteerDashboard>
          }
          groupBy: {
            args: Prisma.VolunteerDashboardGroupByArgs<ExtArgs>
            result: $Utils.Optional<VolunteerDashboardGroupByOutputType>[]
          }
          count: {
            args: Prisma.VolunteerDashboardCountArgs<ExtArgs>
            result: $Utils.Optional<VolunteerDashboardCountAggregateOutputType> | number
          }
        }
      }
      Volunteer: {
        payload: Prisma.$VolunteerPayload<ExtArgs>
        fields: Prisma.VolunteerFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VolunteerFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VolunteerFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerPayload>
          }
          findFirst: {
            args: Prisma.VolunteerFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VolunteerFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerPayload>
          }
          findMany: {
            args: Prisma.VolunteerFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerPayload>[]
          }
          create: {
            args: Prisma.VolunteerCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerPayload>
          }
          createMany: {
            args: Prisma.VolunteerCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VolunteerCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerPayload>[]
          }
          delete: {
            args: Prisma.VolunteerDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerPayload>
          }
          update: {
            args: Prisma.VolunteerUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerPayload>
          }
          deleteMany: {
            args: Prisma.VolunteerDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VolunteerUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.VolunteerUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VolunteerPayload>
          }
          aggregate: {
            args: Prisma.VolunteerAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVolunteer>
          }
          groupBy: {
            args: Prisma.VolunteerGroupByArgs<ExtArgs>
            result: $Utils.Optional<VolunteerGroupByOutputType>[]
          }
          count: {
            args: Prisma.VolunteerCountArgs<ExtArgs>
            result: $Utils.Optional<VolunteerCountAggregateOutputType> | number
          }
        }
      }
      BlogPost: {
        payload: Prisma.$BlogPostPayload<ExtArgs>
        fields: Prisma.BlogPostFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BlogPostFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlogPostPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BlogPostFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlogPostPayload>
          }
          findFirst: {
            args: Prisma.BlogPostFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlogPostPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BlogPostFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlogPostPayload>
          }
          findMany: {
            args: Prisma.BlogPostFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlogPostPayload>[]
          }
          create: {
            args: Prisma.BlogPostCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlogPostPayload>
          }
          createMany: {
            args: Prisma.BlogPostCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BlogPostCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlogPostPayload>[]
          }
          delete: {
            args: Prisma.BlogPostDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlogPostPayload>
          }
          update: {
            args: Prisma.BlogPostUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlogPostPayload>
          }
          deleteMany: {
            args: Prisma.BlogPostDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BlogPostUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.BlogPostUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlogPostPayload>
          }
          aggregate: {
            args: Prisma.BlogPostAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBlogPost>
          }
          groupBy: {
            args: Prisma.BlogPostGroupByArgs<ExtArgs>
            result: $Utils.Optional<BlogPostGroupByOutputType>[]
          }
          count: {
            args: Prisma.BlogPostCountArgs<ExtArgs>
            result: $Utils.Optional<BlogPostCountAggregateOutputType> | number
          }
        }
      }
      FAQ: {
        payload: Prisma.$FAQPayload<ExtArgs>
        fields: Prisma.FAQFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FAQFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FAQPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FAQFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FAQPayload>
          }
          findFirst: {
            args: Prisma.FAQFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FAQPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FAQFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FAQPayload>
          }
          findMany: {
            args: Prisma.FAQFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FAQPayload>[]
          }
          create: {
            args: Prisma.FAQCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FAQPayload>
          }
          createMany: {
            args: Prisma.FAQCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FAQCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FAQPayload>[]
          }
          delete: {
            args: Prisma.FAQDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FAQPayload>
          }
          update: {
            args: Prisma.FAQUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FAQPayload>
          }
          deleteMany: {
            args: Prisma.FAQDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FAQUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.FAQUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FAQPayload>
          }
          aggregate: {
            args: Prisma.FAQAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFAQ>
          }
          groupBy: {
            args: Prisma.FAQGroupByArgs<ExtArgs>
            result: $Utils.Optional<FAQGroupByOutputType>[]
          }
          count: {
            args: Prisma.FAQCountArgs<ExtArgs>
            result: $Utils.Optional<FAQCountAggregateOutputType> | number
          }
        }
      }
      Partner: {
        payload: Prisma.$PartnerPayload<ExtArgs>
        fields: Prisma.PartnerFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PartnerFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PartnerFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerPayload>
          }
          findFirst: {
            args: Prisma.PartnerFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PartnerFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerPayload>
          }
          findMany: {
            args: Prisma.PartnerFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerPayload>[]
          }
          create: {
            args: Prisma.PartnerCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerPayload>
          }
          createMany: {
            args: Prisma.PartnerCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PartnerCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerPayload>[]
          }
          delete: {
            args: Prisma.PartnerDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerPayload>
          }
          update: {
            args: Prisma.PartnerUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerPayload>
          }
          deleteMany: {
            args: Prisma.PartnerDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PartnerUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PartnerUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PartnerPayload>
          }
          aggregate: {
            args: Prisma.PartnerAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePartner>
          }
          groupBy: {
            args: Prisma.PartnerGroupByArgs<ExtArgs>
            result: $Utils.Optional<PartnerGroupByOutputType>[]
          }
          count: {
            args: Prisma.PartnerCountArgs<ExtArgs>
            result: $Utils.Optional<PartnerCountAggregateOutputType> | number
          }
        }
      }
      FundingRequest: {
        payload: Prisma.$FundingRequestPayload<ExtArgs>
        fields: Prisma.FundingRequestFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FundingRequestFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FundingRequestPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FundingRequestFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FundingRequestPayload>
          }
          findFirst: {
            args: Prisma.FundingRequestFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FundingRequestPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FundingRequestFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FundingRequestPayload>
          }
          findMany: {
            args: Prisma.FundingRequestFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FundingRequestPayload>[]
          }
          create: {
            args: Prisma.FundingRequestCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FundingRequestPayload>
          }
          createMany: {
            args: Prisma.FundingRequestCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FundingRequestCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FundingRequestPayload>[]
          }
          delete: {
            args: Prisma.FundingRequestDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FundingRequestPayload>
          }
          update: {
            args: Prisma.FundingRequestUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FundingRequestPayload>
          }
          deleteMany: {
            args: Prisma.FundingRequestDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FundingRequestUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.FundingRequestUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FundingRequestPayload>
          }
          aggregate: {
            args: Prisma.FundingRequestAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFundingRequest>
          }
          groupBy: {
            args: Prisma.FundingRequestGroupByArgs<ExtArgs>
            result: $Utils.Optional<FundingRequestGroupByOutputType>[]
          }
          count: {
            args: Prisma.FundingRequestCountArgs<ExtArgs>
            result: $Utils.Optional<FundingRequestCountAggregateOutputType> | number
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
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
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
  }


  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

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

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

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
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserAvgAggregateOutputType = {
    id: number | null
  }

  export type UserSumAggregateOutputType = {
    id: number | null
  }

  export type UserMinAggregateOutputType = {
    id: number | null
    name: string | null
    email: string | null
    password: string | null
    phone: string | null
    registeredAt: Date | null
    isEmailVerified: boolean | null
  }

  export type UserMaxAggregateOutputType = {
    id: number | null
    name: string | null
    email: string | null
    password: string | null
    phone: string | null
    registeredAt: Date | null
    isEmailVerified: boolean | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    name: number
    email: number
    password: number
    phone: number
    registeredAt: number
    isEmailVerified: number
    _all: number
  }


  export type UserAvgAggregateInputType = {
    id?: true
  }

  export type UserSumAggregateInputType = {
    id?: true
  }

  export type UserMinAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    phone?: true
    registeredAt?: true
    isEmailVerified?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    phone?: true
    registeredAt?: true
    isEmailVerified?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    phone?: true
    registeredAt?: true
    isEmailVerified?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _avg?: UserAvgAggregateInputType
    _sum?: UserSumAggregateInputType
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: number
    name: string
    email: string
    password: string
    phone: string
    registeredAt: Date
    isEmailVerified: boolean
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    phone?: boolean
    registeredAt?: boolean
    isEmailVerified?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    phone?: boolean
    registeredAt?: boolean
    isEmailVerified?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    phone?: boolean
    registeredAt?: boolean
    isEmailVerified?: boolean
  }


  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      email: string
      password: string
      phone: string
      registeredAt: Date
      isEmailVerified: boolean
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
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
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the User model
   */ 
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'Int'>
    readonly name: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
    readonly phone: FieldRef<"User", 'String'>
    readonly registeredAt: FieldRef<"User", 'DateTime'>
    readonly isEmailVerified: FieldRef<"User", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
  }


  /**
   * Model OtpVerification
   */

  export type AggregateOtpVerification = {
    _count: OtpVerificationCountAggregateOutputType | null
    _avg: OtpVerificationAvgAggregateOutputType | null
    _sum: OtpVerificationSumAggregateOutputType | null
    _min: OtpVerificationMinAggregateOutputType | null
    _max: OtpVerificationMaxAggregateOutputType | null
  }

  export type OtpVerificationAvgAggregateOutputType = {
    id: number | null
  }

  export type OtpVerificationSumAggregateOutputType = {
    id: number | null
  }

  export type OtpVerificationMinAggregateOutputType = {
    id: number | null
    email: string | null
    otp: string | null
    purpose: string | null
    expiresAt: Date | null
    createdAt: Date | null
  }

  export type OtpVerificationMaxAggregateOutputType = {
    id: number | null
    email: string | null
    otp: string | null
    purpose: string | null
    expiresAt: Date | null
    createdAt: Date | null
  }

  export type OtpVerificationCountAggregateOutputType = {
    id: number
    email: number
    otp: number
    purpose: number
    expiresAt: number
    createdAt: number
    _all: number
  }


  export type OtpVerificationAvgAggregateInputType = {
    id?: true
  }

  export type OtpVerificationSumAggregateInputType = {
    id?: true
  }

  export type OtpVerificationMinAggregateInputType = {
    id?: true
    email?: true
    otp?: true
    purpose?: true
    expiresAt?: true
    createdAt?: true
  }

  export type OtpVerificationMaxAggregateInputType = {
    id?: true
    email?: true
    otp?: true
    purpose?: true
    expiresAt?: true
    createdAt?: true
  }

  export type OtpVerificationCountAggregateInputType = {
    id?: true
    email?: true
    otp?: true
    purpose?: true
    expiresAt?: true
    createdAt?: true
    _all?: true
  }

  export type OtpVerificationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OtpVerification to aggregate.
     */
    where?: OtpVerificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OtpVerifications to fetch.
     */
    orderBy?: OtpVerificationOrderByWithRelationInput | OtpVerificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OtpVerificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OtpVerifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OtpVerifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned OtpVerifications
    **/
    _count?: true | OtpVerificationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OtpVerificationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OtpVerificationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OtpVerificationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OtpVerificationMaxAggregateInputType
  }

  export type GetOtpVerificationAggregateType<T extends OtpVerificationAggregateArgs> = {
        [P in keyof T & keyof AggregateOtpVerification]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOtpVerification[P]>
      : GetScalarType<T[P], AggregateOtpVerification[P]>
  }




  export type OtpVerificationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OtpVerificationWhereInput
    orderBy?: OtpVerificationOrderByWithAggregationInput | OtpVerificationOrderByWithAggregationInput[]
    by: OtpVerificationScalarFieldEnum[] | OtpVerificationScalarFieldEnum
    having?: OtpVerificationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OtpVerificationCountAggregateInputType | true
    _avg?: OtpVerificationAvgAggregateInputType
    _sum?: OtpVerificationSumAggregateInputType
    _min?: OtpVerificationMinAggregateInputType
    _max?: OtpVerificationMaxAggregateInputType
  }

  export type OtpVerificationGroupByOutputType = {
    id: number
    email: string
    otp: string
    purpose: string
    expiresAt: Date
    createdAt: Date
    _count: OtpVerificationCountAggregateOutputType | null
    _avg: OtpVerificationAvgAggregateOutputType | null
    _sum: OtpVerificationSumAggregateOutputType | null
    _min: OtpVerificationMinAggregateOutputType | null
    _max: OtpVerificationMaxAggregateOutputType | null
  }

  type GetOtpVerificationGroupByPayload<T extends OtpVerificationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OtpVerificationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OtpVerificationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OtpVerificationGroupByOutputType[P]>
            : GetScalarType<T[P], OtpVerificationGroupByOutputType[P]>
        }
      >
    >


  export type OtpVerificationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    otp?: boolean
    purpose?: boolean
    expiresAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["otpVerification"]>

  export type OtpVerificationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    otp?: boolean
    purpose?: boolean
    expiresAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["otpVerification"]>

  export type OtpVerificationSelectScalar = {
    id?: boolean
    email?: boolean
    otp?: boolean
    purpose?: boolean
    expiresAt?: boolean
    createdAt?: boolean
  }


  export type $OtpVerificationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "OtpVerification"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      email: string
      otp: string
      purpose: string
      expiresAt: Date
      createdAt: Date
    }, ExtArgs["result"]["otpVerification"]>
    composites: {}
  }

  type OtpVerificationGetPayload<S extends boolean | null | undefined | OtpVerificationDefaultArgs> = $Result.GetResult<Prisma.$OtpVerificationPayload, S>

  type OtpVerificationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<OtpVerificationFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: OtpVerificationCountAggregateInputType | true
    }

  export interface OtpVerificationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['OtpVerification'], meta: { name: 'OtpVerification' } }
    /**
     * Find zero or one OtpVerification that matches the filter.
     * @param {OtpVerificationFindUniqueArgs} args - Arguments to find a OtpVerification
     * @example
     * // Get one OtpVerification
     * const otpVerification = await prisma.otpVerification.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OtpVerificationFindUniqueArgs>(args: SelectSubset<T, OtpVerificationFindUniqueArgs<ExtArgs>>): Prisma__OtpVerificationClient<$Result.GetResult<Prisma.$OtpVerificationPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one OtpVerification that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {OtpVerificationFindUniqueOrThrowArgs} args - Arguments to find a OtpVerification
     * @example
     * // Get one OtpVerification
     * const otpVerification = await prisma.otpVerification.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OtpVerificationFindUniqueOrThrowArgs>(args: SelectSubset<T, OtpVerificationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OtpVerificationClient<$Result.GetResult<Prisma.$OtpVerificationPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first OtpVerification that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OtpVerificationFindFirstArgs} args - Arguments to find a OtpVerification
     * @example
     * // Get one OtpVerification
     * const otpVerification = await prisma.otpVerification.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OtpVerificationFindFirstArgs>(args?: SelectSubset<T, OtpVerificationFindFirstArgs<ExtArgs>>): Prisma__OtpVerificationClient<$Result.GetResult<Prisma.$OtpVerificationPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first OtpVerification that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OtpVerificationFindFirstOrThrowArgs} args - Arguments to find a OtpVerification
     * @example
     * // Get one OtpVerification
     * const otpVerification = await prisma.otpVerification.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OtpVerificationFindFirstOrThrowArgs>(args?: SelectSubset<T, OtpVerificationFindFirstOrThrowArgs<ExtArgs>>): Prisma__OtpVerificationClient<$Result.GetResult<Prisma.$OtpVerificationPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more OtpVerifications that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OtpVerificationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all OtpVerifications
     * const otpVerifications = await prisma.otpVerification.findMany()
     * 
     * // Get first 10 OtpVerifications
     * const otpVerifications = await prisma.otpVerification.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const otpVerificationWithIdOnly = await prisma.otpVerification.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OtpVerificationFindManyArgs>(args?: SelectSubset<T, OtpVerificationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OtpVerificationPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a OtpVerification.
     * @param {OtpVerificationCreateArgs} args - Arguments to create a OtpVerification.
     * @example
     * // Create one OtpVerification
     * const OtpVerification = await prisma.otpVerification.create({
     *   data: {
     *     // ... data to create a OtpVerification
     *   }
     * })
     * 
     */
    create<T extends OtpVerificationCreateArgs>(args: SelectSubset<T, OtpVerificationCreateArgs<ExtArgs>>): Prisma__OtpVerificationClient<$Result.GetResult<Prisma.$OtpVerificationPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many OtpVerifications.
     * @param {OtpVerificationCreateManyArgs} args - Arguments to create many OtpVerifications.
     * @example
     * // Create many OtpVerifications
     * const otpVerification = await prisma.otpVerification.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OtpVerificationCreateManyArgs>(args?: SelectSubset<T, OtpVerificationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many OtpVerifications and returns the data saved in the database.
     * @param {OtpVerificationCreateManyAndReturnArgs} args - Arguments to create many OtpVerifications.
     * @example
     * // Create many OtpVerifications
     * const otpVerification = await prisma.otpVerification.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many OtpVerifications and only return the `id`
     * const otpVerificationWithIdOnly = await prisma.otpVerification.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OtpVerificationCreateManyAndReturnArgs>(args?: SelectSubset<T, OtpVerificationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OtpVerificationPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a OtpVerification.
     * @param {OtpVerificationDeleteArgs} args - Arguments to delete one OtpVerification.
     * @example
     * // Delete one OtpVerification
     * const OtpVerification = await prisma.otpVerification.delete({
     *   where: {
     *     // ... filter to delete one OtpVerification
     *   }
     * })
     * 
     */
    delete<T extends OtpVerificationDeleteArgs>(args: SelectSubset<T, OtpVerificationDeleteArgs<ExtArgs>>): Prisma__OtpVerificationClient<$Result.GetResult<Prisma.$OtpVerificationPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one OtpVerification.
     * @param {OtpVerificationUpdateArgs} args - Arguments to update one OtpVerification.
     * @example
     * // Update one OtpVerification
     * const otpVerification = await prisma.otpVerification.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OtpVerificationUpdateArgs>(args: SelectSubset<T, OtpVerificationUpdateArgs<ExtArgs>>): Prisma__OtpVerificationClient<$Result.GetResult<Prisma.$OtpVerificationPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more OtpVerifications.
     * @param {OtpVerificationDeleteManyArgs} args - Arguments to filter OtpVerifications to delete.
     * @example
     * // Delete a few OtpVerifications
     * const { count } = await prisma.otpVerification.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OtpVerificationDeleteManyArgs>(args?: SelectSubset<T, OtpVerificationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OtpVerifications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OtpVerificationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many OtpVerifications
     * const otpVerification = await prisma.otpVerification.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OtpVerificationUpdateManyArgs>(args: SelectSubset<T, OtpVerificationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one OtpVerification.
     * @param {OtpVerificationUpsertArgs} args - Arguments to update or create a OtpVerification.
     * @example
     * // Update or create a OtpVerification
     * const otpVerification = await prisma.otpVerification.upsert({
     *   create: {
     *     // ... data to create a OtpVerification
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the OtpVerification we want to update
     *   }
     * })
     */
    upsert<T extends OtpVerificationUpsertArgs>(args: SelectSubset<T, OtpVerificationUpsertArgs<ExtArgs>>): Prisma__OtpVerificationClient<$Result.GetResult<Prisma.$OtpVerificationPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of OtpVerifications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OtpVerificationCountArgs} args - Arguments to filter OtpVerifications to count.
     * @example
     * // Count the number of OtpVerifications
     * const count = await prisma.otpVerification.count({
     *   where: {
     *     // ... the filter for the OtpVerifications we want to count
     *   }
     * })
    **/
    count<T extends OtpVerificationCountArgs>(
      args?: Subset<T, OtpVerificationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OtpVerificationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a OtpVerification.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OtpVerificationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends OtpVerificationAggregateArgs>(args: Subset<T, OtpVerificationAggregateArgs>): Prisma.PrismaPromise<GetOtpVerificationAggregateType<T>>

    /**
     * Group by OtpVerification.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OtpVerificationGroupByArgs} args - Group by arguments.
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
      T extends OtpVerificationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OtpVerificationGroupByArgs['orderBy'] }
        : { orderBy?: OtpVerificationGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, OtpVerificationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOtpVerificationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the OtpVerification model
   */
  readonly fields: OtpVerificationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for OtpVerification.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OtpVerificationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the OtpVerification model
   */ 
  interface OtpVerificationFieldRefs {
    readonly id: FieldRef<"OtpVerification", 'Int'>
    readonly email: FieldRef<"OtpVerification", 'String'>
    readonly otp: FieldRef<"OtpVerification", 'String'>
    readonly purpose: FieldRef<"OtpVerification", 'String'>
    readonly expiresAt: FieldRef<"OtpVerification", 'DateTime'>
    readonly createdAt: FieldRef<"OtpVerification", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * OtpVerification findUnique
   */
  export type OtpVerificationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OtpVerification
     */
    select?: OtpVerificationSelect<ExtArgs> | null
    /**
     * Filter, which OtpVerification to fetch.
     */
    where: OtpVerificationWhereUniqueInput
  }

  /**
   * OtpVerification findUniqueOrThrow
   */
  export type OtpVerificationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OtpVerification
     */
    select?: OtpVerificationSelect<ExtArgs> | null
    /**
     * Filter, which OtpVerification to fetch.
     */
    where: OtpVerificationWhereUniqueInput
  }

  /**
   * OtpVerification findFirst
   */
  export type OtpVerificationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OtpVerification
     */
    select?: OtpVerificationSelect<ExtArgs> | null
    /**
     * Filter, which OtpVerification to fetch.
     */
    where?: OtpVerificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OtpVerifications to fetch.
     */
    orderBy?: OtpVerificationOrderByWithRelationInput | OtpVerificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OtpVerifications.
     */
    cursor?: OtpVerificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OtpVerifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OtpVerifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OtpVerifications.
     */
    distinct?: OtpVerificationScalarFieldEnum | OtpVerificationScalarFieldEnum[]
  }

  /**
   * OtpVerification findFirstOrThrow
   */
  export type OtpVerificationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OtpVerification
     */
    select?: OtpVerificationSelect<ExtArgs> | null
    /**
     * Filter, which OtpVerification to fetch.
     */
    where?: OtpVerificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OtpVerifications to fetch.
     */
    orderBy?: OtpVerificationOrderByWithRelationInput | OtpVerificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OtpVerifications.
     */
    cursor?: OtpVerificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OtpVerifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OtpVerifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OtpVerifications.
     */
    distinct?: OtpVerificationScalarFieldEnum | OtpVerificationScalarFieldEnum[]
  }

  /**
   * OtpVerification findMany
   */
  export type OtpVerificationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OtpVerification
     */
    select?: OtpVerificationSelect<ExtArgs> | null
    /**
     * Filter, which OtpVerifications to fetch.
     */
    where?: OtpVerificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OtpVerifications to fetch.
     */
    orderBy?: OtpVerificationOrderByWithRelationInput | OtpVerificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing OtpVerifications.
     */
    cursor?: OtpVerificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OtpVerifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OtpVerifications.
     */
    skip?: number
    distinct?: OtpVerificationScalarFieldEnum | OtpVerificationScalarFieldEnum[]
  }

  /**
   * OtpVerification create
   */
  export type OtpVerificationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OtpVerification
     */
    select?: OtpVerificationSelect<ExtArgs> | null
    /**
     * The data needed to create a OtpVerification.
     */
    data: XOR<OtpVerificationCreateInput, OtpVerificationUncheckedCreateInput>
  }

  /**
   * OtpVerification createMany
   */
  export type OtpVerificationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many OtpVerifications.
     */
    data: OtpVerificationCreateManyInput | OtpVerificationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OtpVerification createManyAndReturn
   */
  export type OtpVerificationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OtpVerification
     */
    select?: OtpVerificationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many OtpVerifications.
     */
    data: OtpVerificationCreateManyInput | OtpVerificationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OtpVerification update
   */
  export type OtpVerificationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OtpVerification
     */
    select?: OtpVerificationSelect<ExtArgs> | null
    /**
     * The data needed to update a OtpVerification.
     */
    data: XOR<OtpVerificationUpdateInput, OtpVerificationUncheckedUpdateInput>
    /**
     * Choose, which OtpVerification to update.
     */
    where: OtpVerificationWhereUniqueInput
  }

  /**
   * OtpVerification updateMany
   */
  export type OtpVerificationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update OtpVerifications.
     */
    data: XOR<OtpVerificationUpdateManyMutationInput, OtpVerificationUncheckedUpdateManyInput>
    /**
     * Filter which OtpVerifications to update
     */
    where?: OtpVerificationWhereInput
  }

  /**
   * OtpVerification upsert
   */
  export type OtpVerificationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OtpVerification
     */
    select?: OtpVerificationSelect<ExtArgs> | null
    /**
     * The filter to search for the OtpVerification to update in case it exists.
     */
    where: OtpVerificationWhereUniqueInput
    /**
     * In case the OtpVerification found by the `where` argument doesn't exist, create a new OtpVerification with this data.
     */
    create: XOR<OtpVerificationCreateInput, OtpVerificationUncheckedCreateInput>
    /**
     * In case the OtpVerification was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OtpVerificationUpdateInput, OtpVerificationUncheckedUpdateInput>
  }

  /**
   * OtpVerification delete
   */
  export type OtpVerificationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OtpVerification
     */
    select?: OtpVerificationSelect<ExtArgs> | null
    /**
     * Filter which OtpVerification to delete.
     */
    where: OtpVerificationWhereUniqueInput
  }

  /**
   * OtpVerification deleteMany
   */
  export type OtpVerificationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OtpVerifications to delete
     */
    where?: OtpVerificationWhereInput
  }

  /**
   * OtpVerification without action
   */
  export type OtpVerificationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OtpVerification
     */
    select?: OtpVerificationSelect<ExtArgs> | null
  }


  /**
   * Model Donation
   */

  export type AggregateDonation = {
    _count: DonationCountAggregateOutputType | null
    _avg: DonationAvgAggregateOutputType | null
    _sum: DonationSumAggregateOutputType | null
    _min: DonationMinAggregateOutputType | null
    _max: DonationMaxAggregateOutputType | null
  }

  export type DonationAvgAggregateOutputType = {
    id: number | null
    amount: number | null
  }

  export type DonationSumAggregateOutputType = {
    id: number | null
    amount: number | null
  }

  export type DonationMinAggregateOutputType = {
    id: number | null
    payment_id: string | null
    order_id: string | null
    amount: number | null
    campaignTitle: string | null
    campaignId: string | null
    email: string | null
    donorName: string | null
    source: string | null
    date: Date | null
  }

  export type DonationMaxAggregateOutputType = {
    id: number | null
    payment_id: string | null
    order_id: string | null
    amount: number | null
    campaignTitle: string | null
    campaignId: string | null
    email: string | null
    donorName: string | null
    source: string | null
    date: Date | null
  }

  export type DonationCountAggregateOutputType = {
    id: number
    payment_id: number
    order_id: number
    amount: number
    campaignTitle: number
    campaignId: number
    email: number
    donorName: number
    source: number
    date: number
    _all: number
  }


  export type DonationAvgAggregateInputType = {
    id?: true
    amount?: true
  }

  export type DonationSumAggregateInputType = {
    id?: true
    amount?: true
  }

  export type DonationMinAggregateInputType = {
    id?: true
    payment_id?: true
    order_id?: true
    amount?: true
    campaignTitle?: true
    campaignId?: true
    email?: true
    donorName?: true
    source?: true
    date?: true
  }

  export type DonationMaxAggregateInputType = {
    id?: true
    payment_id?: true
    order_id?: true
    amount?: true
    campaignTitle?: true
    campaignId?: true
    email?: true
    donorName?: true
    source?: true
    date?: true
  }

  export type DonationCountAggregateInputType = {
    id?: true
    payment_id?: true
    order_id?: true
    amount?: true
    campaignTitle?: true
    campaignId?: true
    email?: true
    donorName?: true
    source?: true
    date?: true
    _all?: true
  }

  export type DonationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Donation to aggregate.
     */
    where?: DonationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Donations to fetch.
     */
    orderBy?: DonationOrderByWithRelationInput | DonationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DonationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Donations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Donations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Donations
    **/
    _count?: true | DonationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DonationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DonationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DonationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DonationMaxAggregateInputType
  }

  export type GetDonationAggregateType<T extends DonationAggregateArgs> = {
        [P in keyof T & keyof AggregateDonation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDonation[P]>
      : GetScalarType<T[P], AggregateDonation[P]>
  }




  export type DonationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DonationWhereInput
    orderBy?: DonationOrderByWithAggregationInput | DonationOrderByWithAggregationInput[]
    by: DonationScalarFieldEnum[] | DonationScalarFieldEnum
    having?: DonationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DonationCountAggregateInputType | true
    _avg?: DonationAvgAggregateInputType
    _sum?: DonationSumAggregateInputType
    _min?: DonationMinAggregateInputType
    _max?: DonationMaxAggregateInputType
  }

  export type DonationGroupByOutputType = {
    id: number
    payment_id: string
    order_id: string
    amount: number
    campaignTitle: string
    campaignId: string
    email: string
    donorName: string
    source: string
    date: Date
    _count: DonationCountAggregateOutputType | null
    _avg: DonationAvgAggregateOutputType | null
    _sum: DonationSumAggregateOutputType | null
    _min: DonationMinAggregateOutputType | null
    _max: DonationMaxAggregateOutputType | null
  }

  type GetDonationGroupByPayload<T extends DonationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DonationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DonationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DonationGroupByOutputType[P]>
            : GetScalarType<T[P], DonationGroupByOutputType[P]>
        }
      >
    >


  export type DonationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    payment_id?: boolean
    order_id?: boolean
    amount?: boolean
    campaignTitle?: boolean
    campaignId?: boolean
    email?: boolean
    donorName?: boolean
    source?: boolean
    date?: boolean
  }, ExtArgs["result"]["donation"]>

  export type DonationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    payment_id?: boolean
    order_id?: boolean
    amount?: boolean
    campaignTitle?: boolean
    campaignId?: boolean
    email?: boolean
    donorName?: boolean
    source?: boolean
    date?: boolean
  }, ExtArgs["result"]["donation"]>

  export type DonationSelectScalar = {
    id?: boolean
    payment_id?: boolean
    order_id?: boolean
    amount?: boolean
    campaignTitle?: boolean
    campaignId?: boolean
    email?: boolean
    donorName?: boolean
    source?: boolean
    date?: boolean
  }


  export type $DonationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Donation"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      payment_id: string
      order_id: string
      amount: number
      campaignTitle: string
      campaignId: string
      email: string
      donorName: string
      source: string
      date: Date
    }, ExtArgs["result"]["donation"]>
    composites: {}
  }

  type DonationGetPayload<S extends boolean | null | undefined | DonationDefaultArgs> = $Result.GetResult<Prisma.$DonationPayload, S>

  type DonationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<DonationFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: DonationCountAggregateInputType | true
    }

  export interface DonationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Donation'], meta: { name: 'Donation' } }
    /**
     * Find zero or one Donation that matches the filter.
     * @param {DonationFindUniqueArgs} args - Arguments to find a Donation
     * @example
     * // Get one Donation
     * const donation = await prisma.donation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DonationFindUniqueArgs>(args: SelectSubset<T, DonationFindUniqueArgs<ExtArgs>>): Prisma__DonationClient<$Result.GetResult<Prisma.$DonationPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Donation that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {DonationFindUniqueOrThrowArgs} args - Arguments to find a Donation
     * @example
     * // Get one Donation
     * const donation = await prisma.donation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DonationFindUniqueOrThrowArgs>(args: SelectSubset<T, DonationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DonationClient<$Result.GetResult<Prisma.$DonationPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Donation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DonationFindFirstArgs} args - Arguments to find a Donation
     * @example
     * // Get one Donation
     * const donation = await prisma.donation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DonationFindFirstArgs>(args?: SelectSubset<T, DonationFindFirstArgs<ExtArgs>>): Prisma__DonationClient<$Result.GetResult<Prisma.$DonationPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Donation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DonationFindFirstOrThrowArgs} args - Arguments to find a Donation
     * @example
     * // Get one Donation
     * const donation = await prisma.donation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DonationFindFirstOrThrowArgs>(args?: SelectSubset<T, DonationFindFirstOrThrowArgs<ExtArgs>>): Prisma__DonationClient<$Result.GetResult<Prisma.$DonationPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Donations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DonationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Donations
     * const donations = await prisma.donation.findMany()
     * 
     * // Get first 10 Donations
     * const donations = await prisma.donation.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const donationWithIdOnly = await prisma.donation.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DonationFindManyArgs>(args?: SelectSubset<T, DonationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DonationPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Donation.
     * @param {DonationCreateArgs} args - Arguments to create a Donation.
     * @example
     * // Create one Donation
     * const Donation = await prisma.donation.create({
     *   data: {
     *     // ... data to create a Donation
     *   }
     * })
     * 
     */
    create<T extends DonationCreateArgs>(args: SelectSubset<T, DonationCreateArgs<ExtArgs>>): Prisma__DonationClient<$Result.GetResult<Prisma.$DonationPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Donations.
     * @param {DonationCreateManyArgs} args - Arguments to create many Donations.
     * @example
     * // Create many Donations
     * const donation = await prisma.donation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DonationCreateManyArgs>(args?: SelectSubset<T, DonationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Donations and returns the data saved in the database.
     * @param {DonationCreateManyAndReturnArgs} args - Arguments to create many Donations.
     * @example
     * // Create many Donations
     * const donation = await prisma.donation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Donations and only return the `id`
     * const donationWithIdOnly = await prisma.donation.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DonationCreateManyAndReturnArgs>(args?: SelectSubset<T, DonationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DonationPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Donation.
     * @param {DonationDeleteArgs} args - Arguments to delete one Donation.
     * @example
     * // Delete one Donation
     * const Donation = await prisma.donation.delete({
     *   where: {
     *     // ... filter to delete one Donation
     *   }
     * })
     * 
     */
    delete<T extends DonationDeleteArgs>(args: SelectSubset<T, DonationDeleteArgs<ExtArgs>>): Prisma__DonationClient<$Result.GetResult<Prisma.$DonationPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Donation.
     * @param {DonationUpdateArgs} args - Arguments to update one Donation.
     * @example
     * // Update one Donation
     * const donation = await prisma.donation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DonationUpdateArgs>(args: SelectSubset<T, DonationUpdateArgs<ExtArgs>>): Prisma__DonationClient<$Result.GetResult<Prisma.$DonationPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Donations.
     * @param {DonationDeleteManyArgs} args - Arguments to filter Donations to delete.
     * @example
     * // Delete a few Donations
     * const { count } = await prisma.donation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DonationDeleteManyArgs>(args?: SelectSubset<T, DonationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Donations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DonationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Donations
     * const donation = await prisma.donation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DonationUpdateManyArgs>(args: SelectSubset<T, DonationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Donation.
     * @param {DonationUpsertArgs} args - Arguments to update or create a Donation.
     * @example
     * // Update or create a Donation
     * const donation = await prisma.donation.upsert({
     *   create: {
     *     // ... data to create a Donation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Donation we want to update
     *   }
     * })
     */
    upsert<T extends DonationUpsertArgs>(args: SelectSubset<T, DonationUpsertArgs<ExtArgs>>): Prisma__DonationClient<$Result.GetResult<Prisma.$DonationPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Donations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DonationCountArgs} args - Arguments to filter Donations to count.
     * @example
     * // Count the number of Donations
     * const count = await prisma.donation.count({
     *   where: {
     *     // ... the filter for the Donations we want to count
     *   }
     * })
    **/
    count<T extends DonationCountArgs>(
      args?: Subset<T, DonationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DonationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Donation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DonationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends DonationAggregateArgs>(args: Subset<T, DonationAggregateArgs>): Prisma.PrismaPromise<GetDonationAggregateType<T>>

    /**
     * Group by Donation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DonationGroupByArgs} args - Group by arguments.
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
      T extends DonationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DonationGroupByArgs['orderBy'] }
        : { orderBy?: DonationGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, DonationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDonationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Donation model
   */
  readonly fields: DonationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Donation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DonationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the Donation model
   */ 
  interface DonationFieldRefs {
    readonly id: FieldRef<"Donation", 'Int'>
    readonly payment_id: FieldRef<"Donation", 'String'>
    readonly order_id: FieldRef<"Donation", 'String'>
    readonly amount: FieldRef<"Donation", 'Float'>
    readonly campaignTitle: FieldRef<"Donation", 'String'>
    readonly campaignId: FieldRef<"Donation", 'String'>
    readonly email: FieldRef<"Donation", 'String'>
    readonly donorName: FieldRef<"Donation", 'String'>
    readonly source: FieldRef<"Donation", 'String'>
    readonly date: FieldRef<"Donation", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Donation findUnique
   */
  export type DonationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Donation
     */
    select?: DonationSelect<ExtArgs> | null
    /**
     * Filter, which Donation to fetch.
     */
    where: DonationWhereUniqueInput
  }

  /**
   * Donation findUniqueOrThrow
   */
  export type DonationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Donation
     */
    select?: DonationSelect<ExtArgs> | null
    /**
     * Filter, which Donation to fetch.
     */
    where: DonationWhereUniqueInput
  }

  /**
   * Donation findFirst
   */
  export type DonationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Donation
     */
    select?: DonationSelect<ExtArgs> | null
    /**
     * Filter, which Donation to fetch.
     */
    where?: DonationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Donations to fetch.
     */
    orderBy?: DonationOrderByWithRelationInput | DonationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Donations.
     */
    cursor?: DonationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Donations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Donations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Donations.
     */
    distinct?: DonationScalarFieldEnum | DonationScalarFieldEnum[]
  }

  /**
   * Donation findFirstOrThrow
   */
  export type DonationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Donation
     */
    select?: DonationSelect<ExtArgs> | null
    /**
     * Filter, which Donation to fetch.
     */
    where?: DonationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Donations to fetch.
     */
    orderBy?: DonationOrderByWithRelationInput | DonationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Donations.
     */
    cursor?: DonationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Donations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Donations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Donations.
     */
    distinct?: DonationScalarFieldEnum | DonationScalarFieldEnum[]
  }

  /**
   * Donation findMany
   */
  export type DonationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Donation
     */
    select?: DonationSelect<ExtArgs> | null
    /**
     * Filter, which Donations to fetch.
     */
    where?: DonationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Donations to fetch.
     */
    orderBy?: DonationOrderByWithRelationInput | DonationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Donations.
     */
    cursor?: DonationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Donations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Donations.
     */
    skip?: number
    distinct?: DonationScalarFieldEnum | DonationScalarFieldEnum[]
  }

  /**
   * Donation create
   */
  export type DonationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Donation
     */
    select?: DonationSelect<ExtArgs> | null
    /**
     * The data needed to create a Donation.
     */
    data: XOR<DonationCreateInput, DonationUncheckedCreateInput>
  }

  /**
   * Donation createMany
   */
  export type DonationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Donations.
     */
    data: DonationCreateManyInput | DonationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Donation createManyAndReturn
   */
  export type DonationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Donation
     */
    select?: DonationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Donations.
     */
    data: DonationCreateManyInput | DonationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Donation update
   */
  export type DonationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Donation
     */
    select?: DonationSelect<ExtArgs> | null
    /**
     * The data needed to update a Donation.
     */
    data: XOR<DonationUpdateInput, DonationUncheckedUpdateInput>
    /**
     * Choose, which Donation to update.
     */
    where: DonationWhereUniqueInput
  }

  /**
   * Donation updateMany
   */
  export type DonationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Donations.
     */
    data: XOR<DonationUpdateManyMutationInput, DonationUncheckedUpdateManyInput>
    /**
     * Filter which Donations to update
     */
    where?: DonationWhereInput
  }

  /**
   * Donation upsert
   */
  export type DonationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Donation
     */
    select?: DonationSelect<ExtArgs> | null
    /**
     * The filter to search for the Donation to update in case it exists.
     */
    where: DonationWhereUniqueInput
    /**
     * In case the Donation found by the `where` argument doesn't exist, create a new Donation with this data.
     */
    create: XOR<DonationCreateInput, DonationUncheckedCreateInput>
    /**
     * In case the Donation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DonationUpdateInput, DonationUncheckedUpdateInput>
  }

  /**
   * Donation delete
   */
  export type DonationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Donation
     */
    select?: DonationSelect<ExtArgs> | null
    /**
     * Filter which Donation to delete.
     */
    where: DonationWhereUniqueInput
  }

  /**
   * Donation deleteMany
   */
  export type DonationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Donations to delete
     */
    where?: DonationWhereInput
  }

  /**
   * Donation without action
   */
  export type DonationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Donation
     */
    select?: DonationSelect<ExtArgs> | null
  }


  /**
   * Model Slide
   */

  export type AggregateSlide = {
    _count: SlideCountAggregateOutputType | null
    _avg: SlideAvgAggregateOutputType | null
    _sum: SlideSumAggregateOutputType | null
    _min: SlideMinAggregateOutputType | null
    _max: SlideMaxAggregateOutputType | null
  }

  export type SlideAvgAggregateOutputType = {
    id: number | null
  }

  export type SlideSumAggregateOutputType = {
    id: number | null
  }

  export type SlideMinAggregateOutputType = {
    id: number | null
    title: string | null
    text: string | null
    image: string | null
    campaignId: string | null
    btnText: string | null
  }

  export type SlideMaxAggregateOutputType = {
    id: number | null
    title: string | null
    text: string | null
    image: string | null
    campaignId: string | null
    btnText: string | null
  }

  export type SlideCountAggregateOutputType = {
    id: number
    title: number
    text: number
    image: number
    campaignId: number
    btnText: number
    _all: number
  }


  export type SlideAvgAggregateInputType = {
    id?: true
  }

  export type SlideSumAggregateInputType = {
    id?: true
  }

  export type SlideMinAggregateInputType = {
    id?: true
    title?: true
    text?: true
    image?: true
    campaignId?: true
    btnText?: true
  }

  export type SlideMaxAggregateInputType = {
    id?: true
    title?: true
    text?: true
    image?: true
    campaignId?: true
    btnText?: true
  }

  export type SlideCountAggregateInputType = {
    id?: true
    title?: true
    text?: true
    image?: true
    campaignId?: true
    btnText?: true
    _all?: true
  }

  export type SlideAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Slide to aggregate.
     */
    where?: SlideWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Slides to fetch.
     */
    orderBy?: SlideOrderByWithRelationInput | SlideOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SlideWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Slides from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Slides.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Slides
    **/
    _count?: true | SlideCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SlideAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SlideSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SlideMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SlideMaxAggregateInputType
  }

  export type GetSlideAggregateType<T extends SlideAggregateArgs> = {
        [P in keyof T & keyof AggregateSlide]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSlide[P]>
      : GetScalarType<T[P], AggregateSlide[P]>
  }




  export type SlideGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SlideWhereInput
    orderBy?: SlideOrderByWithAggregationInput | SlideOrderByWithAggregationInput[]
    by: SlideScalarFieldEnum[] | SlideScalarFieldEnum
    having?: SlideScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SlideCountAggregateInputType | true
    _avg?: SlideAvgAggregateInputType
    _sum?: SlideSumAggregateInputType
    _min?: SlideMinAggregateInputType
    _max?: SlideMaxAggregateInputType
  }

  export type SlideGroupByOutputType = {
    id: number
    title: string
    text: string
    image: string
    campaignId: string
    btnText: string
    _count: SlideCountAggregateOutputType | null
    _avg: SlideAvgAggregateOutputType | null
    _sum: SlideSumAggregateOutputType | null
    _min: SlideMinAggregateOutputType | null
    _max: SlideMaxAggregateOutputType | null
  }

  type GetSlideGroupByPayload<T extends SlideGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SlideGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SlideGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SlideGroupByOutputType[P]>
            : GetScalarType<T[P], SlideGroupByOutputType[P]>
        }
      >
    >


  export type SlideSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    text?: boolean
    image?: boolean
    campaignId?: boolean
    btnText?: boolean
  }, ExtArgs["result"]["slide"]>

  export type SlideSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    text?: boolean
    image?: boolean
    campaignId?: boolean
    btnText?: boolean
  }, ExtArgs["result"]["slide"]>

  export type SlideSelectScalar = {
    id?: boolean
    title?: boolean
    text?: boolean
    image?: boolean
    campaignId?: boolean
    btnText?: boolean
  }


  export type $SlidePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Slide"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      title: string
      text: string
      image: string
      campaignId: string
      btnText: string
    }, ExtArgs["result"]["slide"]>
    composites: {}
  }

  type SlideGetPayload<S extends boolean | null | undefined | SlideDefaultArgs> = $Result.GetResult<Prisma.$SlidePayload, S>

  type SlideCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<SlideFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: SlideCountAggregateInputType | true
    }

  export interface SlideDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Slide'], meta: { name: 'Slide' } }
    /**
     * Find zero or one Slide that matches the filter.
     * @param {SlideFindUniqueArgs} args - Arguments to find a Slide
     * @example
     * // Get one Slide
     * const slide = await prisma.slide.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SlideFindUniqueArgs>(args: SelectSubset<T, SlideFindUniqueArgs<ExtArgs>>): Prisma__SlideClient<$Result.GetResult<Prisma.$SlidePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Slide that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {SlideFindUniqueOrThrowArgs} args - Arguments to find a Slide
     * @example
     * // Get one Slide
     * const slide = await prisma.slide.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SlideFindUniqueOrThrowArgs>(args: SelectSubset<T, SlideFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SlideClient<$Result.GetResult<Prisma.$SlidePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Slide that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SlideFindFirstArgs} args - Arguments to find a Slide
     * @example
     * // Get one Slide
     * const slide = await prisma.slide.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SlideFindFirstArgs>(args?: SelectSubset<T, SlideFindFirstArgs<ExtArgs>>): Prisma__SlideClient<$Result.GetResult<Prisma.$SlidePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Slide that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SlideFindFirstOrThrowArgs} args - Arguments to find a Slide
     * @example
     * // Get one Slide
     * const slide = await prisma.slide.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SlideFindFirstOrThrowArgs>(args?: SelectSubset<T, SlideFindFirstOrThrowArgs<ExtArgs>>): Prisma__SlideClient<$Result.GetResult<Prisma.$SlidePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Slides that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SlideFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Slides
     * const slides = await prisma.slide.findMany()
     * 
     * // Get first 10 Slides
     * const slides = await prisma.slide.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const slideWithIdOnly = await prisma.slide.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SlideFindManyArgs>(args?: SelectSubset<T, SlideFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SlidePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Slide.
     * @param {SlideCreateArgs} args - Arguments to create a Slide.
     * @example
     * // Create one Slide
     * const Slide = await prisma.slide.create({
     *   data: {
     *     // ... data to create a Slide
     *   }
     * })
     * 
     */
    create<T extends SlideCreateArgs>(args: SelectSubset<T, SlideCreateArgs<ExtArgs>>): Prisma__SlideClient<$Result.GetResult<Prisma.$SlidePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Slides.
     * @param {SlideCreateManyArgs} args - Arguments to create many Slides.
     * @example
     * // Create many Slides
     * const slide = await prisma.slide.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SlideCreateManyArgs>(args?: SelectSubset<T, SlideCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Slides and returns the data saved in the database.
     * @param {SlideCreateManyAndReturnArgs} args - Arguments to create many Slides.
     * @example
     * // Create many Slides
     * const slide = await prisma.slide.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Slides and only return the `id`
     * const slideWithIdOnly = await prisma.slide.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SlideCreateManyAndReturnArgs>(args?: SelectSubset<T, SlideCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SlidePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Slide.
     * @param {SlideDeleteArgs} args - Arguments to delete one Slide.
     * @example
     * // Delete one Slide
     * const Slide = await prisma.slide.delete({
     *   where: {
     *     // ... filter to delete one Slide
     *   }
     * })
     * 
     */
    delete<T extends SlideDeleteArgs>(args: SelectSubset<T, SlideDeleteArgs<ExtArgs>>): Prisma__SlideClient<$Result.GetResult<Prisma.$SlidePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Slide.
     * @param {SlideUpdateArgs} args - Arguments to update one Slide.
     * @example
     * // Update one Slide
     * const slide = await prisma.slide.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SlideUpdateArgs>(args: SelectSubset<T, SlideUpdateArgs<ExtArgs>>): Prisma__SlideClient<$Result.GetResult<Prisma.$SlidePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Slides.
     * @param {SlideDeleteManyArgs} args - Arguments to filter Slides to delete.
     * @example
     * // Delete a few Slides
     * const { count } = await prisma.slide.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SlideDeleteManyArgs>(args?: SelectSubset<T, SlideDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Slides.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SlideUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Slides
     * const slide = await prisma.slide.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SlideUpdateManyArgs>(args: SelectSubset<T, SlideUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Slide.
     * @param {SlideUpsertArgs} args - Arguments to update or create a Slide.
     * @example
     * // Update or create a Slide
     * const slide = await prisma.slide.upsert({
     *   create: {
     *     // ... data to create a Slide
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Slide we want to update
     *   }
     * })
     */
    upsert<T extends SlideUpsertArgs>(args: SelectSubset<T, SlideUpsertArgs<ExtArgs>>): Prisma__SlideClient<$Result.GetResult<Prisma.$SlidePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Slides.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SlideCountArgs} args - Arguments to filter Slides to count.
     * @example
     * // Count the number of Slides
     * const count = await prisma.slide.count({
     *   where: {
     *     // ... the filter for the Slides we want to count
     *   }
     * })
    **/
    count<T extends SlideCountArgs>(
      args?: Subset<T, SlideCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SlideCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Slide.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SlideAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SlideAggregateArgs>(args: Subset<T, SlideAggregateArgs>): Prisma.PrismaPromise<GetSlideAggregateType<T>>

    /**
     * Group by Slide.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SlideGroupByArgs} args - Group by arguments.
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
      T extends SlideGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SlideGroupByArgs['orderBy'] }
        : { orderBy?: SlideGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, SlideGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSlideGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Slide model
   */
  readonly fields: SlideFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Slide.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SlideClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the Slide model
   */ 
  interface SlideFieldRefs {
    readonly id: FieldRef<"Slide", 'Int'>
    readonly title: FieldRef<"Slide", 'String'>
    readonly text: FieldRef<"Slide", 'String'>
    readonly image: FieldRef<"Slide", 'String'>
    readonly campaignId: FieldRef<"Slide", 'String'>
    readonly btnText: FieldRef<"Slide", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Slide findUnique
   */
  export type SlideFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Slide
     */
    select?: SlideSelect<ExtArgs> | null
    /**
     * Filter, which Slide to fetch.
     */
    where: SlideWhereUniqueInput
  }

  /**
   * Slide findUniqueOrThrow
   */
  export type SlideFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Slide
     */
    select?: SlideSelect<ExtArgs> | null
    /**
     * Filter, which Slide to fetch.
     */
    where: SlideWhereUniqueInput
  }

  /**
   * Slide findFirst
   */
  export type SlideFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Slide
     */
    select?: SlideSelect<ExtArgs> | null
    /**
     * Filter, which Slide to fetch.
     */
    where?: SlideWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Slides to fetch.
     */
    orderBy?: SlideOrderByWithRelationInput | SlideOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Slides.
     */
    cursor?: SlideWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Slides from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Slides.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Slides.
     */
    distinct?: SlideScalarFieldEnum | SlideScalarFieldEnum[]
  }

  /**
   * Slide findFirstOrThrow
   */
  export type SlideFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Slide
     */
    select?: SlideSelect<ExtArgs> | null
    /**
     * Filter, which Slide to fetch.
     */
    where?: SlideWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Slides to fetch.
     */
    orderBy?: SlideOrderByWithRelationInput | SlideOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Slides.
     */
    cursor?: SlideWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Slides from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Slides.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Slides.
     */
    distinct?: SlideScalarFieldEnum | SlideScalarFieldEnum[]
  }

  /**
   * Slide findMany
   */
  export type SlideFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Slide
     */
    select?: SlideSelect<ExtArgs> | null
    /**
     * Filter, which Slides to fetch.
     */
    where?: SlideWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Slides to fetch.
     */
    orderBy?: SlideOrderByWithRelationInput | SlideOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Slides.
     */
    cursor?: SlideWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Slides from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Slides.
     */
    skip?: number
    distinct?: SlideScalarFieldEnum | SlideScalarFieldEnum[]
  }

  /**
   * Slide create
   */
  export type SlideCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Slide
     */
    select?: SlideSelect<ExtArgs> | null
    /**
     * The data needed to create a Slide.
     */
    data: XOR<SlideCreateInput, SlideUncheckedCreateInput>
  }

  /**
   * Slide createMany
   */
  export type SlideCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Slides.
     */
    data: SlideCreateManyInput | SlideCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Slide createManyAndReturn
   */
  export type SlideCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Slide
     */
    select?: SlideSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Slides.
     */
    data: SlideCreateManyInput | SlideCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Slide update
   */
  export type SlideUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Slide
     */
    select?: SlideSelect<ExtArgs> | null
    /**
     * The data needed to update a Slide.
     */
    data: XOR<SlideUpdateInput, SlideUncheckedUpdateInput>
    /**
     * Choose, which Slide to update.
     */
    where: SlideWhereUniqueInput
  }

  /**
   * Slide updateMany
   */
  export type SlideUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Slides.
     */
    data: XOR<SlideUpdateManyMutationInput, SlideUncheckedUpdateManyInput>
    /**
     * Filter which Slides to update
     */
    where?: SlideWhereInput
  }

  /**
   * Slide upsert
   */
  export type SlideUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Slide
     */
    select?: SlideSelect<ExtArgs> | null
    /**
     * The filter to search for the Slide to update in case it exists.
     */
    where: SlideWhereUniqueInput
    /**
     * In case the Slide found by the `where` argument doesn't exist, create a new Slide with this data.
     */
    create: XOR<SlideCreateInput, SlideUncheckedCreateInput>
    /**
     * In case the Slide was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SlideUpdateInput, SlideUncheckedUpdateInput>
  }

  /**
   * Slide delete
   */
  export type SlideDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Slide
     */
    select?: SlideSelect<ExtArgs> | null
    /**
     * Filter which Slide to delete.
     */
    where: SlideWhereUniqueInput
  }

  /**
   * Slide deleteMany
   */
  export type SlideDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Slides to delete
     */
    where?: SlideWhereInput
  }

  /**
   * Slide without action
   */
  export type SlideDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Slide
     */
    select?: SlideSelect<ExtArgs> | null
  }


  /**
   * Model MonthlyMission
   */

  export type AggregateMonthlyMission = {
    _count: MonthlyMissionCountAggregateOutputType | null
    _avg: MonthlyMissionAvgAggregateOutputType | null
    _sum: MonthlyMissionSumAggregateOutputType | null
    _min: MonthlyMissionMinAggregateOutputType | null
    _max: MonthlyMissionMaxAggregateOutputType | null
  }

  export type MonthlyMissionAvgAggregateOutputType = {
    id: number | null
    raised: number | null
    target: number | null
  }

  export type MonthlyMissionSumAggregateOutputType = {
    id: number | null
    raised: number | null
    target: number | null
  }

  export type MonthlyMissionMinAggregateOutputType = {
    id: number | null
    title: string | null
    text: string | null
    raised: number | null
    target: number | null
    campaignId: string | null
    image: string | null
  }

  export type MonthlyMissionMaxAggregateOutputType = {
    id: number | null
    title: string | null
    text: string | null
    raised: number | null
    target: number | null
    campaignId: string | null
    image: string | null
  }

  export type MonthlyMissionCountAggregateOutputType = {
    id: number
    title: number
    text: number
    raised: number
    target: number
    campaignId: number
    image: number
    _all: number
  }


  export type MonthlyMissionAvgAggregateInputType = {
    id?: true
    raised?: true
    target?: true
  }

  export type MonthlyMissionSumAggregateInputType = {
    id?: true
    raised?: true
    target?: true
  }

  export type MonthlyMissionMinAggregateInputType = {
    id?: true
    title?: true
    text?: true
    raised?: true
    target?: true
    campaignId?: true
    image?: true
  }

  export type MonthlyMissionMaxAggregateInputType = {
    id?: true
    title?: true
    text?: true
    raised?: true
    target?: true
    campaignId?: true
    image?: true
  }

  export type MonthlyMissionCountAggregateInputType = {
    id?: true
    title?: true
    text?: true
    raised?: true
    target?: true
    campaignId?: true
    image?: true
    _all?: true
  }

  export type MonthlyMissionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MonthlyMission to aggregate.
     */
    where?: MonthlyMissionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MonthlyMissions to fetch.
     */
    orderBy?: MonthlyMissionOrderByWithRelationInput | MonthlyMissionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MonthlyMissionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MonthlyMissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MonthlyMissions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned MonthlyMissions
    **/
    _count?: true | MonthlyMissionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MonthlyMissionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MonthlyMissionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MonthlyMissionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MonthlyMissionMaxAggregateInputType
  }

  export type GetMonthlyMissionAggregateType<T extends MonthlyMissionAggregateArgs> = {
        [P in keyof T & keyof AggregateMonthlyMission]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMonthlyMission[P]>
      : GetScalarType<T[P], AggregateMonthlyMission[P]>
  }




  export type MonthlyMissionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MonthlyMissionWhereInput
    orderBy?: MonthlyMissionOrderByWithAggregationInput | MonthlyMissionOrderByWithAggregationInput[]
    by: MonthlyMissionScalarFieldEnum[] | MonthlyMissionScalarFieldEnum
    having?: MonthlyMissionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MonthlyMissionCountAggregateInputType | true
    _avg?: MonthlyMissionAvgAggregateInputType
    _sum?: MonthlyMissionSumAggregateInputType
    _min?: MonthlyMissionMinAggregateInputType
    _max?: MonthlyMissionMaxAggregateInputType
  }

  export type MonthlyMissionGroupByOutputType = {
    id: number
    title: string
    text: string
    raised: number
    target: number
    campaignId: string
    image: string
    _count: MonthlyMissionCountAggregateOutputType | null
    _avg: MonthlyMissionAvgAggregateOutputType | null
    _sum: MonthlyMissionSumAggregateOutputType | null
    _min: MonthlyMissionMinAggregateOutputType | null
    _max: MonthlyMissionMaxAggregateOutputType | null
  }

  type GetMonthlyMissionGroupByPayload<T extends MonthlyMissionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MonthlyMissionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MonthlyMissionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MonthlyMissionGroupByOutputType[P]>
            : GetScalarType<T[P], MonthlyMissionGroupByOutputType[P]>
        }
      >
    >


  export type MonthlyMissionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    text?: boolean
    raised?: boolean
    target?: boolean
    campaignId?: boolean
    image?: boolean
  }, ExtArgs["result"]["monthlyMission"]>

  export type MonthlyMissionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    text?: boolean
    raised?: boolean
    target?: boolean
    campaignId?: boolean
    image?: boolean
  }, ExtArgs["result"]["monthlyMission"]>

  export type MonthlyMissionSelectScalar = {
    id?: boolean
    title?: boolean
    text?: boolean
    raised?: boolean
    target?: boolean
    campaignId?: boolean
    image?: boolean
  }


  export type $MonthlyMissionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MonthlyMission"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      title: string
      text: string
      raised: number
      target: number
      campaignId: string
      image: string
    }, ExtArgs["result"]["monthlyMission"]>
    composites: {}
  }

  type MonthlyMissionGetPayload<S extends boolean | null | undefined | MonthlyMissionDefaultArgs> = $Result.GetResult<Prisma.$MonthlyMissionPayload, S>

  type MonthlyMissionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<MonthlyMissionFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: MonthlyMissionCountAggregateInputType | true
    }

  export interface MonthlyMissionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MonthlyMission'], meta: { name: 'MonthlyMission' } }
    /**
     * Find zero or one MonthlyMission that matches the filter.
     * @param {MonthlyMissionFindUniqueArgs} args - Arguments to find a MonthlyMission
     * @example
     * // Get one MonthlyMission
     * const monthlyMission = await prisma.monthlyMission.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MonthlyMissionFindUniqueArgs>(args: SelectSubset<T, MonthlyMissionFindUniqueArgs<ExtArgs>>): Prisma__MonthlyMissionClient<$Result.GetResult<Prisma.$MonthlyMissionPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one MonthlyMission that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {MonthlyMissionFindUniqueOrThrowArgs} args - Arguments to find a MonthlyMission
     * @example
     * // Get one MonthlyMission
     * const monthlyMission = await prisma.monthlyMission.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MonthlyMissionFindUniqueOrThrowArgs>(args: SelectSubset<T, MonthlyMissionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MonthlyMissionClient<$Result.GetResult<Prisma.$MonthlyMissionPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first MonthlyMission that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MonthlyMissionFindFirstArgs} args - Arguments to find a MonthlyMission
     * @example
     * // Get one MonthlyMission
     * const monthlyMission = await prisma.monthlyMission.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MonthlyMissionFindFirstArgs>(args?: SelectSubset<T, MonthlyMissionFindFirstArgs<ExtArgs>>): Prisma__MonthlyMissionClient<$Result.GetResult<Prisma.$MonthlyMissionPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first MonthlyMission that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MonthlyMissionFindFirstOrThrowArgs} args - Arguments to find a MonthlyMission
     * @example
     * // Get one MonthlyMission
     * const monthlyMission = await prisma.monthlyMission.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MonthlyMissionFindFirstOrThrowArgs>(args?: SelectSubset<T, MonthlyMissionFindFirstOrThrowArgs<ExtArgs>>): Prisma__MonthlyMissionClient<$Result.GetResult<Prisma.$MonthlyMissionPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more MonthlyMissions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MonthlyMissionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MonthlyMissions
     * const monthlyMissions = await prisma.monthlyMission.findMany()
     * 
     * // Get first 10 MonthlyMissions
     * const monthlyMissions = await prisma.monthlyMission.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const monthlyMissionWithIdOnly = await prisma.monthlyMission.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MonthlyMissionFindManyArgs>(args?: SelectSubset<T, MonthlyMissionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MonthlyMissionPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a MonthlyMission.
     * @param {MonthlyMissionCreateArgs} args - Arguments to create a MonthlyMission.
     * @example
     * // Create one MonthlyMission
     * const MonthlyMission = await prisma.monthlyMission.create({
     *   data: {
     *     // ... data to create a MonthlyMission
     *   }
     * })
     * 
     */
    create<T extends MonthlyMissionCreateArgs>(args: SelectSubset<T, MonthlyMissionCreateArgs<ExtArgs>>): Prisma__MonthlyMissionClient<$Result.GetResult<Prisma.$MonthlyMissionPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many MonthlyMissions.
     * @param {MonthlyMissionCreateManyArgs} args - Arguments to create many MonthlyMissions.
     * @example
     * // Create many MonthlyMissions
     * const monthlyMission = await prisma.monthlyMission.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MonthlyMissionCreateManyArgs>(args?: SelectSubset<T, MonthlyMissionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MonthlyMissions and returns the data saved in the database.
     * @param {MonthlyMissionCreateManyAndReturnArgs} args - Arguments to create many MonthlyMissions.
     * @example
     * // Create many MonthlyMissions
     * const monthlyMission = await prisma.monthlyMission.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many MonthlyMissions and only return the `id`
     * const monthlyMissionWithIdOnly = await prisma.monthlyMission.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MonthlyMissionCreateManyAndReturnArgs>(args?: SelectSubset<T, MonthlyMissionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MonthlyMissionPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a MonthlyMission.
     * @param {MonthlyMissionDeleteArgs} args - Arguments to delete one MonthlyMission.
     * @example
     * // Delete one MonthlyMission
     * const MonthlyMission = await prisma.monthlyMission.delete({
     *   where: {
     *     // ... filter to delete one MonthlyMission
     *   }
     * })
     * 
     */
    delete<T extends MonthlyMissionDeleteArgs>(args: SelectSubset<T, MonthlyMissionDeleteArgs<ExtArgs>>): Prisma__MonthlyMissionClient<$Result.GetResult<Prisma.$MonthlyMissionPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one MonthlyMission.
     * @param {MonthlyMissionUpdateArgs} args - Arguments to update one MonthlyMission.
     * @example
     * // Update one MonthlyMission
     * const monthlyMission = await prisma.monthlyMission.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MonthlyMissionUpdateArgs>(args: SelectSubset<T, MonthlyMissionUpdateArgs<ExtArgs>>): Prisma__MonthlyMissionClient<$Result.GetResult<Prisma.$MonthlyMissionPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more MonthlyMissions.
     * @param {MonthlyMissionDeleteManyArgs} args - Arguments to filter MonthlyMissions to delete.
     * @example
     * // Delete a few MonthlyMissions
     * const { count } = await prisma.monthlyMission.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MonthlyMissionDeleteManyArgs>(args?: SelectSubset<T, MonthlyMissionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MonthlyMissions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MonthlyMissionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MonthlyMissions
     * const monthlyMission = await prisma.monthlyMission.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MonthlyMissionUpdateManyArgs>(args: SelectSubset<T, MonthlyMissionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one MonthlyMission.
     * @param {MonthlyMissionUpsertArgs} args - Arguments to update or create a MonthlyMission.
     * @example
     * // Update or create a MonthlyMission
     * const monthlyMission = await prisma.monthlyMission.upsert({
     *   create: {
     *     // ... data to create a MonthlyMission
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MonthlyMission we want to update
     *   }
     * })
     */
    upsert<T extends MonthlyMissionUpsertArgs>(args: SelectSubset<T, MonthlyMissionUpsertArgs<ExtArgs>>): Prisma__MonthlyMissionClient<$Result.GetResult<Prisma.$MonthlyMissionPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of MonthlyMissions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MonthlyMissionCountArgs} args - Arguments to filter MonthlyMissions to count.
     * @example
     * // Count the number of MonthlyMissions
     * const count = await prisma.monthlyMission.count({
     *   where: {
     *     // ... the filter for the MonthlyMissions we want to count
     *   }
     * })
    **/
    count<T extends MonthlyMissionCountArgs>(
      args?: Subset<T, MonthlyMissionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MonthlyMissionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MonthlyMission.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MonthlyMissionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends MonthlyMissionAggregateArgs>(args: Subset<T, MonthlyMissionAggregateArgs>): Prisma.PrismaPromise<GetMonthlyMissionAggregateType<T>>

    /**
     * Group by MonthlyMission.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MonthlyMissionGroupByArgs} args - Group by arguments.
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
      T extends MonthlyMissionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MonthlyMissionGroupByArgs['orderBy'] }
        : { orderBy?: MonthlyMissionGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, MonthlyMissionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMonthlyMissionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MonthlyMission model
   */
  readonly fields: MonthlyMissionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MonthlyMission.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MonthlyMissionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the MonthlyMission model
   */ 
  interface MonthlyMissionFieldRefs {
    readonly id: FieldRef<"MonthlyMission", 'Int'>
    readonly title: FieldRef<"MonthlyMission", 'String'>
    readonly text: FieldRef<"MonthlyMission", 'String'>
    readonly raised: FieldRef<"MonthlyMission", 'Float'>
    readonly target: FieldRef<"MonthlyMission", 'Float'>
    readonly campaignId: FieldRef<"MonthlyMission", 'String'>
    readonly image: FieldRef<"MonthlyMission", 'String'>
  }
    

  // Custom InputTypes
  /**
   * MonthlyMission findUnique
   */
  export type MonthlyMissionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MonthlyMission
     */
    select?: MonthlyMissionSelect<ExtArgs> | null
    /**
     * Filter, which MonthlyMission to fetch.
     */
    where: MonthlyMissionWhereUniqueInput
  }

  /**
   * MonthlyMission findUniqueOrThrow
   */
  export type MonthlyMissionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MonthlyMission
     */
    select?: MonthlyMissionSelect<ExtArgs> | null
    /**
     * Filter, which MonthlyMission to fetch.
     */
    where: MonthlyMissionWhereUniqueInput
  }

  /**
   * MonthlyMission findFirst
   */
  export type MonthlyMissionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MonthlyMission
     */
    select?: MonthlyMissionSelect<ExtArgs> | null
    /**
     * Filter, which MonthlyMission to fetch.
     */
    where?: MonthlyMissionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MonthlyMissions to fetch.
     */
    orderBy?: MonthlyMissionOrderByWithRelationInput | MonthlyMissionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MonthlyMissions.
     */
    cursor?: MonthlyMissionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MonthlyMissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MonthlyMissions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MonthlyMissions.
     */
    distinct?: MonthlyMissionScalarFieldEnum | MonthlyMissionScalarFieldEnum[]
  }

  /**
   * MonthlyMission findFirstOrThrow
   */
  export type MonthlyMissionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MonthlyMission
     */
    select?: MonthlyMissionSelect<ExtArgs> | null
    /**
     * Filter, which MonthlyMission to fetch.
     */
    where?: MonthlyMissionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MonthlyMissions to fetch.
     */
    orderBy?: MonthlyMissionOrderByWithRelationInput | MonthlyMissionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MonthlyMissions.
     */
    cursor?: MonthlyMissionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MonthlyMissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MonthlyMissions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MonthlyMissions.
     */
    distinct?: MonthlyMissionScalarFieldEnum | MonthlyMissionScalarFieldEnum[]
  }

  /**
   * MonthlyMission findMany
   */
  export type MonthlyMissionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MonthlyMission
     */
    select?: MonthlyMissionSelect<ExtArgs> | null
    /**
     * Filter, which MonthlyMissions to fetch.
     */
    where?: MonthlyMissionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MonthlyMissions to fetch.
     */
    orderBy?: MonthlyMissionOrderByWithRelationInput | MonthlyMissionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing MonthlyMissions.
     */
    cursor?: MonthlyMissionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MonthlyMissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MonthlyMissions.
     */
    skip?: number
    distinct?: MonthlyMissionScalarFieldEnum | MonthlyMissionScalarFieldEnum[]
  }

  /**
   * MonthlyMission create
   */
  export type MonthlyMissionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MonthlyMission
     */
    select?: MonthlyMissionSelect<ExtArgs> | null
    /**
     * The data needed to create a MonthlyMission.
     */
    data: XOR<MonthlyMissionCreateInput, MonthlyMissionUncheckedCreateInput>
  }

  /**
   * MonthlyMission createMany
   */
  export type MonthlyMissionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MonthlyMissions.
     */
    data: MonthlyMissionCreateManyInput | MonthlyMissionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MonthlyMission createManyAndReturn
   */
  export type MonthlyMissionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MonthlyMission
     */
    select?: MonthlyMissionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many MonthlyMissions.
     */
    data: MonthlyMissionCreateManyInput | MonthlyMissionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MonthlyMission update
   */
  export type MonthlyMissionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MonthlyMission
     */
    select?: MonthlyMissionSelect<ExtArgs> | null
    /**
     * The data needed to update a MonthlyMission.
     */
    data: XOR<MonthlyMissionUpdateInput, MonthlyMissionUncheckedUpdateInput>
    /**
     * Choose, which MonthlyMission to update.
     */
    where: MonthlyMissionWhereUniqueInput
  }

  /**
   * MonthlyMission updateMany
   */
  export type MonthlyMissionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MonthlyMissions.
     */
    data: XOR<MonthlyMissionUpdateManyMutationInput, MonthlyMissionUncheckedUpdateManyInput>
    /**
     * Filter which MonthlyMissions to update
     */
    where?: MonthlyMissionWhereInput
  }

  /**
   * MonthlyMission upsert
   */
  export type MonthlyMissionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MonthlyMission
     */
    select?: MonthlyMissionSelect<ExtArgs> | null
    /**
     * The filter to search for the MonthlyMission to update in case it exists.
     */
    where: MonthlyMissionWhereUniqueInput
    /**
     * In case the MonthlyMission found by the `where` argument doesn't exist, create a new MonthlyMission with this data.
     */
    create: XOR<MonthlyMissionCreateInput, MonthlyMissionUncheckedCreateInput>
    /**
     * In case the MonthlyMission was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MonthlyMissionUpdateInput, MonthlyMissionUncheckedUpdateInput>
  }

  /**
   * MonthlyMission delete
   */
  export type MonthlyMissionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MonthlyMission
     */
    select?: MonthlyMissionSelect<ExtArgs> | null
    /**
     * Filter which MonthlyMission to delete.
     */
    where: MonthlyMissionWhereUniqueInput
  }

  /**
   * MonthlyMission deleteMany
   */
  export type MonthlyMissionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MonthlyMissions to delete
     */
    where?: MonthlyMissionWhereInput
  }

  /**
   * MonthlyMission without action
   */
  export type MonthlyMissionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MonthlyMission
     */
    select?: MonthlyMissionSelect<ExtArgs> | null
  }


  /**
   * Model Fundraiser
   */

  export type AggregateFundraiser = {
    _count: FundraiserCountAggregateOutputType | null
    _avg: FundraiserAvgAggregateOutputType | null
    _sum: FundraiserSumAggregateOutputType | null
    _min: FundraiserMinAggregateOutputType | null
    _max: FundraiserMaxAggregateOutputType | null
  }

  export type FundraiserAvgAggregateOutputType = {
    id: number | null
    raised: number | null
    target: number | null
    donors: number | null
    daysLeft: number | null
  }

  export type FundraiserSumAggregateOutputType = {
    id: number | null
    raised: number | null
    target: number | null
    donors: number | null
    daysLeft: number | null
  }

  export type FundraiserMinAggregateOutputType = {
    id: number | null
    title: string | null
    text: string | null
    image: string | null
    raised: number | null
    target: number | null
    donors: number | null
    daysLeft: number | null
    campaignId: string | null
  }

  export type FundraiserMaxAggregateOutputType = {
    id: number | null
    title: string | null
    text: string | null
    image: string | null
    raised: number | null
    target: number | null
    donors: number | null
    daysLeft: number | null
    campaignId: string | null
  }

  export type FundraiserCountAggregateOutputType = {
    id: number
    title: number
    text: number
    image: number
    raised: number
    target: number
    donors: number
    daysLeft: number
    campaignId: number
    _all: number
  }


  export type FundraiserAvgAggregateInputType = {
    id?: true
    raised?: true
    target?: true
    donors?: true
    daysLeft?: true
  }

  export type FundraiserSumAggregateInputType = {
    id?: true
    raised?: true
    target?: true
    donors?: true
    daysLeft?: true
  }

  export type FundraiserMinAggregateInputType = {
    id?: true
    title?: true
    text?: true
    image?: true
    raised?: true
    target?: true
    donors?: true
    daysLeft?: true
    campaignId?: true
  }

  export type FundraiserMaxAggregateInputType = {
    id?: true
    title?: true
    text?: true
    image?: true
    raised?: true
    target?: true
    donors?: true
    daysLeft?: true
    campaignId?: true
  }

  export type FundraiserCountAggregateInputType = {
    id?: true
    title?: true
    text?: true
    image?: true
    raised?: true
    target?: true
    donors?: true
    daysLeft?: true
    campaignId?: true
    _all?: true
  }

  export type FundraiserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Fundraiser to aggregate.
     */
    where?: FundraiserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fundraisers to fetch.
     */
    orderBy?: FundraiserOrderByWithRelationInput | FundraiserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FundraiserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fundraisers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fundraisers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Fundraisers
    **/
    _count?: true | FundraiserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FundraiserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FundraiserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FundraiserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FundraiserMaxAggregateInputType
  }

  export type GetFundraiserAggregateType<T extends FundraiserAggregateArgs> = {
        [P in keyof T & keyof AggregateFundraiser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFundraiser[P]>
      : GetScalarType<T[P], AggregateFundraiser[P]>
  }




  export type FundraiserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FundraiserWhereInput
    orderBy?: FundraiserOrderByWithAggregationInput | FundraiserOrderByWithAggregationInput[]
    by: FundraiserScalarFieldEnum[] | FundraiserScalarFieldEnum
    having?: FundraiserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FundraiserCountAggregateInputType | true
    _avg?: FundraiserAvgAggregateInputType
    _sum?: FundraiserSumAggregateInputType
    _min?: FundraiserMinAggregateInputType
    _max?: FundraiserMaxAggregateInputType
  }

  export type FundraiserGroupByOutputType = {
    id: number
    title: string
    text: string
    image: string
    raised: number
    target: number
    donors: number
    daysLeft: number
    campaignId: string
    _count: FundraiserCountAggregateOutputType | null
    _avg: FundraiserAvgAggregateOutputType | null
    _sum: FundraiserSumAggregateOutputType | null
    _min: FundraiserMinAggregateOutputType | null
    _max: FundraiserMaxAggregateOutputType | null
  }

  type GetFundraiserGroupByPayload<T extends FundraiserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FundraiserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FundraiserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FundraiserGroupByOutputType[P]>
            : GetScalarType<T[P], FundraiserGroupByOutputType[P]>
        }
      >
    >


  export type FundraiserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    text?: boolean
    image?: boolean
    raised?: boolean
    target?: boolean
    donors?: boolean
    daysLeft?: boolean
    campaignId?: boolean
  }, ExtArgs["result"]["fundraiser"]>

  export type FundraiserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    text?: boolean
    image?: boolean
    raised?: boolean
    target?: boolean
    donors?: boolean
    daysLeft?: boolean
    campaignId?: boolean
  }, ExtArgs["result"]["fundraiser"]>

  export type FundraiserSelectScalar = {
    id?: boolean
    title?: boolean
    text?: boolean
    image?: boolean
    raised?: boolean
    target?: boolean
    donors?: boolean
    daysLeft?: boolean
    campaignId?: boolean
  }


  export type $FundraiserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Fundraiser"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      title: string
      text: string
      image: string
      raised: number
      target: number
      donors: number
      daysLeft: number
      campaignId: string
    }, ExtArgs["result"]["fundraiser"]>
    composites: {}
  }

  type FundraiserGetPayload<S extends boolean | null | undefined | FundraiserDefaultArgs> = $Result.GetResult<Prisma.$FundraiserPayload, S>

  type FundraiserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<FundraiserFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: FundraiserCountAggregateInputType | true
    }

  export interface FundraiserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Fundraiser'], meta: { name: 'Fundraiser' } }
    /**
     * Find zero or one Fundraiser that matches the filter.
     * @param {FundraiserFindUniqueArgs} args - Arguments to find a Fundraiser
     * @example
     * // Get one Fundraiser
     * const fundraiser = await prisma.fundraiser.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FundraiserFindUniqueArgs>(args: SelectSubset<T, FundraiserFindUniqueArgs<ExtArgs>>): Prisma__FundraiserClient<$Result.GetResult<Prisma.$FundraiserPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Fundraiser that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {FundraiserFindUniqueOrThrowArgs} args - Arguments to find a Fundraiser
     * @example
     * // Get one Fundraiser
     * const fundraiser = await prisma.fundraiser.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FundraiserFindUniqueOrThrowArgs>(args: SelectSubset<T, FundraiserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FundraiserClient<$Result.GetResult<Prisma.$FundraiserPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Fundraiser that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FundraiserFindFirstArgs} args - Arguments to find a Fundraiser
     * @example
     * // Get one Fundraiser
     * const fundraiser = await prisma.fundraiser.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FundraiserFindFirstArgs>(args?: SelectSubset<T, FundraiserFindFirstArgs<ExtArgs>>): Prisma__FundraiserClient<$Result.GetResult<Prisma.$FundraiserPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Fundraiser that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FundraiserFindFirstOrThrowArgs} args - Arguments to find a Fundraiser
     * @example
     * // Get one Fundraiser
     * const fundraiser = await prisma.fundraiser.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FundraiserFindFirstOrThrowArgs>(args?: SelectSubset<T, FundraiserFindFirstOrThrowArgs<ExtArgs>>): Prisma__FundraiserClient<$Result.GetResult<Prisma.$FundraiserPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Fundraisers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FundraiserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Fundraisers
     * const fundraisers = await prisma.fundraiser.findMany()
     * 
     * // Get first 10 Fundraisers
     * const fundraisers = await prisma.fundraiser.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const fundraiserWithIdOnly = await prisma.fundraiser.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FundraiserFindManyArgs>(args?: SelectSubset<T, FundraiserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FundraiserPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Fundraiser.
     * @param {FundraiserCreateArgs} args - Arguments to create a Fundraiser.
     * @example
     * // Create one Fundraiser
     * const Fundraiser = await prisma.fundraiser.create({
     *   data: {
     *     // ... data to create a Fundraiser
     *   }
     * })
     * 
     */
    create<T extends FundraiserCreateArgs>(args: SelectSubset<T, FundraiserCreateArgs<ExtArgs>>): Prisma__FundraiserClient<$Result.GetResult<Prisma.$FundraiserPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Fundraisers.
     * @param {FundraiserCreateManyArgs} args - Arguments to create many Fundraisers.
     * @example
     * // Create many Fundraisers
     * const fundraiser = await prisma.fundraiser.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FundraiserCreateManyArgs>(args?: SelectSubset<T, FundraiserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Fundraisers and returns the data saved in the database.
     * @param {FundraiserCreateManyAndReturnArgs} args - Arguments to create many Fundraisers.
     * @example
     * // Create many Fundraisers
     * const fundraiser = await prisma.fundraiser.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Fundraisers and only return the `id`
     * const fundraiserWithIdOnly = await prisma.fundraiser.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FundraiserCreateManyAndReturnArgs>(args?: SelectSubset<T, FundraiserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FundraiserPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Fundraiser.
     * @param {FundraiserDeleteArgs} args - Arguments to delete one Fundraiser.
     * @example
     * // Delete one Fundraiser
     * const Fundraiser = await prisma.fundraiser.delete({
     *   where: {
     *     // ... filter to delete one Fundraiser
     *   }
     * })
     * 
     */
    delete<T extends FundraiserDeleteArgs>(args: SelectSubset<T, FundraiserDeleteArgs<ExtArgs>>): Prisma__FundraiserClient<$Result.GetResult<Prisma.$FundraiserPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Fundraiser.
     * @param {FundraiserUpdateArgs} args - Arguments to update one Fundraiser.
     * @example
     * // Update one Fundraiser
     * const fundraiser = await prisma.fundraiser.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FundraiserUpdateArgs>(args: SelectSubset<T, FundraiserUpdateArgs<ExtArgs>>): Prisma__FundraiserClient<$Result.GetResult<Prisma.$FundraiserPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Fundraisers.
     * @param {FundraiserDeleteManyArgs} args - Arguments to filter Fundraisers to delete.
     * @example
     * // Delete a few Fundraisers
     * const { count } = await prisma.fundraiser.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FundraiserDeleteManyArgs>(args?: SelectSubset<T, FundraiserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Fundraisers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FundraiserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Fundraisers
     * const fundraiser = await prisma.fundraiser.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FundraiserUpdateManyArgs>(args: SelectSubset<T, FundraiserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Fundraiser.
     * @param {FundraiserUpsertArgs} args - Arguments to update or create a Fundraiser.
     * @example
     * // Update or create a Fundraiser
     * const fundraiser = await prisma.fundraiser.upsert({
     *   create: {
     *     // ... data to create a Fundraiser
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Fundraiser we want to update
     *   }
     * })
     */
    upsert<T extends FundraiserUpsertArgs>(args: SelectSubset<T, FundraiserUpsertArgs<ExtArgs>>): Prisma__FundraiserClient<$Result.GetResult<Prisma.$FundraiserPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Fundraisers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FundraiserCountArgs} args - Arguments to filter Fundraisers to count.
     * @example
     * // Count the number of Fundraisers
     * const count = await prisma.fundraiser.count({
     *   where: {
     *     // ... the filter for the Fundraisers we want to count
     *   }
     * })
    **/
    count<T extends FundraiserCountArgs>(
      args?: Subset<T, FundraiserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FundraiserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Fundraiser.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FundraiserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends FundraiserAggregateArgs>(args: Subset<T, FundraiserAggregateArgs>): Prisma.PrismaPromise<GetFundraiserAggregateType<T>>

    /**
     * Group by Fundraiser.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FundraiserGroupByArgs} args - Group by arguments.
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
      T extends FundraiserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FundraiserGroupByArgs['orderBy'] }
        : { orderBy?: FundraiserGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, FundraiserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFundraiserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Fundraiser model
   */
  readonly fields: FundraiserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Fundraiser.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FundraiserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the Fundraiser model
   */ 
  interface FundraiserFieldRefs {
    readonly id: FieldRef<"Fundraiser", 'Int'>
    readonly title: FieldRef<"Fundraiser", 'String'>
    readonly text: FieldRef<"Fundraiser", 'String'>
    readonly image: FieldRef<"Fundraiser", 'String'>
    readonly raised: FieldRef<"Fundraiser", 'Float'>
    readonly target: FieldRef<"Fundraiser", 'Float'>
    readonly donors: FieldRef<"Fundraiser", 'Int'>
    readonly daysLeft: FieldRef<"Fundraiser", 'Int'>
    readonly campaignId: FieldRef<"Fundraiser", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Fundraiser findUnique
   */
  export type FundraiserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fundraiser
     */
    select?: FundraiserSelect<ExtArgs> | null
    /**
     * Filter, which Fundraiser to fetch.
     */
    where: FundraiserWhereUniqueInput
  }

  /**
   * Fundraiser findUniqueOrThrow
   */
  export type FundraiserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fundraiser
     */
    select?: FundraiserSelect<ExtArgs> | null
    /**
     * Filter, which Fundraiser to fetch.
     */
    where: FundraiserWhereUniqueInput
  }

  /**
   * Fundraiser findFirst
   */
  export type FundraiserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fundraiser
     */
    select?: FundraiserSelect<ExtArgs> | null
    /**
     * Filter, which Fundraiser to fetch.
     */
    where?: FundraiserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fundraisers to fetch.
     */
    orderBy?: FundraiserOrderByWithRelationInput | FundraiserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Fundraisers.
     */
    cursor?: FundraiserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fundraisers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fundraisers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Fundraisers.
     */
    distinct?: FundraiserScalarFieldEnum | FundraiserScalarFieldEnum[]
  }

  /**
   * Fundraiser findFirstOrThrow
   */
  export type FundraiserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fundraiser
     */
    select?: FundraiserSelect<ExtArgs> | null
    /**
     * Filter, which Fundraiser to fetch.
     */
    where?: FundraiserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fundraisers to fetch.
     */
    orderBy?: FundraiserOrderByWithRelationInput | FundraiserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Fundraisers.
     */
    cursor?: FundraiserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fundraisers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fundraisers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Fundraisers.
     */
    distinct?: FundraiserScalarFieldEnum | FundraiserScalarFieldEnum[]
  }

  /**
   * Fundraiser findMany
   */
  export type FundraiserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fundraiser
     */
    select?: FundraiserSelect<ExtArgs> | null
    /**
     * Filter, which Fundraisers to fetch.
     */
    where?: FundraiserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fundraisers to fetch.
     */
    orderBy?: FundraiserOrderByWithRelationInput | FundraiserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Fundraisers.
     */
    cursor?: FundraiserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fundraisers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fundraisers.
     */
    skip?: number
    distinct?: FundraiserScalarFieldEnum | FundraiserScalarFieldEnum[]
  }

  /**
   * Fundraiser create
   */
  export type FundraiserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fundraiser
     */
    select?: FundraiserSelect<ExtArgs> | null
    /**
     * The data needed to create a Fundraiser.
     */
    data: XOR<FundraiserCreateInput, FundraiserUncheckedCreateInput>
  }

  /**
   * Fundraiser createMany
   */
  export type FundraiserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Fundraisers.
     */
    data: FundraiserCreateManyInput | FundraiserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Fundraiser createManyAndReturn
   */
  export type FundraiserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fundraiser
     */
    select?: FundraiserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Fundraisers.
     */
    data: FundraiserCreateManyInput | FundraiserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Fundraiser update
   */
  export type FundraiserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fundraiser
     */
    select?: FundraiserSelect<ExtArgs> | null
    /**
     * The data needed to update a Fundraiser.
     */
    data: XOR<FundraiserUpdateInput, FundraiserUncheckedUpdateInput>
    /**
     * Choose, which Fundraiser to update.
     */
    where: FundraiserWhereUniqueInput
  }

  /**
   * Fundraiser updateMany
   */
  export type FundraiserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Fundraisers.
     */
    data: XOR<FundraiserUpdateManyMutationInput, FundraiserUncheckedUpdateManyInput>
    /**
     * Filter which Fundraisers to update
     */
    where?: FundraiserWhereInput
  }

  /**
   * Fundraiser upsert
   */
  export type FundraiserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fundraiser
     */
    select?: FundraiserSelect<ExtArgs> | null
    /**
     * The filter to search for the Fundraiser to update in case it exists.
     */
    where: FundraiserWhereUniqueInput
    /**
     * In case the Fundraiser found by the `where` argument doesn't exist, create a new Fundraiser with this data.
     */
    create: XOR<FundraiserCreateInput, FundraiserUncheckedCreateInput>
    /**
     * In case the Fundraiser was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FundraiserUpdateInput, FundraiserUncheckedUpdateInput>
  }

  /**
   * Fundraiser delete
   */
  export type FundraiserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fundraiser
     */
    select?: FundraiserSelect<ExtArgs> | null
    /**
     * Filter which Fundraiser to delete.
     */
    where: FundraiserWhereUniqueInput
  }

  /**
   * Fundraiser deleteMany
   */
  export type FundraiserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Fundraisers to delete
     */
    where?: FundraiserWhereInput
  }

  /**
   * Fundraiser without action
   */
  export type FundraiserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fundraiser
     */
    select?: FundraiserSelect<ExtArgs> | null
  }


  /**
   * Model Cause
   */

  export type AggregateCause = {
    _count: CauseCountAggregateOutputType | null
    _avg: CauseAvgAggregateOutputType | null
    _sum: CauseSumAggregateOutputType | null
    _min: CauseMinAggregateOutputType | null
    _max: CauseMaxAggregateOutputType | null
  }

  export type CauseAvgAggregateOutputType = {
    id: number | null
    price: number | null
  }

  export type CauseSumAggregateOutputType = {
    id: number | null
    price: number | null
  }

  export type CauseMinAggregateOutputType = {
    id: number | null
    slug: string | null
    title: string | null
    category: string | null
    price: number | null
    unit: string | null
    description: string | null
    whatIsGiven: string | null
    sliderImages: string | null
    gridImages: string | null
  }

  export type CauseMaxAggregateOutputType = {
    id: number | null
    slug: string | null
    title: string | null
    category: string | null
    price: number | null
    unit: string | null
    description: string | null
    whatIsGiven: string | null
    sliderImages: string | null
    gridImages: string | null
  }

  export type CauseCountAggregateOutputType = {
    id: number
    slug: number
    title: number
    category: number
    price: number
    unit: number
    description: number
    whatIsGiven: number
    sliderImages: number
    gridImages: number
    _all: number
  }


  export type CauseAvgAggregateInputType = {
    id?: true
    price?: true
  }

  export type CauseSumAggregateInputType = {
    id?: true
    price?: true
  }

  export type CauseMinAggregateInputType = {
    id?: true
    slug?: true
    title?: true
    category?: true
    price?: true
    unit?: true
    description?: true
    whatIsGiven?: true
    sliderImages?: true
    gridImages?: true
  }

  export type CauseMaxAggregateInputType = {
    id?: true
    slug?: true
    title?: true
    category?: true
    price?: true
    unit?: true
    description?: true
    whatIsGiven?: true
    sliderImages?: true
    gridImages?: true
  }

  export type CauseCountAggregateInputType = {
    id?: true
    slug?: true
    title?: true
    category?: true
    price?: true
    unit?: true
    description?: true
    whatIsGiven?: true
    sliderImages?: true
    gridImages?: true
    _all?: true
  }

  export type CauseAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Cause to aggregate.
     */
    where?: CauseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Causes to fetch.
     */
    orderBy?: CauseOrderByWithRelationInput | CauseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CauseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Causes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Causes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Causes
    **/
    _count?: true | CauseCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CauseAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CauseSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CauseMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CauseMaxAggregateInputType
  }

  export type GetCauseAggregateType<T extends CauseAggregateArgs> = {
        [P in keyof T & keyof AggregateCause]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCause[P]>
      : GetScalarType<T[P], AggregateCause[P]>
  }




  export type CauseGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CauseWhereInput
    orderBy?: CauseOrderByWithAggregationInput | CauseOrderByWithAggregationInput[]
    by: CauseScalarFieldEnum[] | CauseScalarFieldEnum
    having?: CauseScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CauseCountAggregateInputType | true
    _avg?: CauseAvgAggregateInputType
    _sum?: CauseSumAggregateInputType
    _min?: CauseMinAggregateInputType
    _max?: CauseMaxAggregateInputType
  }

  export type CauseGroupByOutputType = {
    id: number
    slug: string
    title: string
    category: string
    price: number
    unit: string
    description: string
    whatIsGiven: string
    sliderImages: string
    gridImages: string
    _count: CauseCountAggregateOutputType | null
    _avg: CauseAvgAggregateOutputType | null
    _sum: CauseSumAggregateOutputType | null
    _min: CauseMinAggregateOutputType | null
    _max: CauseMaxAggregateOutputType | null
  }

  type GetCauseGroupByPayload<T extends CauseGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CauseGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CauseGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CauseGroupByOutputType[P]>
            : GetScalarType<T[P], CauseGroupByOutputType[P]>
        }
      >
    >


  export type CauseSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slug?: boolean
    title?: boolean
    category?: boolean
    price?: boolean
    unit?: boolean
    description?: boolean
    whatIsGiven?: boolean
    sliderImages?: boolean
    gridImages?: boolean
  }, ExtArgs["result"]["cause"]>

  export type CauseSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slug?: boolean
    title?: boolean
    category?: boolean
    price?: boolean
    unit?: boolean
    description?: boolean
    whatIsGiven?: boolean
    sliderImages?: boolean
    gridImages?: boolean
  }, ExtArgs["result"]["cause"]>

  export type CauseSelectScalar = {
    id?: boolean
    slug?: boolean
    title?: boolean
    category?: boolean
    price?: boolean
    unit?: boolean
    description?: boolean
    whatIsGiven?: boolean
    sliderImages?: boolean
    gridImages?: boolean
  }


  export type $CausePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Cause"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      slug: string
      title: string
      category: string
      price: number
      unit: string
      description: string
      whatIsGiven: string
      sliderImages: string
      gridImages: string
    }, ExtArgs["result"]["cause"]>
    composites: {}
  }

  type CauseGetPayload<S extends boolean | null | undefined | CauseDefaultArgs> = $Result.GetResult<Prisma.$CausePayload, S>

  type CauseCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<CauseFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: CauseCountAggregateInputType | true
    }

  export interface CauseDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Cause'], meta: { name: 'Cause' } }
    /**
     * Find zero or one Cause that matches the filter.
     * @param {CauseFindUniqueArgs} args - Arguments to find a Cause
     * @example
     * // Get one Cause
     * const cause = await prisma.cause.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CauseFindUniqueArgs>(args: SelectSubset<T, CauseFindUniqueArgs<ExtArgs>>): Prisma__CauseClient<$Result.GetResult<Prisma.$CausePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Cause that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {CauseFindUniqueOrThrowArgs} args - Arguments to find a Cause
     * @example
     * // Get one Cause
     * const cause = await prisma.cause.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CauseFindUniqueOrThrowArgs>(args: SelectSubset<T, CauseFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CauseClient<$Result.GetResult<Prisma.$CausePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Cause that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CauseFindFirstArgs} args - Arguments to find a Cause
     * @example
     * // Get one Cause
     * const cause = await prisma.cause.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CauseFindFirstArgs>(args?: SelectSubset<T, CauseFindFirstArgs<ExtArgs>>): Prisma__CauseClient<$Result.GetResult<Prisma.$CausePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Cause that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CauseFindFirstOrThrowArgs} args - Arguments to find a Cause
     * @example
     * // Get one Cause
     * const cause = await prisma.cause.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CauseFindFirstOrThrowArgs>(args?: SelectSubset<T, CauseFindFirstOrThrowArgs<ExtArgs>>): Prisma__CauseClient<$Result.GetResult<Prisma.$CausePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Causes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CauseFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Causes
     * const causes = await prisma.cause.findMany()
     * 
     * // Get first 10 Causes
     * const causes = await prisma.cause.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const causeWithIdOnly = await prisma.cause.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CauseFindManyArgs>(args?: SelectSubset<T, CauseFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CausePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Cause.
     * @param {CauseCreateArgs} args - Arguments to create a Cause.
     * @example
     * // Create one Cause
     * const Cause = await prisma.cause.create({
     *   data: {
     *     // ... data to create a Cause
     *   }
     * })
     * 
     */
    create<T extends CauseCreateArgs>(args: SelectSubset<T, CauseCreateArgs<ExtArgs>>): Prisma__CauseClient<$Result.GetResult<Prisma.$CausePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Causes.
     * @param {CauseCreateManyArgs} args - Arguments to create many Causes.
     * @example
     * // Create many Causes
     * const cause = await prisma.cause.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CauseCreateManyArgs>(args?: SelectSubset<T, CauseCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Causes and returns the data saved in the database.
     * @param {CauseCreateManyAndReturnArgs} args - Arguments to create many Causes.
     * @example
     * // Create many Causes
     * const cause = await prisma.cause.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Causes and only return the `id`
     * const causeWithIdOnly = await prisma.cause.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CauseCreateManyAndReturnArgs>(args?: SelectSubset<T, CauseCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CausePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Cause.
     * @param {CauseDeleteArgs} args - Arguments to delete one Cause.
     * @example
     * // Delete one Cause
     * const Cause = await prisma.cause.delete({
     *   where: {
     *     // ... filter to delete one Cause
     *   }
     * })
     * 
     */
    delete<T extends CauseDeleteArgs>(args: SelectSubset<T, CauseDeleteArgs<ExtArgs>>): Prisma__CauseClient<$Result.GetResult<Prisma.$CausePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Cause.
     * @param {CauseUpdateArgs} args - Arguments to update one Cause.
     * @example
     * // Update one Cause
     * const cause = await prisma.cause.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CauseUpdateArgs>(args: SelectSubset<T, CauseUpdateArgs<ExtArgs>>): Prisma__CauseClient<$Result.GetResult<Prisma.$CausePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Causes.
     * @param {CauseDeleteManyArgs} args - Arguments to filter Causes to delete.
     * @example
     * // Delete a few Causes
     * const { count } = await prisma.cause.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CauseDeleteManyArgs>(args?: SelectSubset<T, CauseDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Causes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CauseUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Causes
     * const cause = await prisma.cause.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CauseUpdateManyArgs>(args: SelectSubset<T, CauseUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Cause.
     * @param {CauseUpsertArgs} args - Arguments to update or create a Cause.
     * @example
     * // Update or create a Cause
     * const cause = await prisma.cause.upsert({
     *   create: {
     *     // ... data to create a Cause
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Cause we want to update
     *   }
     * })
     */
    upsert<T extends CauseUpsertArgs>(args: SelectSubset<T, CauseUpsertArgs<ExtArgs>>): Prisma__CauseClient<$Result.GetResult<Prisma.$CausePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Causes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CauseCountArgs} args - Arguments to filter Causes to count.
     * @example
     * // Count the number of Causes
     * const count = await prisma.cause.count({
     *   where: {
     *     // ... the filter for the Causes we want to count
     *   }
     * })
    **/
    count<T extends CauseCountArgs>(
      args?: Subset<T, CauseCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CauseCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Cause.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CauseAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CauseAggregateArgs>(args: Subset<T, CauseAggregateArgs>): Prisma.PrismaPromise<GetCauseAggregateType<T>>

    /**
     * Group by Cause.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CauseGroupByArgs} args - Group by arguments.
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
      T extends CauseGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CauseGroupByArgs['orderBy'] }
        : { orderBy?: CauseGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, CauseGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCauseGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Cause model
   */
  readonly fields: CauseFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Cause.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CauseClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the Cause model
   */ 
  interface CauseFieldRefs {
    readonly id: FieldRef<"Cause", 'Int'>
    readonly slug: FieldRef<"Cause", 'String'>
    readonly title: FieldRef<"Cause", 'String'>
    readonly category: FieldRef<"Cause", 'String'>
    readonly price: FieldRef<"Cause", 'Float'>
    readonly unit: FieldRef<"Cause", 'String'>
    readonly description: FieldRef<"Cause", 'String'>
    readonly whatIsGiven: FieldRef<"Cause", 'String'>
    readonly sliderImages: FieldRef<"Cause", 'String'>
    readonly gridImages: FieldRef<"Cause", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Cause findUnique
   */
  export type CauseFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cause
     */
    select?: CauseSelect<ExtArgs> | null
    /**
     * Filter, which Cause to fetch.
     */
    where: CauseWhereUniqueInput
  }

  /**
   * Cause findUniqueOrThrow
   */
  export type CauseFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cause
     */
    select?: CauseSelect<ExtArgs> | null
    /**
     * Filter, which Cause to fetch.
     */
    where: CauseWhereUniqueInput
  }

  /**
   * Cause findFirst
   */
  export type CauseFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cause
     */
    select?: CauseSelect<ExtArgs> | null
    /**
     * Filter, which Cause to fetch.
     */
    where?: CauseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Causes to fetch.
     */
    orderBy?: CauseOrderByWithRelationInput | CauseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Causes.
     */
    cursor?: CauseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Causes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Causes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Causes.
     */
    distinct?: CauseScalarFieldEnum | CauseScalarFieldEnum[]
  }

  /**
   * Cause findFirstOrThrow
   */
  export type CauseFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cause
     */
    select?: CauseSelect<ExtArgs> | null
    /**
     * Filter, which Cause to fetch.
     */
    where?: CauseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Causes to fetch.
     */
    orderBy?: CauseOrderByWithRelationInput | CauseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Causes.
     */
    cursor?: CauseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Causes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Causes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Causes.
     */
    distinct?: CauseScalarFieldEnum | CauseScalarFieldEnum[]
  }

  /**
   * Cause findMany
   */
  export type CauseFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cause
     */
    select?: CauseSelect<ExtArgs> | null
    /**
     * Filter, which Causes to fetch.
     */
    where?: CauseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Causes to fetch.
     */
    orderBy?: CauseOrderByWithRelationInput | CauseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Causes.
     */
    cursor?: CauseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Causes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Causes.
     */
    skip?: number
    distinct?: CauseScalarFieldEnum | CauseScalarFieldEnum[]
  }

  /**
   * Cause create
   */
  export type CauseCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cause
     */
    select?: CauseSelect<ExtArgs> | null
    /**
     * The data needed to create a Cause.
     */
    data: XOR<CauseCreateInput, CauseUncheckedCreateInput>
  }

  /**
   * Cause createMany
   */
  export type CauseCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Causes.
     */
    data: CauseCreateManyInput | CauseCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Cause createManyAndReturn
   */
  export type CauseCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cause
     */
    select?: CauseSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Causes.
     */
    data: CauseCreateManyInput | CauseCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Cause update
   */
  export type CauseUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cause
     */
    select?: CauseSelect<ExtArgs> | null
    /**
     * The data needed to update a Cause.
     */
    data: XOR<CauseUpdateInput, CauseUncheckedUpdateInput>
    /**
     * Choose, which Cause to update.
     */
    where: CauseWhereUniqueInput
  }

  /**
   * Cause updateMany
   */
  export type CauseUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Causes.
     */
    data: XOR<CauseUpdateManyMutationInput, CauseUncheckedUpdateManyInput>
    /**
     * Filter which Causes to update
     */
    where?: CauseWhereInput
  }

  /**
   * Cause upsert
   */
  export type CauseUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cause
     */
    select?: CauseSelect<ExtArgs> | null
    /**
     * The filter to search for the Cause to update in case it exists.
     */
    where: CauseWhereUniqueInput
    /**
     * In case the Cause found by the `where` argument doesn't exist, create a new Cause with this data.
     */
    create: XOR<CauseCreateInput, CauseUncheckedCreateInput>
    /**
     * In case the Cause was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CauseUpdateInput, CauseUncheckedUpdateInput>
  }

  /**
   * Cause delete
   */
  export type CauseDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cause
     */
    select?: CauseSelect<ExtArgs> | null
    /**
     * Filter which Cause to delete.
     */
    where: CauseWhereUniqueInput
  }

  /**
   * Cause deleteMany
   */
  export type CauseDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Causes to delete
     */
    where?: CauseWhereInput
  }

  /**
   * Cause without action
   */
  export type CauseDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cause
     */
    select?: CauseSelect<ExtArgs> | null
  }


  /**
   * Model BeneficiaryAnalytics
   */

  export type AggregateBeneficiaryAnalytics = {
    _count: BeneficiaryAnalyticsCountAggregateOutputType | null
    _avg: BeneficiaryAnalyticsAvgAggregateOutputType | null
    _sum: BeneficiaryAnalyticsSumAggregateOutputType | null
    _min: BeneficiaryAnalyticsMinAggregateOutputType | null
    _max: BeneficiaryAnalyticsMaxAggregateOutputType | null
  }

  export type BeneficiaryAnalyticsAvgAggregateOutputType = {
    id: number | null
    projectsSupported: number | null
    beneficiariesHelped: number | null
    familiesSupported: number | null
    childrenEducated: number | null
    patientsTreated: number | null
    mealsServed: number | null
    treesPlanted: number | null
    animalsRescued: number | null
    scholarshipsGiven: number | null
    womenEmpowered: number | null
  }

  export type BeneficiaryAnalyticsSumAggregateOutputType = {
    id: number | null
    projectsSupported: number | null
    beneficiariesHelped: number | null
    familiesSupported: number | null
    childrenEducated: number | null
    patientsTreated: number | null
    mealsServed: number | null
    treesPlanted: number | null
    animalsRescued: number | null
    scholarshipsGiven: number | null
    womenEmpowered: number | null
  }

  export type BeneficiaryAnalyticsMinAggregateOutputType = {
    id: number | null
    projectsSupported: number | null
    beneficiariesHelped: number | null
    familiesSupported: number | null
    childrenEducated: number | null
    patientsTreated: number | null
    mealsServed: number | null
    treesPlanted: number | null
    animalsRescued: number | null
    scholarshipsGiven: number | null
    womenEmpowered: number | null
    updatedAt: Date | null
  }

  export type BeneficiaryAnalyticsMaxAggregateOutputType = {
    id: number | null
    projectsSupported: number | null
    beneficiariesHelped: number | null
    familiesSupported: number | null
    childrenEducated: number | null
    patientsTreated: number | null
    mealsServed: number | null
    treesPlanted: number | null
    animalsRescued: number | null
    scholarshipsGiven: number | null
    womenEmpowered: number | null
    updatedAt: Date | null
  }

  export type BeneficiaryAnalyticsCountAggregateOutputType = {
    id: number
    projectsSupported: number
    beneficiariesHelped: number
    familiesSupported: number
    childrenEducated: number
    patientsTreated: number
    mealsServed: number
    treesPlanted: number
    animalsRescued: number
    scholarshipsGiven: number
    womenEmpowered: number
    updatedAt: number
    _all: number
  }


  export type BeneficiaryAnalyticsAvgAggregateInputType = {
    id?: true
    projectsSupported?: true
    beneficiariesHelped?: true
    familiesSupported?: true
    childrenEducated?: true
    patientsTreated?: true
    mealsServed?: true
    treesPlanted?: true
    animalsRescued?: true
    scholarshipsGiven?: true
    womenEmpowered?: true
  }

  export type BeneficiaryAnalyticsSumAggregateInputType = {
    id?: true
    projectsSupported?: true
    beneficiariesHelped?: true
    familiesSupported?: true
    childrenEducated?: true
    patientsTreated?: true
    mealsServed?: true
    treesPlanted?: true
    animalsRescued?: true
    scholarshipsGiven?: true
    womenEmpowered?: true
  }

  export type BeneficiaryAnalyticsMinAggregateInputType = {
    id?: true
    projectsSupported?: true
    beneficiariesHelped?: true
    familiesSupported?: true
    childrenEducated?: true
    patientsTreated?: true
    mealsServed?: true
    treesPlanted?: true
    animalsRescued?: true
    scholarshipsGiven?: true
    womenEmpowered?: true
    updatedAt?: true
  }

  export type BeneficiaryAnalyticsMaxAggregateInputType = {
    id?: true
    projectsSupported?: true
    beneficiariesHelped?: true
    familiesSupported?: true
    childrenEducated?: true
    patientsTreated?: true
    mealsServed?: true
    treesPlanted?: true
    animalsRescued?: true
    scholarshipsGiven?: true
    womenEmpowered?: true
    updatedAt?: true
  }

  export type BeneficiaryAnalyticsCountAggregateInputType = {
    id?: true
    projectsSupported?: true
    beneficiariesHelped?: true
    familiesSupported?: true
    childrenEducated?: true
    patientsTreated?: true
    mealsServed?: true
    treesPlanted?: true
    animalsRescued?: true
    scholarshipsGiven?: true
    womenEmpowered?: true
    updatedAt?: true
    _all?: true
  }

  export type BeneficiaryAnalyticsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BeneficiaryAnalytics to aggregate.
     */
    where?: BeneficiaryAnalyticsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BeneficiaryAnalytics to fetch.
     */
    orderBy?: BeneficiaryAnalyticsOrderByWithRelationInput | BeneficiaryAnalyticsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BeneficiaryAnalyticsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BeneficiaryAnalytics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BeneficiaryAnalytics.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned BeneficiaryAnalytics
    **/
    _count?: true | BeneficiaryAnalyticsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BeneficiaryAnalyticsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BeneficiaryAnalyticsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BeneficiaryAnalyticsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BeneficiaryAnalyticsMaxAggregateInputType
  }

  export type GetBeneficiaryAnalyticsAggregateType<T extends BeneficiaryAnalyticsAggregateArgs> = {
        [P in keyof T & keyof AggregateBeneficiaryAnalytics]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBeneficiaryAnalytics[P]>
      : GetScalarType<T[P], AggregateBeneficiaryAnalytics[P]>
  }




  export type BeneficiaryAnalyticsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BeneficiaryAnalyticsWhereInput
    orderBy?: BeneficiaryAnalyticsOrderByWithAggregationInput | BeneficiaryAnalyticsOrderByWithAggregationInput[]
    by: BeneficiaryAnalyticsScalarFieldEnum[] | BeneficiaryAnalyticsScalarFieldEnum
    having?: BeneficiaryAnalyticsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BeneficiaryAnalyticsCountAggregateInputType | true
    _avg?: BeneficiaryAnalyticsAvgAggregateInputType
    _sum?: BeneficiaryAnalyticsSumAggregateInputType
    _min?: BeneficiaryAnalyticsMinAggregateInputType
    _max?: BeneficiaryAnalyticsMaxAggregateInputType
  }

  export type BeneficiaryAnalyticsGroupByOutputType = {
    id: number
    projectsSupported: number
    beneficiariesHelped: number
    familiesSupported: number
    childrenEducated: number
    patientsTreated: number
    mealsServed: number
    treesPlanted: number
    animalsRescued: number
    scholarshipsGiven: number
    womenEmpowered: number
    updatedAt: Date
    _count: BeneficiaryAnalyticsCountAggregateOutputType | null
    _avg: BeneficiaryAnalyticsAvgAggregateOutputType | null
    _sum: BeneficiaryAnalyticsSumAggregateOutputType | null
    _min: BeneficiaryAnalyticsMinAggregateOutputType | null
    _max: BeneficiaryAnalyticsMaxAggregateOutputType | null
  }

  type GetBeneficiaryAnalyticsGroupByPayload<T extends BeneficiaryAnalyticsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BeneficiaryAnalyticsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BeneficiaryAnalyticsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BeneficiaryAnalyticsGroupByOutputType[P]>
            : GetScalarType<T[P], BeneficiaryAnalyticsGroupByOutputType[P]>
        }
      >
    >


  export type BeneficiaryAnalyticsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectsSupported?: boolean
    beneficiariesHelped?: boolean
    familiesSupported?: boolean
    childrenEducated?: boolean
    patientsTreated?: boolean
    mealsServed?: boolean
    treesPlanted?: boolean
    animalsRescued?: boolean
    scholarshipsGiven?: boolean
    womenEmpowered?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["beneficiaryAnalytics"]>

  export type BeneficiaryAnalyticsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectsSupported?: boolean
    beneficiariesHelped?: boolean
    familiesSupported?: boolean
    childrenEducated?: boolean
    patientsTreated?: boolean
    mealsServed?: boolean
    treesPlanted?: boolean
    animalsRescued?: boolean
    scholarshipsGiven?: boolean
    womenEmpowered?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["beneficiaryAnalytics"]>

  export type BeneficiaryAnalyticsSelectScalar = {
    id?: boolean
    projectsSupported?: boolean
    beneficiariesHelped?: boolean
    familiesSupported?: boolean
    childrenEducated?: boolean
    patientsTreated?: boolean
    mealsServed?: boolean
    treesPlanted?: boolean
    animalsRescued?: boolean
    scholarshipsGiven?: boolean
    womenEmpowered?: boolean
    updatedAt?: boolean
  }


  export type $BeneficiaryAnalyticsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "BeneficiaryAnalytics"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      projectsSupported: number
      beneficiariesHelped: number
      familiesSupported: number
      childrenEducated: number
      patientsTreated: number
      mealsServed: number
      treesPlanted: number
      animalsRescued: number
      scholarshipsGiven: number
      womenEmpowered: number
      updatedAt: Date
    }, ExtArgs["result"]["beneficiaryAnalytics"]>
    composites: {}
  }

  type BeneficiaryAnalyticsGetPayload<S extends boolean | null | undefined | BeneficiaryAnalyticsDefaultArgs> = $Result.GetResult<Prisma.$BeneficiaryAnalyticsPayload, S>

  type BeneficiaryAnalyticsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<BeneficiaryAnalyticsFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: BeneficiaryAnalyticsCountAggregateInputType | true
    }

  export interface BeneficiaryAnalyticsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['BeneficiaryAnalytics'], meta: { name: 'BeneficiaryAnalytics' } }
    /**
     * Find zero or one BeneficiaryAnalytics that matches the filter.
     * @param {BeneficiaryAnalyticsFindUniqueArgs} args - Arguments to find a BeneficiaryAnalytics
     * @example
     * // Get one BeneficiaryAnalytics
     * const beneficiaryAnalytics = await prisma.beneficiaryAnalytics.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BeneficiaryAnalyticsFindUniqueArgs>(args: SelectSubset<T, BeneficiaryAnalyticsFindUniqueArgs<ExtArgs>>): Prisma__BeneficiaryAnalyticsClient<$Result.GetResult<Prisma.$BeneficiaryAnalyticsPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one BeneficiaryAnalytics that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {BeneficiaryAnalyticsFindUniqueOrThrowArgs} args - Arguments to find a BeneficiaryAnalytics
     * @example
     * // Get one BeneficiaryAnalytics
     * const beneficiaryAnalytics = await prisma.beneficiaryAnalytics.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BeneficiaryAnalyticsFindUniqueOrThrowArgs>(args: SelectSubset<T, BeneficiaryAnalyticsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BeneficiaryAnalyticsClient<$Result.GetResult<Prisma.$BeneficiaryAnalyticsPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first BeneficiaryAnalytics that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BeneficiaryAnalyticsFindFirstArgs} args - Arguments to find a BeneficiaryAnalytics
     * @example
     * // Get one BeneficiaryAnalytics
     * const beneficiaryAnalytics = await prisma.beneficiaryAnalytics.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BeneficiaryAnalyticsFindFirstArgs>(args?: SelectSubset<T, BeneficiaryAnalyticsFindFirstArgs<ExtArgs>>): Prisma__BeneficiaryAnalyticsClient<$Result.GetResult<Prisma.$BeneficiaryAnalyticsPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first BeneficiaryAnalytics that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BeneficiaryAnalyticsFindFirstOrThrowArgs} args - Arguments to find a BeneficiaryAnalytics
     * @example
     * // Get one BeneficiaryAnalytics
     * const beneficiaryAnalytics = await prisma.beneficiaryAnalytics.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BeneficiaryAnalyticsFindFirstOrThrowArgs>(args?: SelectSubset<T, BeneficiaryAnalyticsFindFirstOrThrowArgs<ExtArgs>>): Prisma__BeneficiaryAnalyticsClient<$Result.GetResult<Prisma.$BeneficiaryAnalyticsPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more BeneficiaryAnalytics that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BeneficiaryAnalyticsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all BeneficiaryAnalytics
     * const beneficiaryAnalytics = await prisma.beneficiaryAnalytics.findMany()
     * 
     * // Get first 10 BeneficiaryAnalytics
     * const beneficiaryAnalytics = await prisma.beneficiaryAnalytics.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const beneficiaryAnalyticsWithIdOnly = await prisma.beneficiaryAnalytics.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BeneficiaryAnalyticsFindManyArgs>(args?: SelectSubset<T, BeneficiaryAnalyticsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BeneficiaryAnalyticsPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a BeneficiaryAnalytics.
     * @param {BeneficiaryAnalyticsCreateArgs} args - Arguments to create a BeneficiaryAnalytics.
     * @example
     * // Create one BeneficiaryAnalytics
     * const BeneficiaryAnalytics = await prisma.beneficiaryAnalytics.create({
     *   data: {
     *     // ... data to create a BeneficiaryAnalytics
     *   }
     * })
     * 
     */
    create<T extends BeneficiaryAnalyticsCreateArgs>(args: SelectSubset<T, BeneficiaryAnalyticsCreateArgs<ExtArgs>>): Prisma__BeneficiaryAnalyticsClient<$Result.GetResult<Prisma.$BeneficiaryAnalyticsPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many BeneficiaryAnalytics.
     * @param {BeneficiaryAnalyticsCreateManyArgs} args - Arguments to create many BeneficiaryAnalytics.
     * @example
     * // Create many BeneficiaryAnalytics
     * const beneficiaryAnalytics = await prisma.beneficiaryAnalytics.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BeneficiaryAnalyticsCreateManyArgs>(args?: SelectSubset<T, BeneficiaryAnalyticsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many BeneficiaryAnalytics and returns the data saved in the database.
     * @param {BeneficiaryAnalyticsCreateManyAndReturnArgs} args - Arguments to create many BeneficiaryAnalytics.
     * @example
     * // Create many BeneficiaryAnalytics
     * const beneficiaryAnalytics = await prisma.beneficiaryAnalytics.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many BeneficiaryAnalytics and only return the `id`
     * const beneficiaryAnalyticsWithIdOnly = await prisma.beneficiaryAnalytics.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BeneficiaryAnalyticsCreateManyAndReturnArgs>(args?: SelectSubset<T, BeneficiaryAnalyticsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BeneficiaryAnalyticsPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a BeneficiaryAnalytics.
     * @param {BeneficiaryAnalyticsDeleteArgs} args - Arguments to delete one BeneficiaryAnalytics.
     * @example
     * // Delete one BeneficiaryAnalytics
     * const BeneficiaryAnalytics = await prisma.beneficiaryAnalytics.delete({
     *   where: {
     *     // ... filter to delete one BeneficiaryAnalytics
     *   }
     * })
     * 
     */
    delete<T extends BeneficiaryAnalyticsDeleteArgs>(args: SelectSubset<T, BeneficiaryAnalyticsDeleteArgs<ExtArgs>>): Prisma__BeneficiaryAnalyticsClient<$Result.GetResult<Prisma.$BeneficiaryAnalyticsPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one BeneficiaryAnalytics.
     * @param {BeneficiaryAnalyticsUpdateArgs} args - Arguments to update one BeneficiaryAnalytics.
     * @example
     * // Update one BeneficiaryAnalytics
     * const beneficiaryAnalytics = await prisma.beneficiaryAnalytics.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BeneficiaryAnalyticsUpdateArgs>(args: SelectSubset<T, BeneficiaryAnalyticsUpdateArgs<ExtArgs>>): Prisma__BeneficiaryAnalyticsClient<$Result.GetResult<Prisma.$BeneficiaryAnalyticsPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more BeneficiaryAnalytics.
     * @param {BeneficiaryAnalyticsDeleteManyArgs} args - Arguments to filter BeneficiaryAnalytics to delete.
     * @example
     * // Delete a few BeneficiaryAnalytics
     * const { count } = await prisma.beneficiaryAnalytics.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BeneficiaryAnalyticsDeleteManyArgs>(args?: SelectSubset<T, BeneficiaryAnalyticsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BeneficiaryAnalytics.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BeneficiaryAnalyticsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many BeneficiaryAnalytics
     * const beneficiaryAnalytics = await prisma.beneficiaryAnalytics.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BeneficiaryAnalyticsUpdateManyArgs>(args: SelectSubset<T, BeneficiaryAnalyticsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one BeneficiaryAnalytics.
     * @param {BeneficiaryAnalyticsUpsertArgs} args - Arguments to update or create a BeneficiaryAnalytics.
     * @example
     * // Update or create a BeneficiaryAnalytics
     * const beneficiaryAnalytics = await prisma.beneficiaryAnalytics.upsert({
     *   create: {
     *     // ... data to create a BeneficiaryAnalytics
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the BeneficiaryAnalytics we want to update
     *   }
     * })
     */
    upsert<T extends BeneficiaryAnalyticsUpsertArgs>(args: SelectSubset<T, BeneficiaryAnalyticsUpsertArgs<ExtArgs>>): Prisma__BeneficiaryAnalyticsClient<$Result.GetResult<Prisma.$BeneficiaryAnalyticsPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of BeneficiaryAnalytics.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BeneficiaryAnalyticsCountArgs} args - Arguments to filter BeneficiaryAnalytics to count.
     * @example
     * // Count the number of BeneficiaryAnalytics
     * const count = await prisma.beneficiaryAnalytics.count({
     *   where: {
     *     // ... the filter for the BeneficiaryAnalytics we want to count
     *   }
     * })
    **/
    count<T extends BeneficiaryAnalyticsCountArgs>(
      args?: Subset<T, BeneficiaryAnalyticsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BeneficiaryAnalyticsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a BeneficiaryAnalytics.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BeneficiaryAnalyticsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends BeneficiaryAnalyticsAggregateArgs>(args: Subset<T, BeneficiaryAnalyticsAggregateArgs>): Prisma.PrismaPromise<GetBeneficiaryAnalyticsAggregateType<T>>

    /**
     * Group by BeneficiaryAnalytics.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BeneficiaryAnalyticsGroupByArgs} args - Group by arguments.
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
      T extends BeneficiaryAnalyticsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BeneficiaryAnalyticsGroupByArgs['orderBy'] }
        : { orderBy?: BeneficiaryAnalyticsGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, BeneficiaryAnalyticsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBeneficiaryAnalyticsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the BeneficiaryAnalytics model
   */
  readonly fields: BeneficiaryAnalyticsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for BeneficiaryAnalytics.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BeneficiaryAnalyticsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the BeneficiaryAnalytics model
   */ 
  interface BeneficiaryAnalyticsFieldRefs {
    readonly id: FieldRef<"BeneficiaryAnalytics", 'Int'>
    readonly projectsSupported: FieldRef<"BeneficiaryAnalytics", 'Int'>
    readonly beneficiariesHelped: FieldRef<"BeneficiaryAnalytics", 'Int'>
    readonly familiesSupported: FieldRef<"BeneficiaryAnalytics", 'Int'>
    readonly childrenEducated: FieldRef<"BeneficiaryAnalytics", 'Int'>
    readonly patientsTreated: FieldRef<"BeneficiaryAnalytics", 'Int'>
    readonly mealsServed: FieldRef<"BeneficiaryAnalytics", 'Int'>
    readonly treesPlanted: FieldRef<"BeneficiaryAnalytics", 'Int'>
    readonly animalsRescued: FieldRef<"BeneficiaryAnalytics", 'Int'>
    readonly scholarshipsGiven: FieldRef<"BeneficiaryAnalytics", 'Int'>
    readonly womenEmpowered: FieldRef<"BeneficiaryAnalytics", 'Int'>
    readonly updatedAt: FieldRef<"BeneficiaryAnalytics", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * BeneficiaryAnalytics findUnique
   */
  export type BeneficiaryAnalyticsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BeneficiaryAnalytics
     */
    select?: BeneficiaryAnalyticsSelect<ExtArgs> | null
    /**
     * Filter, which BeneficiaryAnalytics to fetch.
     */
    where: BeneficiaryAnalyticsWhereUniqueInput
  }

  /**
   * BeneficiaryAnalytics findUniqueOrThrow
   */
  export type BeneficiaryAnalyticsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BeneficiaryAnalytics
     */
    select?: BeneficiaryAnalyticsSelect<ExtArgs> | null
    /**
     * Filter, which BeneficiaryAnalytics to fetch.
     */
    where: BeneficiaryAnalyticsWhereUniqueInput
  }

  /**
   * BeneficiaryAnalytics findFirst
   */
  export type BeneficiaryAnalyticsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BeneficiaryAnalytics
     */
    select?: BeneficiaryAnalyticsSelect<ExtArgs> | null
    /**
     * Filter, which BeneficiaryAnalytics to fetch.
     */
    where?: BeneficiaryAnalyticsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BeneficiaryAnalytics to fetch.
     */
    orderBy?: BeneficiaryAnalyticsOrderByWithRelationInput | BeneficiaryAnalyticsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BeneficiaryAnalytics.
     */
    cursor?: BeneficiaryAnalyticsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BeneficiaryAnalytics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BeneficiaryAnalytics.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BeneficiaryAnalytics.
     */
    distinct?: BeneficiaryAnalyticsScalarFieldEnum | BeneficiaryAnalyticsScalarFieldEnum[]
  }

  /**
   * BeneficiaryAnalytics findFirstOrThrow
   */
  export type BeneficiaryAnalyticsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BeneficiaryAnalytics
     */
    select?: BeneficiaryAnalyticsSelect<ExtArgs> | null
    /**
     * Filter, which BeneficiaryAnalytics to fetch.
     */
    where?: BeneficiaryAnalyticsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BeneficiaryAnalytics to fetch.
     */
    orderBy?: BeneficiaryAnalyticsOrderByWithRelationInput | BeneficiaryAnalyticsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BeneficiaryAnalytics.
     */
    cursor?: BeneficiaryAnalyticsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BeneficiaryAnalytics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BeneficiaryAnalytics.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BeneficiaryAnalytics.
     */
    distinct?: BeneficiaryAnalyticsScalarFieldEnum | BeneficiaryAnalyticsScalarFieldEnum[]
  }

  /**
   * BeneficiaryAnalytics findMany
   */
  export type BeneficiaryAnalyticsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BeneficiaryAnalytics
     */
    select?: BeneficiaryAnalyticsSelect<ExtArgs> | null
    /**
     * Filter, which BeneficiaryAnalytics to fetch.
     */
    where?: BeneficiaryAnalyticsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BeneficiaryAnalytics to fetch.
     */
    orderBy?: BeneficiaryAnalyticsOrderByWithRelationInput | BeneficiaryAnalyticsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing BeneficiaryAnalytics.
     */
    cursor?: BeneficiaryAnalyticsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BeneficiaryAnalytics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BeneficiaryAnalytics.
     */
    skip?: number
    distinct?: BeneficiaryAnalyticsScalarFieldEnum | BeneficiaryAnalyticsScalarFieldEnum[]
  }

  /**
   * BeneficiaryAnalytics create
   */
  export type BeneficiaryAnalyticsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BeneficiaryAnalytics
     */
    select?: BeneficiaryAnalyticsSelect<ExtArgs> | null
    /**
     * The data needed to create a BeneficiaryAnalytics.
     */
    data: XOR<BeneficiaryAnalyticsCreateInput, BeneficiaryAnalyticsUncheckedCreateInput>
  }

  /**
   * BeneficiaryAnalytics createMany
   */
  export type BeneficiaryAnalyticsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many BeneficiaryAnalytics.
     */
    data: BeneficiaryAnalyticsCreateManyInput | BeneficiaryAnalyticsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * BeneficiaryAnalytics createManyAndReturn
   */
  export type BeneficiaryAnalyticsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BeneficiaryAnalytics
     */
    select?: BeneficiaryAnalyticsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many BeneficiaryAnalytics.
     */
    data: BeneficiaryAnalyticsCreateManyInput | BeneficiaryAnalyticsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * BeneficiaryAnalytics update
   */
  export type BeneficiaryAnalyticsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BeneficiaryAnalytics
     */
    select?: BeneficiaryAnalyticsSelect<ExtArgs> | null
    /**
     * The data needed to update a BeneficiaryAnalytics.
     */
    data: XOR<BeneficiaryAnalyticsUpdateInput, BeneficiaryAnalyticsUncheckedUpdateInput>
    /**
     * Choose, which BeneficiaryAnalytics to update.
     */
    where: BeneficiaryAnalyticsWhereUniqueInput
  }

  /**
   * BeneficiaryAnalytics updateMany
   */
  export type BeneficiaryAnalyticsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update BeneficiaryAnalytics.
     */
    data: XOR<BeneficiaryAnalyticsUpdateManyMutationInput, BeneficiaryAnalyticsUncheckedUpdateManyInput>
    /**
     * Filter which BeneficiaryAnalytics to update
     */
    where?: BeneficiaryAnalyticsWhereInput
  }

  /**
   * BeneficiaryAnalytics upsert
   */
  export type BeneficiaryAnalyticsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BeneficiaryAnalytics
     */
    select?: BeneficiaryAnalyticsSelect<ExtArgs> | null
    /**
     * The filter to search for the BeneficiaryAnalytics to update in case it exists.
     */
    where: BeneficiaryAnalyticsWhereUniqueInput
    /**
     * In case the BeneficiaryAnalytics found by the `where` argument doesn't exist, create a new BeneficiaryAnalytics with this data.
     */
    create: XOR<BeneficiaryAnalyticsCreateInput, BeneficiaryAnalyticsUncheckedCreateInput>
    /**
     * In case the BeneficiaryAnalytics was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BeneficiaryAnalyticsUpdateInput, BeneficiaryAnalyticsUncheckedUpdateInput>
  }

  /**
   * BeneficiaryAnalytics delete
   */
  export type BeneficiaryAnalyticsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BeneficiaryAnalytics
     */
    select?: BeneficiaryAnalyticsSelect<ExtArgs> | null
    /**
     * Filter which BeneficiaryAnalytics to delete.
     */
    where: BeneficiaryAnalyticsWhereUniqueInput
  }

  /**
   * BeneficiaryAnalytics deleteMany
   */
  export type BeneficiaryAnalyticsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BeneficiaryAnalytics to delete
     */
    where?: BeneficiaryAnalyticsWhereInput
  }

  /**
   * BeneficiaryAnalytics without action
   */
  export type BeneficiaryAnalyticsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BeneficiaryAnalytics
     */
    select?: BeneficiaryAnalyticsSelect<ExtArgs> | null
  }


  /**
   * Model FinancialDashboard
   */

  export type AggregateFinancialDashboard = {
    _count: FinancialDashboardCountAggregateOutputType | null
    _avg: FinancialDashboardAvgAggregateOutputType | null
    _sum: FinancialDashboardSumAggregateOutputType | null
    _min: FinancialDashboardMinAggregateOutputType | null
    _max: FinancialDashboardMaxAggregateOutputType | null
  }

  export type FinancialDashboardAvgAggregateOutputType = {
    id: number | null
    fundsCollected: number | null
    platformFee: number | null
    gatewayCharges: number | null
    refunds: number | null
    pendingSettlements: number | null
    completedSettlements: number | null
    withdrawals: number | null
    netAmount: number | null
    taxReceipts: number | null
    receipts80G: number | null
    receiptsCSR: number | null
  }

  export type FinancialDashboardSumAggregateOutputType = {
    id: number | null
    fundsCollected: number | null
    platformFee: number | null
    gatewayCharges: number | null
    refunds: number | null
    pendingSettlements: number | null
    completedSettlements: number | null
    withdrawals: number | null
    netAmount: number | null
    taxReceipts: number | null
    receipts80G: number | null
    receiptsCSR: number | null
  }

  export type FinancialDashboardMinAggregateOutputType = {
    id: number | null
    fundsCollected: number | null
    platformFee: number | null
    gatewayCharges: number | null
    refunds: number | null
    pendingSettlements: number | null
    completedSettlements: number | null
    withdrawals: number | null
    netAmount: number | null
    taxReceipts: number | null
    receipts80G: number | null
    receiptsCSR: number | null
    updatedAt: Date | null
  }

  export type FinancialDashboardMaxAggregateOutputType = {
    id: number | null
    fundsCollected: number | null
    platformFee: number | null
    gatewayCharges: number | null
    refunds: number | null
    pendingSettlements: number | null
    completedSettlements: number | null
    withdrawals: number | null
    netAmount: number | null
    taxReceipts: number | null
    receipts80G: number | null
    receiptsCSR: number | null
    updatedAt: Date | null
  }

  export type FinancialDashboardCountAggregateOutputType = {
    id: number
    fundsCollected: number
    platformFee: number
    gatewayCharges: number
    refunds: number
    pendingSettlements: number
    completedSettlements: number
    withdrawals: number
    netAmount: number
    taxReceipts: number
    receipts80G: number
    receiptsCSR: number
    updatedAt: number
    _all: number
  }


  export type FinancialDashboardAvgAggregateInputType = {
    id?: true
    fundsCollected?: true
    platformFee?: true
    gatewayCharges?: true
    refunds?: true
    pendingSettlements?: true
    completedSettlements?: true
    withdrawals?: true
    netAmount?: true
    taxReceipts?: true
    receipts80G?: true
    receiptsCSR?: true
  }

  export type FinancialDashboardSumAggregateInputType = {
    id?: true
    fundsCollected?: true
    platformFee?: true
    gatewayCharges?: true
    refunds?: true
    pendingSettlements?: true
    completedSettlements?: true
    withdrawals?: true
    netAmount?: true
    taxReceipts?: true
    receipts80G?: true
    receiptsCSR?: true
  }

  export type FinancialDashboardMinAggregateInputType = {
    id?: true
    fundsCollected?: true
    platformFee?: true
    gatewayCharges?: true
    refunds?: true
    pendingSettlements?: true
    completedSettlements?: true
    withdrawals?: true
    netAmount?: true
    taxReceipts?: true
    receipts80G?: true
    receiptsCSR?: true
    updatedAt?: true
  }

  export type FinancialDashboardMaxAggregateInputType = {
    id?: true
    fundsCollected?: true
    platformFee?: true
    gatewayCharges?: true
    refunds?: true
    pendingSettlements?: true
    completedSettlements?: true
    withdrawals?: true
    netAmount?: true
    taxReceipts?: true
    receipts80G?: true
    receiptsCSR?: true
    updatedAt?: true
  }

  export type FinancialDashboardCountAggregateInputType = {
    id?: true
    fundsCollected?: true
    platformFee?: true
    gatewayCharges?: true
    refunds?: true
    pendingSettlements?: true
    completedSettlements?: true
    withdrawals?: true
    netAmount?: true
    taxReceipts?: true
    receipts80G?: true
    receiptsCSR?: true
    updatedAt?: true
    _all?: true
  }

  export type FinancialDashboardAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FinancialDashboard to aggregate.
     */
    where?: FinancialDashboardWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FinancialDashboards to fetch.
     */
    orderBy?: FinancialDashboardOrderByWithRelationInput | FinancialDashboardOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FinancialDashboardWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FinancialDashboards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FinancialDashboards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FinancialDashboards
    **/
    _count?: true | FinancialDashboardCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FinancialDashboardAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FinancialDashboardSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FinancialDashboardMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FinancialDashboardMaxAggregateInputType
  }

  export type GetFinancialDashboardAggregateType<T extends FinancialDashboardAggregateArgs> = {
        [P in keyof T & keyof AggregateFinancialDashboard]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFinancialDashboard[P]>
      : GetScalarType<T[P], AggregateFinancialDashboard[P]>
  }




  export type FinancialDashboardGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FinancialDashboardWhereInput
    orderBy?: FinancialDashboardOrderByWithAggregationInput | FinancialDashboardOrderByWithAggregationInput[]
    by: FinancialDashboardScalarFieldEnum[] | FinancialDashboardScalarFieldEnum
    having?: FinancialDashboardScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FinancialDashboardCountAggregateInputType | true
    _avg?: FinancialDashboardAvgAggregateInputType
    _sum?: FinancialDashboardSumAggregateInputType
    _min?: FinancialDashboardMinAggregateInputType
    _max?: FinancialDashboardMaxAggregateInputType
  }

  export type FinancialDashboardGroupByOutputType = {
    id: number
    fundsCollected: number
    platformFee: number
    gatewayCharges: number
    refunds: number
    pendingSettlements: number
    completedSettlements: number
    withdrawals: number
    netAmount: number
    taxReceipts: number
    receipts80G: number
    receiptsCSR: number
    updatedAt: Date
    _count: FinancialDashboardCountAggregateOutputType | null
    _avg: FinancialDashboardAvgAggregateOutputType | null
    _sum: FinancialDashboardSumAggregateOutputType | null
    _min: FinancialDashboardMinAggregateOutputType | null
    _max: FinancialDashboardMaxAggregateOutputType | null
  }

  type GetFinancialDashboardGroupByPayload<T extends FinancialDashboardGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FinancialDashboardGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FinancialDashboardGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FinancialDashboardGroupByOutputType[P]>
            : GetScalarType<T[P], FinancialDashboardGroupByOutputType[P]>
        }
      >
    >


  export type FinancialDashboardSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fundsCollected?: boolean
    platformFee?: boolean
    gatewayCharges?: boolean
    refunds?: boolean
    pendingSettlements?: boolean
    completedSettlements?: boolean
    withdrawals?: boolean
    netAmount?: boolean
    taxReceipts?: boolean
    receipts80G?: boolean
    receiptsCSR?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["financialDashboard"]>

  export type FinancialDashboardSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fundsCollected?: boolean
    platformFee?: boolean
    gatewayCharges?: boolean
    refunds?: boolean
    pendingSettlements?: boolean
    completedSettlements?: boolean
    withdrawals?: boolean
    netAmount?: boolean
    taxReceipts?: boolean
    receipts80G?: boolean
    receiptsCSR?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["financialDashboard"]>

  export type FinancialDashboardSelectScalar = {
    id?: boolean
    fundsCollected?: boolean
    platformFee?: boolean
    gatewayCharges?: boolean
    refunds?: boolean
    pendingSettlements?: boolean
    completedSettlements?: boolean
    withdrawals?: boolean
    netAmount?: boolean
    taxReceipts?: boolean
    receipts80G?: boolean
    receiptsCSR?: boolean
    updatedAt?: boolean
  }


  export type $FinancialDashboardPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FinancialDashboard"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      fundsCollected: number
      platformFee: number
      gatewayCharges: number
      refunds: number
      pendingSettlements: number
      completedSettlements: number
      withdrawals: number
      netAmount: number
      taxReceipts: number
      receipts80G: number
      receiptsCSR: number
      updatedAt: Date
    }, ExtArgs["result"]["financialDashboard"]>
    composites: {}
  }

  type FinancialDashboardGetPayload<S extends boolean | null | undefined | FinancialDashboardDefaultArgs> = $Result.GetResult<Prisma.$FinancialDashboardPayload, S>

  type FinancialDashboardCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<FinancialDashboardFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: FinancialDashboardCountAggregateInputType | true
    }

  export interface FinancialDashboardDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FinancialDashboard'], meta: { name: 'FinancialDashboard' } }
    /**
     * Find zero or one FinancialDashboard that matches the filter.
     * @param {FinancialDashboardFindUniqueArgs} args - Arguments to find a FinancialDashboard
     * @example
     * // Get one FinancialDashboard
     * const financialDashboard = await prisma.financialDashboard.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FinancialDashboardFindUniqueArgs>(args: SelectSubset<T, FinancialDashboardFindUniqueArgs<ExtArgs>>): Prisma__FinancialDashboardClient<$Result.GetResult<Prisma.$FinancialDashboardPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one FinancialDashboard that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {FinancialDashboardFindUniqueOrThrowArgs} args - Arguments to find a FinancialDashboard
     * @example
     * // Get one FinancialDashboard
     * const financialDashboard = await prisma.financialDashboard.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FinancialDashboardFindUniqueOrThrowArgs>(args: SelectSubset<T, FinancialDashboardFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FinancialDashboardClient<$Result.GetResult<Prisma.$FinancialDashboardPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first FinancialDashboard that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FinancialDashboardFindFirstArgs} args - Arguments to find a FinancialDashboard
     * @example
     * // Get one FinancialDashboard
     * const financialDashboard = await prisma.financialDashboard.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FinancialDashboardFindFirstArgs>(args?: SelectSubset<T, FinancialDashboardFindFirstArgs<ExtArgs>>): Prisma__FinancialDashboardClient<$Result.GetResult<Prisma.$FinancialDashboardPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first FinancialDashboard that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FinancialDashboardFindFirstOrThrowArgs} args - Arguments to find a FinancialDashboard
     * @example
     * // Get one FinancialDashboard
     * const financialDashboard = await prisma.financialDashboard.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FinancialDashboardFindFirstOrThrowArgs>(args?: SelectSubset<T, FinancialDashboardFindFirstOrThrowArgs<ExtArgs>>): Prisma__FinancialDashboardClient<$Result.GetResult<Prisma.$FinancialDashboardPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more FinancialDashboards that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FinancialDashboardFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FinancialDashboards
     * const financialDashboards = await prisma.financialDashboard.findMany()
     * 
     * // Get first 10 FinancialDashboards
     * const financialDashboards = await prisma.financialDashboard.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const financialDashboardWithIdOnly = await prisma.financialDashboard.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FinancialDashboardFindManyArgs>(args?: SelectSubset<T, FinancialDashboardFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FinancialDashboardPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a FinancialDashboard.
     * @param {FinancialDashboardCreateArgs} args - Arguments to create a FinancialDashboard.
     * @example
     * // Create one FinancialDashboard
     * const FinancialDashboard = await prisma.financialDashboard.create({
     *   data: {
     *     // ... data to create a FinancialDashboard
     *   }
     * })
     * 
     */
    create<T extends FinancialDashboardCreateArgs>(args: SelectSubset<T, FinancialDashboardCreateArgs<ExtArgs>>): Prisma__FinancialDashboardClient<$Result.GetResult<Prisma.$FinancialDashboardPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many FinancialDashboards.
     * @param {FinancialDashboardCreateManyArgs} args - Arguments to create many FinancialDashboards.
     * @example
     * // Create many FinancialDashboards
     * const financialDashboard = await prisma.financialDashboard.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FinancialDashboardCreateManyArgs>(args?: SelectSubset<T, FinancialDashboardCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FinancialDashboards and returns the data saved in the database.
     * @param {FinancialDashboardCreateManyAndReturnArgs} args - Arguments to create many FinancialDashboards.
     * @example
     * // Create many FinancialDashboards
     * const financialDashboard = await prisma.financialDashboard.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FinancialDashboards and only return the `id`
     * const financialDashboardWithIdOnly = await prisma.financialDashboard.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FinancialDashboardCreateManyAndReturnArgs>(args?: SelectSubset<T, FinancialDashboardCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FinancialDashboardPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a FinancialDashboard.
     * @param {FinancialDashboardDeleteArgs} args - Arguments to delete one FinancialDashboard.
     * @example
     * // Delete one FinancialDashboard
     * const FinancialDashboard = await prisma.financialDashboard.delete({
     *   where: {
     *     // ... filter to delete one FinancialDashboard
     *   }
     * })
     * 
     */
    delete<T extends FinancialDashboardDeleteArgs>(args: SelectSubset<T, FinancialDashboardDeleteArgs<ExtArgs>>): Prisma__FinancialDashboardClient<$Result.GetResult<Prisma.$FinancialDashboardPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one FinancialDashboard.
     * @param {FinancialDashboardUpdateArgs} args - Arguments to update one FinancialDashboard.
     * @example
     * // Update one FinancialDashboard
     * const financialDashboard = await prisma.financialDashboard.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FinancialDashboardUpdateArgs>(args: SelectSubset<T, FinancialDashboardUpdateArgs<ExtArgs>>): Prisma__FinancialDashboardClient<$Result.GetResult<Prisma.$FinancialDashboardPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more FinancialDashboards.
     * @param {FinancialDashboardDeleteManyArgs} args - Arguments to filter FinancialDashboards to delete.
     * @example
     * // Delete a few FinancialDashboards
     * const { count } = await prisma.financialDashboard.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FinancialDashboardDeleteManyArgs>(args?: SelectSubset<T, FinancialDashboardDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FinancialDashboards.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FinancialDashboardUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FinancialDashboards
     * const financialDashboard = await prisma.financialDashboard.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FinancialDashboardUpdateManyArgs>(args: SelectSubset<T, FinancialDashboardUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one FinancialDashboard.
     * @param {FinancialDashboardUpsertArgs} args - Arguments to update or create a FinancialDashboard.
     * @example
     * // Update or create a FinancialDashboard
     * const financialDashboard = await prisma.financialDashboard.upsert({
     *   create: {
     *     // ... data to create a FinancialDashboard
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FinancialDashboard we want to update
     *   }
     * })
     */
    upsert<T extends FinancialDashboardUpsertArgs>(args: SelectSubset<T, FinancialDashboardUpsertArgs<ExtArgs>>): Prisma__FinancialDashboardClient<$Result.GetResult<Prisma.$FinancialDashboardPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of FinancialDashboards.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FinancialDashboardCountArgs} args - Arguments to filter FinancialDashboards to count.
     * @example
     * // Count the number of FinancialDashboards
     * const count = await prisma.financialDashboard.count({
     *   where: {
     *     // ... the filter for the FinancialDashboards we want to count
     *   }
     * })
    **/
    count<T extends FinancialDashboardCountArgs>(
      args?: Subset<T, FinancialDashboardCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FinancialDashboardCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FinancialDashboard.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FinancialDashboardAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends FinancialDashboardAggregateArgs>(args: Subset<T, FinancialDashboardAggregateArgs>): Prisma.PrismaPromise<GetFinancialDashboardAggregateType<T>>

    /**
     * Group by FinancialDashboard.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FinancialDashboardGroupByArgs} args - Group by arguments.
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
      T extends FinancialDashboardGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FinancialDashboardGroupByArgs['orderBy'] }
        : { orderBy?: FinancialDashboardGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, FinancialDashboardGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFinancialDashboardGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FinancialDashboard model
   */
  readonly fields: FinancialDashboardFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FinancialDashboard.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FinancialDashboardClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the FinancialDashboard model
   */ 
  interface FinancialDashboardFieldRefs {
    readonly id: FieldRef<"FinancialDashboard", 'Int'>
    readonly fundsCollected: FieldRef<"FinancialDashboard", 'Float'>
    readonly platformFee: FieldRef<"FinancialDashboard", 'Float'>
    readonly gatewayCharges: FieldRef<"FinancialDashboard", 'Float'>
    readonly refunds: FieldRef<"FinancialDashboard", 'Float'>
    readonly pendingSettlements: FieldRef<"FinancialDashboard", 'Float'>
    readonly completedSettlements: FieldRef<"FinancialDashboard", 'Float'>
    readonly withdrawals: FieldRef<"FinancialDashboard", 'Float'>
    readonly netAmount: FieldRef<"FinancialDashboard", 'Float'>
    readonly taxReceipts: FieldRef<"FinancialDashboard", 'Int'>
    readonly receipts80G: FieldRef<"FinancialDashboard", 'Int'>
    readonly receiptsCSR: FieldRef<"FinancialDashboard", 'Int'>
    readonly updatedAt: FieldRef<"FinancialDashboard", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * FinancialDashboard findUnique
   */
  export type FinancialDashboardFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinancialDashboard
     */
    select?: FinancialDashboardSelect<ExtArgs> | null
    /**
     * Filter, which FinancialDashboard to fetch.
     */
    where: FinancialDashboardWhereUniqueInput
  }

  /**
   * FinancialDashboard findUniqueOrThrow
   */
  export type FinancialDashboardFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinancialDashboard
     */
    select?: FinancialDashboardSelect<ExtArgs> | null
    /**
     * Filter, which FinancialDashboard to fetch.
     */
    where: FinancialDashboardWhereUniqueInput
  }

  /**
   * FinancialDashboard findFirst
   */
  export type FinancialDashboardFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinancialDashboard
     */
    select?: FinancialDashboardSelect<ExtArgs> | null
    /**
     * Filter, which FinancialDashboard to fetch.
     */
    where?: FinancialDashboardWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FinancialDashboards to fetch.
     */
    orderBy?: FinancialDashboardOrderByWithRelationInput | FinancialDashboardOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FinancialDashboards.
     */
    cursor?: FinancialDashboardWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FinancialDashboards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FinancialDashboards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FinancialDashboards.
     */
    distinct?: FinancialDashboardScalarFieldEnum | FinancialDashboardScalarFieldEnum[]
  }

  /**
   * FinancialDashboard findFirstOrThrow
   */
  export type FinancialDashboardFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinancialDashboard
     */
    select?: FinancialDashboardSelect<ExtArgs> | null
    /**
     * Filter, which FinancialDashboard to fetch.
     */
    where?: FinancialDashboardWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FinancialDashboards to fetch.
     */
    orderBy?: FinancialDashboardOrderByWithRelationInput | FinancialDashboardOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FinancialDashboards.
     */
    cursor?: FinancialDashboardWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FinancialDashboards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FinancialDashboards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FinancialDashboards.
     */
    distinct?: FinancialDashboardScalarFieldEnum | FinancialDashboardScalarFieldEnum[]
  }

  /**
   * FinancialDashboard findMany
   */
  export type FinancialDashboardFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinancialDashboard
     */
    select?: FinancialDashboardSelect<ExtArgs> | null
    /**
     * Filter, which FinancialDashboards to fetch.
     */
    where?: FinancialDashboardWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FinancialDashboards to fetch.
     */
    orderBy?: FinancialDashboardOrderByWithRelationInput | FinancialDashboardOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FinancialDashboards.
     */
    cursor?: FinancialDashboardWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FinancialDashboards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FinancialDashboards.
     */
    skip?: number
    distinct?: FinancialDashboardScalarFieldEnum | FinancialDashboardScalarFieldEnum[]
  }

  /**
   * FinancialDashboard create
   */
  export type FinancialDashboardCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinancialDashboard
     */
    select?: FinancialDashboardSelect<ExtArgs> | null
    /**
     * The data needed to create a FinancialDashboard.
     */
    data: XOR<FinancialDashboardCreateInput, FinancialDashboardUncheckedCreateInput>
  }

  /**
   * FinancialDashboard createMany
   */
  export type FinancialDashboardCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FinancialDashboards.
     */
    data: FinancialDashboardCreateManyInput | FinancialDashboardCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FinancialDashboard createManyAndReturn
   */
  export type FinancialDashboardCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinancialDashboard
     */
    select?: FinancialDashboardSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many FinancialDashboards.
     */
    data: FinancialDashboardCreateManyInput | FinancialDashboardCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FinancialDashboard update
   */
  export type FinancialDashboardUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinancialDashboard
     */
    select?: FinancialDashboardSelect<ExtArgs> | null
    /**
     * The data needed to update a FinancialDashboard.
     */
    data: XOR<FinancialDashboardUpdateInput, FinancialDashboardUncheckedUpdateInput>
    /**
     * Choose, which FinancialDashboard to update.
     */
    where: FinancialDashboardWhereUniqueInput
  }

  /**
   * FinancialDashboard updateMany
   */
  export type FinancialDashboardUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FinancialDashboards.
     */
    data: XOR<FinancialDashboardUpdateManyMutationInput, FinancialDashboardUncheckedUpdateManyInput>
    /**
     * Filter which FinancialDashboards to update
     */
    where?: FinancialDashboardWhereInput
  }

  /**
   * FinancialDashboard upsert
   */
  export type FinancialDashboardUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinancialDashboard
     */
    select?: FinancialDashboardSelect<ExtArgs> | null
    /**
     * The filter to search for the FinancialDashboard to update in case it exists.
     */
    where: FinancialDashboardWhereUniqueInput
    /**
     * In case the FinancialDashboard found by the `where` argument doesn't exist, create a new FinancialDashboard with this data.
     */
    create: XOR<FinancialDashboardCreateInput, FinancialDashboardUncheckedCreateInput>
    /**
     * In case the FinancialDashboard was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FinancialDashboardUpdateInput, FinancialDashboardUncheckedUpdateInput>
  }

  /**
   * FinancialDashboard delete
   */
  export type FinancialDashboardDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinancialDashboard
     */
    select?: FinancialDashboardSelect<ExtArgs> | null
    /**
     * Filter which FinancialDashboard to delete.
     */
    where: FinancialDashboardWhereUniqueInput
  }

  /**
   * FinancialDashboard deleteMany
   */
  export type FinancialDashboardDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FinancialDashboards to delete
     */
    where?: FinancialDashboardWhereInput
  }

  /**
   * FinancialDashboard without action
   */
  export type FinancialDashboardDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinancialDashboard
     */
    select?: FinancialDashboardSelect<ExtArgs> | null
  }


  /**
   * Model TrafficAnalytics
   */

  export type AggregateTrafficAnalytics = {
    _count: TrafficAnalyticsCountAggregateOutputType | null
    _avg: TrafficAnalyticsAvgAggregateOutputType | null
    _sum: TrafficAnalyticsSumAggregateOutputType | null
    _min: TrafficAnalyticsMinAggregateOutputType | null
    _max: TrafficAnalyticsMaxAggregateOutputType | null
  }

  export type TrafficAnalyticsAvgAggregateOutputType = {
    id: number | null
    visitorsToday: number | null
    uniqueVisitors: number | null
    returningVisitors: number | null
    bounceRate: number | null
    sessionDuration: number | null
    organic: number | null
    googleAds: number | null
    facebook: number | null
    instagram: number | null
    whatsapp: number | null
    linkedin: number | null
    direct: number | null
    email: number | null
  }

  export type TrafficAnalyticsSumAggregateOutputType = {
    id: number | null
    visitorsToday: number | null
    uniqueVisitors: number | null
    returningVisitors: number | null
    bounceRate: number | null
    sessionDuration: number | null
    organic: number | null
    googleAds: number | null
    facebook: number | null
    instagram: number | null
    whatsapp: number | null
    linkedin: number | null
    direct: number | null
    email: number | null
  }

  export type TrafficAnalyticsMinAggregateOutputType = {
    id: number | null
    visitorsToday: number | null
    uniqueVisitors: number | null
    returningVisitors: number | null
    bounceRate: number | null
    sessionDuration: number | null
    organic: number | null
    googleAds: number | null
    facebook: number | null
    instagram: number | null
    whatsapp: number | null
    linkedin: number | null
    direct: number | null
    email: number | null
    updatedAt: Date | null
  }

  export type TrafficAnalyticsMaxAggregateOutputType = {
    id: number | null
    visitorsToday: number | null
    uniqueVisitors: number | null
    returningVisitors: number | null
    bounceRate: number | null
    sessionDuration: number | null
    organic: number | null
    googleAds: number | null
    facebook: number | null
    instagram: number | null
    whatsapp: number | null
    linkedin: number | null
    direct: number | null
    email: number | null
    updatedAt: Date | null
  }

  export type TrafficAnalyticsCountAggregateOutputType = {
    id: number
    visitorsToday: number
    uniqueVisitors: number
    returningVisitors: number
    bounceRate: number
    sessionDuration: number
    organic: number
    googleAds: number
    facebook: number
    instagram: number
    whatsapp: number
    linkedin: number
    direct: number
    email: number
    updatedAt: number
    _all: number
  }


  export type TrafficAnalyticsAvgAggregateInputType = {
    id?: true
    visitorsToday?: true
    uniqueVisitors?: true
    returningVisitors?: true
    bounceRate?: true
    sessionDuration?: true
    organic?: true
    googleAds?: true
    facebook?: true
    instagram?: true
    whatsapp?: true
    linkedin?: true
    direct?: true
    email?: true
  }

  export type TrafficAnalyticsSumAggregateInputType = {
    id?: true
    visitorsToday?: true
    uniqueVisitors?: true
    returningVisitors?: true
    bounceRate?: true
    sessionDuration?: true
    organic?: true
    googleAds?: true
    facebook?: true
    instagram?: true
    whatsapp?: true
    linkedin?: true
    direct?: true
    email?: true
  }

  export type TrafficAnalyticsMinAggregateInputType = {
    id?: true
    visitorsToday?: true
    uniqueVisitors?: true
    returningVisitors?: true
    bounceRate?: true
    sessionDuration?: true
    organic?: true
    googleAds?: true
    facebook?: true
    instagram?: true
    whatsapp?: true
    linkedin?: true
    direct?: true
    email?: true
    updatedAt?: true
  }

  export type TrafficAnalyticsMaxAggregateInputType = {
    id?: true
    visitorsToday?: true
    uniqueVisitors?: true
    returningVisitors?: true
    bounceRate?: true
    sessionDuration?: true
    organic?: true
    googleAds?: true
    facebook?: true
    instagram?: true
    whatsapp?: true
    linkedin?: true
    direct?: true
    email?: true
    updatedAt?: true
  }

  export type TrafficAnalyticsCountAggregateInputType = {
    id?: true
    visitorsToday?: true
    uniqueVisitors?: true
    returningVisitors?: true
    bounceRate?: true
    sessionDuration?: true
    organic?: true
    googleAds?: true
    facebook?: true
    instagram?: true
    whatsapp?: true
    linkedin?: true
    direct?: true
    email?: true
    updatedAt?: true
    _all?: true
  }

  export type TrafficAnalyticsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TrafficAnalytics to aggregate.
     */
    where?: TrafficAnalyticsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TrafficAnalytics to fetch.
     */
    orderBy?: TrafficAnalyticsOrderByWithRelationInput | TrafficAnalyticsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TrafficAnalyticsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TrafficAnalytics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TrafficAnalytics.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TrafficAnalytics
    **/
    _count?: true | TrafficAnalyticsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TrafficAnalyticsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TrafficAnalyticsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TrafficAnalyticsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TrafficAnalyticsMaxAggregateInputType
  }

  export type GetTrafficAnalyticsAggregateType<T extends TrafficAnalyticsAggregateArgs> = {
        [P in keyof T & keyof AggregateTrafficAnalytics]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTrafficAnalytics[P]>
      : GetScalarType<T[P], AggregateTrafficAnalytics[P]>
  }




  export type TrafficAnalyticsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TrafficAnalyticsWhereInput
    orderBy?: TrafficAnalyticsOrderByWithAggregationInput | TrafficAnalyticsOrderByWithAggregationInput[]
    by: TrafficAnalyticsScalarFieldEnum[] | TrafficAnalyticsScalarFieldEnum
    having?: TrafficAnalyticsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TrafficAnalyticsCountAggregateInputType | true
    _avg?: TrafficAnalyticsAvgAggregateInputType
    _sum?: TrafficAnalyticsSumAggregateInputType
    _min?: TrafficAnalyticsMinAggregateInputType
    _max?: TrafficAnalyticsMaxAggregateInputType
  }

  export type TrafficAnalyticsGroupByOutputType = {
    id: number
    visitorsToday: number
    uniqueVisitors: number
    returningVisitors: number
    bounceRate: number
    sessionDuration: number
    organic: number
    googleAds: number
    facebook: number
    instagram: number
    whatsapp: number
    linkedin: number
    direct: number
    email: number
    updatedAt: Date
    _count: TrafficAnalyticsCountAggregateOutputType | null
    _avg: TrafficAnalyticsAvgAggregateOutputType | null
    _sum: TrafficAnalyticsSumAggregateOutputType | null
    _min: TrafficAnalyticsMinAggregateOutputType | null
    _max: TrafficAnalyticsMaxAggregateOutputType | null
  }

  type GetTrafficAnalyticsGroupByPayload<T extends TrafficAnalyticsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TrafficAnalyticsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TrafficAnalyticsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TrafficAnalyticsGroupByOutputType[P]>
            : GetScalarType<T[P], TrafficAnalyticsGroupByOutputType[P]>
        }
      >
    >


  export type TrafficAnalyticsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    visitorsToday?: boolean
    uniqueVisitors?: boolean
    returningVisitors?: boolean
    bounceRate?: boolean
    sessionDuration?: boolean
    organic?: boolean
    googleAds?: boolean
    facebook?: boolean
    instagram?: boolean
    whatsapp?: boolean
    linkedin?: boolean
    direct?: boolean
    email?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["trafficAnalytics"]>

  export type TrafficAnalyticsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    visitorsToday?: boolean
    uniqueVisitors?: boolean
    returningVisitors?: boolean
    bounceRate?: boolean
    sessionDuration?: boolean
    organic?: boolean
    googleAds?: boolean
    facebook?: boolean
    instagram?: boolean
    whatsapp?: boolean
    linkedin?: boolean
    direct?: boolean
    email?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["trafficAnalytics"]>

  export type TrafficAnalyticsSelectScalar = {
    id?: boolean
    visitorsToday?: boolean
    uniqueVisitors?: boolean
    returningVisitors?: boolean
    bounceRate?: boolean
    sessionDuration?: boolean
    organic?: boolean
    googleAds?: boolean
    facebook?: boolean
    instagram?: boolean
    whatsapp?: boolean
    linkedin?: boolean
    direct?: boolean
    email?: boolean
    updatedAt?: boolean
  }


  export type $TrafficAnalyticsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TrafficAnalytics"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      visitorsToday: number
      uniqueVisitors: number
      returningVisitors: number
      bounceRate: number
      sessionDuration: number
      organic: number
      googleAds: number
      facebook: number
      instagram: number
      whatsapp: number
      linkedin: number
      direct: number
      email: number
      updatedAt: Date
    }, ExtArgs["result"]["trafficAnalytics"]>
    composites: {}
  }

  type TrafficAnalyticsGetPayload<S extends boolean | null | undefined | TrafficAnalyticsDefaultArgs> = $Result.GetResult<Prisma.$TrafficAnalyticsPayload, S>

  type TrafficAnalyticsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<TrafficAnalyticsFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: TrafficAnalyticsCountAggregateInputType | true
    }

  export interface TrafficAnalyticsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TrafficAnalytics'], meta: { name: 'TrafficAnalytics' } }
    /**
     * Find zero or one TrafficAnalytics that matches the filter.
     * @param {TrafficAnalyticsFindUniqueArgs} args - Arguments to find a TrafficAnalytics
     * @example
     * // Get one TrafficAnalytics
     * const trafficAnalytics = await prisma.trafficAnalytics.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TrafficAnalyticsFindUniqueArgs>(args: SelectSubset<T, TrafficAnalyticsFindUniqueArgs<ExtArgs>>): Prisma__TrafficAnalyticsClient<$Result.GetResult<Prisma.$TrafficAnalyticsPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one TrafficAnalytics that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {TrafficAnalyticsFindUniqueOrThrowArgs} args - Arguments to find a TrafficAnalytics
     * @example
     * // Get one TrafficAnalytics
     * const trafficAnalytics = await prisma.trafficAnalytics.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TrafficAnalyticsFindUniqueOrThrowArgs>(args: SelectSubset<T, TrafficAnalyticsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TrafficAnalyticsClient<$Result.GetResult<Prisma.$TrafficAnalyticsPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first TrafficAnalytics that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TrafficAnalyticsFindFirstArgs} args - Arguments to find a TrafficAnalytics
     * @example
     * // Get one TrafficAnalytics
     * const trafficAnalytics = await prisma.trafficAnalytics.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TrafficAnalyticsFindFirstArgs>(args?: SelectSubset<T, TrafficAnalyticsFindFirstArgs<ExtArgs>>): Prisma__TrafficAnalyticsClient<$Result.GetResult<Prisma.$TrafficAnalyticsPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first TrafficAnalytics that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TrafficAnalyticsFindFirstOrThrowArgs} args - Arguments to find a TrafficAnalytics
     * @example
     * // Get one TrafficAnalytics
     * const trafficAnalytics = await prisma.trafficAnalytics.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TrafficAnalyticsFindFirstOrThrowArgs>(args?: SelectSubset<T, TrafficAnalyticsFindFirstOrThrowArgs<ExtArgs>>): Prisma__TrafficAnalyticsClient<$Result.GetResult<Prisma.$TrafficAnalyticsPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more TrafficAnalytics that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TrafficAnalyticsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TrafficAnalytics
     * const trafficAnalytics = await prisma.trafficAnalytics.findMany()
     * 
     * // Get first 10 TrafficAnalytics
     * const trafficAnalytics = await prisma.trafficAnalytics.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const trafficAnalyticsWithIdOnly = await prisma.trafficAnalytics.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TrafficAnalyticsFindManyArgs>(args?: SelectSubset<T, TrafficAnalyticsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TrafficAnalyticsPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a TrafficAnalytics.
     * @param {TrafficAnalyticsCreateArgs} args - Arguments to create a TrafficAnalytics.
     * @example
     * // Create one TrafficAnalytics
     * const TrafficAnalytics = await prisma.trafficAnalytics.create({
     *   data: {
     *     // ... data to create a TrafficAnalytics
     *   }
     * })
     * 
     */
    create<T extends TrafficAnalyticsCreateArgs>(args: SelectSubset<T, TrafficAnalyticsCreateArgs<ExtArgs>>): Prisma__TrafficAnalyticsClient<$Result.GetResult<Prisma.$TrafficAnalyticsPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many TrafficAnalytics.
     * @param {TrafficAnalyticsCreateManyArgs} args - Arguments to create many TrafficAnalytics.
     * @example
     * // Create many TrafficAnalytics
     * const trafficAnalytics = await prisma.trafficAnalytics.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TrafficAnalyticsCreateManyArgs>(args?: SelectSubset<T, TrafficAnalyticsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TrafficAnalytics and returns the data saved in the database.
     * @param {TrafficAnalyticsCreateManyAndReturnArgs} args - Arguments to create many TrafficAnalytics.
     * @example
     * // Create many TrafficAnalytics
     * const trafficAnalytics = await prisma.trafficAnalytics.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TrafficAnalytics and only return the `id`
     * const trafficAnalyticsWithIdOnly = await prisma.trafficAnalytics.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TrafficAnalyticsCreateManyAndReturnArgs>(args?: SelectSubset<T, TrafficAnalyticsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TrafficAnalyticsPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a TrafficAnalytics.
     * @param {TrafficAnalyticsDeleteArgs} args - Arguments to delete one TrafficAnalytics.
     * @example
     * // Delete one TrafficAnalytics
     * const TrafficAnalytics = await prisma.trafficAnalytics.delete({
     *   where: {
     *     // ... filter to delete one TrafficAnalytics
     *   }
     * })
     * 
     */
    delete<T extends TrafficAnalyticsDeleteArgs>(args: SelectSubset<T, TrafficAnalyticsDeleteArgs<ExtArgs>>): Prisma__TrafficAnalyticsClient<$Result.GetResult<Prisma.$TrafficAnalyticsPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one TrafficAnalytics.
     * @param {TrafficAnalyticsUpdateArgs} args - Arguments to update one TrafficAnalytics.
     * @example
     * // Update one TrafficAnalytics
     * const trafficAnalytics = await prisma.trafficAnalytics.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TrafficAnalyticsUpdateArgs>(args: SelectSubset<T, TrafficAnalyticsUpdateArgs<ExtArgs>>): Prisma__TrafficAnalyticsClient<$Result.GetResult<Prisma.$TrafficAnalyticsPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more TrafficAnalytics.
     * @param {TrafficAnalyticsDeleteManyArgs} args - Arguments to filter TrafficAnalytics to delete.
     * @example
     * // Delete a few TrafficAnalytics
     * const { count } = await prisma.trafficAnalytics.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TrafficAnalyticsDeleteManyArgs>(args?: SelectSubset<T, TrafficAnalyticsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TrafficAnalytics.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TrafficAnalyticsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TrafficAnalytics
     * const trafficAnalytics = await prisma.trafficAnalytics.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TrafficAnalyticsUpdateManyArgs>(args: SelectSubset<T, TrafficAnalyticsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one TrafficAnalytics.
     * @param {TrafficAnalyticsUpsertArgs} args - Arguments to update or create a TrafficAnalytics.
     * @example
     * // Update or create a TrafficAnalytics
     * const trafficAnalytics = await prisma.trafficAnalytics.upsert({
     *   create: {
     *     // ... data to create a TrafficAnalytics
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TrafficAnalytics we want to update
     *   }
     * })
     */
    upsert<T extends TrafficAnalyticsUpsertArgs>(args: SelectSubset<T, TrafficAnalyticsUpsertArgs<ExtArgs>>): Prisma__TrafficAnalyticsClient<$Result.GetResult<Prisma.$TrafficAnalyticsPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of TrafficAnalytics.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TrafficAnalyticsCountArgs} args - Arguments to filter TrafficAnalytics to count.
     * @example
     * // Count the number of TrafficAnalytics
     * const count = await prisma.trafficAnalytics.count({
     *   where: {
     *     // ... the filter for the TrafficAnalytics we want to count
     *   }
     * })
    **/
    count<T extends TrafficAnalyticsCountArgs>(
      args?: Subset<T, TrafficAnalyticsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TrafficAnalyticsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TrafficAnalytics.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TrafficAnalyticsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends TrafficAnalyticsAggregateArgs>(args: Subset<T, TrafficAnalyticsAggregateArgs>): Prisma.PrismaPromise<GetTrafficAnalyticsAggregateType<T>>

    /**
     * Group by TrafficAnalytics.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TrafficAnalyticsGroupByArgs} args - Group by arguments.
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
      T extends TrafficAnalyticsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TrafficAnalyticsGroupByArgs['orderBy'] }
        : { orderBy?: TrafficAnalyticsGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, TrafficAnalyticsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTrafficAnalyticsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TrafficAnalytics model
   */
  readonly fields: TrafficAnalyticsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TrafficAnalytics.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TrafficAnalyticsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the TrafficAnalytics model
   */ 
  interface TrafficAnalyticsFieldRefs {
    readonly id: FieldRef<"TrafficAnalytics", 'Int'>
    readonly visitorsToday: FieldRef<"TrafficAnalytics", 'Int'>
    readonly uniqueVisitors: FieldRef<"TrafficAnalytics", 'Int'>
    readonly returningVisitors: FieldRef<"TrafficAnalytics", 'Int'>
    readonly bounceRate: FieldRef<"TrafficAnalytics", 'Float'>
    readonly sessionDuration: FieldRef<"TrafficAnalytics", 'Float'>
    readonly organic: FieldRef<"TrafficAnalytics", 'Int'>
    readonly googleAds: FieldRef<"TrafficAnalytics", 'Int'>
    readonly facebook: FieldRef<"TrafficAnalytics", 'Int'>
    readonly instagram: FieldRef<"TrafficAnalytics", 'Int'>
    readonly whatsapp: FieldRef<"TrafficAnalytics", 'Int'>
    readonly linkedin: FieldRef<"TrafficAnalytics", 'Int'>
    readonly direct: FieldRef<"TrafficAnalytics", 'Int'>
    readonly email: FieldRef<"TrafficAnalytics", 'Int'>
    readonly updatedAt: FieldRef<"TrafficAnalytics", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * TrafficAnalytics findUnique
   */
  export type TrafficAnalyticsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TrafficAnalytics
     */
    select?: TrafficAnalyticsSelect<ExtArgs> | null
    /**
     * Filter, which TrafficAnalytics to fetch.
     */
    where: TrafficAnalyticsWhereUniqueInput
  }

  /**
   * TrafficAnalytics findUniqueOrThrow
   */
  export type TrafficAnalyticsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TrafficAnalytics
     */
    select?: TrafficAnalyticsSelect<ExtArgs> | null
    /**
     * Filter, which TrafficAnalytics to fetch.
     */
    where: TrafficAnalyticsWhereUniqueInput
  }

  /**
   * TrafficAnalytics findFirst
   */
  export type TrafficAnalyticsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TrafficAnalytics
     */
    select?: TrafficAnalyticsSelect<ExtArgs> | null
    /**
     * Filter, which TrafficAnalytics to fetch.
     */
    where?: TrafficAnalyticsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TrafficAnalytics to fetch.
     */
    orderBy?: TrafficAnalyticsOrderByWithRelationInput | TrafficAnalyticsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TrafficAnalytics.
     */
    cursor?: TrafficAnalyticsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TrafficAnalytics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TrafficAnalytics.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TrafficAnalytics.
     */
    distinct?: TrafficAnalyticsScalarFieldEnum | TrafficAnalyticsScalarFieldEnum[]
  }

  /**
   * TrafficAnalytics findFirstOrThrow
   */
  export type TrafficAnalyticsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TrafficAnalytics
     */
    select?: TrafficAnalyticsSelect<ExtArgs> | null
    /**
     * Filter, which TrafficAnalytics to fetch.
     */
    where?: TrafficAnalyticsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TrafficAnalytics to fetch.
     */
    orderBy?: TrafficAnalyticsOrderByWithRelationInput | TrafficAnalyticsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TrafficAnalytics.
     */
    cursor?: TrafficAnalyticsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TrafficAnalytics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TrafficAnalytics.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TrafficAnalytics.
     */
    distinct?: TrafficAnalyticsScalarFieldEnum | TrafficAnalyticsScalarFieldEnum[]
  }

  /**
   * TrafficAnalytics findMany
   */
  export type TrafficAnalyticsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TrafficAnalytics
     */
    select?: TrafficAnalyticsSelect<ExtArgs> | null
    /**
     * Filter, which TrafficAnalytics to fetch.
     */
    where?: TrafficAnalyticsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TrafficAnalytics to fetch.
     */
    orderBy?: TrafficAnalyticsOrderByWithRelationInput | TrafficAnalyticsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TrafficAnalytics.
     */
    cursor?: TrafficAnalyticsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TrafficAnalytics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TrafficAnalytics.
     */
    skip?: number
    distinct?: TrafficAnalyticsScalarFieldEnum | TrafficAnalyticsScalarFieldEnum[]
  }

  /**
   * TrafficAnalytics create
   */
  export type TrafficAnalyticsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TrafficAnalytics
     */
    select?: TrafficAnalyticsSelect<ExtArgs> | null
    /**
     * The data needed to create a TrafficAnalytics.
     */
    data: XOR<TrafficAnalyticsCreateInput, TrafficAnalyticsUncheckedCreateInput>
  }

  /**
   * TrafficAnalytics createMany
   */
  export type TrafficAnalyticsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TrafficAnalytics.
     */
    data: TrafficAnalyticsCreateManyInput | TrafficAnalyticsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TrafficAnalytics createManyAndReturn
   */
  export type TrafficAnalyticsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TrafficAnalytics
     */
    select?: TrafficAnalyticsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many TrafficAnalytics.
     */
    data: TrafficAnalyticsCreateManyInput | TrafficAnalyticsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TrafficAnalytics update
   */
  export type TrafficAnalyticsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TrafficAnalytics
     */
    select?: TrafficAnalyticsSelect<ExtArgs> | null
    /**
     * The data needed to update a TrafficAnalytics.
     */
    data: XOR<TrafficAnalyticsUpdateInput, TrafficAnalyticsUncheckedUpdateInput>
    /**
     * Choose, which TrafficAnalytics to update.
     */
    where: TrafficAnalyticsWhereUniqueInput
  }

  /**
   * TrafficAnalytics updateMany
   */
  export type TrafficAnalyticsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TrafficAnalytics.
     */
    data: XOR<TrafficAnalyticsUpdateManyMutationInput, TrafficAnalyticsUncheckedUpdateManyInput>
    /**
     * Filter which TrafficAnalytics to update
     */
    where?: TrafficAnalyticsWhereInput
  }

  /**
   * TrafficAnalytics upsert
   */
  export type TrafficAnalyticsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TrafficAnalytics
     */
    select?: TrafficAnalyticsSelect<ExtArgs> | null
    /**
     * The filter to search for the TrafficAnalytics to update in case it exists.
     */
    where: TrafficAnalyticsWhereUniqueInput
    /**
     * In case the TrafficAnalytics found by the `where` argument doesn't exist, create a new TrafficAnalytics with this data.
     */
    create: XOR<TrafficAnalyticsCreateInput, TrafficAnalyticsUncheckedCreateInput>
    /**
     * In case the TrafficAnalytics was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TrafficAnalyticsUpdateInput, TrafficAnalyticsUncheckedUpdateInput>
  }

  /**
   * TrafficAnalytics delete
   */
  export type TrafficAnalyticsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TrafficAnalytics
     */
    select?: TrafficAnalyticsSelect<ExtArgs> | null
    /**
     * Filter which TrafficAnalytics to delete.
     */
    where: TrafficAnalyticsWhereUniqueInput
  }

  /**
   * TrafficAnalytics deleteMany
   */
  export type TrafficAnalyticsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TrafficAnalytics to delete
     */
    where?: TrafficAnalyticsWhereInput
  }

  /**
   * TrafficAnalytics without action
   */
  export type TrafficAnalyticsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TrafficAnalytics
     */
    select?: TrafficAnalyticsSelect<ExtArgs> | null
  }


  /**
   * Model VolunteerDashboard
   */

  export type AggregateVolunteerDashboard = {
    _count: VolunteerDashboardCountAggregateOutputType | null
    _avg: VolunteerDashboardAvgAggregateOutputType | null
    _sum: VolunteerDashboardSumAggregateOutputType | null
    _min: VolunteerDashboardMinAggregateOutputType | null
    _max: VolunteerDashboardMaxAggregateOutputType | null
  }

  export type VolunteerDashboardAvgAggregateOutputType = {
    id: number | null
    activeVolunteers: number | null
    newVolunteers: number | null
    volunteerHours: number | null
    eventsCompleted: number | null
    tasksPending: number | null
    volunteerRating: number | null
  }

  export type VolunteerDashboardSumAggregateOutputType = {
    id: number | null
    activeVolunteers: number | null
    newVolunteers: number | null
    volunteerHours: number | null
    eventsCompleted: number | null
    tasksPending: number | null
    volunteerRating: number | null
  }

  export type VolunteerDashboardMinAggregateOutputType = {
    id: number | null
    activeVolunteers: number | null
    newVolunteers: number | null
    volunteerHours: number | null
    eventsCompleted: number | null
    tasksPending: number | null
    volunteerRating: number | null
    updatedAt: Date | null
  }

  export type VolunteerDashboardMaxAggregateOutputType = {
    id: number | null
    activeVolunteers: number | null
    newVolunteers: number | null
    volunteerHours: number | null
    eventsCompleted: number | null
    tasksPending: number | null
    volunteerRating: number | null
    updatedAt: Date | null
  }

  export type VolunteerDashboardCountAggregateOutputType = {
    id: number
    activeVolunteers: number
    newVolunteers: number
    volunteerHours: number
    eventsCompleted: number
    tasksPending: number
    volunteerRating: number
    updatedAt: number
    _all: number
  }


  export type VolunteerDashboardAvgAggregateInputType = {
    id?: true
    activeVolunteers?: true
    newVolunteers?: true
    volunteerHours?: true
    eventsCompleted?: true
    tasksPending?: true
    volunteerRating?: true
  }

  export type VolunteerDashboardSumAggregateInputType = {
    id?: true
    activeVolunteers?: true
    newVolunteers?: true
    volunteerHours?: true
    eventsCompleted?: true
    tasksPending?: true
    volunteerRating?: true
  }

  export type VolunteerDashboardMinAggregateInputType = {
    id?: true
    activeVolunteers?: true
    newVolunteers?: true
    volunteerHours?: true
    eventsCompleted?: true
    tasksPending?: true
    volunteerRating?: true
    updatedAt?: true
  }

  export type VolunteerDashboardMaxAggregateInputType = {
    id?: true
    activeVolunteers?: true
    newVolunteers?: true
    volunteerHours?: true
    eventsCompleted?: true
    tasksPending?: true
    volunteerRating?: true
    updatedAt?: true
  }

  export type VolunteerDashboardCountAggregateInputType = {
    id?: true
    activeVolunteers?: true
    newVolunteers?: true
    volunteerHours?: true
    eventsCompleted?: true
    tasksPending?: true
    volunteerRating?: true
    updatedAt?: true
    _all?: true
  }

  export type VolunteerDashboardAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VolunteerDashboard to aggregate.
     */
    where?: VolunteerDashboardWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VolunteerDashboards to fetch.
     */
    orderBy?: VolunteerDashboardOrderByWithRelationInput | VolunteerDashboardOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VolunteerDashboardWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VolunteerDashboards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VolunteerDashboards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned VolunteerDashboards
    **/
    _count?: true | VolunteerDashboardCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: VolunteerDashboardAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: VolunteerDashboardSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VolunteerDashboardMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VolunteerDashboardMaxAggregateInputType
  }

  export type GetVolunteerDashboardAggregateType<T extends VolunteerDashboardAggregateArgs> = {
        [P in keyof T & keyof AggregateVolunteerDashboard]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVolunteerDashboard[P]>
      : GetScalarType<T[P], AggregateVolunteerDashboard[P]>
  }




  export type VolunteerDashboardGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VolunteerDashboardWhereInput
    orderBy?: VolunteerDashboardOrderByWithAggregationInput | VolunteerDashboardOrderByWithAggregationInput[]
    by: VolunteerDashboardScalarFieldEnum[] | VolunteerDashboardScalarFieldEnum
    having?: VolunteerDashboardScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VolunteerDashboardCountAggregateInputType | true
    _avg?: VolunteerDashboardAvgAggregateInputType
    _sum?: VolunteerDashboardSumAggregateInputType
    _min?: VolunteerDashboardMinAggregateInputType
    _max?: VolunteerDashboardMaxAggregateInputType
  }

  export type VolunteerDashboardGroupByOutputType = {
    id: number
    activeVolunteers: number
    newVolunteers: number
    volunteerHours: number
    eventsCompleted: number
    tasksPending: number
    volunteerRating: number
    updatedAt: Date
    _count: VolunteerDashboardCountAggregateOutputType | null
    _avg: VolunteerDashboardAvgAggregateOutputType | null
    _sum: VolunteerDashboardSumAggregateOutputType | null
    _min: VolunteerDashboardMinAggregateOutputType | null
    _max: VolunteerDashboardMaxAggregateOutputType | null
  }

  type GetVolunteerDashboardGroupByPayload<T extends VolunteerDashboardGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VolunteerDashboardGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VolunteerDashboardGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VolunteerDashboardGroupByOutputType[P]>
            : GetScalarType<T[P], VolunteerDashboardGroupByOutputType[P]>
        }
      >
    >


  export type VolunteerDashboardSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    activeVolunteers?: boolean
    newVolunteers?: boolean
    volunteerHours?: boolean
    eventsCompleted?: boolean
    tasksPending?: boolean
    volunteerRating?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["volunteerDashboard"]>

  export type VolunteerDashboardSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    activeVolunteers?: boolean
    newVolunteers?: boolean
    volunteerHours?: boolean
    eventsCompleted?: boolean
    tasksPending?: boolean
    volunteerRating?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["volunteerDashboard"]>

  export type VolunteerDashboardSelectScalar = {
    id?: boolean
    activeVolunteers?: boolean
    newVolunteers?: boolean
    volunteerHours?: boolean
    eventsCompleted?: boolean
    tasksPending?: boolean
    volunteerRating?: boolean
    updatedAt?: boolean
  }


  export type $VolunteerDashboardPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "VolunteerDashboard"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      activeVolunteers: number
      newVolunteers: number
      volunteerHours: number
      eventsCompleted: number
      tasksPending: number
      volunteerRating: number
      updatedAt: Date
    }, ExtArgs["result"]["volunteerDashboard"]>
    composites: {}
  }

  type VolunteerDashboardGetPayload<S extends boolean | null | undefined | VolunteerDashboardDefaultArgs> = $Result.GetResult<Prisma.$VolunteerDashboardPayload, S>

  type VolunteerDashboardCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<VolunteerDashboardFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: VolunteerDashboardCountAggregateInputType | true
    }

  export interface VolunteerDashboardDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['VolunteerDashboard'], meta: { name: 'VolunteerDashboard' } }
    /**
     * Find zero or one VolunteerDashboard that matches the filter.
     * @param {VolunteerDashboardFindUniqueArgs} args - Arguments to find a VolunteerDashboard
     * @example
     * // Get one VolunteerDashboard
     * const volunteerDashboard = await prisma.volunteerDashboard.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VolunteerDashboardFindUniqueArgs>(args: SelectSubset<T, VolunteerDashboardFindUniqueArgs<ExtArgs>>): Prisma__VolunteerDashboardClient<$Result.GetResult<Prisma.$VolunteerDashboardPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one VolunteerDashboard that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {VolunteerDashboardFindUniqueOrThrowArgs} args - Arguments to find a VolunteerDashboard
     * @example
     * // Get one VolunteerDashboard
     * const volunteerDashboard = await prisma.volunteerDashboard.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VolunteerDashboardFindUniqueOrThrowArgs>(args: SelectSubset<T, VolunteerDashboardFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VolunteerDashboardClient<$Result.GetResult<Prisma.$VolunteerDashboardPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first VolunteerDashboard that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VolunteerDashboardFindFirstArgs} args - Arguments to find a VolunteerDashboard
     * @example
     * // Get one VolunteerDashboard
     * const volunteerDashboard = await prisma.volunteerDashboard.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VolunteerDashboardFindFirstArgs>(args?: SelectSubset<T, VolunteerDashboardFindFirstArgs<ExtArgs>>): Prisma__VolunteerDashboardClient<$Result.GetResult<Prisma.$VolunteerDashboardPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first VolunteerDashboard that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VolunteerDashboardFindFirstOrThrowArgs} args - Arguments to find a VolunteerDashboard
     * @example
     * // Get one VolunteerDashboard
     * const volunteerDashboard = await prisma.volunteerDashboard.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VolunteerDashboardFindFirstOrThrowArgs>(args?: SelectSubset<T, VolunteerDashboardFindFirstOrThrowArgs<ExtArgs>>): Prisma__VolunteerDashboardClient<$Result.GetResult<Prisma.$VolunteerDashboardPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more VolunteerDashboards that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VolunteerDashboardFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all VolunteerDashboards
     * const volunteerDashboards = await prisma.volunteerDashboard.findMany()
     * 
     * // Get first 10 VolunteerDashboards
     * const volunteerDashboards = await prisma.volunteerDashboard.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const volunteerDashboardWithIdOnly = await prisma.volunteerDashboard.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VolunteerDashboardFindManyArgs>(args?: SelectSubset<T, VolunteerDashboardFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VolunteerDashboardPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a VolunteerDashboard.
     * @param {VolunteerDashboardCreateArgs} args - Arguments to create a VolunteerDashboard.
     * @example
     * // Create one VolunteerDashboard
     * const VolunteerDashboard = await prisma.volunteerDashboard.create({
     *   data: {
     *     // ... data to create a VolunteerDashboard
     *   }
     * })
     * 
     */
    create<T extends VolunteerDashboardCreateArgs>(args: SelectSubset<T, VolunteerDashboardCreateArgs<ExtArgs>>): Prisma__VolunteerDashboardClient<$Result.GetResult<Prisma.$VolunteerDashboardPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many VolunteerDashboards.
     * @param {VolunteerDashboardCreateManyArgs} args - Arguments to create many VolunteerDashboards.
     * @example
     * // Create many VolunteerDashboards
     * const volunteerDashboard = await prisma.volunteerDashboard.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VolunteerDashboardCreateManyArgs>(args?: SelectSubset<T, VolunteerDashboardCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many VolunteerDashboards and returns the data saved in the database.
     * @param {VolunteerDashboardCreateManyAndReturnArgs} args - Arguments to create many VolunteerDashboards.
     * @example
     * // Create many VolunteerDashboards
     * const volunteerDashboard = await prisma.volunteerDashboard.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many VolunteerDashboards and only return the `id`
     * const volunteerDashboardWithIdOnly = await prisma.volunteerDashboard.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VolunteerDashboardCreateManyAndReturnArgs>(args?: SelectSubset<T, VolunteerDashboardCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VolunteerDashboardPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a VolunteerDashboard.
     * @param {VolunteerDashboardDeleteArgs} args - Arguments to delete one VolunteerDashboard.
     * @example
     * // Delete one VolunteerDashboard
     * const VolunteerDashboard = await prisma.volunteerDashboard.delete({
     *   where: {
     *     // ... filter to delete one VolunteerDashboard
     *   }
     * })
     * 
     */
    delete<T extends VolunteerDashboardDeleteArgs>(args: SelectSubset<T, VolunteerDashboardDeleteArgs<ExtArgs>>): Prisma__VolunteerDashboardClient<$Result.GetResult<Prisma.$VolunteerDashboardPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one VolunteerDashboard.
     * @param {VolunteerDashboardUpdateArgs} args - Arguments to update one VolunteerDashboard.
     * @example
     * // Update one VolunteerDashboard
     * const volunteerDashboard = await prisma.volunteerDashboard.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VolunteerDashboardUpdateArgs>(args: SelectSubset<T, VolunteerDashboardUpdateArgs<ExtArgs>>): Prisma__VolunteerDashboardClient<$Result.GetResult<Prisma.$VolunteerDashboardPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more VolunteerDashboards.
     * @param {VolunteerDashboardDeleteManyArgs} args - Arguments to filter VolunteerDashboards to delete.
     * @example
     * // Delete a few VolunteerDashboards
     * const { count } = await prisma.volunteerDashboard.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VolunteerDashboardDeleteManyArgs>(args?: SelectSubset<T, VolunteerDashboardDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VolunteerDashboards.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VolunteerDashboardUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many VolunteerDashboards
     * const volunteerDashboard = await prisma.volunteerDashboard.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VolunteerDashboardUpdateManyArgs>(args: SelectSubset<T, VolunteerDashboardUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one VolunteerDashboard.
     * @param {VolunteerDashboardUpsertArgs} args - Arguments to update or create a VolunteerDashboard.
     * @example
     * // Update or create a VolunteerDashboard
     * const volunteerDashboard = await prisma.volunteerDashboard.upsert({
     *   create: {
     *     // ... data to create a VolunteerDashboard
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the VolunteerDashboard we want to update
     *   }
     * })
     */
    upsert<T extends VolunteerDashboardUpsertArgs>(args: SelectSubset<T, VolunteerDashboardUpsertArgs<ExtArgs>>): Prisma__VolunteerDashboardClient<$Result.GetResult<Prisma.$VolunteerDashboardPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of VolunteerDashboards.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VolunteerDashboardCountArgs} args - Arguments to filter VolunteerDashboards to count.
     * @example
     * // Count the number of VolunteerDashboards
     * const count = await prisma.volunteerDashboard.count({
     *   where: {
     *     // ... the filter for the VolunteerDashboards we want to count
     *   }
     * })
    **/
    count<T extends VolunteerDashboardCountArgs>(
      args?: Subset<T, VolunteerDashboardCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VolunteerDashboardCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a VolunteerDashboard.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VolunteerDashboardAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends VolunteerDashboardAggregateArgs>(args: Subset<T, VolunteerDashboardAggregateArgs>): Prisma.PrismaPromise<GetVolunteerDashboardAggregateType<T>>

    /**
     * Group by VolunteerDashboard.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VolunteerDashboardGroupByArgs} args - Group by arguments.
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
      T extends VolunteerDashboardGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VolunteerDashboardGroupByArgs['orderBy'] }
        : { orderBy?: VolunteerDashboardGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, VolunteerDashboardGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVolunteerDashboardGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the VolunteerDashboard model
   */
  readonly fields: VolunteerDashboardFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for VolunteerDashboard.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VolunteerDashboardClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the VolunteerDashboard model
   */ 
  interface VolunteerDashboardFieldRefs {
    readonly id: FieldRef<"VolunteerDashboard", 'Int'>
    readonly activeVolunteers: FieldRef<"VolunteerDashboard", 'Int'>
    readonly newVolunteers: FieldRef<"VolunteerDashboard", 'Int'>
    readonly volunteerHours: FieldRef<"VolunteerDashboard", 'Float'>
    readonly eventsCompleted: FieldRef<"VolunteerDashboard", 'Int'>
    readonly tasksPending: FieldRef<"VolunteerDashboard", 'Int'>
    readonly volunteerRating: FieldRef<"VolunteerDashboard", 'Float'>
    readonly updatedAt: FieldRef<"VolunteerDashboard", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * VolunteerDashboard findUnique
   */
  export type VolunteerDashboardFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VolunteerDashboard
     */
    select?: VolunteerDashboardSelect<ExtArgs> | null
    /**
     * Filter, which VolunteerDashboard to fetch.
     */
    where: VolunteerDashboardWhereUniqueInput
  }

  /**
   * VolunteerDashboard findUniqueOrThrow
   */
  export type VolunteerDashboardFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VolunteerDashboard
     */
    select?: VolunteerDashboardSelect<ExtArgs> | null
    /**
     * Filter, which VolunteerDashboard to fetch.
     */
    where: VolunteerDashboardWhereUniqueInput
  }

  /**
   * VolunteerDashboard findFirst
   */
  export type VolunteerDashboardFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VolunteerDashboard
     */
    select?: VolunteerDashboardSelect<ExtArgs> | null
    /**
     * Filter, which VolunteerDashboard to fetch.
     */
    where?: VolunteerDashboardWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VolunteerDashboards to fetch.
     */
    orderBy?: VolunteerDashboardOrderByWithRelationInput | VolunteerDashboardOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VolunteerDashboards.
     */
    cursor?: VolunteerDashboardWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VolunteerDashboards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VolunteerDashboards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VolunteerDashboards.
     */
    distinct?: VolunteerDashboardScalarFieldEnum | VolunteerDashboardScalarFieldEnum[]
  }

  /**
   * VolunteerDashboard findFirstOrThrow
   */
  export type VolunteerDashboardFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VolunteerDashboard
     */
    select?: VolunteerDashboardSelect<ExtArgs> | null
    /**
     * Filter, which VolunteerDashboard to fetch.
     */
    where?: VolunteerDashboardWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VolunteerDashboards to fetch.
     */
    orderBy?: VolunteerDashboardOrderByWithRelationInput | VolunteerDashboardOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VolunteerDashboards.
     */
    cursor?: VolunteerDashboardWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VolunteerDashboards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VolunteerDashboards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VolunteerDashboards.
     */
    distinct?: VolunteerDashboardScalarFieldEnum | VolunteerDashboardScalarFieldEnum[]
  }

  /**
   * VolunteerDashboard findMany
   */
  export type VolunteerDashboardFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VolunteerDashboard
     */
    select?: VolunteerDashboardSelect<ExtArgs> | null
    /**
     * Filter, which VolunteerDashboards to fetch.
     */
    where?: VolunteerDashboardWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VolunteerDashboards to fetch.
     */
    orderBy?: VolunteerDashboardOrderByWithRelationInput | VolunteerDashboardOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing VolunteerDashboards.
     */
    cursor?: VolunteerDashboardWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VolunteerDashboards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VolunteerDashboards.
     */
    skip?: number
    distinct?: VolunteerDashboardScalarFieldEnum | VolunteerDashboardScalarFieldEnum[]
  }

  /**
   * VolunteerDashboard create
   */
  export type VolunteerDashboardCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VolunteerDashboard
     */
    select?: VolunteerDashboardSelect<ExtArgs> | null
    /**
     * The data needed to create a VolunteerDashboard.
     */
    data: XOR<VolunteerDashboardCreateInput, VolunteerDashboardUncheckedCreateInput>
  }

  /**
   * VolunteerDashboard createMany
   */
  export type VolunteerDashboardCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many VolunteerDashboards.
     */
    data: VolunteerDashboardCreateManyInput | VolunteerDashboardCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * VolunteerDashboard createManyAndReturn
   */
  export type VolunteerDashboardCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VolunteerDashboard
     */
    select?: VolunteerDashboardSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many VolunteerDashboards.
     */
    data: VolunteerDashboardCreateManyInput | VolunteerDashboardCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * VolunteerDashboard update
   */
  export type VolunteerDashboardUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VolunteerDashboard
     */
    select?: VolunteerDashboardSelect<ExtArgs> | null
    /**
     * The data needed to update a VolunteerDashboard.
     */
    data: XOR<VolunteerDashboardUpdateInput, VolunteerDashboardUncheckedUpdateInput>
    /**
     * Choose, which VolunteerDashboard to update.
     */
    where: VolunteerDashboardWhereUniqueInput
  }

  /**
   * VolunteerDashboard updateMany
   */
  export type VolunteerDashboardUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update VolunteerDashboards.
     */
    data: XOR<VolunteerDashboardUpdateManyMutationInput, VolunteerDashboardUncheckedUpdateManyInput>
    /**
     * Filter which VolunteerDashboards to update
     */
    where?: VolunteerDashboardWhereInput
  }

  /**
   * VolunteerDashboard upsert
   */
  export type VolunteerDashboardUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VolunteerDashboard
     */
    select?: VolunteerDashboardSelect<ExtArgs> | null
    /**
     * The filter to search for the VolunteerDashboard to update in case it exists.
     */
    where: VolunteerDashboardWhereUniqueInput
    /**
     * In case the VolunteerDashboard found by the `where` argument doesn't exist, create a new VolunteerDashboard with this data.
     */
    create: XOR<VolunteerDashboardCreateInput, VolunteerDashboardUncheckedCreateInput>
    /**
     * In case the VolunteerDashboard was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VolunteerDashboardUpdateInput, VolunteerDashboardUncheckedUpdateInput>
  }

  /**
   * VolunteerDashboard delete
   */
  export type VolunteerDashboardDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VolunteerDashboard
     */
    select?: VolunteerDashboardSelect<ExtArgs> | null
    /**
     * Filter which VolunteerDashboard to delete.
     */
    where: VolunteerDashboardWhereUniqueInput
  }

  /**
   * VolunteerDashboard deleteMany
   */
  export type VolunteerDashboardDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VolunteerDashboards to delete
     */
    where?: VolunteerDashboardWhereInput
  }

  /**
   * VolunteerDashboard without action
   */
  export type VolunteerDashboardDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VolunteerDashboard
     */
    select?: VolunteerDashboardSelect<ExtArgs> | null
  }


  /**
   * Model Volunteer
   */

  export type AggregateVolunteer = {
    _count: VolunteerCountAggregateOutputType | null
    _avg: VolunteerAvgAggregateOutputType | null
    _sum: VolunteerSumAggregateOutputType | null
    _min: VolunteerMinAggregateOutputType | null
    _max: VolunteerMaxAggregateOutputType | null
  }

  export type VolunteerAvgAggregateOutputType = {
    id: number | null
  }

  export type VolunteerSumAggregateOutputType = {
    id: number | null
  }

  export type VolunteerMinAggregateOutputType = {
    id: number | null
    name: string | null
    email: string | null
    phone: string | null
    skills: string | null
    joinedAt: Date | null
  }

  export type VolunteerMaxAggregateOutputType = {
    id: number | null
    name: string | null
    email: string | null
    phone: string | null
    skills: string | null
    joinedAt: Date | null
  }

  export type VolunteerCountAggregateOutputType = {
    id: number
    name: number
    email: number
    phone: number
    skills: number
    joinedAt: number
    _all: number
  }


  export type VolunteerAvgAggregateInputType = {
    id?: true
  }

  export type VolunteerSumAggregateInputType = {
    id?: true
  }

  export type VolunteerMinAggregateInputType = {
    id?: true
    name?: true
    email?: true
    phone?: true
    skills?: true
    joinedAt?: true
  }

  export type VolunteerMaxAggregateInputType = {
    id?: true
    name?: true
    email?: true
    phone?: true
    skills?: true
    joinedAt?: true
  }

  export type VolunteerCountAggregateInputType = {
    id?: true
    name?: true
    email?: true
    phone?: true
    skills?: true
    joinedAt?: true
    _all?: true
  }

  export type VolunteerAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Volunteer to aggregate.
     */
    where?: VolunteerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Volunteers to fetch.
     */
    orderBy?: VolunteerOrderByWithRelationInput | VolunteerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VolunteerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Volunteers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Volunteers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Volunteers
    **/
    _count?: true | VolunteerCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: VolunteerAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: VolunteerSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VolunteerMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VolunteerMaxAggregateInputType
  }

  export type GetVolunteerAggregateType<T extends VolunteerAggregateArgs> = {
        [P in keyof T & keyof AggregateVolunteer]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVolunteer[P]>
      : GetScalarType<T[P], AggregateVolunteer[P]>
  }




  export type VolunteerGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VolunteerWhereInput
    orderBy?: VolunteerOrderByWithAggregationInput | VolunteerOrderByWithAggregationInput[]
    by: VolunteerScalarFieldEnum[] | VolunteerScalarFieldEnum
    having?: VolunteerScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VolunteerCountAggregateInputType | true
    _avg?: VolunteerAvgAggregateInputType
    _sum?: VolunteerSumAggregateInputType
    _min?: VolunteerMinAggregateInputType
    _max?: VolunteerMaxAggregateInputType
  }

  export type VolunteerGroupByOutputType = {
    id: number
    name: string
    email: string
    phone: string
    skills: string
    joinedAt: Date
    _count: VolunteerCountAggregateOutputType | null
    _avg: VolunteerAvgAggregateOutputType | null
    _sum: VolunteerSumAggregateOutputType | null
    _min: VolunteerMinAggregateOutputType | null
    _max: VolunteerMaxAggregateOutputType | null
  }

  type GetVolunteerGroupByPayload<T extends VolunteerGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VolunteerGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VolunteerGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VolunteerGroupByOutputType[P]>
            : GetScalarType<T[P], VolunteerGroupByOutputType[P]>
        }
      >
    >


  export type VolunteerSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    phone?: boolean
    skills?: boolean
    joinedAt?: boolean
  }, ExtArgs["result"]["volunteer"]>

  export type VolunteerSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    phone?: boolean
    skills?: boolean
    joinedAt?: boolean
  }, ExtArgs["result"]["volunteer"]>

  export type VolunteerSelectScalar = {
    id?: boolean
    name?: boolean
    email?: boolean
    phone?: boolean
    skills?: boolean
    joinedAt?: boolean
  }


  export type $VolunteerPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Volunteer"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      email: string
      phone: string
      skills: string
      joinedAt: Date
    }, ExtArgs["result"]["volunteer"]>
    composites: {}
  }

  type VolunteerGetPayload<S extends boolean | null | undefined | VolunteerDefaultArgs> = $Result.GetResult<Prisma.$VolunteerPayload, S>

  type VolunteerCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<VolunteerFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: VolunteerCountAggregateInputType | true
    }

  export interface VolunteerDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Volunteer'], meta: { name: 'Volunteer' } }
    /**
     * Find zero or one Volunteer that matches the filter.
     * @param {VolunteerFindUniqueArgs} args - Arguments to find a Volunteer
     * @example
     * // Get one Volunteer
     * const volunteer = await prisma.volunteer.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VolunteerFindUniqueArgs>(args: SelectSubset<T, VolunteerFindUniqueArgs<ExtArgs>>): Prisma__VolunteerClient<$Result.GetResult<Prisma.$VolunteerPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Volunteer that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {VolunteerFindUniqueOrThrowArgs} args - Arguments to find a Volunteer
     * @example
     * // Get one Volunteer
     * const volunteer = await prisma.volunteer.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VolunteerFindUniqueOrThrowArgs>(args: SelectSubset<T, VolunteerFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VolunteerClient<$Result.GetResult<Prisma.$VolunteerPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Volunteer that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VolunteerFindFirstArgs} args - Arguments to find a Volunteer
     * @example
     * // Get one Volunteer
     * const volunteer = await prisma.volunteer.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VolunteerFindFirstArgs>(args?: SelectSubset<T, VolunteerFindFirstArgs<ExtArgs>>): Prisma__VolunteerClient<$Result.GetResult<Prisma.$VolunteerPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Volunteer that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VolunteerFindFirstOrThrowArgs} args - Arguments to find a Volunteer
     * @example
     * // Get one Volunteer
     * const volunteer = await prisma.volunteer.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VolunteerFindFirstOrThrowArgs>(args?: SelectSubset<T, VolunteerFindFirstOrThrowArgs<ExtArgs>>): Prisma__VolunteerClient<$Result.GetResult<Prisma.$VolunteerPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Volunteers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VolunteerFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Volunteers
     * const volunteers = await prisma.volunteer.findMany()
     * 
     * // Get first 10 Volunteers
     * const volunteers = await prisma.volunteer.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const volunteerWithIdOnly = await prisma.volunteer.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VolunteerFindManyArgs>(args?: SelectSubset<T, VolunteerFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VolunteerPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Volunteer.
     * @param {VolunteerCreateArgs} args - Arguments to create a Volunteer.
     * @example
     * // Create one Volunteer
     * const Volunteer = await prisma.volunteer.create({
     *   data: {
     *     // ... data to create a Volunteer
     *   }
     * })
     * 
     */
    create<T extends VolunteerCreateArgs>(args: SelectSubset<T, VolunteerCreateArgs<ExtArgs>>): Prisma__VolunteerClient<$Result.GetResult<Prisma.$VolunteerPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Volunteers.
     * @param {VolunteerCreateManyArgs} args - Arguments to create many Volunteers.
     * @example
     * // Create many Volunteers
     * const volunteer = await prisma.volunteer.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VolunteerCreateManyArgs>(args?: SelectSubset<T, VolunteerCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Volunteers and returns the data saved in the database.
     * @param {VolunteerCreateManyAndReturnArgs} args - Arguments to create many Volunteers.
     * @example
     * // Create many Volunteers
     * const volunteer = await prisma.volunteer.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Volunteers and only return the `id`
     * const volunteerWithIdOnly = await prisma.volunteer.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VolunteerCreateManyAndReturnArgs>(args?: SelectSubset<T, VolunteerCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VolunteerPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Volunteer.
     * @param {VolunteerDeleteArgs} args - Arguments to delete one Volunteer.
     * @example
     * // Delete one Volunteer
     * const Volunteer = await prisma.volunteer.delete({
     *   where: {
     *     // ... filter to delete one Volunteer
     *   }
     * })
     * 
     */
    delete<T extends VolunteerDeleteArgs>(args: SelectSubset<T, VolunteerDeleteArgs<ExtArgs>>): Prisma__VolunteerClient<$Result.GetResult<Prisma.$VolunteerPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Volunteer.
     * @param {VolunteerUpdateArgs} args - Arguments to update one Volunteer.
     * @example
     * // Update one Volunteer
     * const volunteer = await prisma.volunteer.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VolunteerUpdateArgs>(args: SelectSubset<T, VolunteerUpdateArgs<ExtArgs>>): Prisma__VolunteerClient<$Result.GetResult<Prisma.$VolunteerPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Volunteers.
     * @param {VolunteerDeleteManyArgs} args - Arguments to filter Volunteers to delete.
     * @example
     * // Delete a few Volunteers
     * const { count } = await prisma.volunteer.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VolunteerDeleteManyArgs>(args?: SelectSubset<T, VolunteerDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Volunteers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VolunteerUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Volunteers
     * const volunteer = await prisma.volunteer.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VolunteerUpdateManyArgs>(args: SelectSubset<T, VolunteerUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Volunteer.
     * @param {VolunteerUpsertArgs} args - Arguments to update or create a Volunteer.
     * @example
     * // Update or create a Volunteer
     * const volunteer = await prisma.volunteer.upsert({
     *   create: {
     *     // ... data to create a Volunteer
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Volunteer we want to update
     *   }
     * })
     */
    upsert<T extends VolunteerUpsertArgs>(args: SelectSubset<T, VolunteerUpsertArgs<ExtArgs>>): Prisma__VolunteerClient<$Result.GetResult<Prisma.$VolunteerPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Volunteers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VolunteerCountArgs} args - Arguments to filter Volunteers to count.
     * @example
     * // Count the number of Volunteers
     * const count = await prisma.volunteer.count({
     *   where: {
     *     // ... the filter for the Volunteers we want to count
     *   }
     * })
    **/
    count<T extends VolunteerCountArgs>(
      args?: Subset<T, VolunteerCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VolunteerCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Volunteer.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VolunteerAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends VolunteerAggregateArgs>(args: Subset<T, VolunteerAggregateArgs>): Prisma.PrismaPromise<GetVolunteerAggregateType<T>>

    /**
     * Group by Volunteer.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VolunteerGroupByArgs} args - Group by arguments.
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
      T extends VolunteerGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VolunteerGroupByArgs['orderBy'] }
        : { orderBy?: VolunteerGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, VolunteerGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVolunteerGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Volunteer model
   */
  readonly fields: VolunteerFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Volunteer.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VolunteerClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the Volunteer model
   */ 
  interface VolunteerFieldRefs {
    readonly id: FieldRef<"Volunteer", 'Int'>
    readonly name: FieldRef<"Volunteer", 'String'>
    readonly email: FieldRef<"Volunteer", 'String'>
    readonly phone: FieldRef<"Volunteer", 'String'>
    readonly skills: FieldRef<"Volunteer", 'String'>
    readonly joinedAt: FieldRef<"Volunteer", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Volunteer findUnique
   */
  export type VolunteerFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Volunteer
     */
    select?: VolunteerSelect<ExtArgs> | null
    /**
     * Filter, which Volunteer to fetch.
     */
    where: VolunteerWhereUniqueInput
  }

  /**
   * Volunteer findUniqueOrThrow
   */
  export type VolunteerFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Volunteer
     */
    select?: VolunteerSelect<ExtArgs> | null
    /**
     * Filter, which Volunteer to fetch.
     */
    where: VolunteerWhereUniqueInput
  }

  /**
   * Volunteer findFirst
   */
  export type VolunteerFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Volunteer
     */
    select?: VolunteerSelect<ExtArgs> | null
    /**
     * Filter, which Volunteer to fetch.
     */
    where?: VolunteerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Volunteers to fetch.
     */
    orderBy?: VolunteerOrderByWithRelationInput | VolunteerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Volunteers.
     */
    cursor?: VolunteerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Volunteers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Volunteers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Volunteers.
     */
    distinct?: VolunteerScalarFieldEnum | VolunteerScalarFieldEnum[]
  }

  /**
   * Volunteer findFirstOrThrow
   */
  export type VolunteerFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Volunteer
     */
    select?: VolunteerSelect<ExtArgs> | null
    /**
     * Filter, which Volunteer to fetch.
     */
    where?: VolunteerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Volunteers to fetch.
     */
    orderBy?: VolunteerOrderByWithRelationInput | VolunteerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Volunteers.
     */
    cursor?: VolunteerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Volunteers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Volunteers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Volunteers.
     */
    distinct?: VolunteerScalarFieldEnum | VolunteerScalarFieldEnum[]
  }

  /**
   * Volunteer findMany
   */
  export type VolunteerFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Volunteer
     */
    select?: VolunteerSelect<ExtArgs> | null
    /**
     * Filter, which Volunteers to fetch.
     */
    where?: VolunteerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Volunteers to fetch.
     */
    orderBy?: VolunteerOrderByWithRelationInput | VolunteerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Volunteers.
     */
    cursor?: VolunteerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Volunteers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Volunteers.
     */
    skip?: number
    distinct?: VolunteerScalarFieldEnum | VolunteerScalarFieldEnum[]
  }

  /**
   * Volunteer create
   */
  export type VolunteerCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Volunteer
     */
    select?: VolunteerSelect<ExtArgs> | null
    /**
     * The data needed to create a Volunteer.
     */
    data: XOR<VolunteerCreateInput, VolunteerUncheckedCreateInput>
  }

  /**
   * Volunteer createMany
   */
  export type VolunteerCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Volunteers.
     */
    data: VolunteerCreateManyInput | VolunteerCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Volunteer createManyAndReturn
   */
  export type VolunteerCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Volunteer
     */
    select?: VolunteerSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Volunteers.
     */
    data: VolunteerCreateManyInput | VolunteerCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Volunteer update
   */
  export type VolunteerUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Volunteer
     */
    select?: VolunteerSelect<ExtArgs> | null
    /**
     * The data needed to update a Volunteer.
     */
    data: XOR<VolunteerUpdateInput, VolunteerUncheckedUpdateInput>
    /**
     * Choose, which Volunteer to update.
     */
    where: VolunteerWhereUniqueInput
  }

  /**
   * Volunteer updateMany
   */
  export type VolunteerUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Volunteers.
     */
    data: XOR<VolunteerUpdateManyMutationInput, VolunteerUncheckedUpdateManyInput>
    /**
     * Filter which Volunteers to update
     */
    where?: VolunteerWhereInput
  }

  /**
   * Volunteer upsert
   */
  export type VolunteerUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Volunteer
     */
    select?: VolunteerSelect<ExtArgs> | null
    /**
     * The filter to search for the Volunteer to update in case it exists.
     */
    where: VolunteerWhereUniqueInput
    /**
     * In case the Volunteer found by the `where` argument doesn't exist, create a new Volunteer with this data.
     */
    create: XOR<VolunteerCreateInput, VolunteerUncheckedCreateInput>
    /**
     * In case the Volunteer was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VolunteerUpdateInput, VolunteerUncheckedUpdateInput>
  }

  /**
   * Volunteer delete
   */
  export type VolunteerDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Volunteer
     */
    select?: VolunteerSelect<ExtArgs> | null
    /**
     * Filter which Volunteer to delete.
     */
    where: VolunteerWhereUniqueInput
  }

  /**
   * Volunteer deleteMany
   */
  export type VolunteerDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Volunteers to delete
     */
    where?: VolunteerWhereInput
  }

  /**
   * Volunteer without action
   */
  export type VolunteerDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Volunteer
     */
    select?: VolunteerSelect<ExtArgs> | null
  }


  /**
   * Model BlogPost
   */

  export type AggregateBlogPost = {
    _count: BlogPostCountAggregateOutputType | null
    _avg: BlogPostAvgAggregateOutputType | null
    _sum: BlogPostSumAggregateOutputType | null
    _min: BlogPostMinAggregateOutputType | null
    _max: BlogPostMaxAggregateOutputType | null
  }

  export type BlogPostAvgAggregateOutputType = {
    id: number | null
  }

  export type BlogPostSumAggregateOutputType = {
    id: number | null
  }

  export type BlogPostMinAggregateOutputType = {
    id: number | null
    slug: string | null
    title: string | null
    date: string | null
    author: string | null
    image: string | null
    excerpt: string | null
    campaignId: string | null
    campaignTitle: string | null
    content: string | null
  }

  export type BlogPostMaxAggregateOutputType = {
    id: number | null
    slug: string | null
    title: string | null
    date: string | null
    author: string | null
    image: string | null
    excerpt: string | null
    campaignId: string | null
    campaignTitle: string | null
    content: string | null
  }

  export type BlogPostCountAggregateOutputType = {
    id: number
    slug: number
    title: number
    date: number
    author: number
    image: number
    excerpt: number
    campaignId: number
    campaignTitle: number
    content: number
    _all: number
  }


  export type BlogPostAvgAggregateInputType = {
    id?: true
  }

  export type BlogPostSumAggregateInputType = {
    id?: true
  }

  export type BlogPostMinAggregateInputType = {
    id?: true
    slug?: true
    title?: true
    date?: true
    author?: true
    image?: true
    excerpt?: true
    campaignId?: true
    campaignTitle?: true
    content?: true
  }

  export type BlogPostMaxAggregateInputType = {
    id?: true
    slug?: true
    title?: true
    date?: true
    author?: true
    image?: true
    excerpt?: true
    campaignId?: true
    campaignTitle?: true
    content?: true
  }

  export type BlogPostCountAggregateInputType = {
    id?: true
    slug?: true
    title?: true
    date?: true
    author?: true
    image?: true
    excerpt?: true
    campaignId?: true
    campaignTitle?: true
    content?: true
    _all?: true
  }

  export type BlogPostAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BlogPost to aggregate.
     */
    where?: BlogPostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BlogPosts to fetch.
     */
    orderBy?: BlogPostOrderByWithRelationInput | BlogPostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BlogPostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BlogPosts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BlogPosts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned BlogPosts
    **/
    _count?: true | BlogPostCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BlogPostAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BlogPostSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BlogPostMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BlogPostMaxAggregateInputType
  }

  export type GetBlogPostAggregateType<T extends BlogPostAggregateArgs> = {
        [P in keyof T & keyof AggregateBlogPost]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBlogPost[P]>
      : GetScalarType<T[P], AggregateBlogPost[P]>
  }




  export type BlogPostGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BlogPostWhereInput
    orderBy?: BlogPostOrderByWithAggregationInput | BlogPostOrderByWithAggregationInput[]
    by: BlogPostScalarFieldEnum[] | BlogPostScalarFieldEnum
    having?: BlogPostScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BlogPostCountAggregateInputType | true
    _avg?: BlogPostAvgAggregateInputType
    _sum?: BlogPostSumAggregateInputType
    _min?: BlogPostMinAggregateInputType
    _max?: BlogPostMaxAggregateInputType
  }

  export type BlogPostGroupByOutputType = {
    id: number
    slug: string
    title: string
    date: string
    author: string
    image: string
    excerpt: string
    campaignId: string
    campaignTitle: string
    content: string
    _count: BlogPostCountAggregateOutputType | null
    _avg: BlogPostAvgAggregateOutputType | null
    _sum: BlogPostSumAggregateOutputType | null
    _min: BlogPostMinAggregateOutputType | null
    _max: BlogPostMaxAggregateOutputType | null
  }

  type GetBlogPostGroupByPayload<T extends BlogPostGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BlogPostGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BlogPostGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BlogPostGroupByOutputType[P]>
            : GetScalarType<T[P], BlogPostGroupByOutputType[P]>
        }
      >
    >


  export type BlogPostSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slug?: boolean
    title?: boolean
    date?: boolean
    author?: boolean
    image?: boolean
    excerpt?: boolean
    campaignId?: boolean
    campaignTitle?: boolean
    content?: boolean
  }, ExtArgs["result"]["blogPost"]>

  export type BlogPostSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slug?: boolean
    title?: boolean
    date?: boolean
    author?: boolean
    image?: boolean
    excerpt?: boolean
    campaignId?: boolean
    campaignTitle?: boolean
    content?: boolean
  }, ExtArgs["result"]["blogPost"]>

  export type BlogPostSelectScalar = {
    id?: boolean
    slug?: boolean
    title?: boolean
    date?: boolean
    author?: boolean
    image?: boolean
    excerpt?: boolean
    campaignId?: boolean
    campaignTitle?: boolean
    content?: boolean
  }


  export type $BlogPostPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "BlogPost"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      slug: string
      title: string
      date: string
      author: string
      image: string
      excerpt: string
      campaignId: string
      campaignTitle: string
      content: string
    }, ExtArgs["result"]["blogPost"]>
    composites: {}
  }

  type BlogPostGetPayload<S extends boolean | null | undefined | BlogPostDefaultArgs> = $Result.GetResult<Prisma.$BlogPostPayload, S>

  type BlogPostCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<BlogPostFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: BlogPostCountAggregateInputType | true
    }

  export interface BlogPostDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['BlogPost'], meta: { name: 'BlogPost' } }
    /**
     * Find zero or one BlogPost that matches the filter.
     * @param {BlogPostFindUniqueArgs} args - Arguments to find a BlogPost
     * @example
     * // Get one BlogPost
     * const blogPost = await prisma.blogPost.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BlogPostFindUniqueArgs>(args: SelectSubset<T, BlogPostFindUniqueArgs<ExtArgs>>): Prisma__BlogPostClient<$Result.GetResult<Prisma.$BlogPostPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one BlogPost that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {BlogPostFindUniqueOrThrowArgs} args - Arguments to find a BlogPost
     * @example
     * // Get one BlogPost
     * const blogPost = await prisma.blogPost.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BlogPostFindUniqueOrThrowArgs>(args: SelectSubset<T, BlogPostFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BlogPostClient<$Result.GetResult<Prisma.$BlogPostPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first BlogPost that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BlogPostFindFirstArgs} args - Arguments to find a BlogPost
     * @example
     * // Get one BlogPost
     * const blogPost = await prisma.blogPost.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BlogPostFindFirstArgs>(args?: SelectSubset<T, BlogPostFindFirstArgs<ExtArgs>>): Prisma__BlogPostClient<$Result.GetResult<Prisma.$BlogPostPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first BlogPost that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BlogPostFindFirstOrThrowArgs} args - Arguments to find a BlogPost
     * @example
     * // Get one BlogPost
     * const blogPost = await prisma.blogPost.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BlogPostFindFirstOrThrowArgs>(args?: SelectSubset<T, BlogPostFindFirstOrThrowArgs<ExtArgs>>): Prisma__BlogPostClient<$Result.GetResult<Prisma.$BlogPostPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more BlogPosts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BlogPostFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all BlogPosts
     * const blogPosts = await prisma.blogPost.findMany()
     * 
     * // Get first 10 BlogPosts
     * const blogPosts = await prisma.blogPost.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const blogPostWithIdOnly = await prisma.blogPost.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BlogPostFindManyArgs>(args?: SelectSubset<T, BlogPostFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BlogPostPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a BlogPost.
     * @param {BlogPostCreateArgs} args - Arguments to create a BlogPost.
     * @example
     * // Create one BlogPost
     * const BlogPost = await prisma.blogPost.create({
     *   data: {
     *     // ... data to create a BlogPost
     *   }
     * })
     * 
     */
    create<T extends BlogPostCreateArgs>(args: SelectSubset<T, BlogPostCreateArgs<ExtArgs>>): Prisma__BlogPostClient<$Result.GetResult<Prisma.$BlogPostPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many BlogPosts.
     * @param {BlogPostCreateManyArgs} args - Arguments to create many BlogPosts.
     * @example
     * // Create many BlogPosts
     * const blogPost = await prisma.blogPost.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BlogPostCreateManyArgs>(args?: SelectSubset<T, BlogPostCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many BlogPosts and returns the data saved in the database.
     * @param {BlogPostCreateManyAndReturnArgs} args - Arguments to create many BlogPosts.
     * @example
     * // Create many BlogPosts
     * const blogPost = await prisma.blogPost.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many BlogPosts and only return the `id`
     * const blogPostWithIdOnly = await prisma.blogPost.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BlogPostCreateManyAndReturnArgs>(args?: SelectSubset<T, BlogPostCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BlogPostPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a BlogPost.
     * @param {BlogPostDeleteArgs} args - Arguments to delete one BlogPost.
     * @example
     * // Delete one BlogPost
     * const BlogPost = await prisma.blogPost.delete({
     *   where: {
     *     // ... filter to delete one BlogPost
     *   }
     * })
     * 
     */
    delete<T extends BlogPostDeleteArgs>(args: SelectSubset<T, BlogPostDeleteArgs<ExtArgs>>): Prisma__BlogPostClient<$Result.GetResult<Prisma.$BlogPostPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one BlogPost.
     * @param {BlogPostUpdateArgs} args - Arguments to update one BlogPost.
     * @example
     * // Update one BlogPost
     * const blogPost = await prisma.blogPost.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BlogPostUpdateArgs>(args: SelectSubset<T, BlogPostUpdateArgs<ExtArgs>>): Prisma__BlogPostClient<$Result.GetResult<Prisma.$BlogPostPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more BlogPosts.
     * @param {BlogPostDeleteManyArgs} args - Arguments to filter BlogPosts to delete.
     * @example
     * // Delete a few BlogPosts
     * const { count } = await prisma.blogPost.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BlogPostDeleteManyArgs>(args?: SelectSubset<T, BlogPostDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BlogPosts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BlogPostUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many BlogPosts
     * const blogPost = await prisma.blogPost.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BlogPostUpdateManyArgs>(args: SelectSubset<T, BlogPostUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one BlogPost.
     * @param {BlogPostUpsertArgs} args - Arguments to update or create a BlogPost.
     * @example
     * // Update or create a BlogPost
     * const blogPost = await prisma.blogPost.upsert({
     *   create: {
     *     // ... data to create a BlogPost
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the BlogPost we want to update
     *   }
     * })
     */
    upsert<T extends BlogPostUpsertArgs>(args: SelectSubset<T, BlogPostUpsertArgs<ExtArgs>>): Prisma__BlogPostClient<$Result.GetResult<Prisma.$BlogPostPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of BlogPosts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BlogPostCountArgs} args - Arguments to filter BlogPosts to count.
     * @example
     * // Count the number of BlogPosts
     * const count = await prisma.blogPost.count({
     *   where: {
     *     // ... the filter for the BlogPosts we want to count
     *   }
     * })
    **/
    count<T extends BlogPostCountArgs>(
      args?: Subset<T, BlogPostCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BlogPostCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a BlogPost.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BlogPostAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends BlogPostAggregateArgs>(args: Subset<T, BlogPostAggregateArgs>): Prisma.PrismaPromise<GetBlogPostAggregateType<T>>

    /**
     * Group by BlogPost.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BlogPostGroupByArgs} args - Group by arguments.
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
      T extends BlogPostGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BlogPostGroupByArgs['orderBy'] }
        : { orderBy?: BlogPostGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, BlogPostGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBlogPostGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the BlogPost model
   */
  readonly fields: BlogPostFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for BlogPost.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BlogPostClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the BlogPost model
   */ 
  interface BlogPostFieldRefs {
    readonly id: FieldRef<"BlogPost", 'Int'>
    readonly slug: FieldRef<"BlogPost", 'String'>
    readonly title: FieldRef<"BlogPost", 'String'>
    readonly date: FieldRef<"BlogPost", 'String'>
    readonly author: FieldRef<"BlogPost", 'String'>
    readonly image: FieldRef<"BlogPost", 'String'>
    readonly excerpt: FieldRef<"BlogPost", 'String'>
    readonly campaignId: FieldRef<"BlogPost", 'String'>
    readonly campaignTitle: FieldRef<"BlogPost", 'String'>
    readonly content: FieldRef<"BlogPost", 'String'>
  }
    

  // Custom InputTypes
  /**
   * BlogPost findUnique
   */
  export type BlogPostFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BlogPost
     */
    select?: BlogPostSelect<ExtArgs> | null
    /**
     * Filter, which BlogPost to fetch.
     */
    where: BlogPostWhereUniqueInput
  }

  /**
   * BlogPost findUniqueOrThrow
   */
  export type BlogPostFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BlogPost
     */
    select?: BlogPostSelect<ExtArgs> | null
    /**
     * Filter, which BlogPost to fetch.
     */
    where: BlogPostWhereUniqueInput
  }

  /**
   * BlogPost findFirst
   */
  export type BlogPostFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BlogPost
     */
    select?: BlogPostSelect<ExtArgs> | null
    /**
     * Filter, which BlogPost to fetch.
     */
    where?: BlogPostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BlogPosts to fetch.
     */
    orderBy?: BlogPostOrderByWithRelationInput | BlogPostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BlogPosts.
     */
    cursor?: BlogPostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BlogPosts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BlogPosts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BlogPosts.
     */
    distinct?: BlogPostScalarFieldEnum | BlogPostScalarFieldEnum[]
  }

  /**
   * BlogPost findFirstOrThrow
   */
  export type BlogPostFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BlogPost
     */
    select?: BlogPostSelect<ExtArgs> | null
    /**
     * Filter, which BlogPost to fetch.
     */
    where?: BlogPostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BlogPosts to fetch.
     */
    orderBy?: BlogPostOrderByWithRelationInput | BlogPostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BlogPosts.
     */
    cursor?: BlogPostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BlogPosts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BlogPosts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BlogPosts.
     */
    distinct?: BlogPostScalarFieldEnum | BlogPostScalarFieldEnum[]
  }

  /**
   * BlogPost findMany
   */
  export type BlogPostFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BlogPost
     */
    select?: BlogPostSelect<ExtArgs> | null
    /**
     * Filter, which BlogPosts to fetch.
     */
    where?: BlogPostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BlogPosts to fetch.
     */
    orderBy?: BlogPostOrderByWithRelationInput | BlogPostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing BlogPosts.
     */
    cursor?: BlogPostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BlogPosts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BlogPosts.
     */
    skip?: number
    distinct?: BlogPostScalarFieldEnum | BlogPostScalarFieldEnum[]
  }

  /**
   * BlogPost create
   */
  export type BlogPostCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BlogPost
     */
    select?: BlogPostSelect<ExtArgs> | null
    /**
     * The data needed to create a BlogPost.
     */
    data: XOR<BlogPostCreateInput, BlogPostUncheckedCreateInput>
  }

  /**
   * BlogPost createMany
   */
  export type BlogPostCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many BlogPosts.
     */
    data: BlogPostCreateManyInput | BlogPostCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * BlogPost createManyAndReturn
   */
  export type BlogPostCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BlogPost
     */
    select?: BlogPostSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many BlogPosts.
     */
    data: BlogPostCreateManyInput | BlogPostCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * BlogPost update
   */
  export type BlogPostUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BlogPost
     */
    select?: BlogPostSelect<ExtArgs> | null
    /**
     * The data needed to update a BlogPost.
     */
    data: XOR<BlogPostUpdateInput, BlogPostUncheckedUpdateInput>
    /**
     * Choose, which BlogPost to update.
     */
    where: BlogPostWhereUniqueInput
  }

  /**
   * BlogPost updateMany
   */
  export type BlogPostUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update BlogPosts.
     */
    data: XOR<BlogPostUpdateManyMutationInput, BlogPostUncheckedUpdateManyInput>
    /**
     * Filter which BlogPosts to update
     */
    where?: BlogPostWhereInput
  }

  /**
   * BlogPost upsert
   */
  export type BlogPostUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BlogPost
     */
    select?: BlogPostSelect<ExtArgs> | null
    /**
     * The filter to search for the BlogPost to update in case it exists.
     */
    where: BlogPostWhereUniqueInput
    /**
     * In case the BlogPost found by the `where` argument doesn't exist, create a new BlogPost with this data.
     */
    create: XOR<BlogPostCreateInput, BlogPostUncheckedCreateInput>
    /**
     * In case the BlogPost was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BlogPostUpdateInput, BlogPostUncheckedUpdateInput>
  }

  /**
   * BlogPost delete
   */
  export type BlogPostDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BlogPost
     */
    select?: BlogPostSelect<ExtArgs> | null
    /**
     * Filter which BlogPost to delete.
     */
    where: BlogPostWhereUniqueInput
  }

  /**
   * BlogPost deleteMany
   */
  export type BlogPostDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BlogPosts to delete
     */
    where?: BlogPostWhereInput
  }

  /**
   * BlogPost without action
   */
  export type BlogPostDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BlogPost
     */
    select?: BlogPostSelect<ExtArgs> | null
  }


  /**
   * Model FAQ
   */

  export type AggregateFAQ = {
    _count: FAQCountAggregateOutputType | null
    _avg: FAQAvgAggregateOutputType | null
    _sum: FAQSumAggregateOutputType | null
    _min: FAQMinAggregateOutputType | null
    _max: FAQMaxAggregateOutputType | null
  }

  export type FAQAvgAggregateOutputType = {
    id: number | null
  }

  export type FAQSumAggregateOutputType = {
    id: number | null
  }

  export type FAQMinAggregateOutputType = {
    id: number | null
    question: string | null
    answer: string | null
  }

  export type FAQMaxAggregateOutputType = {
    id: number | null
    question: string | null
    answer: string | null
  }

  export type FAQCountAggregateOutputType = {
    id: number
    question: number
    answer: number
    _all: number
  }


  export type FAQAvgAggregateInputType = {
    id?: true
  }

  export type FAQSumAggregateInputType = {
    id?: true
  }

  export type FAQMinAggregateInputType = {
    id?: true
    question?: true
    answer?: true
  }

  export type FAQMaxAggregateInputType = {
    id?: true
    question?: true
    answer?: true
  }

  export type FAQCountAggregateInputType = {
    id?: true
    question?: true
    answer?: true
    _all?: true
  }

  export type FAQAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FAQ to aggregate.
     */
    where?: FAQWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FAQS to fetch.
     */
    orderBy?: FAQOrderByWithRelationInput | FAQOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FAQWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FAQS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FAQS.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FAQS
    **/
    _count?: true | FAQCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FAQAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FAQSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FAQMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FAQMaxAggregateInputType
  }

  export type GetFAQAggregateType<T extends FAQAggregateArgs> = {
        [P in keyof T & keyof AggregateFAQ]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFAQ[P]>
      : GetScalarType<T[P], AggregateFAQ[P]>
  }




  export type FAQGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FAQWhereInput
    orderBy?: FAQOrderByWithAggregationInput | FAQOrderByWithAggregationInput[]
    by: FAQScalarFieldEnum[] | FAQScalarFieldEnum
    having?: FAQScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FAQCountAggregateInputType | true
    _avg?: FAQAvgAggregateInputType
    _sum?: FAQSumAggregateInputType
    _min?: FAQMinAggregateInputType
    _max?: FAQMaxAggregateInputType
  }

  export type FAQGroupByOutputType = {
    id: number
    question: string
    answer: string
    _count: FAQCountAggregateOutputType | null
    _avg: FAQAvgAggregateOutputType | null
    _sum: FAQSumAggregateOutputType | null
    _min: FAQMinAggregateOutputType | null
    _max: FAQMaxAggregateOutputType | null
  }

  type GetFAQGroupByPayload<T extends FAQGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FAQGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FAQGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FAQGroupByOutputType[P]>
            : GetScalarType<T[P], FAQGroupByOutputType[P]>
        }
      >
    >


  export type FAQSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    question?: boolean
    answer?: boolean
  }, ExtArgs["result"]["fAQ"]>

  export type FAQSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    question?: boolean
    answer?: boolean
  }, ExtArgs["result"]["fAQ"]>

  export type FAQSelectScalar = {
    id?: boolean
    question?: boolean
    answer?: boolean
  }


  export type $FAQPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FAQ"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      question: string
      answer: string
    }, ExtArgs["result"]["fAQ"]>
    composites: {}
  }

  type FAQGetPayload<S extends boolean | null | undefined | FAQDefaultArgs> = $Result.GetResult<Prisma.$FAQPayload, S>

  type FAQCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<FAQFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: FAQCountAggregateInputType | true
    }

  export interface FAQDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FAQ'], meta: { name: 'FAQ' } }
    /**
     * Find zero or one FAQ that matches the filter.
     * @param {FAQFindUniqueArgs} args - Arguments to find a FAQ
     * @example
     * // Get one FAQ
     * const fAQ = await prisma.fAQ.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FAQFindUniqueArgs>(args: SelectSubset<T, FAQFindUniqueArgs<ExtArgs>>): Prisma__FAQClient<$Result.GetResult<Prisma.$FAQPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one FAQ that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {FAQFindUniqueOrThrowArgs} args - Arguments to find a FAQ
     * @example
     * // Get one FAQ
     * const fAQ = await prisma.fAQ.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FAQFindUniqueOrThrowArgs>(args: SelectSubset<T, FAQFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FAQClient<$Result.GetResult<Prisma.$FAQPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first FAQ that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FAQFindFirstArgs} args - Arguments to find a FAQ
     * @example
     * // Get one FAQ
     * const fAQ = await prisma.fAQ.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FAQFindFirstArgs>(args?: SelectSubset<T, FAQFindFirstArgs<ExtArgs>>): Prisma__FAQClient<$Result.GetResult<Prisma.$FAQPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first FAQ that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FAQFindFirstOrThrowArgs} args - Arguments to find a FAQ
     * @example
     * // Get one FAQ
     * const fAQ = await prisma.fAQ.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FAQFindFirstOrThrowArgs>(args?: SelectSubset<T, FAQFindFirstOrThrowArgs<ExtArgs>>): Prisma__FAQClient<$Result.GetResult<Prisma.$FAQPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more FAQS that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FAQFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FAQS
     * const fAQS = await prisma.fAQ.findMany()
     * 
     * // Get first 10 FAQS
     * const fAQS = await prisma.fAQ.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const fAQWithIdOnly = await prisma.fAQ.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FAQFindManyArgs>(args?: SelectSubset<T, FAQFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FAQPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a FAQ.
     * @param {FAQCreateArgs} args - Arguments to create a FAQ.
     * @example
     * // Create one FAQ
     * const FAQ = await prisma.fAQ.create({
     *   data: {
     *     // ... data to create a FAQ
     *   }
     * })
     * 
     */
    create<T extends FAQCreateArgs>(args: SelectSubset<T, FAQCreateArgs<ExtArgs>>): Prisma__FAQClient<$Result.GetResult<Prisma.$FAQPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many FAQS.
     * @param {FAQCreateManyArgs} args - Arguments to create many FAQS.
     * @example
     * // Create many FAQS
     * const fAQ = await prisma.fAQ.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FAQCreateManyArgs>(args?: SelectSubset<T, FAQCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FAQS and returns the data saved in the database.
     * @param {FAQCreateManyAndReturnArgs} args - Arguments to create many FAQS.
     * @example
     * // Create many FAQS
     * const fAQ = await prisma.fAQ.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FAQS and only return the `id`
     * const fAQWithIdOnly = await prisma.fAQ.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FAQCreateManyAndReturnArgs>(args?: SelectSubset<T, FAQCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FAQPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a FAQ.
     * @param {FAQDeleteArgs} args - Arguments to delete one FAQ.
     * @example
     * // Delete one FAQ
     * const FAQ = await prisma.fAQ.delete({
     *   where: {
     *     // ... filter to delete one FAQ
     *   }
     * })
     * 
     */
    delete<T extends FAQDeleteArgs>(args: SelectSubset<T, FAQDeleteArgs<ExtArgs>>): Prisma__FAQClient<$Result.GetResult<Prisma.$FAQPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one FAQ.
     * @param {FAQUpdateArgs} args - Arguments to update one FAQ.
     * @example
     * // Update one FAQ
     * const fAQ = await prisma.fAQ.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FAQUpdateArgs>(args: SelectSubset<T, FAQUpdateArgs<ExtArgs>>): Prisma__FAQClient<$Result.GetResult<Prisma.$FAQPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more FAQS.
     * @param {FAQDeleteManyArgs} args - Arguments to filter FAQS to delete.
     * @example
     * // Delete a few FAQS
     * const { count } = await prisma.fAQ.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FAQDeleteManyArgs>(args?: SelectSubset<T, FAQDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FAQS.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FAQUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FAQS
     * const fAQ = await prisma.fAQ.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FAQUpdateManyArgs>(args: SelectSubset<T, FAQUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one FAQ.
     * @param {FAQUpsertArgs} args - Arguments to update or create a FAQ.
     * @example
     * // Update or create a FAQ
     * const fAQ = await prisma.fAQ.upsert({
     *   create: {
     *     // ... data to create a FAQ
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FAQ we want to update
     *   }
     * })
     */
    upsert<T extends FAQUpsertArgs>(args: SelectSubset<T, FAQUpsertArgs<ExtArgs>>): Prisma__FAQClient<$Result.GetResult<Prisma.$FAQPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of FAQS.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FAQCountArgs} args - Arguments to filter FAQS to count.
     * @example
     * // Count the number of FAQS
     * const count = await prisma.fAQ.count({
     *   where: {
     *     // ... the filter for the FAQS we want to count
     *   }
     * })
    **/
    count<T extends FAQCountArgs>(
      args?: Subset<T, FAQCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FAQCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FAQ.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FAQAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends FAQAggregateArgs>(args: Subset<T, FAQAggregateArgs>): Prisma.PrismaPromise<GetFAQAggregateType<T>>

    /**
     * Group by FAQ.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FAQGroupByArgs} args - Group by arguments.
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
      T extends FAQGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FAQGroupByArgs['orderBy'] }
        : { orderBy?: FAQGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, FAQGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFAQGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FAQ model
   */
  readonly fields: FAQFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FAQ.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FAQClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the FAQ model
   */ 
  interface FAQFieldRefs {
    readonly id: FieldRef<"FAQ", 'Int'>
    readonly question: FieldRef<"FAQ", 'String'>
    readonly answer: FieldRef<"FAQ", 'String'>
  }
    

  // Custom InputTypes
  /**
   * FAQ findUnique
   */
  export type FAQFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FAQ
     */
    select?: FAQSelect<ExtArgs> | null
    /**
     * Filter, which FAQ to fetch.
     */
    where: FAQWhereUniqueInput
  }

  /**
   * FAQ findUniqueOrThrow
   */
  export type FAQFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FAQ
     */
    select?: FAQSelect<ExtArgs> | null
    /**
     * Filter, which FAQ to fetch.
     */
    where: FAQWhereUniqueInput
  }

  /**
   * FAQ findFirst
   */
  export type FAQFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FAQ
     */
    select?: FAQSelect<ExtArgs> | null
    /**
     * Filter, which FAQ to fetch.
     */
    where?: FAQWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FAQS to fetch.
     */
    orderBy?: FAQOrderByWithRelationInput | FAQOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FAQS.
     */
    cursor?: FAQWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FAQS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FAQS.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FAQS.
     */
    distinct?: FAQScalarFieldEnum | FAQScalarFieldEnum[]
  }

  /**
   * FAQ findFirstOrThrow
   */
  export type FAQFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FAQ
     */
    select?: FAQSelect<ExtArgs> | null
    /**
     * Filter, which FAQ to fetch.
     */
    where?: FAQWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FAQS to fetch.
     */
    orderBy?: FAQOrderByWithRelationInput | FAQOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FAQS.
     */
    cursor?: FAQWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FAQS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FAQS.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FAQS.
     */
    distinct?: FAQScalarFieldEnum | FAQScalarFieldEnum[]
  }

  /**
   * FAQ findMany
   */
  export type FAQFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FAQ
     */
    select?: FAQSelect<ExtArgs> | null
    /**
     * Filter, which FAQS to fetch.
     */
    where?: FAQWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FAQS to fetch.
     */
    orderBy?: FAQOrderByWithRelationInput | FAQOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FAQS.
     */
    cursor?: FAQWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FAQS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FAQS.
     */
    skip?: number
    distinct?: FAQScalarFieldEnum | FAQScalarFieldEnum[]
  }

  /**
   * FAQ create
   */
  export type FAQCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FAQ
     */
    select?: FAQSelect<ExtArgs> | null
    /**
     * The data needed to create a FAQ.
     */
    data: XOR<FAQCreateInput, FAQUncheckedCreateInput>
  }

  /**
   * FAQ createMany
   */
  export type FAQCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FAQS.
     */
    data: FAQCreateManyInput | FAQCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FAQ createManyAndReturn
   */
  export type FAQCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FAQ
     */
    select?: FAQSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many FAQS.
     */
    data: FAQCreateManyInput | FAQCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FAQ update
   */
  export type FAQUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FAQ
     */
    select?: FAQSelect<ExtArgs> | null
    /**
     * The data needed to update a FAQ.
     */
    data: XOR<FAQUpdateInput, FAQUncheckedUpdateInput>
    /**
     * Choose, which FAQ to update.
     */
    where: FAQWhereUniqueInput
  }

  /**
   * FAQ updateMany
   */
  export type FAQUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FAQS.
     */
    data: XOR<FAQUpdateManyMutationInput, FAQUncheckedUpdateManyInput>
    /**
     * Filter which FAQS to update
     */
    where?: FAQWhereInput
  }

  /**
   * FAQ upsert
   */
  export type FAQUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FAQ
     */
    select?: FAQSelect<ExtArgs> | null
    /**
     * The filter to search for the FAQ to update in case it exists.
     */
    where: FAQWhereUniqueInput
    /**
     * In case the FAQ found by the `where` argument doesn't exist, create a new FAQ with this data.
     */
    create: XOR<FAQCreateInput, FAQUncheckedCreateInput>
    /**
     * In case the FAQ was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FAQUpdateInput, FAQUncheckedUpdateInput>
  }

  /**
   * FAQ delete
   */
  export type FAQDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FAQ
     */
    select?: FAQSelect<ExtArgs> | null
    /**
     * Filter which FAQ to delete.
     */
    where: FAQWhereUniqueInput
  }

  /**
   * FAQ deleteMany
   */
  export type FAQDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FAQS to delete
     */
    where?: FAQWhereInput
  }

  /**
   * FAQ without action
   */
  export type FAQDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FAQ
     */
    select?: FAQSelect<ExtArgs> | null
  }


  /**
   * Model Partner
   */

  export type AggregatePartner = {
    _count: PartnerCountAggregateOutputType | null
    _avg: PartnerAvgAggregateOutputType | null
    _sum: PartnerSumAggregateOutputType | null
    _min: PartnerMinAggregateOutputType | null
    _max: PartnerMaxAggregateOutputType | null
  }

  export type PartnerAvgAggregateOutputType = {
    id: number | null
  }

  export type PartnerSumAggregateOutputType = {
    id: number | null
  }

  export type PartnerMinAggregateOutputType = {
    id: number | null
    name: string | null
    image: string | null
  }

  export type PartnerMaxAggregateOutputType = {
    id: number | null
    name: string | null
    image: string | null
  }

  export type PartnerCountAggregateOutputType = {
    id: number
    name: number
    image: number
    _all: number
  }


  export type PartnerAvgAggregateInputType = {
    id?: true
  }

  export type PartnerSumAggregateInputType = {
    id?: true
  }

  export type PartnerMinAggregateInputType = {
    id?: true
    name?: true
    image?: true
  }

  export type PartnerMaxAggregateInputType = {
    id?: true
    name?: true
    image?: true
  }

  export type PartnerCountAggregateInputType = {
    id?: true
    name?: true
    image?: true
    _all?: true
  }

  export type PartnerAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Partner to aggregate.
     */
    where?: PartnerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Partners to fetch.
     */
    orderBy?: PartnerOrderByWithRelationInput | PartnerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PartnerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Partners from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Partners.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Partners
    **/
    _count?: true | PartnerCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PartnerAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PartnerSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PartnerMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PartnerMaxAggregateInputType
  }

  export type GetPartnerAggregateType<T extends PartnerAggregateArgs> = {
        [P in keyof T & keyof AggregatePartner]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePartner[P]>
      : GetScalarType<T[P], AggregatePartner[P]>
  }




  export type PartnerGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PartnerWhereInput
    orderBy?: PartnerOrderByWithAggregationInput | PartnerOrderByWithAggregationInput[]
    by: PartnerScalarFieldEnum[] | PartnerScalarFieldEnum
    having?: PartnerScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PartnerCountAggregateInputType | true
    _avg?: PartnerAvgAggregateInputType
    _sum?: PartnerSumAggregateInputType
    _min?: PartnerMinAggregateInputType
    _max?: PartnerMaxAggregateInputType
  }

  export type PartnerGroupByOutputType = {
    id: number
    name: string
    image: string
    _count: PartnerCountAggregateOutputType | null
    _avg: PartnerAvgAggregateOutputType | null
    _sum: PartnerSumAggregateOutputType | null
    _min: PartnerMinAggregateOutputType | null
    _max: PartnerMaxAggregateOutputType | null
  }

  type GetPartnerGroupByPayload<T extends PartnerGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PartnerGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PartnerGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PartnerGroupByOutputType[P]>
            : GetScalarType<T[P], PartnerGroupByOutputType[P]>
        }
      >
    >


  export type PartnerSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    image?: boolean
  }, ExtArgs["result"]["partner"]>

  export type PartnerSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    image?: boolean
  }, ExtArgs["result"]["partner"]>

  export type PartnerSelectScalar = {
    id?: boolean
    name?: boolean
    image?: boolean
  }


  export type $PartnerPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Partner"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      image: string
    }, ExtArgs["result"]["partner"]>
    composites: {}
  }

  type PartnerGetPayload<S extends boolean | null | undefined | PartnerDefaultArgs> = $Result.GetResult<Prisma.$PartnerPayload, S>

  type PartnerCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<PartnerFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: PartnerCountAggregateInputType | true
    }

  export interface PartnerDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Partner'], meta: { name: 'Partner' } }
    /**
     * Find zero or one Partner that matches the filter.
     * @param {PartnerFindUniqueArgs} args - Arguments to find a Partner
     * @example
     * // Get one Partner
     * const partner = await prisma.partner.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PartnerFindUniqueArgs>(args: SelectSubset<T, PartnerFindUniqueArgs<ExtArgs>>): Prisma__PartnerClient<$Result.GetResult<Prisma.$PartnerPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Partner that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {PartnerFindUniqueOrThrowArgs} args - Arguments to find a Partner
     * @example
     * // Get one Partner
     * const partner = await prisma.partner.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PartnerFindUniqueOrThrowArgs>(args: SelectSubset<T, PartnerFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PartnerClient<$Result.GetResult<Prisma.$PartnerPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Partner that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerFindFirstArgs} args - Arguments to find a Partner
     * @example
     * // Get one Partner
     * const partner = await prisma.partner.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PartnerFindFirstArgs>(args?: SelectSubset<T, PartnerFindFirstArgs<ExtArgs>>): Prisma__PartnerClient<$Result.GetResult<Prisma.$PartnerPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Partner that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerFindFirstOrThrowArgs} args - Arguments to find a Partner
     * @example
     * // Get one Partner
     * const partner = await prisma.partner.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PartnerFindFirstOrThrowArgs>(args?: SelectSubset<T, PartnerFindFirstOrThrowArgs<ExtArgs>>): Prisma__PartnerClient<$Result.GetResult<Prisma.$PartnerPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Partners that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Partners
     * const partners = await prisma.partner.findMany()
     * 
     * // Get first 10 Partners
     * const partners = await prisma.partner.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const partnerWithIdOnly = await prisma.partner.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PartnerFindManyArgs>(args?: SelectSubset<T, PartnerFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PartnerPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Partner.
     * @param {PartnerCreateArgs} args - Arguments to create a Partner.
     * @example
     * // Create one Partner
     * const Partner = await prisma.partner.create({
     *   data: {
     *     // ... data to create a Partner
     *   }
     * })
     * 
     */
    create<T extends PartnerCreateArgs>(args: SelectSubset<T, PartnerCreateArgs<ExtArgs>>): Prisma__PartnerClient<$Result.GetResult<Prisma.$PartnerPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Partners.
     * @param {PartnerCreateManyArgs} args - Arguments to create many Partners.
     * @example
     * // Create many Partners
     * const partner = await prisma.partner.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PartnerCreateManyArgs>(args?: SelectSubset<T, PartnerCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Partners and returns the data saved in the database.
     * @param {PartnerCreateManyAndReturnArgs} args - Arguments to create many Partners.
     * @example
     * // Create many Partners
     * const partner = await prisma.partner.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Partners and only return the `id`
     * const partnerWithIdOnly = await prisma.partner.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PartnerCreateManyAndReturnArgs>(args?: SelectSubset<T, PartnerCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PartnerPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Partner.
     * @param {PartnerDeleteArgs} args - Arguments to delete one Partner.
     * @example
     * // Delete one Partner
     * const Partner = await prisma.partner.delete({
     *   where: {
     *     // ... filter to delete one Partner
     *   }
     * })
     * 
     */
    delete<T extends PartnerDeleteArgs>(args: SelectSubset<T, PartnerDeleteArgs<ExtArgs>>): Prisma__PartnerClient<$Result.GetResult<Prisma.$PartnerPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Partner.
     * @param {PartnerUpdateArgs} args - Arguments to update one Partner.
     * @example
     * // Update one Partner
     * const partner = await prisma.partner.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PartnerUpdateArgs>(args: SelectSubset<T, PartnerUpdateArgs<ExtArgs>>): Prisma__PartnerClient<$Result.GetResult<Prisma.$PartnerPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Partners.
     * @param {PartnerDeleteManyArgs} args - Arguments to filter Partners to delete.
     * @example
     * // Delete a few Partners
     * const { count } = await prisma.partner.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PartnerDeleteManyArgs>(args?: SelectSubset<T, PartnerDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Partners.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Partners
     * const partner = await prisma.partner.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PartnerUpdateManyArgs>(args: SelectSubset<T, PartnerUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Partner.
     * @param {PartnerUpsertArgs} args - Arguments to update or create a Partner.
     * @example
     * // Update or create a Partner
     * const partner = await prisma.partner.upsert({
     *   create: {
     *     // ... data to create a Partner
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Partner we want to update
     *   }
     * })
     */
    upsert<T extends PartnerUpsertArgs>(args: SelectSubset<T, PartnerUpsertArgs<ExtArgs>>): Prisma__PartnerClient<$Result.GetResult<Prisma.$PartnerPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Partners.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerCountArgs} args - Arguments to filter Partners to count.
     * @example
     * // Count the number of Partners
     * const count = await prisma.partner.count({
     *   where: {
     *     // ... the filter for the Partners we want to count
     *   }
     * })
    **/
    count<T extends PartnerCountArgs>(
      args?: Subset<T, PartnerCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PartnerCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Partner.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PartnerAggregateArgs>(args: Subset<T, PartnerAggregateArgs>): Prisma.PrismaPromise<GetPartnerAggregateType<T>>

    /**
     * Group by Partner.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PartnerGroupByArgs} args - Group by arguments.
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
      T extends PartnerGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PartnerGroupByArgs['orderBy'] }
        : { orderBy?: PartnerGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, PartnerGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPartnerGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Partner model
   */
  readonly fields: PartnerFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Partner.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PartnerClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the Partner model
   */ 
  interface PartnerFieldRefs {
    readonly id: FieldRef<"Partner", 'Int'>
    readonly name: FieldRef<"Partner", 'String'>
    readonly image: FieldRef<"Partner", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Partner findUnique
   */
  export type PartnerFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Partner
     */
    select?: PartnerSelect<ExtArgs> | null
    /**
     * Filter, which Partner to fetch.
     */
    where: PartnerWhereUniqueInput
  }

  /**
   * Partner findUniqueOrThrow
   */
  export type PartnerFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Partner
     */
    select?: PartnerSelect<ExtArgs> | null
    /**
     * Filter, which Partner to fetch.
     */
    where: PartnerWhereUniqueInput
  }

  /**
   * Partner findFirst
   */
  export type PartnerFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Partner
     */
    select?: PartnerSelect<ExtArgs> | null
    /**
     * Filter, which Partner to fetch.
     */
    where?: PartnerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Partners to fetch.
     */
    orderBy?: PartnerOrderByWithRelationInput | PartnerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Partners.
     */
    cursor?: PartnerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Partners from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Partners.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Partners.
     */
    distinct?: PartnerScalarFieldEnum | PartnerScalarFieldEnum[]
  }

  /**
   * Partner findFirstOrThrow
   */
  export type PartnerFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Partner
     */
    select?: PartnerSelect<ExtArgs> | null
    /**
     * Filter, which Partner to fetch.
     */
    where?: PartnerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Partners to fetch.
     */
    orderBy?: PartnerOrderByWithRelationInput | PartnerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Partners.
     */
    cursor?: PartnerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Partners from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Partners.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Partners.
     */
    distinct?: PartnerScalarFieldEnum | PartnerScalarFieldEnum[]
  }

  /**
   * Partner findMany
   */
  export type PartnerFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Partner
     */
    select?: PartnerSelect<ExtArgs> | null
    /**
     * Filter, which Partners to fetch.
     */
    where?: PartnerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Partners to fetch.
     */
    orderBy?: PartnerOrderByWithRelationInput | PartnerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Partners.
     */
    cursor?: PartnerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Partners from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Partners.
     */
    skip?: number
    distinct?: PartnerScalarFieldEnum | PartnerScalarFieldEnum[]
  }

  /**
   * Partner create
   */
  export type PartnerCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Partner
     */
    select?: PartnerSelect<ExtArgs> | null
    /**
     * The data needed to create a Partner.
     */
    data: XOR<PartnerCreateInput, PartnerUncheckedCreateInput>
  }

  /**
   * Partner createMany
   */
  export type PartnerCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Partners.
     */
    data: PartnerCreateManyInput | PartnerCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Partner createManyAndReturn
   */
  export type PartnerCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Partner
     */
    select?: PartnerSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Partners.
     */
    data: PartnerCreateManyInput | PartnerCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Partner update
   */
  export type PartnerUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Partner
     */
    select?: PartnerSelect<ExtArgs> | null
    /**
     * The data needed to update a Partner.
     */
    data: XOR<PartnerUpdateInput, PartnerUncheckedUpdateInput>
    /**
     * Choose, which Partner to update.
     */
    where: PartnerWhereUniqueInput
  }

  /**
   * Partner updateMany
   */
  export type PartnerUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Partners.
     */
    data: XOR<PartnerUpdateManyMutationInput, PartnerUncheckedUpdateManyInput>
    /**
     * Filter which Partners to update
     */
    where?: PartnerWhereInput
  }

  /**
   * Partner upsert
   */
  export type PartnerUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Partner
     */
    select?: PartnerSelect<ExtArgs> | null
    /**
     * The filter to search for the Partner to update in case it exists.
     */
    where: PartnerWhereUniqueInput
    /**
     * In case the Partner found by the `where` argument doesn't exist, create a new Partner with this data.
     */
    create: XOR<PartnerCreateInput, PartnerUncheckedCreateInput>
    /**
     * In case the Partner was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PartnerUpdateInput, PartnerUncheckedUpdateInput>
  }

  /**
   * Partner delete
   */
  export type PartnerDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Partner
     */
    select?: PartnerSelect<ExtArgs> | null
    /**
     * Filter which Partner to delete.
     */
    where: PartnerWhereUniqueInput
  }

  /**
   * Partner deleteMany
   */
  export type PartnerDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Partners to delete
     */
    where?: PartnerWhereInput
  }

  /**
   * Partner without action
   */
  export type PartnerDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Partner
     */
    select?: PartnerSelect<ExtArgs> | null
  }


  /**
   * Model FundingRequest
   */

  export type AggregateFundingRequest = {
    _count: FundingRequestCountAggregateOutputType | null
    _avg: FundingRequestAvgAggregateOutputType | null
    _sum: FundingRequestSumAggregateOutputType | null
    _min: FundingRequestMinAggregateOutputType | null
    _max: FundingRequestMaxAggregateOutputType | null
  }

  export type FundingRequestAvgAggregateOutputType = {
    id: number | null
  }

  export type FundingRequestSumAggregateOutputType = {
    id: number | null
  }

  export type FundingRequestMinAggregateOutputType = {
    id: number | null
    organization: string | null
    contactPhone: string | null
    email: string | null
    description: string | null
    createdAt: Date | null
  }

  export type FundingRequestMaxAggregateOutputType = {
    id: number | null
    organization: string | null
    contactPhone: string | null
    email: string | null
    description: string | null
    createdAt: Date | null
  }

  export type FundingRequestCountAggregateOutputType = {
    id: number
    organization: number
    contactPhone: number
    email: number
    description: number
    createdAt: number
    _all: number
  }


  export type FundingRequestAvgAggregateInputType = {
    id?: true
  }

  export type FundingRequestSumAggregateInputType = {
    id?: true
  }

  export type FundingRequestMinAggregateInputType = {
    id?: true
    organization?: true
    contactPhone?: true
    email?: true
    description?: true
    createdAt?: true
  }

  export type FundingRequestMaxAggregateInputType = {
    id?: true
    organization?: true
    contactPhone?: true
    email?: true
    description?: true
    createdAt?: true
  }

  export type FundingRequestCountAggregateInputType = {
    id?: true
    organization?: true
    contactPhone?: true
    email?: true
    description?: true
    createdAt?: true
    _all?: true
  }

  export type FundingRequestAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FundingRequest to aggregate.
     */
    where?: FundingRequestWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FundingRequests to fetch.
     */
    orderBy?: FundingRequestOrderByWithRelationInput | FundingRequestOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FundingRequestWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FundingRequests from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FundingRequests.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FundingRequests
    **/
    _count?: true | FundingRequestCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FundingRequestAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FundingRequestSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FundingRequestMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FundingRequestMaxAggregateInputType
  }

  export type GetFundingRequestAggregateType<T extends FundingRequestAggregateArgs> = {
        [P in keyof T & keyof AggregateFundingRequest]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFundingRequest[P]>
      : GetScalarType<T[P], AggregateFundingRequest[P]>
  }




  export type FundingRequestGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FundingRequestWhereInput
    orderBy?: FundingRequestOrderByWithAggregationInput | FundingRequestOrderByWithAggregationInput[]
    by: FundingRequestScalarFieldEnum[] | FundingRequestScalarFieldEnum
    having?: FundingRequestScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FundingRequestCountAggregateInputType | true
    _avg?: FundingRequestAvgAggregateInputType
    _sum?: FundingRequestSumAggregateInputType
    _min?: FundingRequestMinAggregateInputType
    _max?: FundingRequestMaxAggregateInputType
  }

  export type FundingRequestGroupByOutputType = {
    id: number
    organization: string
    contactPhone: string
    email: string
    description: string
    createdAt: Date
    _count: FundingRequestCountAggregateOutputType | null
    _avg: FundingRequestAvgAggregateOutputType | null
    _sum: FundingRequestSumAggregateOutputType | null
    _min: FundingRequestMinAggregateOutputType | null
    _max: FundingRequestMaxAggregateOutputType | null
  }

  type GetFundingRequestGroupByPayload<T extends FundingRequestGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FundingRequestGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FundingRequestGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FundingRequestGroupByOutputType[P]>
            : GetScalarType<T[P], FundingRequestGroupByOutputType[P]>
        }
      >
    >


  export type FundingRequestSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    organization?: boolean
    contactPhone?: boolean
    email?: boolean
    description?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["fundingRequest"]>

  export type FundingRequestSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    organization?: boolean
    contactPhone?: boolean
    email?: boolean
    description?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["fundingRequest"]>

  export type FundingRequestSelectScalar = {
    id?: boolean
    organization?: boolean
    contactPhone?: boolean
    email?: boolean
    description?: boolean
    createdAt?: boolean
  }


  export type $FundingRequestPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FundingRequest"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      organization: string
      contactPhone: string
      email: string
      description: string
      createdAt: Date
    }, ExtArgs["result"]["fundingRequest"]>
    composites: {}
  }

  type FundingRequestGetPayload<S extends boolean | null | undefined | FundingRequestDefaultArgs> = $Result.GetResult<Prisma.$FundingRequestPayload, S>

  type FundingRequestCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<FundingRequestFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: FundingRequestCountAggregateInputType | true
    }

  export interface FundingRequestDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FundingRequest'], meta: { name: 'FundingRequest' } }
    /**
     * Find zero or one FundingRequest that matches the filter.
     * @param {FundingRequestFindUniqueArgs} args - Arguments to find a FundingRequest
     * @example
     * // Get one FundingRequest
     * const fundingRequest = await prisma.fundingRequest.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FundingRequestFindUniqueArgs>(args: SelectSubset<T, FundingRequestFindUniqueArgs<ExtArgs>>): Prisma__FundingRequestClient<$Result.GetResult<Prisma.$FundingRequestPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one FundingRequest that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {FundingRequestFindUniqueOrThrowArgs} args - Arguments to find a FundingRequest
     * @example
     * // Get one FundingRequest
     * const fundingRequest = await prisma.fundingRequest.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FundingRequestFindUniqueOrThrowArgs>(args: SelectSubset<T, FundingRequestFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FundingRequestClient<$Result.GetResult<Prisma.$FundingRequestPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first FundingRequest that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FundingRequestFindFirstArgs} args - Arguments to find a FundingRequest
     * @example
     * // Get one FundingRequest
     * const fundingRequest = await prisma.fundingRequest.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FundingRequestFindFirstArgs>(args?: SelectSubset<T, FundingRequestFindFirstArgs<ExtArgs>>): Prisma__FundingRequestClient<$Result.GetResult<Prisma.$FundingRequestPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first FundingRequest that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FundingRequestFindFirstOrThrowArgs} args - Arguments to find a FundingRequest
     * @example
     * // Get one FundingRequest
     * const fundingRequest = await prisma.fundingRequest.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FundingRequestFindFirstOrThrowArgs>(args?: SelectSubset<T, FundingRequestFindFirstOrThrowArgs<ExtArgs>>): Prisma__FundingRequestClient<$Result.GetResult<Prisma.$FundingRequestPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more FundingRequests that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FundingRequestFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FundingRequests
     * const fundingRequests = await prisma.fundingRequest.findMany()
     * 
     * // Get first 10 FundingRequests
     * const fundingRequests = await prisma.fundingRequest.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const fundingRequestWithIdOnly = await prisma.fundingRequest.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FundingRequestFindManyArgs>(args?: SelectSubset<T, FundingRequestFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FundingRequestPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a FundingRequest.
     * @param {FundingRequestCreateArgs} args - Arguments to create a FundingRequest.
     * @example
     * // Create one FundingRequest
     * const FundingRequest = await prisma.fundingRequest.create({
     *   data: {
     *     // ... data to create a FundingRequest
     *   }
     * })
     * 
     */
    create<T extends FundingRequestCreateArgs>(args: SelectSubset<T, FundingRequestCreateArgs<ExtArgs>>): Prisma__FundingRequestClient<$Result.GetResult<Prisma.$FundingRequestPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many FundingRequests.
     * @param {FundingRequestCreateManyArgs} args - Arguments to create many FundingRequests.
     * @example
     * // Create many FundingRequests
     * const fundingRequest = await prisma.fundingRequest.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FundingRequestCreateManyArgs>(args?: SelectSubset<T, FundingRequestCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FundingRequests and returns the data saved in the database.
     * @param {FundingRequestCreateManyAndReturnArgs} args - Arguments to create many FundingRequests.
     * @example
     * // Create many FundingRequests
     * const fundingRequest = await prisma.fundingRequest.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FundingRequests and only return the `id`
     * const fundingRequestWithIdOnly = await prisma.fundingRequest.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FundingRequestCreateManyAndReturnArgs>(args?: SelectSubset<T, FundingRequestCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FundingRequestPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a FundingRequest.
     * @param {FundingRequestDeleteArgs} args - Arguments to delete one FundingRequest.
     * @example
     * // Delete one FundingRequest
     * const FundingRequest = await prisma.fundingRequest.delete({
     *   where: {
     *     // ... filter to delete one FundingRequest
     *   }
     * })
     * 
     */
    delete<T extends FundingRequestDeleteArgs>(args: SelectSubset<T, FundingRequestDeleteArgs<ExtArgs>>): Prisma__FundingRequestClient<$Result.GetResult<Prisma.$FundingRequestPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one FundingRequest.
     * @param {FundingRequestUpdateArgs} args - Arguments to update one FundingRequest.
     * @example
     * // Update one FundingRequest
     * const fundingRequest = await prisma.fundingRequest.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FundingRequestUpdateArgs>(args: SelectSubset<T, FundingRequestUpdateArgs<ExtArgs>>): Prisma__FundingRequestClient<$Result.GetResult<Prisma.$FundingRequestPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more FundingRequests.
     * @param {FundingRequestDeleteManyArgs} args - Arguments to filter FundingRequests to delete.
     * @example
     * // Delete a few FundingRequests
     * const { count } = await prisma.fundingRequest.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FundingRequestDeleteManyArgs>(args?: SelectSubset<T, FundingRequestDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FundingRequests.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FundingRequestUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FundingRequests
     * const fundingRequest = await prisma.fundingRequest.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FundingRequestUpdateManyArgs>(args: SelectSubset<T, FundingRequestUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one FundingRequest.
     * @param {FundingRequestUpsertArgs} args - Arguments to update or create a FundingRequest.
     * @example
     * // Update or create a FundingRequest
     * const fundingRequest = await prisma.fundingRequest.upsert({
     *   create: {
     *     // ... data to create a FundingRequest
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FundingRequest we want to update
     *   }
     * })
     */
    upsert<T extends FundingRequestUpsertArgs>(args: SelectSubset<T, FundingRequestUpsertArgs<ExtArgs>>): Prisma__FundingRequestClient<$Result.GetResult<Prisma.$FundingRequestPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of FundingRequests.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FundingRequestCountArgs} args - Arguments to filter FundingRequests to count.
     * @example
     * // Count the number of FundingRequests
     * const count = await prisma.fundingRequest.count({
     *   where: {
     *     // ... the filter for the FundingRequests we want to count
     *   }
     * })
    **/
    count<T extends FundingRequestCountArgs>(
      args?: Subset<T, FundingRequestCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FundingRequestCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FundingRequest.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FundingRequestAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends FundingRequestAggregateArgs>(args: Subset<T, FundingRequestAggregateArgs>): Prisma.PrismaPromise<GetFundingRequestAggregateType<T>>

    /**
     * Group by FundingRequest.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FundingRequestGroupByArgs} args - Group by arguments.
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
      T extends FundingRequestGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FundingRequestGroupByArgs['orderBy'] }
        : { orderBy?: FundingRequestGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, FundingRequestGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFundingRequestGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FundingRequest model
   */
  readonly fields: FundingRequestFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FundingRequest.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FundingRequestClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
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
   * Fields of the FundingRequest model
   */ 
  interface FundingRequestFieldRefs {
    readonly id: FieldRef<"FundingRequest", 'Int'>
    readonly organization: FieldRef<"FundingRequest", 'String'>
    readonly contactPhone: FieldRef<"FundingRequest", 'String'>
    readonly email: FieldRef<"FundingRequest", 'String'>
    readonly description: FieldRef<"FundingRequest", 'String'>
    readonly createdAt: FieldRef<"FundingRequest", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * FundingRequest findUnique
   */
  export type FundingRequestFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FundingRequest
     */
    select?: FundingRequestSelect<ExtArgs> | null
    /**
     * Filter, which FundingRequest to fetch.
     */
    where: FundingRequestWhereUniqueInput
  }

  /**
   * FundingRequest findUniqueOrThrow
   */
  export type FundingRequestFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FundingRequest
     */
    select?: FundingRequestSelect<ExtArgs> | null
    /**
     * Filter, which FundingRequest to fetch.
     */
    where: FundingRequestWhereUniqueInput
  }

  /**
   * FundingRequest findFirst
   */
  export type FundingRequestFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FundingRequest
     */
    select?: FundingRequestSelect<ExtArgs> | null
    /**
     * Filter, which FundingRequest to fetch.
     */
    where?: FundingRequestWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FundingRequests to fetch.
     */
    orderBy?: FundingRequestOrderByWithRelationInput | FundingRequestOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FundingRequests.
     */
    cursor?: FundingRequestWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FundingRequests from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FundingRequests.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FundingRequests.
     */
    distinct?: FundingRequestScalarFieldEnum | FundingRequestScalarFieldEnum[]
  }

  /**
   * FundingRequest findFirstOrThrow
   */
  export type FundingRequestFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FundingRequest
     */
    select?: FundingRequestSelect<ExtArgs> | null
    /**
     * Filter, which FundingRequest to fetch.
     */
    where?: FundingRequestWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FundingRequests to fetch.
     */
    orderBy?: FundingRequestOrderByWithRelationInput | FundingRequestOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FundingRequests.
     */
    cursor?: FundingRequestWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FundingRequests from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FundingRequests.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FundingRequests.
     */
    distinct?: FundingRequestScalarFieldEnum | FundingRequestScalarFieldEnum[]
  }

  /**
   * FundingRequest findMany
   */
  export type FundingRequestFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FundingRequest
     */
    select?: FundingRequestSelect<ExtArgs> | null
    /**
     * Filter, which FundingRequests to fetch.
     */
    where?: FundingRequestWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FundingRequests to fetch.
     */
    orderBy?: FundingRequestOrderByWithRelationInput | FundingRequestOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FundingRequests.
     */
    cursor?: FundingRequestWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FundingRequests from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FundingRequests.
     */
    skip?: number
    distinct?: FundingRequestScalarFieldEnum | FundingRequestScalarFieldEnum[]
  }

  /**
   * FundingRequest create
   */
  export type FundingRequestCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FundingRequest
     */
    select?: FundingRequestSelect<ExtArgs> | null
    /**
     * The data needed to create a FundingRequest.
     */
    data: XOR<FundingRequestCreateInput, FundingRequestUncheckedCreateInput>
  }

  /**
   * FundingRequest createMany
   */
  export type FundingRequestCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FundingRequests.
     */
    data: FundingRequestCreateManyInput | FundingRequestCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FundingRequest createManyAndReturn
   */
  export type FundingRequestCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FundingRequest
     */
    select?: FundingRequestSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many FundingRequests.
     */
    data: FundingRequestCreateManyInput | FundingRequestCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FundingRequest update
   */
  export type FundingRequestUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FundingRequest
     */
    select?: FundingRequestSelect<ExtArgs> | null
    /**
     * The data needed to update a FundingRequest.
     */
    data: XOR<FundingRequestUpdateInput, FundingRequestUncheckedUpdateInput>
    /**
     * Choose, which FundingRequest to update.
     */
    where: FundingRequestWhereUniqueInput
  }

  /**
   * FundingRequest updateMany
   */
  export type FundingRequestUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FundingRequests.
     */
    data: XOR<FundingRequestUpdateManyMutationInput, FundingRequestUncheckedUpdateManyInput>
    /**
     * Filter which FundingRequests to update
     */
    where?: FundingRequestWhereInput
  }

  /**
   * FundingRequest upsert
   */
  export type FundingRequestUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FundingRequest
     */
    select?: FundingRequestSelect<ExtArgs> | null
    /**
     * The filter to search for the FundingRequest to update in case it exists.
     */
    where: FundingRequestWhereUniqueInput
    /**
     * In case the FundingRequest found by the `where` argument doesn't exist, create a new FundingRequest with this data.
     */
    create: XOR<FundingRequestCreateInput, FundingRequestUncheckedCreateInput>
    /**
     * In case the FundingRequest was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FundingRequestUpdateInput, FundingRequestUncheckedUpdateInput>
  }

  /**
   * FundingRequest delete
   */
  export type FundingRequestDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FundingRequest
     */
    select?: FundingRequestSelect<ExtArgs> | null
    /**
     * Filter which FundingRequest to delete.
     */
    where: FundingRequestWhereUniqueInput
  }

  /**
   * FundingRequest deleteMany
   */
  export type FundingRequestDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FundingRequests to delete
     */
    where?: FundingRequestWhereInput
  }

  /**
   * FundingRequest without action
   */
  export type FundingRequestDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FundingRequest
     */
    select?: FundingRequestSelect<ExtArgs> | null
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


  export const UserScalarFieldEnum: {
    id: 'id',
    name: 'name',
    email: 'email',
    password: 'password',
    phone: 'phone',
    registeredAt: 'registeredAt',
    isEmailVerified: 'isEmailVerified'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const OtpVerificationScalarFieldEnum: {
    id: 'id',
    email: 'email',
    otp: 'otp',
    purpose: 'purpose',
    expiresAt: 'expiresAt',
    createdAt: 'createdAt'
  };

  export type OtpVerificationScalarFieldEnum = (typeof OtpVerificationScalarFieldEnum)[keyof typeof OtpVerificationScalarFieldEnum]


  export const DonationScalarFieldEnum: {
    id: 'id',
    payment_id: 'payment_id',
    order_id: 'order_id',
    amount: 'amount',
    campaignTitle: 'campaignTitle',
    campaignId: 'campaignId',
    email: 'email',
    donorName: 'donorName',
    source: 'source',
    date: 'date'
  };

  export type DonationScalarFieldEnum = (typeof DonationScalarFieldEnum)[keyof typeof DonationScalarFieldEnum]


  export const SlideScalarFieldEnum: {
    id: 'id',
    title: 'title',
    text: 'text',
    image: 'image',
    campaignId: 'campaignId',
    btnText: 'btnText'
  };

  export type SlideScalarFieldEnum = (typeof SlideScalarFieldEnum)[keyof typeof SlideScalarFieldEnum]


  export const MonthlyMissionScalarFieldEnum: {
    id: 'id',
    title: 'title',
    text: 'text',
    raised: 'raised',
    target: 'target',
    campaignId: 'campaignId',
    image: 'image'
  };

  export type MonthlyMissionScalarFieldEnum = (typeof MonthlyMissionScalarFieldEnum)[keyof typeof MonthlyMissionScalarFieldEnum]


  export const FundraiserScalarFieldEnum: {
    id: 'id',
    title: 'title',
    text: 'text',
    image: 'image',
    raised: 'raised',
    target: 'target',
    donors: 'donors',
    daysLeft: 'daysLeft',
    campaignId: 'campaignId'
  };

  export type FundraiserScalarFieldEnum = (typeof FundraiserScalarFieldEnum)[keyof typeof FundraiserScalarFieldEnum]


  export const CauseScalarFieldEnum: {
    id: 'id',
    slug: 'slug',
    title: 'title',
    category: 'category',
    price: 'price',
    unit: 'unit',
    description: 'description',
    whatIsGiven: 'whatIsGiven',
    sliderImages: 'sliderImages',
    gridImages: 'gridImages'
  };

  export type CauseScalarFieldEnum = (typeof CauseScalarFieldEnum)[keyof typeof CauseScalarFieldEnum]


  export const BeneficiaryAnalyticsScalarFieldEnum: {
    id: 'id',
    projectsSupported: 'projectsSupported',
    beneficiariesHelped: 'beneficiariesHelped',
    familiesSupported: 'familiesSupported',
    childrenEducated: 'childrenEducated',
    patientsTreated: 'patientsTreated',
    mealsServed: 'mealsServed',
    treesPlanted: 'treesPlanted',
    animalsRescued: 'animalsRescued',
    scholarshipsGiven: 'scholarshipsGiven',
    womenEmpowered: 'womenEmpowered',
    updatedAt: 'updatedAt'
  };

  export type BeneficiaryAnalyticsScalarFieldEnum = (typeof BeneficiaryAnalyticsScalarFieldEnum)[keyof typeof BeneficiaryAnalyticsScalarFieldEnum]


  export const FinancialDashboardScalarFieldEnum: {
    id: 'id',
    fundsCollected: 'fundsCollected',
    platformFee: 'platformFee',
    gatewayCharges: 'gatewayCharges',
    refunds: 'refunds',
    pendingSettlements: 'pendingSettlements',
    completedSettlements: 'completedSettlements',
    withdrawals: 'withdrawals',
    netAmount: 'netAmount',
    taxReceipts: 'taxReceipts',
    receipts80G: 'receipts80G',
    receiptsCSR: 'receiptsCSR',
    updatedAt: 'updatedAt'
  };

  export type FinancialDashboardScalarFieldEnum = (typeof FinancialDashboardScalarFieldEnum)[keyof typeof FinancialDashboardScalarFieldEnum]


  export const TrafficAnalyticsScalarFieldEnum: {
    id: 'id',
    visitorsToday: 'visitorsToday',
    uniqueVisitors: 'uniqueVisitors',
    returningVisitors: 'returningVisitors',
    bounceRate: 'bounceRate',
    sessionDuration: 'sessionDuration',
    organic: 'organic',
    googleAds: 'googleAds',
    facebook: 'facebook',
    instagram: 'instagram',
    whatsapp: 'whatsapp',
    linkedin: 'linkedin',
    direct: 'direct',
    email: 'email',
    updatedAt: 'updatedAt'
  };

  export type TrafficAnalyticsScalarFieldEnum = (typeof TrafficAnalyticsScalarFieldEnum)[keyof typeof TrafficAnalyticsScalarFieldEnum]


  export const VolunteerDashboardScalarFieldEnum: {
    id: 'id',
    activeVolunteers: 'activeVolunteers',
    newVolunteers: 'newVolunteers',
    volunteerHours: 'volunteerHours',
    eventsCompleted: 'eventsCompleted',
    tasksPending: 'tasksPending',
    volunteerRating: 'volunteerRating',
    updatedAt: 'updatedAt'
  };

  export type VolunteerDashboardScalarFieldEnum = (typeof VolunteerDashboardScalarFieldEnum)[keyof typeof VolunteerDashboardScalarFieldEnum]


  export const VolunteerScalarFieldEnum: {
    id: 'id',
    name: 'name',
    email: 'email',
    phone: 'phone',
    skills: 'skills',
    joinedAt: 'joinedAt'
  };

  export type VolunteerScalarFieldEnum = (typeof VolunteerScalarFieldEnum)[keyof typeof VolunteerScalarFieldEnum]


  export const BlogPostScalarFieldEnum: {
    id: 'id',
    slug: 'slug',
    title: 'title',
    date: 'date',
    author: 'author',
    image: 'image',
    excerpt: 'excerpt',
    campaignId: 'campaignId',
    campaignTitle: 'campaignTitle',
    content: 'content'
  };

  export type BlogPostScalarFieldEnum = (typeof BlogPostScalarFieldEnum)[keyof typeof BlogPostScalarFieldEnum]


  export const FAQScalarFieldEnum: {
    id: 'id',
    question: 'question',
    answer: 'answer'
  };

  export type FAQScalarFieldEnum = (typeof FAQScalarFieldEnum)[keyof typeof FAQScalarFieldEnum]


  export const PartnerScalarFieldEnum: {
    id: 'id',
    name: 'name',
    image: 'image'
  };

  export type PartnerScalarFieldEnum = (typeof PartnerScalarFieldEnum)[keyof typeof PartnerScalarFieldEnum]


  export const FundingRequestScalarFieldEnum: {
    id: 'id',
    organization: 'organization',
    contactPhone: 'contactPhone',
    email: 'email',
    description: 'description',
    createdAt: 'createdAt'
  };

  export type FundingRequestScalarFieldEnum = (typeof FundingRequestScalarFieldEnum)[keyof typeof FundingRequestScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  /**
   * Field references 
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: IntFilter<"User"> | number
    name?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    phone?: StringFilter<"User"> | string
    registeredAt?: DateTimeFilter<"User"> | Date | string
    isEmailVerified?: BoolFilter<"User"> | boolean
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    phone?: SortOrder
    registeredAt?: SortOrder
    isEmailVerified?: SortOrder
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    name?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    phone?: StringFilter<"User"> | string
    registeredAt?: DateTimeFilter<"User"> | Date | string
    isEmailVerified?: BoolFilter<"User"> | boolean
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    phone?: SortOrder
    registeredAt?: SortOrder
    isEmailVerified?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _avg?: UserAvgOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
    _sum?: UserSumOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"User"> | number
    name?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    password?: StringWithAggregatesFilter<"User"> | string
    phone?: StringWithAggregatesFilter<"User"> | string
    registeredAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    isEmailVerified?: BoolWithAggregatesFilter<"User"> | boolean
  }

  export type OtpVerificationWhereInput = {
    AND?: OtpVerificationWhereInput | OtpVerificationWhereInput[]
    OR?: OtpVerificationWhereInput[]
    NOT?: OtpVerificationWhereInput | OtpVerificationWhereInput[]
    id?: IntFilter<"OtpVerification"> | number
    email?: StringFilter<"OtpVerification"> | string
    otp?: StringFilter<"OtpVerification"> | string
    purpose?: StringFilter<"OtpVerification"> | string
    expiresAt?: DateTimeFilter<"OtpVerification"> | Date | string
    createdAt?: DateTimeFilter<"OtpVerification"> | Date | string
  }

  export type OtpVerificationOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    otp?: SortOrder
    purpose?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type OtpVerificationWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: OtpVerificationWhereInput | OtpVerificationWhereInput[]
    OR?: OtpVerificationWhereInput[]
    NOT?: OtpVerificationWhereInput | OtpVerificationWhereInput[]
    email?: StringFilter<"OtpVerification"> | string
    otp?: StringFilter<"OtpVerification"> | string
    purpose?: StringFilter<"OtpVerification"> | string
    expiresAt?: DateTimeFilter<"OtpVerification"> | Date | string
    createdAt?: DateTimeFilter<"OtpVerification"> | Date | string
  }, "id">

  export type OtpVerificationOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    otp?: SortOrder
    purpose?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
    _count?: OtpVerificationCountOrderByAggregateInput
    _avg?: OtpVerificationAvgOrderByAggregateInput
    _max?: OtpVerificationMaxOrderByAggregateInput
    _min?: OtpVerificationMinOrderByAggregateInput
    _sum?: OtpVerificationSumOrderByAggregateInput
  }

  export type OtpVerificationScalarWhereWithAggregatesInput = {
    AND?: OtpVerificationScalarWhereWithAggregatesInput | OtpVerificationScalarWhereWithAggregatesInput[]
    OR?: OtpVerificationScalarWhereWithAggregatesInput[]
    NOT?: OtpVerificationScalarWhereWithAggregatesInput | OtpVerificationScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"OtpVerification"> | number
    email?: StringWithAggregatesFilter<"OtpVerification"> | string
    otp?: StringWithAggregatesFilter<"OtpVerification"> | string
    purpose?: StringWithAggregatesFilter<"OtpVerification"> | string
    expiresAt?: DateTimeWithAggregatesFilter<"OtpVerification"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"OtpVerification"> | Date | string
  }

  export type DonationWhereInput = {
    AND?: DonationWhereInput | DonationWhereInput[]
    OR?: DonationWhereInput[]
    NOT?: DonationWhereInput | DonationWhereInput[]
    id?: IntFilter<"Donation"> | number
    payment_id?: StringFilter<"Donation"> | string
    order_id?: StringFilter<"Donation"> | string
    amount?: FloatFilter<"Donation"> | number
    campaignTitle?: StringFilter<"Donation"> | string
    campaignId?: StringFilter<"Donation"> | string
    email?: StringFilter<"Donation"> | string
    donorName?: StringFilter<"Donation"> | string
    source?: StringFilter<"Donation"> | string
    date?: DateTimeFilter<"Donation"> | Date | string
  }

  export type DonationOrderByWithRelationInput = {
    id?: SortOrder
    payment_id?: SortOrder
    order_id?: SortOrder
    amount?: SortOrder
    campaignTitle?: SortOrder
    campaignId?: SortOrder
    email?: SortOrder
    donorName?: SortOrder
    source?: SortOrder
    date?: SortOrder
  }

  export type DonationWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    payment_id?: string
    AND?: DonationWhereInput | DonationWhereInput[]
    OR?: DonationWhereInput[]
    NOT?: DonationWhereInput | DonationWhereInput[]
    order_id?: StringFilter<"Donation"> | string
    amount?: FloatFilter<"Donation"> | number
    campaignTitle?: StringFilter<"Donation"> | string
    campaignId?: StringFilter<"Donation"> | string
    email?: StringFilter<"Donation"> | string
    donorName?: StringFilter<"Donation"> | string
    source?: StringFilter<"Donation"> | string
    date?: DateTimeFilter<"Donation"> | Date | string
  }, "id" | "payment_id">

  export type DonationOrderByWithAggregationInput = {
    id?: SortOrder
    payment_id?: SortOrder
    order_id?: SortOrder
    amount?: SortOrder
    campaignTitle?: SortOrder
    campaignId?: SortOrder
    email?: SortOrder
    donorName?: SortOrder
    source?: SortOrder
    date?: SortOrder
    _count?: DonationCountOrderByAggregateInput
    _avg?: DonationAvgOrderByAggregateInput
    _max?: DonationMaxOrderByAggregateInput
    _min?: DonationMinOrderByAggregateInput
    _sum?: DonationSumOrderByAggregateInput
  }

  export type DonationScalarWhereWithAggregatesInput = {
    AND?: DonationScalarWhereWithAggregatesInput | DonationScalarWhereWithAggregatesInput[]
    OR?: DonationScalarWhereWithAggregatesInput[]
    NOT?: DonationScalarWhereWithAggregatesInput | DonationScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Donation"> | number
    payment_id?: StringWithAggregatesFilter<"Donation"> | string
    order_id?: StringWithAggregatesFilter<"Donation"> | string
    amount?: FloatWithAggregatesFilter<"Donation"> | number
    campaignTitle?: StringWithAggregatesFilter<"Donation"> | string
    campaignId?: StringWithAggregatesFilter<"Donation"> | string
    email?: StringWithAggregatesFilter<"Donation"> | string
    donorName?: StringWithAggregatesFilter<"Donation"> | string
    source?: StringWithAggregatesFilter<"Donation"> | string
    date?: DateTimeWithAggregatesFilter<"Donation"> | Date | string
  }

  export type SlideWhereInput = {
    AND?: SlideWhereInput | SlideWhereInput[]
    OR?: SlideWhereInput[]
    NOT?: SlideWhereInput | SlideWhereInput[]
    id?: IntFilter<"Slide"> | number
    title?: StringFilter<"Slide"> | string
    text?: StringFilter<"Slide"> | string
    image?: StringFilter<"Slide"> | string
    campaignId?: StringFilter<"Slide"> | string
    btnText?: StringFilter<"Slide"> | string
  }

  export type SlideOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    text?: SortOrder
    image?: SortOrder
    campaignId?: SortOrder
    btnText?: SortOrder
  }

  export type SlideWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: SlideWhereInput | SlideWhereInput[]
    OR?: SlideWhereInput[]
    NOT?: SlideWhereInput | SlideWhereInput[]
    title?: StringFilter<"Slide"> | string
    text?: StringFilter<"Slide"> | string
    image?: StringFilter<"Slide"> | string
    campaignId?: StringFilter<"Slide"> | string
    btnText?: StringFilter<"Slide"> | string
  }, "id">

  export type SlideOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    text?: SortOrder
    image?: SortOrder
    campaignId?: SortOrder
    btnText?: SortOrder
    _count?: SlideCountOrderByAggregateInput
    _avg?: SlideAvgOrderByAggregateInput
    _max?: SlideMaxOrderByAggregateInput
    _min?: SlideMinOrderByAggregateInput
    _sum?: SlideSumOrderByAggregateInput
  }

  export type SlideScalarWhereWithAggregatesInput = {
    AND?: SlideScalarWhereWithAggregatesInput | SlideScalarWhereWithAggregatesInput[]
    OR?: SlideScalarWhereWithAggregatesInput[]
    NOT?: SlideScalarWhereWithAggregatesInput | SlideScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Slide"> | number
    title?: StringWithAggregatesFilter<"Slide"> | string
    text?: StringWithAggregatesFilter<"Slide"> | string
    image?: StringWithAggregatesFilter<"Slide"> | string
    campaignId?: StringWithAggregatesFilter<"Slide"> | string
    btnText?: StringWithAggregatesFilter<"Slide"> | string
  }

  export type MonthlyMissionWhereInput = {
    AND?: MonthlyMissionWhereInput | MonthlyMissionWhereInput[]
    OR?: MonthlyMissionWhereInput[]
    NOT?: MonthlyMissionWhereInput | MonthlyMissionWhereInput[]
    id?: IntFilter<"MonthlyMission"> | number
    title?: StringFilter<"MonthlyMission"> | string
    text?: StringFilter<"MonthlyMission"> | string
    raised?: FloatFilter<"MonthlyMission"> | number
    target?: FloatFilter<"MonthlyMission"> | number
    campaignId?: StringFilter<"MonthlyMission"> | string
    image?: StringFilter<"MonthlyMission"> | string
  }

  export type MonthlyMissionOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    text?: SortOrder
    raised?: SortOrder
    target?: SortOrder
    campaignId?: SortOrder
    image?: SortOrder
  }

  export type MonthlyMissionWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    campaignId?: string
    AND?: MonthlyMissionWhereInput | MonthlyMissionWhereInput[]
    OR?: MonthlyMissionWhereInput[]
    NOT?: MonthlyMissionWhereInput | MonthlyMissionWhereInput[]
    title?: StringFilter<"MonthlyMission"> | string
    text?: StringFilter<"MonthlyMission"> | string
    raised?: FloatFilter<"MonthlyMission"> | number
    target?: FloatFilter<"MonthlyMission"> | number
    image?: StringFilter<"MonthlyMission"> | string
  }, "id" | "campaignId">

  export type MonthlyMissionOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    text?: SortOrder
    raised?: SortOrder
    target?: SortOrder
    campaignId?: SortOrder
    image?: SortOrder
    _count?: MonthlyMissionCountOrderByAggregateInput
    _avg?: MonthlyMissionAvgOrderByAggregateInput
    _max?: MonthlyMissionMaxOrderByAggregateInput
    _min?: MonthlyMissionMinOrderByAggregateInput
    _sum?: MonthlyMissionSumOrderByAggregateInput
  }

  export type MonthlyMissionScalarWhereWithAggregatesInput = {
    AND?: MonthlyMissionScalarWhereWithAggregatesInput | MonthlyMissionScalarWhereWithAggregatesInput[]
    OR?: MonthlyMissionScalarWhereWithAggregatesInput[]
    NOT?: MonthlyMissionScalarWhereWithAggregatesInput | MonthlyMissionScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"MonthlyMission"> | number
    title?: StringWithAggregatesFilter<"MonthlyMission"> | string
    text?: StringWithAggregatesFilter<"MonthlyMission"> | string
    raised?: FloatWithAggregatesFilter<"MonthlyMission"> | number
    target?: FloatWithAggregatesFilter<"MonthlyMission"> | number
    campaignId?: StringWithAggregatesFilter<"MonthlyMission"> | string
    image?: StringWithAggregatesFilter<"MonthlyMission"> | string
  }

  export type FundraiserWhereInput = {
    AND?: FundraiserWhereInput | FundraiserWhereInput[]
    OR?: FundraiserWhereInput[]
    NOT?: FundraiserWhereInput | FundraiserWhereInput[]
    id?: IntFilter<"Fundraiser"> | number
    title?: StringFilter<"Fundraiser"> | string
    text?: StringFilter<"Fundraiser"> | string
    image?: StringFilter<"Fundraiser"> | string
    raised?: FloatFilter<"Fundraiser"> | number
    target?: FloatFilter<"Fundraiser"> | number
    donors?: IntFilter<"Fundraiser"> | number
    daysLeft?: IntFilter<"Fundraiser"> | number
    campaignId?: StringFilter<"Fundraiser"> | string
  }

  export type FundraiserOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    text?: SortOrder
    image?: SortOrder
    raised?: SortOrder
    target?: SortOrder
    donors?: SortOrder
    daysLeft?: SortOrder
    campaignId?: SortOrder
  }

  export type FundraiserWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    campaignId?: string
    AND?: FundraiserWhereInput | FundraiserWhereInput[]
    OR?: FundraiserWhereInput[]
    NOT?: FundraiserWhereInput | FundraiserWhereInput[]
    title?: StringFilter<"Fundraiser"> | string
    text?: StringFilter<"Fundraiser"> | string
    image?: StringFilter<"Fundraiser"> | string
    raised?: FloatFilter<"Fundraiser"> | number
    target?: FloatFilter<"Fundraiser"> | number
    donors?: IntFilter<"Fundraiser"> | number
    daysLeft?: IntFilter<"Fundraiser"> | number
  }, "id" | "campaignId">

  export type FundraiserOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    text?: SortOrder
    image?: SortOrder
    raised?: SortOrder
    target?: SortOrder
    donors?: SortOrder
    daysLeft?: SortOrder
    campaignId?: SortOrder
    _count?: FundraiserCountOrderByAggregateInput
    _avg?: FundraiserAvgOrderByAggregateInput
    _max?: FundraiserMaxOrderByAggregateInput
    _min?: FundraiserMinOrderByAggregateInput
    _sum?: FundraiserSumOrderByAggregateInput
  }

  export type FundraiserScalarWhereWithAggregatesInput = {
    AND?: FundraiserScalarWhereWithAggregatesInput | FundraiserScalarWhereWithAggregatesInput[]
    OR?: FundraiserScalarWhereWithAggregatesInput[]
    NOT?: FundraiserScalarWhereWithAggregatesInput | FundraiserScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Fundraiser"> | number
    title?: StringWithAggregatesFilter<"Fundraiser"> | string
    text?: StringWithAggregatesFilter<"Fundraiser"> | string
    image?: StringWithAggregatesFilter<"Fundraiser"> | string
    raised?: FloatWithAggregatesFilter<"Fundraiser"> | number
    target?: FloatWithAggregatesFilter<"Fundraiser"> | number
    donors?: IntWithAggregatesFilter<"Fundraiser"> | number
    daysLeft?: IntWithAggregatesFilter<"Fundraiser"> | number
    campaignId?: StringWithAggregatesFilter<"Fundraiser"> | string
  }

  export type CauseWhereInput = {
    AND?: CauseWhereInput | CauseWhereInput[]
    OR?: CauseWhereInput[]
    NOT?: CauseWhereInput | CauseWhereInput[]
    id?: IntFilter<"Cause"> | number
    slug?: StringFilter<"Cause"> | string
    title?: StringFilter<"Cause"> | string
    category?: StringFilter<"Cause"> | string
    price?: FloatFilter<"Cause"> | number
    unit?: StringFilter<"Cause"> | string
    description?: StringFilter<"Cause"> | string
    whatIsGiven?: StringFilter<"Cause"> | string
    sliderImages?: StringFilter<"Cause"> | string
    gridImages?: StringFilter<"Cause"> | string
  }

  export type CauseOrderByWithRelationInput = {
    id?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    category?: SortOrder
    price?: SortOrder
    unit?: SortOrder
    description?: SortOrder
    whatIsGiven?: SortOrder
    sliderImages?: SortOrder
    gridImages?: SortOrder
  }

  export type CauseWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    slug?: string
    AND?: CauseWhereInput | CauseWhereInput[]
    OR?: CauseWhereInput[]
    NOT?: CauseWhereInput | CauseWhereInput[]
    title?: StringFilter<"Cause"> | string
    category?: StringFilter<"Cause"> | string
    price?: FloatFilter<"Cause"> | number
    unit?: StringFilter<"Cause"> | string
    description?: StringFilter<"Cause"> | string
    whatIsGiven?: StringFilter<"Cause"> | string
    sliderImages?: StringFilter<"Cause"> | string
    gridImages?: StringFilter<"Cause"> | string
  }, "id" | "slug">

  export type CauseOrderByWithAggregationInput = {
    id?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    category?: SortOrder
    price?: SortOrder
    unit?: SortOrder
    description?: SortOrder
    whatIsGiven?: SortOrder
    sliderImages?: SortOrder
    gridImages?: SortOrder
    _count?: CauseCountOrderByAggregateInput
    _avg?: CauseAvgOrderByAggregateInput
    _max?: CauseMaxOrderByAggregateInput
    _min?: CauseMinOrderByAggregateInput
    _sum?: CauseSumOrderByAggregateInput
  }

  export type CauseScalarWhereWithAggregatesInput = {
    AND?: CauseScalarWhereWithAggregatesInput | CauseScalarWhereWithAggregatesInput[]
    OR?: CauseScalarWhereWithAggregatesInput[]
    NOT?: CauseScalarWhereWithAggregatesInput | CauseScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Cause"> | number
    slug?: StringWithAggregatesFilter<"Cause"> | string
    title?: StringWithAggregatesFilter<"Cause"> | string
    category?: StringWithAggregatesFilter<"Cause"> | string
    price?: FloatWithAggregatesFilter<"Cause"> | number
    unit?: StringWithAggregatesFilter<"Cause"> | string
    description?: StringWithAggregatesFilter<"Cause"> | string
    whatIsGiven?: StringWithAggregatesFilter<"Cause"> | string
    sliderImages?: StringWithAggregatesFilter<"Cause"> | string
    gridImages?: StringWithAggregatesFilter<"Cause"> | string
  }

  export type BeneficiaryAnalyticsWhereInput = {
    AND?: BeneficiaryAnalyticsWhereInput | BeneficiaryAnalyticsWhereInput[]
    OR?: BeneficiaryAnalyticsWhereInput[]
    NOT?: BeneficiaryAnalyticsWhereInput | BeneficiaryAnalyticsWhereInput[]
    id?: IntFilter<"BeneficiaryAnalytics"> | number
    projectsSupported?: IntFilter<"BeneficiaryAnalytics"> | number
    beneficiariesHelped?: IntFilter<"BeneficiaryAnalytics"> | number
    familiesSupported?: IntFilter<"BeneficiaryAnalytics"> | number
    childrenEducated?: IntFilter<"BeneficiaryAnalytics"> | number
    patientsTreated?: IntFilter<"BeneficiaryAnalytics"> | number
    mealsServed?: IntFilter<"BeneficiaryAnalytics"> | number
    treesPlanted?: IntFilter<"BeneficiaryAnalytics"> | number
    animalsRescued?: IntFilter<"BeneficiaryAnalytics"> | number
    scholarshipsGiven?: IntFilter<"BeneficiaryAnalytics"> | number
    womenEmpowered?: IntFilter<"BeneficiaryAnalytics"> | number
    updatedAt?: DateTimeFilter<"BeneficiaryAnalytics"> | Date | string
  }

  export type BeneficiaryAnalyticsOrderByWithRelationInput = {
    id?: SortOrder
    projectsSupported?: SortOrder
    beneficiariesHelped?: SortOrder
    familiesSupported?: SortOrder
    childrenEducated?: SortOrder
    patientsTreated?: SortOrder
    mealsServed?: SortOrder
    treesPlanted?: SortOrder
    animalsRescued?: SortOrder
    scholarshipsGiven?: SortOrder
    womenEmpowered?: SortOrder
    updatedAt?: SortOrder
  }

  export type BeneficiaryAnalyticsWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: BeneficiaryAnalyticsWhereInput | BeneficiaryAnalyticsWhereInput[]
    OR?: BeneficiaryAnalyticsWhereInput[]
    NOT?: BeneficiaryAnalyticsWhereInput | BeneficiaryAnalyticsWhereInput[]
    projectsSupported?: IntFilter<"BeneficiaryAnalytics"> | number
    beneficiariesHelped?: IntFilter<"BeneficiaryAnalytics"> | number
    familiesSupported?: IntFilter<"BeneficiaryAnalytics"> | number
    childrenEducated?: IntFilter<"BeneficiaryAnalytics"> | number
    patientsTreated?: IntFilter<"BeneficiaryAnalytics"> | number
    mealsServed?: IntFilter<"BeneficiaryAnalytics"> | number
    treesPlanted?: IntFilter<"BeneficiaryAnalytics"> | number
    animalsRescued?: IntFilter<"BeneficiaryAnalytics"> | number
    scholarshipsGiven?: IntFilter<"BeneficiaryAnalytics"> | number
    womenEmpowered?: IntFilter<"BeneficiaryAnalytics"> | number
    updatedAt?: DateTimeFilter<"BeneficiaryAnalytics"> | Date | string
  }, "id">

  export type BeneficiaryAnalyticsOrderByWithAggregationInput = {
    id?: SortOrder
    projectsSupported?: SortOrder
    beneficiariesHelped?: SortOrder
    familiesSupported?: SortOrder
    childrenEducated?: SortOrder
    patientsTreated?: SortOrder
    mealsServed?: SortOrder
    treesPlanted?: SortOrder
    animalsRescued?: SortOrder
    scholarshipsGiven?: SortOrder
    womenEmpowered?: SortOrder
    updatedAt?: SortOrder
    _count?: BeneficiaryAnalyticsCountOrderByAggregateInput
    _avg?: BeneficiaryAnalyticsAvgOrderByAggregateInput
    _max?: BeneficiaryAnalyticsMaxOrderByAggregateInput
    _min?: BeneficiaryAnalyticsMinOrderByAggregateInput
    _sum?: BeneficiaryAnalyticsSumOrderByAggregateInput
  }

  export type BeneficiaryAnalyticsScalarWhereWithAggregatesInput = {
    AND?: BeneficiaryAnalyticsScalarWhereWithAggregatesInput | BeneficiaryAnalyticsScalarWhereWithAggregatesInput[]
    OR?: BeneficiaryAnalyticsScalarWhereWithAggregatesInput[]
    NOT?: BeneficiaryAnalyticsScalarWhereWithAggregatesInput | BeneficiaryAnalyticsScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"BeneficiaryAnalytics"> | number
    projectsSupported?: IntWithAggregatesFilter<"BeneficiaryAnalytics"> | number
    beneficiariesHelped?: IntWithAggregatesFilter<"BeneficiaryAnalytics"> | number
    familiesSupported?: IntWithAggregatesFilter<"BeneficiaryAnalytics"> | number
    childrenEducated?: IntWithAggregatesFilter<"BeneficiaryAnalytics"> | number
    patientsTreated?: IntWithAggregatesFilter<"BeneficiaryAnalytics"> | number
    mealsServed?: IntWithAggregatesFilter<"BeneficiaryAnalytics"> | number
    treesPlanted?: IntWithAggregatesFilter<"BeneficiaryAnalytics"> | number
    animalsRescued?: IntWithAggregatesFilter<"BeneficiaryAnalytics"> | number
    scholarshipsGiven?: IntWithAggregatesFilter<"BeneficiaryAnalytics"> | number
    womenEmpowered?: IntWithAggregatesFilter<"BeneficiaryAnalytics"> | number
    updatedAt?: DateTimeWithAggregatesFilter<"BeneficiaryAnalytics"> | Date | string
  }

  export type FinancialDashboardWhereInput = {
    AND?: FinancialDashboardWhereInput | FinancialDashboardWhereInput[]
    OR?: FinancialDashboardWhereInput[]
    NOT?: FinancialDashboardWhereInput | FinancialDashboardWhereInput[]
    id?: IntFilter<"FinancialDashboard"> | number
    fundsCollected?: FloatFilter<"FinancialDashboard"> | number
    platformFee?: FloatFilter<"FinancialDashboard"> | number
    gatewayCharges?: FloatFilter<"FinancialDashboard"> | number
    refunds?: FloatFilter<"FinancialDashboard"> | number
    pendingSettlements?: FloatFilter<"FinancialDashboard"> | number
    completedSettlements?: FloatFilter<"FinancialDashboard"> | number
    withdrawals?: FloatFilter<"FinancialDashboard"> | number
    netAmount?: FloatFilter<"FinancialDashboard"> | number
    taxReceipts?: IntFilter<"FinancialDashboard"> | number
    receipts80G?: IntFilter<"FinancialDashboard"> | number
    receiptsCSR?: IntFilter<"FinancialDashboard"> | number
    updatedAt?: DateTimeFilter<"FinancialDashboard"> | Date | string
  }

  export type FinancialDashboardOrderByWithRelationInput = {
    id?: SortOrder
    fundsCollected?: SortOrder
    platformFee?: SortOrder
    gatewayCharges?: SortOrder
    refunds?: SortOrder
    pendingSettlements?: SortOrder
    completedSettlements?: SortOrder
    withdrawals?: SortOrder
    netAmount?: SortOrder
    taxReceipts?: SortOrder
    receipts80G?: SortOrder
    receiptsCSR?: SortOrder
    updatedAt?: SortOrder
  }

  export type FinancialDashboardWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: FinancialDashboardWhereInput | FinancialDashboardWhereInput[]
    OR?: FinancialDashboardWhereInput[]
    NOT?: FinancialDashboardWhereInput | FinancialDashboardWhereInput[]
    fundsCollected?: FloatFilter<"FinancialDashboard"> | number
    platformFee?: FloatFilter<"FinancialDashboard"> | number
    gatewayCharges?: FloatFilter<"FinancialDashboard"> | number
    refunds?: FloatFilter<"FinancialDashboard"> | number
    pendingSettlements?: FloatFilter<"FinancialDashboard"> | number
    completedSettlements?: FloatFilter<"FinancialDashboard"> | number
    withdrawals?: FloatFilter<"FinancialDashboard"> | number
    netAmount?: FloatFilter<"FinancialDashboard"> | number
    taxReceipts?: IntFilter<"FinancialDashboard"> | number
    receipts80G?: IntFilter<"FinancialDashboard"> | number
    receiptsCSR?: IntFilter<"FinancialDashboard"> | number
    updatedAt?: DateTimeFilter<"FinancialDashboard"> | Date | string
  }, "id">

  export type FinancialDashboardOrderByWithAggregationInput = {
    id?: SortOrder
    fundsCollected?: SortOrder
    platformFee?: SortOrder
    gatewayCharges?: SortOrder
    refunds?: SortOrder
    pendingSettlements?: SortOrder
    completedSettlements?: SortOrder
    withdrawals?: SortOrder
    netAmount?: SortOrder
    taxReceipts?: SortOrder
    receipts80G?: SortOrder
    receiptsCSR?: SortOrder
    updatedAt?: SortOrder
    _count?: FinancialDashboardCountOrderByAggregateInput
    _avg?: FinancialDashboardAvgOrderByAggregateInput
    _max?: FinancialDashboardMaxOrderByAggregateInput
    _min?: FinancialDashboardMinOrderByAggregateInput
    _sum?: FinancialDashboardSumOrderByAggregateInput
  }

  export type FinancialDashboardScalarWhereWithAggregatesInput = {
    AND?: FinancialDashboardScalarWhereWithAggregatesInput | FinancialDashboardScalarWhereWithAggregatesInput[]
    OR?: FinancialDashboardScalarWhereWithAggregatesInput[]
    NOT?: FinancialDashboardScalarWhereWithAggregatesInput | FinancialDashboardScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"FinancialDashboard"> | number
    fundsCollected?: FloatWithAggregatesFilter<"FinancialDashboard"> | number
    platformFee?: FloatWithAggregatesFilter<"FinancialDashboard"> | number
    gatewayCharges?: FloatWithAggregatesFilter<"FinancialDashboard"> | number
    refunds?: FloatWithAggregatesFilter<"FinancialDashboard"> | number
    pendingSettlements?: FloatWithAggregatesFilter<"FinancialDashboard"> | number
    completedSettlements?: FloatWithAggregatesFilter<"FinancialDashboard"> | number
    withdrawals?: FloatWithAggregatesFilter<"FinancialDashboard"> | number
    netAmount?: FloatWithAggregatesFilter<"FinancialDashboard"> | number
    taxReceipts?: IntWithAggregatesFilter<"FinancialDashboard"> | number
    receipts80G?: IntWithAggregatesFilter<"FinancialDashboard"> | number
    receiptsCSR?: IntWithAggregatesFilter<"FinancialDashboard"> | number
    updatedAt?: DateTimeWithAggregatesFilter<"FinancialDashboard"> | Date | string
  }

  export type TrafficAnalyticsWhereInput = {
    AND?: TrafficAnalyticsWhereInput | TrafficAnalyticsWhereInput[]
    OR?: TrafficAnalyticsWhereInput[]
    NOT?: TrafficAnalyticsWhereInput | TrafficAnalyticsWhereInput[]
    id?: IntFilter<"TrafficAnalytics"> | number
    visitorsToday?: IntFilter<"TrafficAnalytics"> | number
    uniqueVisitors?: IntFilter<"TrafficAnalytics"> | number
    returningVisitors?: IntFilter<"TrafficAnalytics"> | number
    bounceRate?: FloatFilter<"TrafficAnalytics"> | number
    sessionDuration?: FloatFilter<"TrafficAnalytics"> | number
    organic?: IntFilter<"TrafficAnalytics"> | number
    googleAds?: IntFilter<"TrafficAnalytics"> | number
    facebook?: IntFilter<"TrafficAnalytics"> | number
    instagram?: IntFilter<"TrafficAnalytics"> | number
    whatsapp?: IntFilter<"TrafficAnalytics"> | number
    linkedin?: IntFilter<"TrafficAnalytics"> | number
    direct?: IntFilter<"TrafficAnalytics"> | number
    email?: IntFilter<"TrafficAnalytics"> | number
    updatedAt?: DateTimeFilter<"TrafficAnalytics"> | Date | string
  }

  export type TrafficAnalyticsOrderByWithRelationInput = {
    id?: SortOrder
    visitorsToday?: SortOrder
    uniqueVisitors?: SortOrder
    returningVisitors?: SortOrder
    bounceRate?: SortOrder
    sessionDuration?: SortOrder
    organic?: SortOrder
    googleAds?: SortOrder
    facebook?: SortOrder
    instagram?: SortOrder
    whatsapp?: SortOrder
    linkedin?: SortOrder
    direct?: SortOrder
    email?: SortOrder
    updatedAt?: SortOrder
  }

  export type TrafficAnalyticsWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: TrafficAnalyticsWhereInput | TrafficAnalyticsWhereInput[]
    OR?: TrafficAnalyticsWhereInput[]
    NOT?: TrafficAnalyticsWhereInput | TrafficAnalyticsWhereInput[]
    visitorsToday?: IntFilter<"TrafficAnalytics"> | number
    uniqueVisitors?: IntFilter<"TrafficAnalytics"> | number
    returningVisitors?: IntFilter<"TrafficAnalytics"> | number
    bounceRate?: FloatFilter<"TrafficAnalytics"> | number
    sessionDuration?: FloatFilter<"TrafficAnalytics"> | number
    organic?: IntFilter<"TrafficAnalytics"> | number
    googleAds?: IntFilter<"TrafficAnalytics"> | number
    facebook?: IntFilter<"TrafficAnalytics"> | number
    instagram?: IntFilter<"TrafficAnalytics"> | number
    whatsapp?: IntFilter<"TrafficAnalytics"> | number
    linkedin?: IntFilter<"TrafficAnalytics"> | number
    direct?: IntFilter<"TrafficAnalytics"> | number
    email?: IntFilter<"TrafficAnalytics"> | number
    updatedAt?: DateTimeFilter<"TrafficAnalytics"> | Date | string
  }, "id">

  export type TrafficAnalyticsOrderByWithAggregationInput = {
    id?: SortOrder
    visitorsToday?: SortOrder
    uniqueVisitors?: SortOrder
    returningVisitors?: SortOrder
    bounceRate?: SortOrder
    sessionDuration?: SortOrder
    organic?: SortOrder
    googleAds?: SortOrder
    facebook?: SortOrder
    instagram?: SortOrder
    whatsapp?: SortOrder
    linkedin?: SortOrder
    direct?: SortOrder
    email?: SortOrder
    updatedAt?: SortOrder
    _count?: TrafficAnalyticsCountOrderByAggregateInput
    _avg?: TrafficAnalyticsAvgOrderByAggregateInput
    _max?: TrafficAnalyticsMaxOrderByAggregateInput
    _min?: TrafficAnalyticsMinOrderByAggregateInput
    _sum?: TrafficAnalyticsSumOrderByAggregateInput
  }

  export type TrafficAnalyticsScalarWhereWithAggregatesInput = {
    AND?: TrafficAnalyticsScalarWhereWithAggregatesInput | TrafficAnalyticsScalarWhereWithAggregatesInput[]
    OR?: TrafficAnalyticsScalarWhereWithAggregatesInput[]
    NOT?: TrafficAnalyticsScalarWhereWithAggregatesInput | TrafficAnalyticsScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"TrafficAnalytics"> | number
    visitorsToday?: IntWithAggregatesFilter<"TrafficAnalytics"> | number
    uniqueVisitors?: IntWithAggregatesFilter<"TrafficAnalytics"> | number
    returningVisitors?: IntWithAggregatesFilter<"TrafficAnalytics"> | number
    bounceRate?: FloatWithAggregatesFilter<"TrafficAnalytics"> | number
    sessionDuration?: FloatWithAggregatesFilter<"TrafficAnalytics"> | number
    organic?: IntWithAggregatesFilter<"TrafficAnalytics"> | number
    googleAds?: IntWithAggregatesFilter<"TrafficAnalytics"> | number
    facebook?: IntWithAggregatesFilter<"TrafficAnalytics"> | number
    instagram?: IntWithAggregatesFilter<"TrafficAnalytics"> | number
    whatsapp?: IntWithAggregatesFilter<"TrafficAnalytics"> | number
    linkedin?: IntWithAggregatesFilter<"TrafficAnalytics"> | number
    direct?: IntWithAggregatesFilter<"TrafficAnalytics"> | number
    email?: IntWithAggregatesFilter<"TrafficAnalytics"> | number
    updatedAt?: DateTimeWithAggregatesFilter<"TrafficAnalytics"> | Date | string
  }

  export type VolunteerDashboardWhereInput = {
    AND?: VolunteerDashboardWhereInput | VolunteerDashboardWhereInput[]
    OR?: VolunteerDashboardWhereInput[]
    NOT?: VolunteerDashboardWhereInput | VolunteerDashboardWhereInput[]
    id?: IntFilter<"VolunteerDashboard"> | number
    activeVolunteers?: IntFilter<"VolunteerDashboard"> | number
    newVolunteers?: IntFilter<"VolunteerDashboard"> | number
    volunteerHours?: FloatFilter<"VolunteerDashboard"> | number
    eventsCompleted?: IntFilter<"VolunteerDashboard"> | number
    tasksPending?: IntFilter<"VolunteerDashboard"> | number
    volunteerRating?: FloatFilter<"VolunteerDashboard"> | number
    updatedAt?: DateTimeFilter<"VolunteerDashboard"> | Date | string
  }

  export type VolunteerDashboardOrderByWithRelationInput = {
    id?: SortOrder
    activeVolunteers?: SortOrder
    newVolunteers?: SortOrder
    volunteerHours?: SortOrder
    eventsCompleted?: SortOrder
    tasksPending?: SortOrder
    volunteerRating?: SortOrder
    updatedAt?: SortOrder
  }

  export type VolunteerDashboardWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: VolunteerDashboardWhereInput | VolunteerDashboardWhereInput[]
    OR?: VolunteerDashboardWhereInput[]
    NOT?: VolunteerDashboardWhereInput | VolunteerDashboardWhereInput[]
    activeVolunteers?: IntFilter<"VolunteerDashboard"> | number
    newVolunteers?: IntFilter<"VolunteerDashboard"> | number
    volunteerHours?: FloatFilter<"VolunteerDashboard"> | number
    eventsCompleted?: IntFilter<"VolunteerDashboard"> | number
    tasksPending?: IntFilter<"VolunteerDashboard"> | number
    volunteerRating?: FloatFilter<"VolunteerDashboard"> | number
    updatedAt?: DateTimeFilter<"VolunteerDashboard"> | Date | string
  }, "id">

  export type VolunteerDashboardOrderByWithAggregationInput = {
    id?: SortOrder
    activeVolunteers?: SortOrder
    newVolunteers?: SortOrder
    volunteerHours?: SortOrder
    eventsCompleted?: SortOrder
    tasksPending?: SortOrder
    volunteerRating?: SortOrder
    updatedAt?: SortOrder
    _count?: VolunteerDashboardCountOrderByAggregateInput
    _avg?: VolunteerDashboardAvgOrderByAggregateInput
    _max?: VolunteerDashboardMaxOrderByAggregateInput
    _min?: VolunteerDashboardMinOrderByAggregateInput
    _sum?: VolunteerDashboardSumOrderByAggregateInput
  }

  export type VolunteerDashboardScalarWhereWithAggregatesInput = {
    AND?: VolunteerDashboardScalarWhereWithAggregatesInput | VolunteerDashboardScalarWhereWithAggregatesInput[]
    OR?: VolunteerDashboardScalarWhereWithAggregatesInput[]
    NOT?: VolunteerDashboardScalarWhereWithAggregatesInput | VolunteerDashboardScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"VolunteerDashboard"> | number
    activeVolunteers?: IntWithAggregatesFilter<"VolunteerDashboard"> | number
    newVolunteers?: IntWithAggregatesFilter<"VolunteerDashboard"> | number
    volunteerHours?: FloatWithAggregatesFilter<"VolunteerDashboard"> | number
    eventsCompleted?: IntWithAggregatesFilter<"VolunteerDashboard"> | number
    tasksPending?: IntWithAggregatesFilter<"VolunteerDashboard"> | number
    volunteerRating?: FloatWithAggregatesFilter<"VolunteerDashboard"> | number
    updatedAt?: DateTimeWithAggregatesFilter<"VolunteerDashboard"> | Date | string
  }

  export type VolunteerWhereInput = {
    AND?: VolunteerWhereInput | VolunteerWhereInput[]
    OR?: VolunteerWhereInput[]
    NOT?: VolunteerWhereInput | VolunteerWhereInput[]
    id?: IntFilter<"Volunteer"> | number
    name?: StringFilter<"Volunteer"> | string
    email?: StringFilter<"Volunteer"> | string
    phone?: StringFilter<"Volunteer"> | string
    skills?: StringFilter<"Volunteer"> | string
    joinedAt?: DateTimeFilter<"Volunteer"> | Date | string
  }

  export type VolunteerOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    skills?: SortOrder
    joinedAt?: SortOrder
  }

  export type VolunteerWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    email?: string
    AND?: VolunteerWhereInput | VolunteerWhereInput[]
    OR?: VolunteerWhereInput[]
    NOT?: VolunteerWhereInput | VolunteerWhereInput[]
    name?: StringFilter<"Volunteer"> | string
    phone?: StringFilter<"Volunteer"> | string
    skills?: StringFilter<"Volunteer"> | string
    joinedAt?: DateTimeFilter<"Volunteer"> | Date | string
  }, "id" | "email">

  export type VolunteerOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    skills?: SortOrder
    joinedAt?: SortOrder
    _count?: VolunteerCountOrderByAggregateInput
    _avg?: VolunteerAvgOrderByAggregateInput
    _max?: VolunteerMaxOrderByAggregateInput
    _min?: VolunteerMinOrderByAggregateInput
    _sum?: VolunteerSumOrderByAggregateInput
  }

  export type VolunteerScalarWhereWithAggregatesInput = {
    AND?: VolunteerScalarWhereWithAggregatesInput | VolunteerScalarWhereWithAggregatesInput[]
    OR?: VolunteerScalarWhereWithAggregatesInput[]
    NOT?: VolunteerScalarWhereWithAggregatesInput | VolunteerScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Volunteer"> | number
    name?: StringWithAggregatesFilter<"Volunteer"> | string
    email?: StringWithAggregatesFilter<"Volunteer"> | string
    phone?: StringWithAggregatesFilter<"Volunteer"> | string
    skills?: StringWithAggregatesFilter<"Volunteer"> | string
    joinedAt?: DateTimeWithAggregatesFilter<"Volunteer"> | Date | string
  }

  export type BlogPostWhereInput = {
    AND?: BlogPostWhereInput | BlogPostWhereInput[]
    OR?: BlogPostWhereInput[]
    NOT?: BlogPostWhereInput | BlogPostWhereInput[]
    id?: IntFilter<"BlogPost"> | number
    slug?: StringFilter<"BlogPost"> | string
    title?: StringFilter<"BlogPost"> | string
    date?: StringFilter<"BlogPost"> | string
    author?: StringFilter<"BlogPost"> | string
    image?: StringFilter<"BlogPost"> | string
    excerpt?: StringFilter<"BlogPost"> | string
    campaignId?: StringFilter<"BlogPost"> | string
    campaignTitle?: StringFilter<"BlogPost"> | string
    content?: StringFilter<"BlogPost"> | string
  }

  export type BlogPostOrderByWithRelationInput = {
    id?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    date?: SortOrder
    author?: SortOrder
    image?: SortOrder
    excerpt?: SortOrder
    campaignId?: SortOrder
    campaignTitle?: SortOrder
    content?: SortOrder
  }

  export type BlogPostWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    slug?: string
    AND?: BlogPostWhereInput | BlogPostWhereInput[]
    OR?: BlogPostWhereInput[]
    NOT?: BlogPostWhereInput | BlogPostWhereInput[]
    title?: StringFilter<"BlogPost"> | string
    date?: StringFilter<"BlogPost"> | string
    author?: StringFilter<"BlogPost"> | string
    image?: StringFilter<"BlogPost"> | string
    excerpt?: StringFilter<"BlogPost"> | string
    campaignId?: StringFilter<"BlogPost"> | string
    campaignTitle?: StringFilter<"BlogPost"> | string
    content?: StringFilter<"BlogPost"> | string
  }, "id" | "slug">

  export type BlogPostOrderByWithAggregationInput = {
    id?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    date?: SortOrder
    author?: SortOrder
    image?: SortOrder
    excerpt?: SortOrder
    campaignId?: SortOrder
    campaignTitle?: SortOrder
    content?: SortOrder
    _count?: BlogPostCountOrderByAggregateInput
    _avg?: BlogPostAvgOrderByAggregateInput
    _max?: BlogPostMaxOrderByAggregateInput
    _min?: BlogPostMinOrderByAggregateInput
    _sum?: BlogPostSumOrderByAggregateInput
  }

  export type BlogPostScalarWhereWithAggregatesInput = {
    AND?: BlogPostScalarWhereWithAggregatesInput | BlogPostScalarWhereWithAggregatesInput[]
    OR?: BlogPostScalarWhereWithAggregatesInput[]
    NOT?: BlogPostScalarWhereWithAggregatesInput | BlogPostScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"BlogPost"> | number
    slug?: StringWithAggregatesFilter<"BlogPost"> | string
    title?: StringWithAggregatesFilter<"BlogPost"> | string
    date?: StringWithAggregatesFilter<"BlogPost"> | string
    author?: StringWithAggregatesFilter<"BlogPost"> | string
    image?: StringWithAggregatesFilter<"BlogPost"> | string
    excerpt?: StringWithAggregatesFilter<"BlogPost"> | string
    campaignId?: StringWithAggregatesFilter<"BlogPost"> | string
    campaignTitle?: StringWithAggregatesFilter<"BlogPost"> | string
    content?: StringWithAggregatesFilter<"BlogPost"> | string
  }

  export type FAQWhereInput = {
    AND?: FAQWhereInput | FAQWhereInput[]
    OR?: FAQWhereInput[]
    NOT?: FAQWhereInput | FAQWhereInput[]
    id?: IntFilter<"FAQ"> | number
    question?: StringFilter<"FAQ"> | string
    answer?: StringFilter<"FAQ"> | string
  }

  export type FAQOrderByWithRelationInput = {
    id?: SortOrder
    question?: SortOrder
    answer?: SortOrder
  }

  export type FAQWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: FAQWhereInput | FAQWhereInput[]
    OR?: FAQWhereInput[]
    NOT?: FAQWhereInput | FAQWhereInput[]
    question?: StringFilter<"FAQ"> | string
    answer?: StringFilter<"FAQ"> | string
  }, "id">

  export type FAQOrderByWithAggregationInput = {
    id?: SortOrder
    question?: SortOrder
    answer?: SortOrder
    _count?: FAQCountOrderByAggregateInput
    _avg?: FAQAvgOrderByAggregateInput
    _max?: FAQMaxOrderByAggregateInput
    _min?: FAQMinOrderByAggregateInput
    _sum?: FAQSumOrderByAggregateInput
  }

  export type FAQScalarWhereWithAggregatesInput = {
    AND?: FAQScalarWhereWithAggregatesInput | FAQScalarWhereWithAggregatesInput[]
    OR?: FAQScalarWhereWithAggregatesInput[]
    NOT?: FAQScalarWhereWithAggregatesInput | FAQScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"FAQ"> | number
    question?: StringWithAggregatesFilter<"FAQ"> | string
    answer?: StringWithAggregatesFilter<"FAQ"> | string
  }

  export type PartnerWhereInput = {
    AND?: PartnerWhereInput | PartnerWhereInput[]
    OR?: PartnerWhereInput[]
    NOT?: PartnerWhereInput | PartnerWhereInput[]
    id?: IntFilter<"Partner"> | number
    name?: StringFilter<"Partner"> | string
    image?: StringFilter<"Partner"> | string
  }

  export type PartnerOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    image?: SortOrder
  }

  export type PartnerWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: PartnerWhereInput | PartnerWhereInput[]
    OR?: PartnerWhereInput[]
    NOT?: PartnerWhereInput | PartnerWhereInput[]
    name?: StringFilter<"Partner"> | string
    image?: StringFilter<"Partner"> | string
  }, "id">

  export type PartnerOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    image?: SortOrder
    _count?: PartnerCountOrderByAggregateInput
    _avg?: PartnerAvgOrderByAggregateInput
    _max?: PartnerMaxOrderByAggregateInput
    _min?: PartnerMinOrderByAggregateInput
    _sum?: PartnerSumOrderByAggregateInput
  }

  export type PartnerScalarWhereWithAggregatesInput = {
    AND?: PartnerScalarWhereWithAggregatesInput | PartnerScalarWhereWithAggregatesInput[]
    OR?: PartnerScalarWhereWithAggregatesInput[]
    NOT?: PartnerScalarWhereWithAggregatesInput | PartnerScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Partner"> | number
    name?: StringWithAggregatesFilter<"Partner"> | string
    image?: StringWithAggregatesFilter<"Partner"> | string
  }

  export type FundingRequestWhereInput = {
    AND?: FundingRequestWhereInput | FundingRequestWhereInput[]
    OR?: FundingRequestWhereInput[]
    NOT?: FundingRequestWhereInput | FundingRequestWhereInput[]
    id?: IntFilter<"FundingRequest"> | number
    organization?: StringFilter<"FundingRequest"> | string
    contactPhone?: StringFilter<"FundingRequest"> | string
    email?: StringFilter<"FundingRequest"> | string
    description?: StringFilter<"FundingRequest"> | string
    createdAt?: DateTimeFilter<"FundingRequest"> | Date | string
  }

  export type FundingRequestOrderByWithRelationInput = {
    id?: SortOrder
    organization?: SortOrder
    contactPhone?: SortOrder
    email?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
  }

  export type FundingRequestWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: FundingRequestWhereInput | FundingRequestWhereInput[]
    OR?: FundingRequestWhereInput[]
    NOT?: FundingRequestWhereInput | FundingRequestWhereInput[]
    organization?: StringFilter<"FundingRequest"> | string
    contactPhone?: StringFilter<"FundingRequest"> | string
    email?: StringFilter<"FundingRequest"> | string
    description?: StringFilter<"FundingRequest"> | string
    createdAt?: DateTimeFilter<"FundingRequest"> | Date | string
  }, "id">

  export type FundingRequestOrderByWithAggregationInput = {
    id?: SortOrder
    organization?: SortOrder
    contactPhone?: SortOrder
    email?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    _count?: FundingRequestCountOrderByAggregateInput
    _avg?: FundingRequestAvgOrderByAggregateInput
    _max?: FundingRequestMaxOrderByAggregateInput
    _min?: FundingRequestMinOrderByAggregateInput
    _sum?: FundingRequestSumOrderByAggregateInput
  }

  export type FundingRequestScalarWhereWithAggregatesInput = {
    AND?: FundingRequestScalarWhereWithAggregatesInput | FundingRequestScalarWhereWithAggregatesInput[]
    OR?: FundingRequestScalarWhereWithAggregatesInput[]
    NOT?: FundingRequestScalarWhereWithAggregatesInput | FundingRequestScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"FundingRequest"> | number
    organization?: StringWithAggregatesFilter<"FundingRequest"> | string
    contactPhone?: StringWithAggregatesFilter<"FundingRequest"> | string
    email?: StringWithAggregatesFilter<"FundingRequest"> | string
    description?: StringWithAggregatesFilter<"FundingRequest"> | string
    createdAt?: DateTimeWithAggregatesFilter<"FundingRequest"> | Date | string
  }

  export type UserCreateInput = {
    name: string
    email: string
    password: string
    phone?: string
    registeredAt?: Date | string
    isEmailVerified?: boolean
  }

  export type UserUncheckedCreateInput = {
    id?: number
    name: string
    email: string
    password: string
    phone?: string
    registeredAt?: Date | string
    isEmailVerified?: boolean
  }

  export type UserUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    registeredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isEmailVerified?: BoolFieldUpdateOperationsInput | boolean
  }

  export type UserUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    registeredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isEmailVerified?: BoolFieldUpdateOperationsInput | boolean
  }

  export type UserCreateManyInput = {
    id?: number
    name: string
    email: string
    password: string
    phone?: string
    registeredAt?: Date | string
    isEmailVerified?: boolean
  }

  export type UserUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    registeredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isEmailVerified?: BoolFieldUpdateOperationsInput | boolean
  }

  export type UserUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    registeredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    isEmailVerified?: BoolFieldUpdateOperationsInput | boolean
  }

  export type OtpVerificationCreateInput = {
    email: string
    otp: string
    purpose: string
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type OtpVerificationUncheckedCreateInput = {
    id?: number
    email: string
    otp: string
    purpose: string
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type OtpVerificationUpdateInput = {
    email?: StringFieldUpdateOperationsInput | string
    otp?: StringFieldUpdateOperationsInput | string
    purpose?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OtpVerificationUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    otp?: StringFieldUpdateOperationsInput | string
    purpose?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OtpVerificationCreateManyInput = {
    id?: number
    email: string
    otp: string
    purpose: string
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type OtpVerificationUpdateManyMutationInput = {
    email?: StringFieldUpdateOperationsInput | string
    otp?: StringFieldUpdateOperationsInput | string
    purpose?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OtpVerificationUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    otp?: StringFieldUpdateOperationsInput | string
    purpose?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DonationCreateInput = {
    payment_id: string
    order_id: string
    amount: number
    campaignTitle: string
    campaignId: string
    email: string
    donorName: string
    source?: string
    date?: Date | string
  }

  export type DonationUncheckedCreateInput = {
    id?: number
    payment_id: string
    order_id: string
    amount: number
    campaignTitle: string
    campaignId: string
    email: string
    donorName: string
    source?: string
    date?: Date | string
  }

  export type DonationUpdateInput = {
    payment_id?: StringFieldUpdateOperationsInput | string
    order_id?: StringFieldUpdateOperationsInput | string
    amount?: FloatFieldUpdateOperationsInput | number
    campaignTitle?: StringFieldUpdateOperationsInput | string
    campaignId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    donorName?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DonationUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    payment_id?: StringFieldUpdateOperationsInput | string
    order_id?: StringFieldUpdateOperationsInput | string
    amount?: FloatFieldUpdateOperationsInput | number
    campaignTitle?: StringFieldUpdateOperationsInput | string
    campaignId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    donorName?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DonationCreateManyInput = {
    id?: number
    payment_id: string
    order_id: string
    amount: number
    campaignTitle: string
    campaignId: string
    email: string
    donorName: string
    source?: string
    date?: Date | string
  }

  export type DonationUpdateManyMutationInput = {
    payment_id?: StringFieldUpdateOperationsInput | string
    order_id?: StringFieldUpdateOperationsInput | string
    amount?: FloatFieldUpdateOperationsInput | number
    campaignTitle?: StringFieldUpdateOperationsInput | string
    campaignId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    donorName?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DonationUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    payment_id?: StringFieldUpdateOperationsInput | string
    order_id?: StringFieldUpdateOperationsInput | string
    amount?: FloatFieldUpdateOperationsInput | number
    campaignTitle?: StringFieldUpdateOperationsInput | string
    campaignId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    donorName?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SlideCreateInput = {
    title: string
    text: string
    image: string
    campaignId: string
    btnText: string
  }

  export type SlideUncheckedCreateInput = {
    id?: number
    title: string
    text: string
    image: string
    campaignId: string
    btnText: string
  }

  export type SlideUpdateInput = {
    title?: StringFieldUpdateOperationsInput | string
    text?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    campaignId?: StringFieldUpdateOperationsInput | string
    btnText?: StringFieldUpdateOperationsInput | string
  }

  export type SlideUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    text?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    campaignId?: StringFieldUpdateOperationsInput | string
    btnText?: StringFieldUpdateOperationsInput | string
  }

  export type SlideCreateManyInput = {
    id?: number
    title: string
    text: string
    image: string
    campaignId: string
    btnText: string
  }

  export type SlideUpdateManyMutationInput = {
    title?: StringFieldUpdateOperationsInput | string
    text?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    campaignId?: StringFieldUpdateOperationsInput | string
    btnText?: StringFieldUpdateOperationsInput | string
  }

  export type SlideUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    text?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    campaignId?: StringFieldUpdateOperationsInput | string
    btnText?: StringFieldUpdateOperationsInput | string
  }

  export type MonthlyMissionCreateInput = {
    title: string
    text: string
    raised: number
    target: number
    campaignId: string
    image: string
  }

  export type MonthlyMissionUncheckedCreateInput = {
    id?: number
    title: string
    text: string
    raised: number
    target: number
    campaignId: string
    image: string
  }

  export type MonthlyMissionUpdateInput = {
    title?: StringFieldUpdateOperationsInput | string
    text?: StringFieldUpdateOperationsInput | string
    raised?: FloatFieldUpdateOperationsInput | number
    target?: FloatFieldUpdateOperationsInput | number
    campaignId?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
  }

  export type MonthlyMissionUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    text?: StringFieldUpdateOperationsInput | string
    raised?: FloatFieldUpdateOperationsInput | number
    target?: FloatFieldUpdateOperationsInput | number
    campaignId?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
  }

  export type MonthlyMissionCreateManyInput = {
    id?: number
    title: string
    text: string
    raised: number
    target: number
    campaignId: string
    image: string
  }

  export type MonthlyMissionUpdateManyMutationInput = {
    title?: StringFieldUpdateOperationsInput | string
    text?: StringFieldUpdateOperationsInput | string
    raised?: FloatFieldUpdateOperationsInput | number
    target?: FloatFieldUpdateOperationsInput | number
    campaignId?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
  }

  export type MonthlyMissionUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    text?: StringFieldUpdateOperationsInput | string
    raised?: FloatFieldUpdateOperationsInput | number
    target?: FloatFieldUpdateOperationsInput | number
    campaignId?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
  }

  export type FundraiserCreateInput = {
    title: string
    text: string
    image: string
    raised: number
    target: number
    donors: number
    daysLeft: number
    campaignId: string
  }

  export type FundraiserUncheckedCreateInput = {
    id?: number
    title: string
    text: string
    image: string
    raised: number
    target: number
    donors: number
    daysLeft: number
    campaignId: string
  }

  export type FundraiserUpdateInput = {
    title?: StringFieldUpdateOperationsInput | string
    text?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    raised?: FloatFieldUpdateOperationsInput | number
    target?: FloatFieldUpdateOperationsInput | number
    donors?: IntFieldUpdateOperationsInput | number
    daysLeft?: IntFieldUpdateOperationsInput | number
    campaignId?: StringFieldUpdateOperationsInput | string
  }

  export type FundraiserUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    text?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    raised?: FloatFieldUpdateOperationsInput | number
    target?: FloatFieldUpdateOperationsInput | number
    donors?: IntFieldUpdateOperationsInput | number
    daysLeft?: IntFieldUpdateOperationsInput | number
    campaignId?: StringFieldUpdateOperationsInput | string
  }

  export type FundraiserCreateManyInput = {
    id?: number
    title: string
    text: string
    image: string
    raised: number
    target: number
    donors: number
    daysLeft: number
    campaignId: string
  }

  export type FundraiserUpdateManyMutationInput = {
    title?: StringFieldUpdateOperationsInput | string
    text?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    raised?: FloatFieldUpdateOperationsInput | number
    target?: FloatFieldUpdateOperationsInput | number
    donors?: IntFieldUpdateOperationsInput | number
    daysLeft?: IntFieldUpdateOperationsInput | number
    campaignId?: StringFieldUpdateOperationsInput | string
  }

  export type FundraiserUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    text?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    raised?: FloatFieldUpdateOperationsInput | number
    target?: FloatFieldUpdateOperationsInput | number
    donors?: IntFieldUpdateOperationsInput | number
    daysLeft?: IntFieldUpdateOperationsInput | number
    campaignId?: StringFieldUpdateOperationsInput | string
  }

  export type CauseCreateInput = {
    slug: string
    title: string
    category: string
    price: number
    unit: string
    description: string
    whatIsGiven: string
    sliderImages: string
    gridImages: string
  }

  export type CauseUncheckedCreateInput = {
    id?: number
    slug: string
    title: string
    category: string
    price: number
    unit: string
    description: string
    whatIsGiven: string
    sliderImages: string
    gridImages: string
  }

  export type CauseUpdateInput = {
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    price?: FloatFieldUpdateOperationsInput | number
    unit?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    whatIsGiven?: StringFieldUpdateOperationsInput | string
    sliderImages?: StringFieldUpdateOperationsInput | string
    gridImages?: StringFieldUpdateOperationsInput | string
  }

  export type CauseUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    price?: FloatFieldUpdateOperationsInput | number
    unit?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    whatIsGiven?: StringFieldUpdateOperationsInput | string
    sliderImages?: StringFieldUpdateOperationsInput | string
    gridImages?: StringFieldUpdateOperationsInput | string
  }

  export type CauseCreateManyInput = {
    id?: number
    slug: string
    title: string
    category: string
    price: number
    unit: string
    description: string
    whatIsGiven: string
    sliderImages: string
    gridImages: string
  }

  export type CauseUpdateManyMutationInput = {
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    price?: FloatFieldUpdateOperationsInput | number
    unit?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    whatIsGiven?: StringFieldUpdateOperationsInput | string
    sliderImages?: StringFieldUpdateOperationsInput | string
    gridImages?: StringFieldUpdateOperationsInput | string
  }

  export type CauseUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    price?: FloatFieldUpdateOperationsInput | number
    unit?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    whatIsGiven?: StringFieldUpdateOperationsInput | string
    sliderImages?: StringFieldUpdateOperationsInput | string
    gridImages?: StringFieldUpdateOperationsInput | string
  }

  export type BeneficiaryAnalyticsCreateInput = {
    projectsSupported?: number
    beneficiariesHelped?: number
    familiesSupported?: number
    childrenEducated?: number
    patientsTreated?: number
    mealsServed?: number
    treesPlanted?: number
    animalsRescued?: number
    scholarshipsGiven?: number
    womenEmpowered?: number
    updatedAt?: Date | string
  }

  export type BeneficiaryAnalyticsUncheckedCreateInput = {
    id?: number
    projectsSupported?: number
    beneficiariesHelped?: number
    familiesSupported?: number
    childrenEducated?: number
    patientsTreated?: number
    mealsServed?: number
    treesPlanted?: number
    animalsRescued?: number
    scholarshipsGiven?: number
    womenEmpowered?: number
    updatedAt?: Date | string
  }

  export type BeneficiaryAnalyticsUpdateInput = {
    projectsSupported?: IntFieldUpdateOperationsInput | number
    beneficiariesHelped?: IntFieldUpdateOperationsInput | number
    familiesSupported?: IntFieldUpdateOperationsInput | number
    childrenEducated?: IntFieldUpdateOperationsInput | number
    patientsTreated?: IntFieldUpdateOperationsInput | number
    mealsServed?: IntFieldUpdateOperationsInput | number
    treesPlanted?: IntFieldUpdateOperationsInput | number
    animalsRescued?: IntFieldUpdateOperationsInput | number
    scholarshipsGiven?: IntFieldUpdateOperationsInput | number
    womenEmpowered?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BeneficiaryAnalyticsUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    projectsSupported?: IntFieldUpdateOperationsInput | number
    beneficiariesHelped?: IntFieldUpdateOperationsInput | number
    familiesSupported?: IntFieldUpdateOperationsInput | number
    childrenEducated?: IntFieldUpdateOperationsInput | number
    patientsTreated?: IntFieldUpdateOperationsInput | number
    mealsServed?: IntFieldUpdateOperationsInput | number
    treesPlanted?: IntFieldUpdateOperationsInput | number
    animalsRescued?: IntFieldUpdateOperationsInput | number
    scholarshipsGiven?: IntFieldUpdateOperationsInput | number
    womenEmpowered?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BeneficiaryAnalyticsCreateManyInput = {
    id?: number
    projectsSupported?: number
    beneficiariesHelped?: number
    familiesSupported?: number
    childrenEducated?: number
    patientsTreated?: number
    mealsServed?: number
    treesPlanted?: number
    animalsRescued?: number
    scholarshipsGiven?: number
    womenEmpowered?: number
    updatedAt?: Date | string
  }

  export type BeneficiaryAnalyticsUpdateManyMutationInput = {
    projectsSupported?: IntFieldUpdateOperationsInput | number
    beneficiariesHelped?: IntFieldUpdateOperationsInput | number
    familiesSupported?: IntFieldUpdateOperationsInput | number
    childrenEducated?: IntFieldUpdateOperationsInput | number
    patientsTreated?: IntFieldUpdateOperationsInput | number
    mealsServed?: IntFieldUpdateOperationsInput | number
    treesPlanted?: IntFieldUpdateOperationsInput | number
    animalsRescued?: IntFieldUpdateOperationsInput | number
    scholarshipsGiven?: IntFieldUpdateOperationsInput | number
    womenEmpowered?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BeneficiaryAnalyticsUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    projectsSupported?: IntFieldUpdateOperationsInput | number
    beneficiariesHelped?: IntFieldUpdateOperationsInput | number
    familiesSupported?: IntFieldUpdateOperationsInput | number
    childrenEducated?: IntFieldUpdateOperationsInput | number
    patientsTreated?: IntFieldUpdateOperationsInput | number
    mealsServed?: IntFieldUpdateOperationsInput | number
    treesPlanted?: IntFieldUpdateOperationsInput | number
    animalsRescued?: IntFieldUpdateOperationsInput | number
    scholarshipsGiven?: IntFieldUpdateOperationsInput | number
    womenEmpowered?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FinancialDashboardCreateInput = {
    fundsCollected?: number
    platformFee?: number
    gatewayCharges?: number
    refunds?: number
    pendingSettlements?: number
    completedSettlements?: number
    withdrawals?: number
    netAmount?: number
    taxReceipts?: number
    receipts80G?: number
    receiptsCSR?: number
    updatedAt?: Date | string
  }

  export type FinancialDashboardUncheckedCreateInput = {
    id?: number
    fundsCollected?: number
    platformFee?: number
    gatewayCharges?: number
    refunds?: number
    pendingSettlements?: number
    completedSettlements?: number
    withdrawals?: number
    netAmount?: number
    taxReceipts?: number
    receipts80G?: number
    receiptsCSR?: number
    updatedAt?: Date | string
  }

  export type FinancialDashboardUpdateInput = {
    fundsCollected?: FloatFieldUpdateOperationsInput | number
    platformFee?: FloatFieldUpdateOperationsInput | number
    gatewayCharges?: FloatFieldUpdateOperationsInput | number
    refunds?: FloatFieldUpdateOperationsInput | number
    pendingSettlements?: FloatFieldUpdateOperationsInput | number
    completedSettlements?: FloatFieldUpdateOperationsInput | number
    withdrawals?: FloatFieldUpdateOperationsInput | number
    netAmount?: FloatFieldUpdateOperationsInput | number
    taxReceipts?: IntFieldUpdateOperationsInput | number
    receipts80G?: IntFieldUpdateOperationsInput | number
    receiptsCSR?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FinancialDashboardUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    fundsCollected?: FloatFieldUpdateOperationsInput | number
    platformFee?: FloatFieldUpdateOperationsInput | number
    gatewayCharges?: FloatFieldUpdateOperationsInput | number
    refunds?: FloatFieldUpdateOperationsInput | number
    pendingSettlements?: FloatFieldUpdateOperationsInput | number
    completedSettlements?: FloatFieldUpdateOperationsInput | number
    withdrawals?: FloatFieldUpdateOperationsInput | number
    netAmount?: FloatFieldUpdateOperationsInput | number
    taxReceipts?: IntFieldUpdateOperationsInput | number
    receipts80G?: IntFieldUpdateOperationsInput | number
    receiptsCSR?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FinancialDashboardCreateManyInput = {
    id?: number
    fundsCollected?: number
    platformFee?: number
    gatewayCharges?: number
    refunds?: number
    pendingSettlements?: number
    completedSettlements?: number
    withdrawals?: number
    netAmount?: number
    taxReceipts?: number
    receipts80G?: number
    receiptsCSR?: number
    updatedAt?: Date | string
  }

  export type FinancialDashboardUpdateManyMutationInput = {
    fundsCollected?: FloatFieldUpdateOperationsInput | number
    platformFee?: FloatFieldUpdateOperationsInput | number
    gatewayCharges?: FloatFieldUpdateOperationsInput | number
    refunds?: FloatFieldUpdateOperationsInput | number
    pendingSettlements?: FloatFieldUpdateOperationsInput | number
    completedSettlements?: FloatFieldUpdateOperationsInput | number
    withdrawals?: FloatFieldUpdateOperationsInput | number
    netAmount?: FloatFieldUpdateOperationsInput | number
    taxReceipts?: IntFieldUpdateOperationsInput | number
    receipts80G?: IntFieldUpdateOperationsInput | number
    receiptsCSR?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FinancialDashboardUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    fundsCollected?: FloatFieldUpdateOperationsInput | number
    platformFee?: FloatFieldUpdateOperationsInput | number
    gatewayCharges?: FloatFieldUpdateOperationsInput | number
    refunds?: FloatFieldUpdateOperationsInput | number
    pendingSettlements?: FloatFieldUpdateOperationsInput | number
    completedSettlements?: FloatFieldUpdateOperationsInput | number
    withdrawals?: FloatFieldUpdateOperationsInput | number
    netAmount?: FloatFieldUpdateOperationsInput | number
    taxReceipts?: IntFieldUpdateOperationsInput | number
    receipts80G?: IntFieldUpdateOperationsInput | number
    receiptsCSR?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TrafficAnalyticsCreateInput = {
    visitorsToday?: number
    uniqueVisitors?: number
    returningVisitors?: number
    bounceRate?: number
    sessionDuration?: number
    organic?: number
    googleAds?: number
    facebook?: number
    instagram?: number
    whatsapp?: number
    linkedin?: number
    direct?: number
    email?: number
    updatedAt?: Date | string
  }

  export type TrafficAnalyticsUncheckedCreateInput = {
    id?: number
    visitorsToday?: number
    uniqueVisitors?: number
    returningVisitors?: number
    bounceRate?: number
    sessionDuration?: number
    organic?: number
    googleAds?: number
    facebook?: number
    instagram?: number
    whatsapp?: number
    linkedin?: number
    direct?: number
    email?: number
    updatedAt?: Date | string
  }

  export type TrafficAnalyticsUpdateInput = {
    visitorsToday?: IntFieldUpdateOperationsInput | number
    uniqueVisitors?: IntFieldUpdateOperationsInput | number
    returningVisitors?: IntFieldUpdateOperationsInput | number
    bounceRate?: FloatFieldUpdateOperationsInput | number
    sessionDuration?: FloatFieldUpdateOperationsInput | number
    organic?: IntFieldUpdateOperationsInput | number
    googleAds?: IntFieldUpdateOperationsInput | number
    facebook?: IntFieldUpdateOperationsInput | number
    instagram?: IntFieldUpdateOperationsInput | number
    whatsapp?: IntFieldUpdateOperationsInput | number
    linkedin?: IntFieldUpdateOperationsInput | number
    direct?: IntFieldUpdateOperationsInput | number
    email?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TrafficAnalyticsUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    visitorsToday?: IntFieldUpdateOperationsInput | number
    uniqueVisitors?: IntFieldUpdateOperationsInput | number
    returningVisitors?: IntFieldUpdateOperationsInput | number
    bounceRate?: FloatFieldUpdateOperationsInput | number
    sessionDuration?: FloatFieldUpdateOperationsInput | number
    organic?: IntFieldUpdateOperationsInput | number
    googleAds?: IntFieldUpdateOperationsInput | number
    facebook?: IntFieldUpdateOperationsInput | number
    instagram?: IntFieldUpdateOperationsInput | number
    whatsapp?: IntFieldUpdateOperationsInput | number
    linkedin?: IntFieldUpdateOperationsInput | number
    direct?: IntFieldUpdateOperationsInput | number
    email?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TrafficAnalyticsCreateManyInput = {
    id?: number
    visitorsToday?: number
    uniqueVisitors?: number
    returningVisitors?: number
    bounceRate?: number
    sessionDuration?: number
    organic?: number
    googleAds?: number
    facebook?: number
    instagram?: number
    whatsapp?: number
    linkedin?: number
    direct?: number
    email?: number
    updatedAt?: Date | string
  }

  export type TrafficAnalyticsUpdateManyMutationInput = {
    visitorsToday?: IntFieldUpdateOperationsInput | number
    uniqueVisitors?: IntFieldUpdateOperationsInput | number
    returningVisitors?: IntFieldUpdateOperationsInput | number
    bounceRate?: FloatFieldUpdateOperationsInput | number
    sessionDuration?: FloatFieldUpdateOperationsInput | number
    organic?: IntFieldUpdateOperationsInput | number
    googleAds?: IntFieldUpdateOperationsInput | number
    facebook?: IntFieldUpdateOperationsInput | number
    instagram?: IntFieldUpdateOperationsInput | number
    whatsapp?: IntFieldUpdateOperationsInput | number
    linkedin?: IntFieldUpdateOperationsInput | number
    direct?: IntFieldUpdateOperationsInput | number
    email?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TrafficAnalyticsUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    visitorsToday?: IntFieldUpdateOperationsInput | number
    uniqueVisitors?: IntFieldUpdateOperationsInput | number
    returningVisitors?: IntFieldUpdateOperationsInput | number
    bounceRate?: FloatFieldUpdateOperationsInput | number
    sessionDuration?: FloatFieldUpdateOperationsInput | number
    organic?: IntFieldUpdateOperationsInput | number
    googleAds?: IntFieldUpdateOperationsInput | number
    facebook?: IntFieldUpdateOperationsInput | number
    instagram?: IntFieldUpdateOperationsInput | number
    whatsapp?: IntFieldUpdateOperationsInput | number
    linkedin?: IntFieldUpdateOperationsInput | number
    direct?: IntFieldUpdateOperationsInput | number
    email?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VolunteerDashboardCreateInput = {
    activeVolunteers?: number
    newVolunteers?: number
    volunteerHours?: number
    eventsCompleted?: number
    tasksPending?: number
    volunteerRating?: number
    updatedAt?: Date | string
  }

  export type VolunteerDashboardUncheckedCreateInput = {
    id?: number
    activeVolunteers?: number
    newVolunteers?: number
    volunteerHours?: number
    eventsCompleted?: number
    tasksPending?: number
    volunteerRating?: number
    updatedAt?: Date | string
  }

  export type VolunteerDashboardUpdateInput = {
    activeVolunteers?: IntFieldUpdateOperationsInput | number
    newVolunteers?: IntFieldUpdateOperationsInput | number
    volunteerHours?: FloatFieldUpdateOperationsInput | number
    eventsCompleted?: IntFieldUpdateOperationsInput | number
    tasksPending?: IntFieldUpdateOperationsInput | number
    volunteerRating?: FloatFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VolunteerDashboardUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    activeVolunteers?: IntFieldUpdateOperationsInput | number
    newVolunteers?: IntFieldUpdateOperationsInput | number
    volunteerHours?: FloatFieldUpdateOperationsInput | number
    eventsCompleted?: IntFieldUpdateOperationsInput | number
    tasksPending?: IntFieldUpdateOperationsInput | number
    volunteerRating?: FloatFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VolunteerDashboardCreateManyInput = {
    id?: number
    activeVolunteers?: number
    newVolunteers?: number
    volunteerHours?: number
    eventsCompleted?: number
    tasksPending?: number
    volunteerRating?: number
    updatedAt?: Date | string
  }

  export type VolunteerDashboardUpdateManyMutationInput = {
    activeVolunteers?: IntFieldUpdateOperationsInput | number
    newVolunteers?: IntFieldUpdateOperationsInput | number
    volunteerHours?: FloatFieldUpdateOperationsInput | number
    eventsCompleted?: IntFieldUpdateOperationsInput | number
    tasksPending?: IntFieldUpdateOperationsInput | number
    volunteerRating?: FloatFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VolunteerDashboardUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    activeVolunteers?: IntFieldUpdateOperationsInput | number
    newVolunteers?: IntFieldUpdateOperationsInput | number
    volunteerHours?: FloatFieldUpdateOperationsInput | number
    eventsCompleted?: IntFieldUpdateOperationsInput | number
    tasksPending?: IntFieldUpdateOperationsInput | number
    volunteerRating?: FloatFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VolunteerCreateInput = {
    name: string
    email: string
    phone: string
    skills: string
    joinedAt?: Date | string
  }

  export type VolunteerUncheckedCreateInput = {
    id?: number
    name: string
    email: string
    phone: string
    skills: string
    joinedAt?: Date | string
  }

  export type VolunteerUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    skills?: StringFieldUpdateOperationsInput | string
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VolunteerUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    skills?: StringFieldUpdateOperationsInput | string
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VolunteerCreateManyInput = {
    id?: number
    name: string
    email: string
    phone: string
    skills: string
    joinedAt?: Date | string
  }

  export type VolunteerUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    skills?: StringFieldUpdateOperationsInput | string
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VolunteerUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    skills?: StringFieldUpdateOperationsInput | string
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BlogPostCreateInput = {
    slug: string
    title: string
    date: string
    author: string
    image: string
    excerpt: string
    campaignId: string
    campaignTitle: string
    content: string
  }

  export type BlogPostUncheckedCreateInput = {
    id?: number
    slug: string
    title: string
    date: string
    author: string
    image: string
    excerpt: string
    campaignId: string
    campaignTitle: string
    content: string
  }

  export type BlogPostUpdateInput = {
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    date?: StringFieldUpdateOperationsInput | string
    author?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    excerpt?: StringFieldUpdateOperationsInput | string
    campaignId?: StringFieldUpdateOperationsInput | string
    campaignTitle?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
  }

  export type BlogPostUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    date?: StringFieldUpdateOperationsInput | string
    author?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    excerpt?: StringFieldUpdateOperationsInput | string
    campaignId?: StringFieldUpdateOperationsInput | string
    campaignTitle?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
  }

  export type BlogPostCreateManyInput = {
    id?: number
    slug: string
    title: string
    date: string
    author: string
    image: string
    excerpt: string
    campaignId: string
    campaignTitle: string
    content: string
  }

  export type BlogPostUpdateManyMutationInput = {
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    date?: StringFieldUpdateOperationsInput | string
    author?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    excerpt?: StringFieldUpdateOperationsInput | string
    campaignId?: StringFieldUpdateOperationsInput | string
    campaignTitle?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
  }

  export type BlogPostUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    slug?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    date?: StringFieldUpdateOperationsInput | string
    author?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
    excerpt?: StringFieldUpdateOperationsInput | string
    campaignId?: StringFieldUpdateOperationsInput | string
    campaignTitle?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
  }

  export type FAQCreateInput = {
    question: string
    answer: string
  }

  export type FAQUncheckedCreateInput = {
    id?: number
    question: string
    answer: string
  }

  export type FAQUpdateInput = {
    question?: StringFieldUpdateOperationsInput | string
    answer?: StringFieldUpdateOperationsInput | string
  }

  export type FAQUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    question?: StringFieldUpdateOperationsInput | string
    answer?: StringFieldUpdateOperationsInput | string
  }

  export type FAQCreateManyInput = {
    id?: number
    question: string
    answer: string
  }

  export type FAQUpdateManyMutationInput = {
    question?: StringFieldUpdateOperationsInput | string
    answer?: StringFieldUpdateOperationsInput | string
  }

  export type FAQUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    question?: StringFieldUpdateOperationsInput | string
    answer?: StringFieldUpdateOperationsInput | string
  }

  export type PartnerCreateInput = {
    name: string
    image: string
  }

  export type PartnerUncheckedCreateInput = {
    id?: number
    name: string
    image: string
  }

  export type PartnerUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
  }

  export type PartnerUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
  }

  export type PartnerCreateManyInput = {
    id?: number
    name: string
    image: string
  }

  export type PartnerUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
  }

  export type PartnerUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    image?: StringFieldUpdateOperationsInput | string
  }

  export type FundingRequestCreateInput = {
    organization: string
    contactPhone: string
    email: string
    description: string
    createdAt?: Date | string
  }

  export type FundingRequestUncheckedCreateInput = {
    id?: number
    organization: string
    contactPhone: string
    email: string
    description: string
    createdAt?: Date | string
  }

  export type FundingRequestUpdateInput = {
    organization?: StringFieldUpdateOperationsInput | string
    contactPhone?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FundingRequestUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    organization?: StringFieldUpdateOperationsInput | string
    contactPhone?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FundingRequestCreateManyInput = {
    id?: number
    organization: string
    contactPhone: string
    email: string
    description: string
    createdAt?: Date | string
  }

  export type FundingRequestUpdateManyMutationInput = {
    organization?: StringFieldUpdateOperationsInput | string
    contactPhone?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FundingRequestUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    organization?: StringFieldUpdateOperationsInput | string
    contactPhone?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    phone?: SortOrder
    registeredAt?: SortOrder
    isEmailVerified?: SortOrder
  }

  export type UserAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    phone?: SortOrder
    registeredAt?: SortOrder
    isEmailVerified?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    phone?: SortOrder
    registeredAt?: SortOrder
    isEmailVerified?: SortOrder
  }

  export type UserSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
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

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type OtpVerificationCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    otp?: SortOrder
    purpose?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type OtpVerificationAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type OtpVerificationMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    otp?: SortOrder
    purpose?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type OtpVerificationMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    otp?: SortOrder
    purpose?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type OtpVerificationSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type DonationCountOrderByAggregateInput = {
    id?: SortOrder
    payment_id?: SortOrder
    order_id?: SortOrder
    amount?: SortOrder
    campaignTitle?: SortOrder
    campaignId?: SortOrder
    email?: SortOrder
    donorName?: SortOrder
    source?: SortOrder
    date?: SortOrder
  }

  export type DonationAvgOrderByAggregateInput = {
    id?: SortOrder
    amount?: SortOrder
  }

  export type DonationMaxOrderByAggregateInput = {
    id?: SortOrder
    payment_id?: SortOrder
    order_id?: SortOrder
    amount?: SortOrder
    campaignTitle?: SortOrder
    campaignId?: SortOrder
    email?: SortOrder
    donorName?: SortOrder
    source?: SortOrder
    date?: SortOrder
  }

  export type DonationMinOrderByAggregateInput = {
    id?: SortOrder
    payment_id?: SortOrder
    order_id?: SortOrder
    amount?: SortOrder
    campaignTitle?: SortOrder
    campaignId?: SortOrder
    email?: SortOrder
    donorName?: SortOrder
    source?: SortOrder
    date?: SortOrder
  }

  export type DonationSumOrderByAggregateInput = {
    id?: SortOrder
    amount?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type SlideCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    text?: SortOrder
    image?: SortOrder
    campaignId?: SortOrder
    btnText?: SortOrder
  }

  export type SlideAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type SlideMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    text?: SortOrder
    image?: SortOrder
    campaignId?: SortOrder
    btnText?: SortOrder
  }

  export type SlideMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    text?: SortOrder
    image?: SortOrder
    campaignId?: SortOrder
    btnText?: SortOrder
  }

  export type SlideSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type MonthlyMissionCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    text?: SortOrder
    raised?: SortOrder
    target?: SortOrder
    campaignId?: SortOrder
    image?: SortOrder
  }

  export type MonthlyMissionAvgOrderByAggregateInput = {
    id?: SortOrder
    raised?: SortOrder
    target?: SortOrder
  }

  export type MonthlyMissionMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    text?: SortOrder
    raised?: SortOrder
    target?: SortOrder
    campaignId?: SortOrder
    image?: SortOrder
  }

  export type MonthlyMissionMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    text?: SortOrder
    raised?: SortOrder
    target?: SortOrder
    campaignId?: SortOrder
    image?: SortOrder
  }

  export type MonthlyMissionSumOrderByAggregateInput = {
    id?: SortOrder
    raised?: SortOrder
    target?: SortOrder
  }

  export type FundraiserCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    text?: SortOrder
    image?: SortOrder
    raised?: SortOrder
    target?: SortOrder
    donors?: SortOrder
    daysLeft?: SortOrder
    campaignId?: SortOrder
  }

  export type FundraiserAvgOrderByAggregateInput = {
    id?: SortOrder
    raised?: SortOrder
    target?: SortOrder
    donors?: SortOrder
    daysLeft?: SortOrder
  }

  export type FundraiserMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    text?: SortOrder
    image?: SortOrder
    raised?: SortOrder
    target?: SortOrder
    donors?: SortOrder
    daysLeft?: SortOrder
    campaignId?: SortOrder
  }

  export type FundraiserMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    text?: SortOrder
    image?: SortOrder
    raised?: SortOrder
    target?: SortOrder
    donors?: SortOrder
    daysLeft?: SortOrder
    campaignId?: SortOrder
  }

  export type FundraiserSumOrderByAggregateInput = {
    id?: SortOrder
    raised?: SortOrder
    target?: SortOrder
    donors?: SortOrder
    daysLeft?: SortOrder
  }

  export type CauseCountOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    category?: SortOrder
    price?: SortOrder
    unit?: SortOrder
    description?: SortOrder
    whatIsGiven?: SortOrder
    sliderImages?: SortOrder
    gridImages?: SortOrder
  }

  export type CauseAvgOrderByAggregateInput = {
    id?: SortOrder
    price?: SortOrder
  }

  export type CauseMaxOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    category?: SortOrder
    price?: SortOrder
    unit?: SortOrder
    description?: SortOrder
    whatIsGiven?: SortOrder
    sliderImages?: SortOrder
    gridImages?: SortOrder
  }

  export type CauseMinOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    category?: SortOrder
    price?: SortOrder
    unit?: SortOrder
    description?: SortOrder
    whatIsGiven?: SortOrder
    sliderImages?: SortOrder
    gridImages?: SortOrder
  }

  export type CauseSumOrderByAggregateInput = {
    id?: SortOrder
    price?: SortOrder
  }

  export type BeneficiaryAnalyticsCountOrderByAggregateInput = {
    id?: SortOrder
    projectsSupported?: SortOrder
    beneficiariesHelped?: SortOrder
    familiesSupported?: SortOrder
    childrenEducated?: SortOrder
    patientsTreated?: SortOrder
    mealsServed?: SortOrder
    treesPlanted?: SortOrder
    animalsRescued?: SortOrder
    scholarshipsGiven?: SortOrder
    womenEmpowered?: SortOrder
    updatedAt?: SortOrder
  }

  export type BeneficiaryAnalyticsAvgOrderByAggregateInput = {
    id?: SortOrder
    projectsSupported?: SortOrder
    beneficiariesHelped?: SortOrder
    familiesSupported?: SortOrder
    childrenEducated?: SortOrder
    patientsTreated?: SortOrder
    mealsServed?: SortOrder
    treesPlanted?: SortOrder
    animalsRescued?: SortOrder
    scholarshipsGiven?: SortOrder
    womenEmpowered?: SortOrder
  }

  export type BeneficiaryAnalyticsMaxOrderByAggregateInput = {
    id?: SortOrder
    projectsSupported?: SortOrder
    beneficiariesHelped?: SortOrder
    familiesSupported?: SortOrder
    childrenEducated?: SortOrder
    patientsTreated?: SortOrder
    mealsServed?: SortOrder
    treesPlanted?: SortOrder
    animalsRescued?: SortOrder
    scholarshipsGiven?: SortOrder
    womenEmpowered?: SortOrder
    updatedAt?: SortOrder
  }

  export type BeneficiaryAnalyticsMinOrderByAggregateInput = {
    id?: SortOrder
    projectsSupported?: SortOrder
    beneficiariesHelped?: SortOrder
    familiesSupported?: SortOrder
    childrenEducated?: SortOrder
    patientsTreated?: SortOrder
    mealsServed?: SortOrder
    treesPlanted?: SortOrder
    animalsRescued?: SortOrder
    scholarshipsGiven?: SortOrder
    womenEmpowered?: SortOrder
    updatedAt?: SortOrder
  }

  export type BeneficiaryAnalyticsSumOrderByAggregateInput = {
    id?: SortOrder
    projectsSupported?: SortOrder
    beneficiariesHelped?: SortOrder
    familiesSupported?: SortOrder
    childrenEducated?: SortOrder
    patientsTreated?: SortOrder
    mealsServed?: SortOrder
    treesPlanted?: SortOrder
    animalsRescued?: SortOrder
    scholarshipsGiven?: SortOrder
    womenEmpowered?: SortOrder
  }

  export type FinancialDashboardCountOrderByAggregateInput = {
    id?: SortOrder
    fundsCollected?: SortOrder
    platformFee?: SortOrder
    gatewayCharges?: SortOrder
    refunds?: SortOrder
    pendingSettlements?: SortOrder
    completedSettlements?: SortOrder
    withdrawals?: SortOrder
    netAmount?: SortOrder
    taxReceipts?: SortOrder
    receipts80G?: SortOrder
    receiptsCSR?: SortOrder
    updatedAt?: SortOrder
  }

  export type FinancialDashboardAvgOrderByAggregateInput = {
    id?: SortOrder
    fundsCollected?: SortOrder
    platformFee?: SortOrder
    gatewayCharges?: SortOrder
    refunds?: SortOrder
    pendingSettlements?: SortOrder
    completedSettlements?: SortOrder
    withdrawals?: SortOrder
    netAmount?: SortOrder
    taxReceipts?: SortOrder
    receipts80G?: SortOrder
    receiptsCSR?: SortOrder
  }

  export type FinancialDashboardMaxOrderByAggregateInput = {
    id?: SortOrder
    fundsCollected?: SortOrder
    platformFee?: SortOrder
    gatewayCharges?: SortOrder
    refunds?: SortOrder
    pendingSettlements?: SortOrder
    completedSettlements?: SortOrder
    withdrawals?: SortOrder
    netAmount?: SortOrder
    taxReceipts?: SortOrder
    receipts80G?: SortOrder
    receiptsCSR?: SortOrder
    updatedAt?: SortOrder
  }

  export type FinancialDashboardMinOrderByAggregateInput = {
    id?: SortOrder
    fundsCollected?: SortOrder
    platformFee?: SortOrder
    gatewayCharges?: SortOrder
    refunds?: SortOrder
    pendingSettlements?: SortOrder
    completedSettlements?: SortOrder
    withdrawals?: SortOrder
    netAmount?: SortOrder
    taxReceipts?: SortOrder
    receipts80G?: SortOrder
    receiptsCSR?: SortOrder
    updatedAt?: SortOrder
  }

  export type FinancialDashboardSumOrderByAggregateInput = {
    id?: SortOrder
    fundsCollected?: SortOrder
    platformFee?: SortOrder
    gatewayCharges?: SortOrder
    refunds?: SortOrder
    pendingSettlements?: SortOrder
    completedSettlements?: SortOrder
    withdrawals?: SortOrder
    netAmount?: SortOrder
    taxReceipts?: SortOrder
    receipts80G?: SortOrder
    receiptsCSR?: SortOrder
  }

  export type TrafficAnalyticsCountOrderByAggregateInput = {
    id?: SortOrder
    visitorsToday?: SortOrder
    uniqueVisitors?: SortOrder
    returningVisitors?: SortOrder
    bounceRate?: SortOrder
    sessionDuration?: SortOrder
    organic?: SortOrder
    googleAds?: SortOrder
    facebook?: SortOrder
    instagram?: SortOrder
    whatsapp?: SortOrder
    linkedin?: SortOrder
    direct?: SortOrder
    email?: SortOrder
    updatedAt?: SortOrder
  }

  export type TrafficAnalyticsAvgOrderByAggregateInput = {
    id?: SortOrder
    visitorsToday?: SortOrder
    uniqueVisitors?: SortOrder
    returningVisitors?: SortOrder
    bounceRate?: SortOrder
    sessionDuration?: SortOrder
    organic?: SortOrder
    googleAds?: SortOrder
    facebook?: SortOrder
    instagram?: SortOrder
    whatsapp?: SortOrder
    linkedin?: SortOrder
    direct?: SortOrder
    email?: SortOrder
  }

  export type TrafficAnalyticsMaxOrderByAggregateInput = {
    id?: SortOrder
    visitorsToday?: SortOrder
    uniqueVisitors?: SortOrder
    returningVisitors?: SortOrder
    bounceRate?: SortOrder
    sessionDuration?: SortOrder
    organic?: SortOrder
    googleAds?: SortOrder
    facebook?: SortOrder
    instagram?: SortOrder
    whatsapp?: SortOrder
    linkedin?: SortOrder
    direct?: SortOrder
    email?: SortOrder
    updatedAt?: SortOrder
  }

  export type TrafficAnalyticsMinOrderByAggregateInput = {
    id?: SortOrder
    visitorsToday?: SortOrder
    uniqueVisitors?: SortOrder
    returningVisitors?: SortOrder
    bounceRate?: SortOrder
    sessionDuration?: SortOrder
    organic?: SortOrder
    googleAds?: SortOrder
    facebook?: SortOrder
    instagram?: SortOrder
    whatsapp?: SortOrder
    linkedin?: SortOrder
    direct?: SortOrder
    email?: SortOrder
    updatedAt?: SortOrder
  }

  export type TrafficAnalyticsSumOrderByAggregateInput = {
    id?: SortOrder
    visitorsToday?: SortOrder
    uniqueVisitors?: SortOrder
    returningVisitors?: SortOrder
    bounceRate?: SortOrder
    sessionDuration?: SortOrder
    organic?: SortOrder
    googleAds?: SortOrder
    facebook?: SortOrder
    instagram?: SortOrder
    whatsapp?: SortOrder
    linkedin?: SortOrder
    direct?: SortOrder
    email?: SortOrder
  }

  export type VolunteerDashboardCountOrderByAggregateInput = {
    id?: SortOrder
    activeVolunteers?: SortOrder
    newVolunteers?: SortOrder
    volunteerHours?: SortOrder
    eventsCompleted?: SortOrder
    tasksPending?: SortOrder
    volunteerRating?: SortOrder
    updatedAt?: SortOrder
  }

  export type VolunteerDashboardAvgOrderByAggregateInput = {
    id?: SortOrder
    activeVolunteers?: SortOrder
    newVolunteers?: SortOrder
    volunteerHours?: SortOrder
    eventsCompleted?: SortOrder
    tasksPending?: SortOrder
    volunteerRating?: SortOrder
  }

  export type VolunteerDashboardMaxOrderByAggregateInput = {
    id?: SortOrder
    activeVolunteers?: SortOrder
    newVolunteers?: SortOrder
    volunteerHours?: SortOrder
    eventsCompleted?: SortOrder
    tasksPending?: SortOrder
    volunteerRating?: SortOrder
    updatedAt?: SortOrder
  }

  export type VolunteerDashboardMinOrderByAggregateInput = {
    id?: SortOrder
    activeVolunteers?: SortOrder
    newVolunteers?: SortOrder
    volunteerHours?: SortOrder
    eventsCompleted?: SortOrder
    tasksPending?: SortOrder
    volunteerRating?: SortOrder
    updatedAt?: SortOrder
  }

  export type VolunteerDashboardSumOrderByAggregateInput = {
    id?: SortOrder
    activeVolunteers?: SortOrder
    newVolunteers?: SortOrder
    volunteerHours?: SortOrder
    eventsCompleted?: SortOrder
    tasksPending?: SortOrder
    volunteerRating?: SortOrder
  }

  export type VolunteerCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    skills?: SortOrder
    joinedAt?: SortOrder
  }

  export type VolunteerAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type VolunteerMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    skills?: SortOrder
    joinedAt?: SortOrder
  }

  export type VolunteerMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    phone?: SortOrder
    skills?: SortOrder
    joinedAt?: SortOrder
  }

  export type VolunteerSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type BlogPostCountOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    date?: SortOrder
    author?: SortOrder
    image?: SortOrder
    excerpt?: SortOrder
    campaignId?: SortOrder
    campaignTitle?: SortOrder
    content?: SortOrder
  }

  export type BlogPostAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type BlogPostMaxOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    date?: SortOrder
    author?: SortOrder
    image?: SortOrder
    excerpt?: SortOrder
    campaignId?: SortOrder
    campaignTitle?: SortOrder
    content?: SortOrder
  }

  export type BlogPostMinOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    title?: SortOrder
    date?: SortOrder
    author?: SortOrder
    image?: SortOrder
    excerpt?: SortOrder
    campaignId?: SortOrder
    campaignTitle?: SortOrder
    content?: SortOrder
  }

  export type BlogPostSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type FAQCountOrderByAggregateInput = {
    id?: SortOrder
    question?: SortOrder
    answer?: SortOrder
  }

  export type FAQAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type FAQMaxOrderByAggregateInput = {
    id?: SortOrder
    question?: SortOrder
    answer?: SortOrder
  }

  export type FAQMinOrderByAggregateInput = {
    id?: SortOrder
    question?: SortOrder
    answer?: SortOrder
  }

  export type FAQSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type PartnerCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    image?: SortOrder
  }

  export type PartnerAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type PartnerMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    image?: SortOrder
  }

  export type PartnerMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    image?: SortOrder
  }

  export type PartnerSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type FundingRequestCountOrderByAggregateInput = {
    id?: SortOrder
    organization?: SortOrder
    contactPhone?: SortOrder
    email?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
  }

  export type FundingRequestAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type FundingRequestMaxOrderByAggregateInput = {
    id?: SortOrder
    organization?: SortOrder
    contactPhone?: SortOrder
    email?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
  }

  export type FundingRequestMinOrderByAggregateInput = {
    id?: SortOrder
    organization?: SortOrder
    contactPhone?: SortOrder
    email?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
  }

  export type FundingRequestSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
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
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use UserDefaultArgs instead
     */
    export type UserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = UserDefaultArgs<ExtArgs>
    /**
     * @deprecated Use OtpVerificationDefaultArgs instead
     */
    export type OtpVerificationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = OtpVerificationDefaultArgs<ExtArgs>
    /**
     * @deprecated Use DonationDefaultArgs instead
     */
    export type DonationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = DonationDefaultArgs<ExtArgs>
    /**
     * @deprecated Use SlideDefaultArgs instead
     */
    export type SlideArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = SlideDefaultArgs<ExtArgs>
    /**
     * @deprecated Use MonthlyMissionDefaultArgs instead
     */
    export type MonthlyMissionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = MonthlyMissionDefaultArgs<ExtArgs>
    /**
     * @deprecated Use FundraiserDefaultArgs instead
     */
    export type FundraiserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = FundraiserDefaultArgs<ExtArgs>
    /**
     * @deprecated Use CauseDefaultArgs instead
     */
    export type CauseArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CauseDefaultArgs<ExtArgs>
    /**
     * @deprecated Use BeneficiaryAnalyticsDefaultArgs instead
     */
    export type BeneficiaryAnalyticsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = BeneficiaryAnalyticsDefaultArgs<ExtArgs>
    /**
     * @deprecated Use FinancialDashboardDefaultArgs instead
     */
    export type FinancialDashboardArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = FinancialDashboardDefaultArgs<ExtArgs>
    /**
     * @deprecated Use TrafficAnalyticsDefaultArgs instead
     */
    export type TrafficAnalyticsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = TrafficAnalyticsDefaultArgs<ExtArgs>
    /**
     * @deprecated Use VolunteerDashboardDefaultArgs instead
     */
    export type VolunteerDashboardArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = VolunteerDashboardDefaultArgs<ExtArgs>
    /**
     * @deprecated Use VolunteerDefaultArgs instead
     */
    export type VolunteerArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = VolunteerDefaultArgs<ExtArgs>
    /**
     * @deprecated Use BlogPostDefaultArgs instead
     */
    export type BlogPostArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = BlogPostDefaultArgs<ExtArgs>
    /**
     * @deprecated Use FAQDefaultArgs instead
     */
    export type FAQArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = FAQDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PartnerDefaultArgs instead
     */
    export type PartnerArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PartnerDefaultArgs<ExtArgs>
    /**
     * @deprecated Use FundingRequestDefaultArgs instead
     */
    export type FundingRequestArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = FundingRequestDefaultArgs<ExtArgs>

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