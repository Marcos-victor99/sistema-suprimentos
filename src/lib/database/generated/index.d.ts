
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
 * Model CentrosCusto
 * 
 */
export type CentrosCusto = $Result.DefaultSelection<Prisma.$CentrosCustoPayload>
/**
 * Model Usuario
 * 
 */
export type Usuario = $Result.DefaultSelection<Prisma.$UsuarioPayload>
/**
 * Model Fornecedor
 * 
 */
export type Fornecedor = $Result.DefaultSelection<Prisma.$FornecedorPayload>
/**
 * Model Solicitacao
 * 
 */
export type Solicitacao = $Result.DefaultSelection<Prisma.$SolicitacaoPayload>
/**
 * Model ItemSolicitacao
 * 
 */
export type ItemSolicitacao = $Result.DefaultSelection<Prisma.$ItemSolicitacaoPayload>
/**
 * Model AnexoSolicitacao
 * 
 */
export type AnexoSolicitacao = $Result.DefaultSelection<Prisma.$AnexoSolicitacaoPayload>
/**
 * Model Aprovacao
 * 
 */
export type Aprovacao = $Result.DefaultSelection<Prisma.$AprovacaoPayload>
/**
 * Model Cotacao
 * 
 */
export type Cotacao = $Result.DefaultSelection<Prisma.$CotacaoPayload>
/**
 * Model PedidoCompra
 * 
 */
export type PedidoCompra = $Result.DefaultSelection<Prisma.$PedidoCompraPayload>
/**
 * Model AuthLog
 * 
 */
export type AuthLog = $Result.DefaultSelection<Prisma.$AuthLogPayload>
/**
 * Model Arquivo
 * 
 */
export type Arquivo = $Result.DefaultSelection<Prisma.$ArquivoPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const Role: {
  admin: 'admin',
  comprador: 'comprador',
  aprovador: 'aprovador',
  solicitante: 'solicitante'
};

export type Role = (typeof Role)[keyof typeof Role]


export const StatusSolicitacao: {
  fila_solicitacao: 'fila_solicitacao',
  validacao: 'validacao',
  cotacao: 'cotacao',
  cotacao_ganhadora: 'cotacao_ganhadora',
  homologacao_tecnica: 'homologacao_tecnica',
  homologacao_reprovada: 'homologacao_reprovada',
  aprovacao_solicitante: 'aprovacao_solicitante',
  aprovacao_diretoria: 'aprovacao_diretoria',
  pedido_aprovado: 'pedido_aprovado',
  pedido_reprovado: 'pedido_reprovado',
  segunda_aprovacao: 'segunda_aprovacao',
  contrato_oc: 'contrato_oc',
  pagamento: 'pagamento',
  recebimento: 'recebimento',
  concluido: 'concluido',
  arquivado_concluido: 'arquivado_concluido',
  arquivado_reprovado: 'arquivado_reprovado'
};

export type StatusSolicitacao = (typeof StatusSolicitacao)[keyof typeof StatusSolicitacao]

}

export type Role = $Enums.Role

export const Role: typeof $Enums.Role

export type StatusSolicitacao = $Enums.StatusSolicitacao

export const StatusSolicitacao: typeof $Enums.StatusSolicitacao

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more CentrosCustos
 * const centrosCustos = await prisma.centrosCusto.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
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
   * const prisma = new PrismaClient()
   * // Fetch zero or more CentrosCustos
   * const centrosCustos = await prisma.centrosCusto.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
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


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.centrosCusto`: Exposes CRUD operations for the **CentrosCusto** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CentrosCustos
    * const centrosCustos = await prisma.centrosCusto.findMany()
    * ```
    */
  get centrosCusto(): Prisma.CentrosCustoDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.usuario`: Exposes CRUD operations for the **Usuario** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Usuarios
    * const usuarios = await prisma.usuario.findMany()
    * ```
    */
  get usuario(): Prisma.UsuarioDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.fornecedor`: Exposes CRUD operations for the **Fornecedor** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Fornecedors
    * const fornecedors = await prisma.fornecedor.findMany()
    * ```
    */
  get fornecedor(): Prisma.FornecedorDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.solicitacao`: Exposes CRUD operations for the **Solicitacao** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Solicitacaos
    * const solicitacaos = await prisma.solicitacao.findMany()
    * ```
    */
  get solicitacao(): Prisma.SolicitacaoDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.itemSolicitacao`: Exposes CRUD operations for the **ItemSolicitacao** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ItemSolicitacaos
    * const itemSolicitacaos = await prisma.itemSolicitacao.findMany()
    * ```
    */
  get itemSolicitacao(): Prisma.ItemSolicitacaoDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.anexoSolicitacao`: Exposes CRUD operations for the **AnexoSolicitacao** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AnexoSolicitacaos
    * const anexoSolicitacaos = await prisma.anexoSolicitacao.findMany()
    * ```
    */
  get anexoSolicitacao(): Prisma.AnexoSolicitacaoDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.aprovacao`: Exposes CRUD operations for the **Aprovacao** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Aprovacaos
    * const aprovacaos = await prisma.aprovacao.findMany()
    * ```
    */
  get aprovacao(): Prisma.AprovacaoDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.cotacao`: Exposes CRUD operations for the **Cotacao** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Cotacaos
    * const cotacaos = await prisma.cotacao.findMany()
    * ```
    */
  get cotacao(): Prisma.CotacaoDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.pedidoCompra`: Exposes CRUD operations for the **PedidoCompra** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PedidoCompras
    * const pedidoCompras = await prisma.pedidoCompra.findMany()
    * ```
    */
  get pedidoCompra(): Prisma.PedidoCompraDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.authLog`: Exposes CRUD operations for the **AuthLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AuthLogs
    * const authLogs = await prisma.authLog.findMany()
    * ```
    */
  get authLog(): Prisma.AuthLogDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.arquivo`: Exposes CRUD operations for the **Arquivo** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Arquivos
    * const arquivos = await prisma.arquivo.findMany()
    * ```
    */
  get arquivo(): Prisma.ArquivoDelegate<ExtArgs, ClientOptions>;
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
   * Prisma Client JS version: 6.13.0
   * Query Engine version: 361e86d0ea4987e9f53a565309b3eed797a6bcbd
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
    CentrosCusto: 'CentrosCusto',
    Usuario: 'Usuario',
    Fornecedor: 'Fornecedor',
    Solicitacao: 'Solicitacao',
    ItemSolicitacao: 'ItemSolicitacao',
    AnexoSolicitacao: 'AnexoSolicitacao',
    Aprovacao: 'Aprovacao',
    Cotacao: 'Cotacao',
    PedidoCompra: 'PedidoCompra',
    AuthLog: 'AuthLog',
    Arquivo: 'Arquivo'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "centrosCusto" | "usuario" | "fornecedor" | "solicitacao" | "itemSolicitacao" | "anexoSolicitacao" | "aprovacao" | "cotacao" | "pedidoCompra" | "authLog" | "arquivo"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      CentrosCusto: {
        payload: Prisma.$CentrosCustoPayload<ExtArgs>
        fields: Prisma.CentrosCustoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CentrosCustoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentrosCustoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CentrosCustoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentrosCustoPayload>
          }
          findFirst: {
            args: Prisma.CentrosCustoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentrosCustoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CentrosCustoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentrosCustoPayload>
          }
          findMany: {
            args: Prisma.CentrosCustoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentrosCustoPayload>[]
          }
          create: {
            args: Prisma.CentrosCustoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentrosCustoPayload>
          }
          createMany: {
            args: Prisma.CentrosCustoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.CentrosCustoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentrosCustoPayload>
          }
          update: {
            args: Prisma.CentrosCustoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentrosCustoPayload>
          }
          deleteMany: {
            args: Prisma.CentrosCustoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CentrosCustoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.CentrosCustoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CentrosCustoPayload>
          }
          aggregate: {
            args: Prisma.CentrosCustoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCentrosCusto>
          }
          groupBy: {
            args: Prisma.CentrosCustoGroupByArgs<ExtArgs>
            result: $Utils.Optional<CentrosCustoGroupByOutputType>[]
          }
          count: {
            args: Prisma.CentrosCustoCountArgs<ExtArgs>
            result: $Utils.Optional<CentrosCustoCountAggregateOutputType> | number
          }
        }
      }
      Usuario: {
        payload: Prisma.$UsuarioPayload<ExtArgs>
        fields: Prisma.UsuarioFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UsuarioFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UsuarioFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          findFirst: {
            args: Prisma.UsuarioFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UsuarioFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          findMany: {
            args: Prisma.UsuarioFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>[]
          }
          create: {
            args: Prisma.UsuarioCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          createMany: {
            args: Prisma.UsuarioCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.UsuarioDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          update: {
            args: Prisma.UsuarioUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          deleteMany: {
            args: Prisma.UsuarioDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UsuarioUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.UsuarioUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          aggregate: {
            args: Prisma.UsuarioAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUsuario>
          }
          groupBy: {
            args: Prisma.UsuarioGroupByArgs<ExtArgs>
            result: $Utils.Optional<UsuarioGroupByOutputType>[]
          }
          count: {
            args: Prisma.UsuarioCountArgs<ExtArgs>
            result: $Utils.Optional<UsuarioCountAggregateOutputType> | number
          }
        }
      }
      Fornecedor: {
        payload: Prisma.$FornecedorPayload<ExtArgs>
        fields: Prisma.FornecedorFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FornecedorFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FornecedorPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FornecedorFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FornecedorPayload>
          }
          findFirst: {
            args: Prisma.FornecedorFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FornecedorPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FornecedorFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FornecedorPayload>
          }
          findMany: {
            args: Prisma.FornecedorFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FornecedorPayload>[]
          }
          create: {
            args: Prisma.FornecedorCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FornecedorPayload>
          }
          createMany: {
            args: Prisma.FornecedorCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.FornecedorDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FornecedorPayload>
          }
          update: {
            args: Prisma.FornecedorUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FornecedorPayload>
          }
          deleteMany: {
            args: Prisma.FornecedorDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FornecedorUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.FornecedorUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FornecedorPayload>
          }
          aggregate: {
            args: Prisma.FornecedorAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFornecedor>
          }
          groupBy: {
            args: Prisma.FornecedorGroupByArgs<ExtArgs>
            result: $Utils.Optional<FornecedorGroupByOutputType>[]
          }
          count: {
            args: Prisma.FornecedorCountArgs<ExtArgs>
            result: $Utils.Optional<FornecedorCountAggregateOutputType> | number
          }
        }
      }
      Solicitacao: {
        payload: Prisma.$SolicitacaoPayload<ExtArgs>
        fields: Prisma.SolicitacaoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SolicitacaoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SolicitacaoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SolicitacaoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SolicitacaoPayload>
          }
          findFirst: {
            args: Prisma.SolicitacaoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SolicitacaoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SolicitacaoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SolicitacaoPayload>
          }
          findMany: {
            args: Prisma.SolicitacaoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SolicitacaoPayload>[]
          }
          create: {
            args: Prisma.SolicitacaoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SolicitacaoPayload>
          }
          createMany: {
            args: Prisma.SolicitacaoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.SolicitacaoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SolicitacaoPayload>
          }
          update: {
            args: Prisma.SolicitacaoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SolicitacaoPayload>
          }
          deleteMany: {
            args: Prisma.SolicitacaoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SolicitacaoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.SolicitacaoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SolicitacaoPayload>
          }
          aggregate: {
            args: Prisma.SolicitacaoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSolicitacao>
          }
          groupBy: {
            args: Prisma.SolicitacaoGroupByArgs<ExtArgs>
            result: $Utils.Optional<SolicitacaoGroupByOutputType>[]
          }
          count: {
            args: Prisma.SolicitacaoCountArgs<ExtArgs>
            result: $Utils.Optional<SolicitacaoCountAggregateOutputType> | number
          }
        }
      }
      ItemSolicitacao: {
        payload: Prisma.$ItemSolicitacaoPayload<ExtArgs>
        fields: Prisma.ItemSolicitacaoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ItemSolicitacaoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemSolicitacaoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ItemSolicitacaoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemSolicitacaoPayload>
          }
          findFirst: {
            args: Prisma.ItemSolicitacaoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemSolicitacaoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ItemSolicitacaoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemSolicitacaoPayload>
          }
          findMany: {
            args: Prisma.ItemSolicitacaoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemSolicitacaoPayload>[]
          }
          create: {
            args: Prisma.ItemSolicitacaoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemSolicitacaoPayload>
          }
          createMany: {
            args: Prisma.ItemSolicitacaoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.ItemSolicitacaoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemSolicitacaoPayload>
          }
          update: {
            args: Prisma.ItemSolicitacaoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemSolicitacaoPayload>
          }
          deleteMany: {
            args: Prisma.ItemSolicitacaoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ItemSolicitacaoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ItemSolicitacaoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ItemSolicitacaoPayload>
          }
          aggregate: {
            args: Prisma.ItemSolicitacaoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateItemSolicitacao>
          }
          groupBy: {
            args: Prisma.ItemSolicitacaoGroupByArgs<ExtArgs>
            result: $Utils.Optional<ItemSolicitacaoGroupByOutputType>[]
          }
          count: {
            args: Prisma.ItemSolicitacaoCountArgs<ExtArgs>
            result: $Utils.Optional<ItemSolicitacaoCountAggregateOutputType> | number
          }
        }
      }
      AnexoSolicitacao: {
        payload: Prisma.$AnexoSolicitacaoPayload<ExtArgs>
        fields: Prisma.AnexoSolicitacaoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AnexoSolicitacaoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnexoSolicitacaoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AnexoSolicitacaoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnexoSolicitacaoPayload>
          }
          findFirst: {
            args: Prisma.AnexoSolicitacaoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnexoSolicitacaoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AnexoSolicitacaoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnexoSolicitacaoPayload>
          }
          findMany: {
            args: Prisma.AnexoSolicitacaoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnexoSolicitacaoPayload>[]
          }
          create: {
            args: Prisma.AnexoSolicitacaoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnexoSolicitacaoPayload>
          }
          createMany: {
            args: Prisma.AnexoSolicitacaoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.AnexoSolicitacaoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnexoSolicitacaoPayload>
          }
          update: {
            args: Prisma.AnexoSolicitacaoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnexoSolicitacaoPayload>
          }
          deleteMany: {
            args: Prisma.AnexoSolicitacaoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AnexoSolicitacaoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.AnexoSolicitacaoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnexoSolicitacaoPayload>
          }
          aggregate: {
            args: Prisma.AnexoSolicitacaoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAnexoSolicitacao>
          }
          groupBy: {
            args: Prisma.AnexoSolicitacaoGroupByArgs<ExtArgs>
            result: $Utils.Optional<AnexoSolicitacaoGroupByOutputType>[]
          }
          count: {
            args: Prisma.AnexoSolicitacaoCountArgs<ExtArgs>
            result: $Utils.Optional<AnexoSolicitacaoCountAggregateOutputType> | number
          }
        }
      }
      Aprovacao: {
        payload: Prisma.$AprovacaoPayload<ExtArgs>
        fields: Prisma.AprovacaoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AprovacaoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AprovacaoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AprovacaoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AprovacaoPayload>
          }
          findFirst: {
            args: Prisma.AprovacaoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AprovacaoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AprovacaoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AprovacaoPayload>
          }
          findMany: {
            args: Prisma.AprovacaoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AprovacaoPayload>[]
          }
          create: {
            args: Prisma.AprovacaoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AprovacaoPayload>
          }
          createMany: {
            args: Prisma.AprovacaoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.AprovacaoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AprovacaoPayload>
          }
          update: {
            args: Prisma.AprovacaoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AprovacaoPayload>
          }
          deleteMany: {
            args: Prisma.AprovacaoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AprovacaoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.AprovacaoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AprovacaoPayload>
          }
          aggregate: {
            args: Prisma.AprovacaoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAprovacao>
          }
          groupBy: {
            args: Prisma.AprovacaoGroupByArgs<ExtArgs>
            result: $Utils.Optional<AprovacaoGroupByOutputType>[]
          }
          count: {
            args: Prisma.AprovacaoCountArgs<ExtArgs>
            result: $Utils.Optional<AprovacaoCountAggregateOutputType> | number
          }
        }
      }
      Cotacao: {
        payload: Prisma.$CotacaoPayload<ExtArgs>
        fields: Prisma.CotacaoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CotacaoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CotacaoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CotacaoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CotacaoPayload>
          }
          findFirst: {
            args: Prisma.CotacaoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CotacaoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CotacaoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CotacaoPayload>
          }
          findMany: {
            args: Prisma.CotacaoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CotacaoPayload>[]
          }
          create: {
            args: Prisma.CotacaoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CotacaoPayload>
          }
          createMany: {
            args: Prisma.CotacaoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.CotacaoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CotacaoPayload>
          }
          update: {
            args: Prisma.CotacaoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CotacaoPayload>
          }
          deleteMany: {
            args: Prisma.CotacaoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CotacaoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.CotacaoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CotacaoPayload>
          }
          aggregate: {
            args: Prisma.CotacaoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCotacao>
          }
          groupBy: {
            args: Prisma.CotacaoGroupByArgs<ExtArgs>
            result: $Utils.Optional<CotacaoGroupByOutputType>[]
          }
          count: {
            args: Prisma.CotacaoCountArgs<ExtArgs>
            result: $Utils.Optional<CotacaoCountAggregateOutputType> | number
          }
        }
      }
      PedidoCompra: {
        payload: Prisma.$PedidoCompraPayload<ExtArgs>
        fields: Prisma.PedidoCompraFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PedidoCompraFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PedidoCompraPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PedidoCompraFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PedidoCompraPayload>
          }
          findFirst: {
            args: Prisma.PedidoCompraFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PedidoCompraPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PedidoCompraFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PedidoCompraPayload>
          }
          findMany: {
            args: Prisma.PedidoCompraFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PedidoCompraPayload>[]
          }
          create: {
            args: Prisma.PedidoCompraCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PedidoCompraPayload>
          }
          createMany: {
            args: Prisma.PedidoCompraCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.PedidoCompraDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PedidoCompraPayload>
          }
          update: {
            args: Prisma.PedidoCompraUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PedidoCompraPayload>
          }
          deleteMany: {
            args: Prisma.PedidoCompraDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PedidoCompraUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PedidoCompraUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PedidoCompraPayload>
          }
          aggregate: {
            args: Prisma.PedidoCompraAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePedidoCompra>
          }
          groupBy: {
            args: Prisma.PedidoCompraGroupByArgs<ExtArgs>
            result: $Utils.Optional<PedidoCompraGroupByOutputType>[]
          }
          count: {
            args: Prisma.PedidoCompraCountArgs<ExtArgs>
            result: $Utils.Optional<PedidoCompraCountAggregateOutputType> | number
          }
        }
      }
      AuthLog: {
        payload: Prisma.$AuthLogPayload<ExtArgs>
        fields: Prisma.AuthLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AuthLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuthLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AuthLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuthLogPayload>
          }
          findFirst: {
            args: Prisma.AuthLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuthLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AuthLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuthLogPayload>
          }
          findMany: {
            args: Prisma.AuthLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuthLogPayload>[]
          }
          create: {
            args: Prisma.AuthLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuthLogPayload>
          }
          createMany: {
            args: Prisma.AuthLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.AuthLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuthLogPayload>
          }
          update: {
            args: Prisma.AuthLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuthLogPayload>
          }
          deleteMany: {
            args: Prisma.AuthLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AuthLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.AuthLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuthLogPayload>
          }
          aggregate: {
            args: Prisma.AuthLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAuthLog>
          }
          groupBy: {
            args: Prisma.AuthLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<AuthLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.AuthLogCountArgs<ExtArgs>
            result: $Utils.Optional<AuthLogCountAggregateOutputType> | number
          }
        }
      }
      Arquivo: {
        payload: Prisma.$ArquivoPayload<ExtArgs>
        fields: Prisma.ArquivoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ArquivoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArquivoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ArquivoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArquivoPayload>
          }
          findFirst: {
            args: Prisma.ArquivoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArquivoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ArquivoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArquivoPayload>
          }
          findMany: {
            args: Prisma.ArquivoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArquivoPayload>[]
          }
          create: {
            args: Prisma.ArquivoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArquivoPayload>
          }
          createMany: {
            args: Prisma.ArquivoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.ArquivoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArquivoPayload>
          }
          update: {
            args: Prisma.ArquivoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArquivoPayload>
          }
          deleteMany: {
            args: Prisma.ArquivoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ArquivoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ArquivoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArquivoPayload>
          }
          aggregate: {
            args: Prisma.ArquivoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateArquivo>
          }
          groupBy: {
            args: Prisma.ArquivoGroupByArgs<ExtArgs>
            result: $Utils.Optional<ArquivoGroupByOutputType>[]
          }
          count: {
            args: Prisma.ArquivoCountArgs<ExtArgs>
            result: $Utils.Optional<ArquivoCountAggregateOutputType> | number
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
  }
  export type GlobalOmitConfig = {
    centrosCusto?: CentrosCustoOmit
    usuario?: UsuarioOmit
    fornecedor?: FornecedorOmit
    solicitacao?: SolicitacaoOmit
    itemSolicitacao?: ItemSolicitacaoOmit
    anexoSolicitacao?: AnexoSolicitacaoOmit
    aprovacao?: AprovacaoOmit
    cotacao?: CotacaoOmit
    pedidoCompra?: PedidoCompraOmit
    authLog?: AuthLogOmit
    arquivo?: ArquivoOmit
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
   * Count Type CentrosCustoCountOutputType
   */

  export type CentrosCustoCountOutputType = {
    usuarios: number
    solicitacoes: number
  }

  export type CentrosCustoCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuarios?: boolean | CentrosCustoCountOutputTypeCountUsuariosArgs
    solicitacoes?: boolean | CentrosCustoCountOutputTypeCountSolicitacoesArgs
  }

  // Custom InputTypes
  /**
   * CentrosCustoCountOutputType without action
   */
  export type CentrosCustoCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CentrosCustoCountOutputType
     */
    select?: CentrosCustoCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CentrosCustoCountOutputType without action
   */
  export type CentrosCustoCountOutputTypeCountUsuariosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UsuarioWhereInput
  }

  /**
   * CentrosCustoCountOutputType without action
   */
  export type CentrosCustoCountOutputTypeCountSolicitacoesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SolicitacaoWhereInput
  }


  /**
   * Count Type UsuarioCountOutputType
   */

  export type UsuarioCountOutputType = {
    solicitacoes_criadas: number
    aprovacoes: number
    pedidos_criados: number
    auth_logs: number
    arquivos: number
  }

  export type UsuarioCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    solicitacoes_criadas?: boolean | UsuarioCountOutputTypeCountSolicitacoes_criadasArgs
    aprovacoes?: boolean | UsuarioCountOutputTypeCountAprovacoesArgs
    pedidos_criados?: boolean | UsuarioCountOutputTypeCountPedidos_criadosArgs
    auth_logs?: boolean | UsuarioCountOutputTypeCountAuth_logsArgs
    arquivos?: boolean | UsuarioCountOutputTypeCountArquivosArgs
  }

  // Custom InputTypes
  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioCountOutputType
     */
    select?: UsuarioCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeCountSolicitacoes_criadasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SolicitacaoWhereInput
  }

  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeCountAprovacoesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AprovacaoWhereInput
  }

  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeCountPedidos_criadosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PedidoCompraWhereInput
  }

  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeCountAuth_logsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AuthLogWhereInput
  }

  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeCountArquivosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArquivoWhereInput
  }


  /**
   * Count Type FornecedorCountOutputType
   */

  export type FornecedorCountOutputType = {
    cotacoes: number
    pedidos: number
  }

  export type FornecedorCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cotacoes?: boolean | FornecedorCountOutputTypeCountCotacoesArgs
    pedidos?: boolean | FornecedorCountOutputTypeCountPedidosArgs
  }

  // Custom InputTypes
  /**
   * FornecedorCountOutputType without action
   */
  export type FornecedorCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FornecedorCountOutputType
     */
    select?: FornecedorCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * FornecedorCountOutputType without action
   */
  export type FornecedorCountOutputTypeCountCotacoesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CotacaoWhereInput
  }

  /**
   * FornecedorCountOutputType without action
   */
  export type FornecedorCountOutputTypeCountPedidosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PedidoCompraWhereInput
  }


  /**
   * Count Type SolicitacaoCountOutputType
   */

  export type SolicitacaoCountOutputType = {
    itens: number
    aprovacoes: number
    cotacoes: number
    pedidos: number
    anexos: number
  }

  export type SolicitacaoCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    itens?: boolean | SolicitacaoCountOutputTypeCountItensArgs
    aprovacoes?: boolean | SolicitacaoCountOutputTypeCountAprovacoesArgs
    cotacoes?: boolean | SolicitacaoCountOutputTypeCountCotacoesArgs
    pedidos?: boolean | SolicitacaoCountOutputTypeCountPedidosArgs
    anexos?: boolean | SolicitacaoCountOutputTypeCountAnexosArgs
  }

  // Custom InputTypes
  /**
   * SolicitacaoCountOutputType without action
   */
  export type SolicitacaoCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SolicitacaoCountOutputType
     */
    select?: SolicitacaoCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * SolicitacaoCountOutputType without action
   */
  export type SolicitacaoCountOutputTypeCountItensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ItemSolicitacaoWhereInput
  }

  /**
   * SolicitacaoCountOutputType without action
   */
  export type SolicitacaoCountOutputTypeCountAprovacoesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AprovacaoWhereInput
  }

  /**
   * SolicitacaoCountOutputType without action
   */
  export type SolicitacaoCountOutputTypeCountCotacoesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CotacaoWhereInput
  }

  /**
   * SolicitacaoCountOutputType without action
   */
  export type SolicitacaoCountOutputTypeCountPedidosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PedidoCompraWhereInput
  }

  /**
   * SolicitacaoCountOutputType without action
   */
  export type SolicitacaoCountOutputTypeCountAnexosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AnexoSolicitacaoWhereInput
  }


  /**
   * Models
   */

  /**
   * Model CentrosCusto
   */

  export type AggregateCentrosCusto = {
    _count: CentrosCustoCountAggregateOutputType | null
    _min: CentrosCustoMinAggregateOutputType | null
    _max: CentrosCustoMaxAggregateOutputType | null
  }

  export type CentrosCustoMinAggregateOutputType = {
    id: string | null
    codigo: string | null
    nome: string | null
    descricao: string | null
    ativo: boolean | null
    data_criacao: Date | null
    data_atualizacao: Date | null
  }

  export type CentrosCustoMaxAggregateOutputType = {
    id: string | null
    codigo: string | null
    nome: string | null
    descricao: string | null
    ativo: boolean | null
    data_criacao: Date | null
    data_atualizacao: Date | null
  }

  export type CentrosCustoCountAggregateOutputType = {
    id: number
    codigo: number
    nome: number
    descricao: number
    ativo: number
    data_criacao: number
    data_atualizacao: number
    _all: number
  }


  export type CentrosCustoMinAggregateInputType = {
    id?: true
    codigo?: true
    nome?: true
    descricao?: true
    ativo?: true
    data_criacao?: true
    data_atualizacao?: true
  }

  export type CentrosCustoMaxAggregateInputType = {
    id?: true
    codigo?: true
    nome?: true
    descricao?: true
    ativo?: true
    data_criacao?: true
    data_atualizacao?: true
  }

  export type CentrosCustoCountAggregateInputType = {
    id?: true
    codigo?: true
    nome?: true
    descricao?: true
    ativo?: true
    data_criacao?: true
    data_atualizacao?: true
    _all?: true
  }

  export type CentrosCustoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CentrosCusto to aggregate.
     */
    where?: CentrosCustoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CentrosCustos to fetch.
     */
    orderBy?: CentrosCustoOrderByWithRelationInput | CentrosCustoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CentrosCustoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CentrosCustos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CentrosCustos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CentrosCustos
    **/
    _count?: true | CentrosCustoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CentrosCustoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CentrosCustoMaxAggregateInputType
  }

  export type GetCentrosCustoAggregateType<T extends CentrosCustoAggregateArgs> = {
        [P in keyof T & keyof AggregateCentrosCusto]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCentrosCusto[P]>
      : GetScalarType<T[P], AggregateCentrosCusto[P]>
  }




  export type CentrosCustoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CentrosCustoWhereInput
    orderBy?: CentrosCustoOrderByWithAggregationInput | CentrosCustoOrderByWithAggregationInput[]
    by: CentrosCustoScalarFieldEnum[] | CentrosCustoScalarFieldEnum
    having?: CentrosCustoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CentrosCustoCountAggregateInputType | true
    _min?: CentrosCustoMinAggregateInputType
    _max?: CentrosCustoMaxAggregateInputType
  }

  export type CentrosCustoGroupByOutputType = {
    id: string
    codigo: string
    nome: string
    descricao: string | null
    ativo: boolean
    data_criacao: Date
    data_atualizacao: Date
    _count: CentrosCustoCountAggregateOutputType | null
    _min: CentrosCustoMinAggregateOutputType | null
    _max: CentrosCustoMaxAggregateOutputType | null
  }

  type GetCentrosCustoGroupByPayload<T extends CentrosCustoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CentrosCustoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CentrosCustoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CentrosCustoGroupByOutputType[P]>
            : GetScalarType<T[P], CentrosCustoGroupByOutputType[P]>
        }
      >
    >


  export type CentrosCustoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    codigo?: boolean
    nome?: boolean
    descricao?: boolean
    ativo?: boolean
    data_criacao?: boolean
    data_atualizacao?: boolean
    usuarios?: boolean | CentrosCusto$usuariosArgs<ExtArgs>
    solicitacoes?: boolean | CentrosCusto$solicitacoesArgs<ExtArgs>
    _count?: boolean | CentrosCustoCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["centrosCusto"]>



  export type CentrosCustoSelectScalar = {
    id?: boolean
    codigo?: boolean
    nome?: boolean
    descricao?: boolean
    ativo?: boolean
    data_criacao?: boolean
    data_atualizacao?: boolean
  }

  export type CentrosCustoOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "codigo" | "nome" | "descricao" | "ativo" | "data_criacao" | "data_atualizacao", ExtArgs["result"]["centrosCusto"]>
  export type CentrosCustoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuarios?: boolean | CentrosCusto$usuariosArgs<ExtArgs>
    solicitacoes?: boolean | CentrosCusto$solicitacoesArgs<ExtArgs>
    _count?: boolean | CentrosCustoCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $CentrosCustoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CentrosCusto"
    objects: {
      usuarios: Prisma.$UsuarioPayload<ExtArgs>[]
      solicitacoes: Prisma.$SolicitacaoPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      codigo: string
      nome: string
      descricao: string | null
      ativo: boolean
      data_criacao: Date
      data_atualizacao: Date
    }, ExtArgs["result"]["centrosCusto"]>
    composites: {}
  }

  type CentrosCustoGetPayload<S extends boolean | null | undefined | CentrosCustoDefaultArgs> = $Result.GetResult<Prisma.$CentrosCustoPayload, S>

  type CentrosCustoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CentrosCustoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CentrosCustoCountAggregateInputType | true
    }

  export interface CentrosCustoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CentrosCusto'], meta: { name: 'CentrosCusto' } }
    /**
     * Find zero or one CentrosCusto that matches the filter.
     * @param {CentrosCustoFindUniqueArgs} args - Arguments to find a CentrosCusto
     * @example
     * // Get one CentrosCusto
     * const centrosCusto = await prisma.centrosCusto.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CentrosCustoFindUniqueArgs>(args: SelectSubset<T, CentrosCustoFindUniqueArgs<ExtArgs>>): Prisma__CentrosCustoClient<$Result.GetResult<Prisma.$CentrosCustoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CentrosCusto that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CentrosCustoFindUniqueOrThrowArgs} args - Arguments to find a CentrosCusto
     * @example
     * // Get one CentrosCusto
     * const centrosCusto = await prisma.centrosCusto.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CentrosCustoFindUniqueOrThrowArgs>(args: SelectSubset<T, CentrosCustoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CentrosCustoClient<$Result.GetResult<Prisma.$CentrosCustoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CentrosCusto that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CentrosCustoFindFirstArgs} args - Arguments to find a CentrosCusto
     * @example
     * // Get one CentrosCusto
     * const centrosCusto = await prisma.centrosCusto.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CentrosCustoFindFirstArgs>(args?: SelectSubset<T, CentrosCustoFindFirstArgs<ExtArgs>>): Prisma__CentrosCustoClient<$Result.GetResult<Prisma.$CentrosCustoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CentrosCusto that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CentrosCustoFindFirstOrThrowArgs} args - Arguments to find a CentrosCusto
     * @example
     * // Get one CentrosCusto
     * const centrosCusto = await prisma.centrosCusto.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CentrosCustoFindFirstOrThrowArgs>(args?: SelectSubset<T, CentrosCustoFindFirstOrThrowArgs<ExtArgs>>): Prisma__CentrosCustoClient<$Result.GetResult<Prisma.$CentrosCustoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CentrosCustos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CentrosCustoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CentrosCustos
     * const centrosCustos = await prisma.centrosCusto.findMany()
     * 
     * // Get first 10 CentrosCustos
     * const centrosCustos = await prisma.centrosCusto.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const centrosCustoWithIdOnly = await prisma.centrosCusto.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CentrosCustoFindManyArgs>(args?: SelectSubset<T, CentrosCustoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CentrosCustoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CentrosCusto.
     * @param {CentrosCustoCreateArgs} args - Arguments to create a CentrosCusto.
     * @example
     * // Create one CentrosCusto
     * const CentrosCusto = await prisma.centrosCusto.create({
     *   data: {
     *     // ... data to create a CentrosCusto
     *   }
     * })
     * 
     */
    create<T extends CentrosCustoCreateArgs>(args: SelectSubset<T, CentrosCustoCreateArgs<ExtArgs>>): Prisma__CentrosCustoClient<$Result.GetResult<Prisma.$CentrosCustoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CentrosCustos.
     * @param {CentrosCustoCreateManyArgs} args - Arguments to create many CentrosCustos.
     * @example
     * // Create many CentrosCustos
     * const centrosCusto = await prisma.centrosCusto.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CentrosCustoCreateManyArgs>(args?: SelectSubset<T, CentrosCustoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a CentrosCusto.
     * @param {CentrosCustoDeleteArgs} args - Arguments to delete one CentrosCusto.
     * @example
     * // Delete one CentrosCusto
     * const CentrosCusto = await prisma.centrosCusto.delete({
     *   where: {
     *     // ... filter to delete one CentrosCusto
     *   }
     * })
     * 
     */
    delete<T extends CentrosCustoDeleteArgs>(args: SelectSubset<T, CentrosCustoDeleteArgs<ExtArgs>>): Prisma__CentrosCustoClient<$Result.GetResult<Prisma.$CentrosCustoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CentrosCusto.
     * @param {CentrosCustoUpdateArgs} args - Arguments to update one CentrosCusto.
     * @example
     * // Update one CentrosCusto
     * const centrosCusto = await prisma.centrosCusto.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CentrosCustoUpdateArgs>(args: SelectSubset<T, CentrosCustoUpdateArgs<ExtArgs>>): Prisma__CentrosCustoClient<$Result.GetResult<Prisma.$CentrosCustoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CentrosCustos.
     * @param {CentrosCustoDeleteManyArgs} args - Arguments to filter CentrosCustos to delete.
     * @example
     * // Delete a few CentrosCustos
     * const { count } = await prisma.centrosCusto.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CentrosCustoDeleteManyArgs>(args?: SelectSubset<T, CentrosCustoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CentrosCustos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CentrosCustoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CentrosCustos
     * const centrosCusto = await prisma.centrosCusto.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CentrosCustoUpdateManyArgs>(args: SelectSubset<T, CentrosCustoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one CentrosCusto.
     * @param {CentrosCustoUpsertArgs} args - Arguments to update or create a CentrosCusto.
     * @example
     * // Update or create a CentrosCusto
     * const centrosCusto = await prisma.centrosCusto.upsert({
     *   create: {
     *     // ... data to create a CentrosCusto
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CentrosCusto we want to update
     *   }
     * })
     */
    upsert<T extends CentrosCustoUpsertArgs>(args: SelectSubset<T, CentrosCustoUpsertArgs<ExtArgs>>): Prisma__CentrosCustoClient<$Result.GetResult<Prisma.$CentrosCustoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CentrosCustos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CentrosCustoCountArgs} args - Arguments to filter CentrosCustos to count.
     * @example
     * // Count the number of CentrosCustos
     * const count = await prisma.centrosCusto.count({
     *   where: {
     *     // ... the filter for the CentrosCustos we want to count
     *   }
     * })
    **/
    count<T extends CentrosCustoCountArgs>(
      args?: Subset<T, CentrosCustoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CentrosCustoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CentrosCusto.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CentrosCustoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CentrosCustoAggregateArgs>(args: Subset<T, CentrosCustoAggregateArgs>): Prisma.PrismaPromise<GetCentrosCustoAggregateType<T>>

    /**
     * Group by CentrosCusto.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CentrosCustoGroupByArgs} args - Group by arguments.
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
      T extends CentrosCustoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CentrosCustoGroupByArgs['orderBy'] }
        : { orderBy?: CentrosCustoGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, CentrosCustoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCentrosCustoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CentrosCusto model
   */
  readonly fields: CentrosCustoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CentrosCusto.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CentrosCustoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    usuarios<T extends CentrosCusto$usuariosArgs<ExtArgs> = {}>(args?: Subset<T, CentrosCusto$usuariosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    solicitacoes<T extends CentrosCusto$solicitacoesArgs<ExtArgs> = {}>(args?: Subset<T, CentrosCusto$solicitacoesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SolicitacaoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the CentrosCusto model
   */
  interface CentrosCustoFieldRefs {
    readonly id: FieldRef<"CentrosCusto", 'String'>
    readonly codigo: FieldRef<"CentrosCusto", 'String'>
    readonly nome: FieldRef<"CentrosCusto", 'String'>
    readonly descricao: FieldRef<"CentrosCusto", 'String'>
    readonly ativo: FieldRef<"CentrosCusto", 'Boolean'>
    readonly data_criacao: FieldRef<"CentrosCusto", 'DateTime'>
    readonly data_atualizacao: FieldRef<"CentrosCusto", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CentrosCusto findUnique
   */
  export type CentrosCustoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CentrosCusto
     */
    select?: CentrosCustoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CentrosCusto
     */
    omit?: CentrosCustoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentrosCustoInclude<ExtArgs> | null
    /**
     * Filter, which CentrosCusto to fetch.
     */
    where: CentrosCustoWhereUniqueInput
  }

  /**
   * CentrosCusto findUniqueOrThrow
   */
  export type CentrosCustoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CentrosCusto
     */
    select?: CentrosCustoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CentrosCusto
     */
    omit?: CentrosCustoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentrosCustoInclude<ExtArgs> | null
    /**
     * Filter, which CentrosCusto to fetch.
     */
    where: CentrosCustoWhereUniqueInput
  }

  /**
   * CentrosCusto findFirst
   */
  export type CentrosCustoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CentrosCusto
     */
    select?: CentrosCustoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CentrosCusto
     */
    omit?: CentrosCustoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentrosCustoInclude<ExtArgs> | null
    /**
     * Filter, which CentrosCusto to fetch.
     */
    where?: CentrosCustoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CentrosCustos to fetch.
     */
    orderBy?: CentrosCustoOrderByWithRelationInput | CentrosCustoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CentrosCustos.
     */
    cursor?: CentrosCustoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CentrosCustos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CentrosCustos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CentrosCustos.
     */
    distinct?: CentrosCustoScalarFieldEnum | CentrosCustoScalarFieldEnum[]
  }

  /**
   * CentrosCusto findFirstOrThrow
   */
  export type CentrosCustoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CentrosCusto
     */
    select?: CentrosCustoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CentrosCusto
     */
    omit?: CentrosCustoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentrosCustoInclude<ExtArgs> | null
    /**
     * Filter, which CentrosCusto to fetch.
     */
    where?: CentrosCustoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CentrosCustos to fetch.
     */
    orderBy?: CentrosCustoOrderByWithRelationInput | CentrosCustoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CentrosCustos.
     */
    cursor?: CentrosCustoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CentrosCustos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CentrosCustos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CentrosCustos.
     */
    distinct?: CentrosCustoScalarFieldEnum | CentrosCustoScalarFieldEnum[]
  }

  /**
   * CentrosCusto findMany
   */
  export type CentrosCustoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CentrosCusto
     */
    select?: CentrosCustoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CentrosCusto
     */
    omit?: CentrosCustoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentrosCustoInclude<ExtArgs> | null
    /**
     * Filter, which CentrosCustos to fetch.
     */
    where?: CentrosCustoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CentrosCustos to fetch.
     */
    orderBy?: CentrosCustoOrderByWithRelationInput | CentrosCustoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CentrosCustos.
     */
    cursor?: CentrosCustoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CentrosCustos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CentrosCustos.
     */
    skip?: number
    distinct?: CentrosCustoScalarFieldEnum | CentrosCustoScalarFieldEnum[]
  }

  /**
   * CentrosCusto create
   */
  export type CentrosCustoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CentrosCusto
     */
    select?: CentrosCustoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CentrosCusto
     */
    omit?: CentrosCustoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentrosCustoInclude<ExtArgs> | null
    /**
     * The data needed to create a CentrosCusto.
     */
    data: XOR<CentrosCustoCreateInput, CentrosCustoUncheckedCreateInput>
  }

  /**
   * CentrosCusto createMany
   */
  export type CentrosCustoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CentrosCustos.
     */
    data: CentrosCustoCreateManyInput | CentrosCustoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CentrosCusto update
   */
  export type CentrosCustoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CentrosCusto
     */
    select?: CentrosCustoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CentrosCusto
     */
    omit?: CentrosCustoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentrosCustoInclude<ExtArgs> | null
    /**
     * The data needed to update a CentrosCusto.
     */
    data: XOR<CentrosCustoUpdateInput, CentrosCustoUncheckedUpdateInput>
    /**
     * Choose, which CentrosCusto to update.
     */
    where: CentrosCustoWhereUniqueInput
  }

  /**
   * CentrosCusto updateMany
   */
  export type CentrosCustoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CentrosCustos.
     */
    data: XOR<CentrosCustoUpdateManyMutationInput, CentrosCustoUncheckedUpdateManyInput>
    /**
     * Filter which CentrosCustos to update
     */
    where?: CentrosCustoWhereInput
    /**
     * Limit how many CentrosCustos to update.
     */
    limit?: number
  }

  /**
   * CentrosCusto upsert
   */
  export type CentrosCustoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CentrosCusto
     */
    select?: CentrosCustoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CentrosCusto
     */
    omit?: CentrosCustoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentrosCustoInclude<ExtArgs> | null
    /**
     * The filter to search for the CentrosCusto to update in case it exists.
     */
    where: CentrosCustoWhereUniqueInput
    /**
     * In case the CentrosCusto found by the `where` argument doesn't exist, create a new CentrosCusto with this data.
     */
    create: XOR<CentrosCustoCreateInput, CentrosCustoUncheckedCreateInput>
    /**
     * In case the CentrosCusto was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CentrosCustoUpdateInput, CentrosCustoUncheckedUpdateInput>
  }

  /**
   * CentrosCusto delete
   */
  export type CentrosCustoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CentrosCusto
     */
    select?: CentrosCustoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CentrosCusto
     */
    omit?: CentrosCustoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentrosCustoInclude<ExtArgs> | null
    /**
     * Filter which CentrosCusto to delete.
     */
    where: CentrosCustoWhereUniqueInput
  }

  /**
   * CentrosCusto deleteMany
   */
  export type CentrosCustoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CentrosCustos to delete
     */
    where?: CentrosCustoWhereInput
    /**
     * Limit how many CentrosCustos to delete.
     */
    limit?: number
  }

  /**
   * CentrosCusto.usuarios
   */
  export type CentrosCusto$usuariosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    where?: UsuarioWhereInput
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    cursor?: UsuarioWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UsuarioScalarFieldEnum | UsuarioScalarFieldEnum[]
  }

  /**
   * CentrosCusto.solicitacoes
   */
  export type CentrosCusto$solicitacoesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Solicitacao
     */
    select?: SolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Solicitacao
     */
    omit?: SolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SolicitacaoInclude<ExtArgs> | null
    where?: SolicitacaoWhereInput
    orderBy?: SolicitacaoOrderByWithRelationInput | SolicitacaoOrderByWithRelationInput[]
    cursor?: SolicitacaoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SolicitacaoScalarFieldEnum | SolicitacaoScalarFieldEnum[]
  }

  /**
   * CentrosCusto without action
   */
  export type CentrosCustoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CentrosCusto
     */
    select?: CentrosCustoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CentrosCusto
     */
    omit?: CentrosCustoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CentrosCustoInclude<ExtArgs> | null
  }


  /**
   * Model Usuario
   */

  export type AggregateUsuario = {
    _count: UsuarioCountAggregateOutputType | null
    _min: UsuarioMinAggregateOutputType | null
    _max: UsuarioMaxAggregateOutputType | null
  }

  export type UsuarioMinAggregateOutputType = {
    id: string | null
    email: string | null
    nome_completo: string | null
    password_hash: string | null
    telefone: string | null
    departamento: string | null
    papel: $Enums.Role | null
    centro_custo_id: string | null
    ativo: boolean | null
    data_criacao: Date | null
    data_atualizacao: Date | null
  }

  export type UsuarioMaxAggregateOutputType = {
    id: string | null
    email: string | null
    nome_completo: string | null
    password_hash: string | null
    telefone: string | null
    departamento: string | null
    papel: $Enums.Role | null
    centro_custo_id: string | null
    ativo: boolean | null
    data_criacao: Date | null
    data_atualizacao: Date | null
  }

  export type UsuarioCountAggregateOutputType = {
    id: number
    email: number
    nome_completo: number
    password_hash: number
    telefone: number
    departamento: number
    papel: number
    centro_custo_id: number
    ativo: number
    data_criacao: number
    data_atualizacao: number
    _all: number
  }


  export type UsuarioMinAggregateInputType = {
    id?: true
    email?: true
    nome_completo?: true
    password_hash?: true
    telefone?: true
    departamento?: true
    papel?: true
    centro_custo_id?: true
    ativo?: true
    data_criacao?: true
    data_atualizacao?: true
  }

  export type UsuarioMaxAggregateInputType = {
    id?: true
    email?: true
    nome_completo?: true
    password_hash?: true
    telefone?: true
    departamento?: true
    papel?: true
    centro_custo_id?: true
    ativo?: true
    data_criacao?: true
    data_atualizacao?: true
  }

  export type UsuarioCountAggregateInputType = {
    id?: true
    email?: true
    nome_completo?: true
    password_hash?: true
    telefone?: true
    departamento?: true
    papel?: true
    centro_custo_id?: true
    ativo?: true
    data_criacao?: true
    data_atualizacao?: true
    _all?: true
  }

  export type UsuarioAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Usuario to aggregate.
     */
    where?: UsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Usuarios to fetch.
     */
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Usuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Usuarios
    **/
    _count?: true | UsuarioCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UsuarioMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UsuarioMaxAggregateInputType
  }

  export type GetUsuarioAggregateType<T extends UsuarioAggregateArgs> = {
        [P in keyof T & keyof AggregateUsuario]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUsuario[P]>
      : GetScalarType<T[P], AggregateUsuario[P]>
  }




  export type UsuarioGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UsuarioWhereInput
    orderBy?: UsuarioOrderByWithAggregationInput | UsuarioOrderByWithAggregationInput[]
    by: UsuarioScalarFieldEnum[] | UsuarioScalarFieldEnum
    having?: UsuarioScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UsuarioCountAggregateInputType | true
    _min?: UsuarioMinAggregateInputType
    _max?: UsuarioMaxAggregateInputType
  }

  export type UsuarioGroupByOutputType = {
    id: string
    email: string
    nome_completo: string
    password_hash: string | null
    telefone: string | null
    departamento: string | null
    papel: $Enums.Role
    centro_custo_id: string
    ativo: boolean
    data_criacao: Date
    data_atualizacao: Date
    _count: UsuarioCountAggregateOutputType | null
    _min: UsuarioMinAggregateOutputType | null
    _max: UsuarioMaxAggregateOutputType | null
  }

  type GetUsuarioGroupByPayload<T extends UsuarioGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UsuarioGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UsuarioGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UsuarioGroupByOutputType[P]>
            : GetScalarType<T[P], UsuarioGroupByOutputType[P]>
        }
      >
    >


  export type UsuarioSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    nome_completo?: boolean
    password_hash?: boolean
    telefone?: boolean
    departamento?: boolean
    papel?: boolean
    centro_custo_id?: boolean
    ativo?: boolean
    data_criacao?: boolean
    data_atualizacao?: boolean
    centro_custo?: boolean | CentrosCustoDefaultArgs<ExtArgs>
    solicitacoes_criadas?: boolean | Usuario$solicitacoes_criadasArgs<ExtArgs>
    aprovacoes?: boolean | Usuario$aprovacoesArgs<ExtArgs>
    pedidos_criados?: boolean | Usuario$pedidos_criadosArgs<ExtArgs>
    auth_logs?: boolean | Usuario$auth_logsArgs<ExtArgs>
    arquivos?: boolean | Usuario$arquivosArgs<ExtArgs>
    _count?: boolean | UsuarioCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["usuario"]>



  export type UsuarioSelectScalar = {
    id?: boolean
    email?: boolean
    nome_completo?: boolean
    password_hash?: boolean
    telefone?: boolean
    departamento?: boolean
    papel?: boolean
    centro_custo_id?: boolean
    ativo?: boolean
    data_criacao?: boolean
    data_atualizacao?: boolean
  }

  export type UsuarioOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "nome_completo" | "password_hash" | "telefone" | "departamento" | "papel" | "centro_custo_id" | "ativo" | "data_criacao" | "data_atualizacao", ExtArgs["result"]["usuario"]>
  export type UsuarioInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    centro_custo?: boolean | CentrosCustoDefaultArgs<ExtArgs>
    solicitacoes_criadas?: boolean | Usuario$solicitacoes_criadasArgs<ExtArgs>
    aprovacoes?: boolean | Usuario$aprovacoesArgs<ExtArgs>
    pedidos_criados?: boolean | Usuario$pedidos_criadosArgs<ExtArgs>
    auth_logs?: boolean | Usuario$auth_logsArgs<ExtArgs>
    arquivos?: boolean | Usuario$arquivosArgs<ExtArgs>
    _count?: boolean | UsuarioCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $UsuarioPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Usuario"
    objects: {
      centro_custo: Prisma.$CentrosCustoPayload<ExtArgs>
      solicitacoes_criadas: Prisma.$SolicitacaoPayload<ExtArgs>[]
      aprovacoes: Prisma.$AprovacaoPayload<ExtArgs>[]
      pedidos_criados: Prisma.$PedidoCompraPayload<ExtArgs>[]
      auth_logs: Prisma.$AuthLogPayload<ExtArgs>[]
      arquivos: Prisma.$ArquivoPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      nome_completo: string
      password_hash: string | null
      telefone: string | null
      departamento: string | null
      papel: $Enums.Role
      centro_custo_id: string
      ativo: boolean
      data_criacao: Date
      data_atualizacao: Date
    }, ExtArgs["result"]["usuario"]>
    composites: {}
  }

  type UsuarioGetPayload<S extends boolean | null | undefined | UsuarioDefaultArgs> = $Result.GetResult<Prisma.$UsuarioPayload, S>

  type UsuarioCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UsuarioFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UsuarioCountAggregateInputType | true
    }

  export interface UsuarioDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Usuario'], meta: { name: 'Usuario' } }
    /**
     * Find zero or one Usuario that matches the filter.
     * @param {UsuarioFindUniqueArgs} args - Arguments to find a Usuario
     * @example
     * // Get one Usuario
     * const usuario = await prisma.usuario.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UsuarioFindUniqueArgs>(args: SelectSubset<T, UsuarioFindUniqueArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Usuario that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UsuarioFindUniqueOrThrowArgs} args - Arguments to find a Usuario
     * @example
     * // Get one Usuario
     * const usuario = await prisma.usuario.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UsuarioFindUniqueOrThrowArgs>(args: SelectSubset<T, UsuarioFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Usuario that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioFindFirstArgs} args - Arguments to find a Usuario
     * @example
     * // Get one Usuario
     * const usuario = await prisma.usuario.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UsuarioFindFirstArgs>(args?: SelectSubset<T, UsuarioFindFirstArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Usuario that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioFindFirstOrThrowArgs} args - Arguments to find a Usuario
     * @example
     * // Get one Usuario
     * const usuario = await prisma.usuario.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UsuarioFindFirstOrThrowArgs>(args?: SelectSubset<T, UsuarioFindFirstOrThrowArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Usuarios that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Usuarios
     * const usuarios = await prisma.usuario.findMany()
     * 
     * // Get first 10 Usuarios
     * const usuarios = await prisma.usuario.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const usuarioWithIdOnly = await prisma.usuario.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UsuarioFindManyArgs>(args?: SelectSubset<T, UsuarioFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Usuario.
     * @param {UsuarioCreateArgs} args - Arguments to create a Usuario.
     * @example
     * // Create one Usuario
     * const Usuario = await prisma.usuario.create({
     *   data: {
     *     // ... data to create a Usuario
     *   }
     * })
     * 
     */
    create<T extends UsuarioCreateArgs>(args: SelectSubset<T, UsuarioCreateArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Usuarios.
     * @param {UsuarioCreateManyArgs} args - Arguments to create many Usuarios.
     * @example
     * // Create many Usuarios
     * const usuario = await prisma.usuario.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UsuarioCreateManyArgs>(args?: SelectSubset<T, UsuarioCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Usuario.
     * @param {UsuarioDeleteArgs} args - Arguments to delete one Usuario.
     * @example
     * // Delete one Usuario
     * const Usuario = await prisma.usuario.delete({
     *   where: {
     *     // ... filter to delete one Usuario
     *   }
     * })
     * 
     */
    delete<T extends UsuarioDeleteArgs>(args: SelectSubset<T, UsuarioDeleteArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Usuario.
     * @param {UsuarioUpdateArgs} args - Arguments to update one Usuario.
     * @example
     * // Update one Usuario
     * const usuario = await prisma.usuario.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UsuarioUpdateArgs>(args: SelectSubset<T, UsuarioUpdateArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Usuarios.
     * @param {UsuarioDeleteManyArgs} args - Arguments to filter Usuarios to delete.
     * @example
     * // Delete a few Usuarios
     * const { count } = await prisma.usuario.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UsuarioDeleteManyArgs>(args?: SelectSubset<T, UsuarioDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Usuarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Usuarios
     * const usuario = await prisma.usuario.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UsuarioUpdateManyArgs>(args: SelectSubset<T, UsuarioUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Usuario.
     * @param {UsuarioUpsertArgs} args - Arguments to update or create a Usuario.
     * @example
     * // Update or create a Usuario
     * const usuario = await prisma.usuario.upsert({
     *   create: {
     *     // ... data to create a Usuario
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Usuario we want to update
     *   }
     * })
     */
    upsert<T extends UsuarioUpsertArgs>(args: SelectSubset<T, UsuarioUpsertArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Usuarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioCountArgs} args - Arguments to filter Usuarios to count.
     * @example
     * // Count the number of Usuarios
     * const count = await prisma.usuario.count({
     *   where: {
     *     // ... the filter for the Usuarios we want to count
     *   }
     * })
    **/
    count<T extends UsuarioCountArgs>(
      args?: Subset<T, UsuarioCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UsuarioCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Usuario.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends UsuarioAggregateArgs>(args: Subset<T, UsuarioAggregateArgs>): Prisma.PrismaPromise<GetUsuarioAggregateType<T>>

    /**
     * Group by Usuario.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioGroupByArgs} args - Group by arguments.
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
      T extends UsuarioGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UsuarioGroupByArgs['orderBy'] }
        : { orderBy?: UsuarioGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, UsuarioGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUsuarioGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Usuario model
   */
  readonly fields: UsuarioFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Usuario.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UsuarioClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    centro_custo<T extends CentrosCustoDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CentrosCustoDefaultArgs<ExtArgs>>): Prisma__CentrosCustoClient<$Result.GetResult<Prisma.$CentrosCustoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    solicitacoes_criadas<T extends Usuario$solicitacoes_criadasArgs<ExtArgs> = {}>(args?: Subset<T, Usuario$solicitacoes_criadasArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SolicitacaoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    aprovacoes<T extends Usuario$aprovacoesArgs<ExtArgs> = {}>(args?: Subset<T, Usuario$aprovacoesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AprovacaoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    pedidos_criados<T extends Usuario$pedidos_criadosArgs<ExtArgs> = {}>(args?: Subset<T, Usuario$pedidos_criadosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PedidoCompraPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    auth_logs<T extends Usuario$auth_logsArgs<ExtArgs> = {}>(args?: Subset<T, Usuario$auth_logsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuthLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    arquivos<T extends Usuario$arquivosArgs<ExtArgs> = {}>(args?: Subset<T, Usuario$arquivosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArquivoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Usuario model
   */
  interface UsuarioFieldRefs {
    readonly id: FieldRef<"Usuario", 'String'>
    readonly email: FieldRef<"Usuario", 'String'>
    readonly nome_completo: FieldRef<"Usuario", 'String'>
    readonly password_hash: FieldRef<"Usuario", 'String'>
    readonly telefone: FieldRef<"Usuario", 'String'>
    readonly departamento: FieldRef<"Usuario", 'String'>
    readonly papel: FieldRef<"Usuario", 'Role'>
    readonly centro_custo_id: FieldRef<"Usuario", 'String'>
    readonly ativo: FieldRef<"Usuario", 'Boolean'>
    readonly data_criacao: FieldRef<"Usuario", 'DateTime'>
    readonly data_atualizacao: FieldRef<"Usuario", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Usuario findUnique
   */
  export type UsuarioFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuario to fetch.
     */
    where: UsuarioWhereUniqueInput
  }

  /**
   * Usuario findUniqueOrThrow
   */
  export type UsuarioFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuario to fetch.
     */
    where: UsuarioWhereUniqueInput
  }

  /**
   * Usuario findFirst
   */
  export type UsuarioFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuario to fetch.
     */
    where?: UsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Usuarios to fetch.
     */
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Usuarios.
     */
    cursor?: UsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Usuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Usuarios.
     */
    distinct?: UsuarioScalarFieldEnum | UsuarioScalarFieldEnum[]
  }

  /**
   * Usuario findFirstOrThrow
   */
  export type UsuarioFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuario to fetch.
     */
    where?: UsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Usuarios to fetch.
     */
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Usuarios.
     */
    cursor?: UsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Usuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Usuarios.
     */
    distinct?: UsuarioScalarFieldEnum | UsuarioScalarFieldEnum[]
  }

  /**
   * Usuario findMany
   */
  export type UsuarioFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuarios to fetch.
     */
    where?: UsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Usuarios to fetch.
     */
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Usuarios.
     */
    cursor?: UsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Usuarios.
     */
    skip?: number
    distinct?: UsuarioScalarFieldEnum | UsuarioScalarFieldEnum[]
  }

  /**
   * Usuario create
   */
  export type UsuarioCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * The data needed to create a Usuario.
     */
    data: XOR<UsuarioCreateInput, UsuarioUncheckedCreateInput>
  }

  /**
   * Usuario createMany
   */
  export type UsuarioCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Usuarios.
     */
    data: UsuarioCreateManyInput | UsuarioCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Usuario update
   */
  export type UsuarioUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * The data needed to update a Usuario.
     */
    data: XOR<UsuarioUpdateInput, UsuarioUncheckedUpdateInput>
    /**
     * Choose, which Usuario to update.
     */
    where: UsuarioWhereUniqueInput
  }

  /**
   * Usuario updateMany
   */
  export type UsuarioUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Usuarios.
     */
    data: XOR<UsuarioUpdateManyMutationInput, UsuarioUncheckedUpdateManyInput>
    /**
     * Filter which Usuarios to update
     */
    where?: UsuarioWhereInput
    /**
     * Limit how many Usuarios to update.
     */
    limit?: number
  }

  /**
   * Usuario upsert
   */
  export type UsuarioUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * The filter to search for the Usuario to update in case it exists.
     */
    where: UsuarioWhereUniqueInput
    /**
     * In case the Usuario found by the `where` argument doesn't exist, create a new Usuario with this data.
     */
    create: XOR<UsuarioCreateInput, UsuarioUncheckedCreateInput>
    /**
     * In case the Usuario was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UsuarioUpdateInput, UsuarioUncheckedUpdateInput>
  }

  /**
   * Usuario delete
   */
  export type UsuarioDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter which Usuario to delete.
     */
    where: UsuarioWhereUniqueInput
  }

  /**
   * Usuario deleteMany
   */
  export type UsuarioDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Usuarios to delete
     */
    where?: UsuarioWhereInput
    /**
     * Limit how many Usuarios to delete.
     */
    limit?: number
  }

  /**
   * Usuario.solicitacoes_criadas
   */
  export type Usuario$solicitacoes_criadasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Solicitacao
     */
    select?: SolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Solicitacao
     */
    omit?: SolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SolicitacaoInclude<ExtArgs> | null
    where?: SolicitacaoWhereInput
    orderBy?: SolicitacaoOrderByWithRelationInput | SolicitacaoOrderByWithRelationInput[]
    cursor?: SolicitacaoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SolicitacaoScalarFieldEnum | SolicitacaoScalarFieldEnum[]
  }

  /**
   * Usuario.aprovacoes
   */
  export type Usuario$aprovacoesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Aprovacao
     */
    select?: AprovacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Aprovacao
     */
    omit?: AprovacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AprovacaoInclude<ExtArgs> | null
    where?: AprovacaoWhereInput
    orderBy?: AprovacaoOrderByWithRelationInput | AprovacaoOrderByWithRelationInput[]
    cursor?: AprovacaoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AprovacaoScalarFieldEnum | AprovacaoScalarFieldEnum[]
  }

  /**
   * Usuario.pedidos_criados
   */
  export type Usuario$pedidos_criadosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PedidoCompra
     */
    select?: PedidoCompraSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PedidoCompra
     */
    omit?: PedidoCompraOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PedidoCompraInclude<ExtArgs> | null
    where?: PedidoCompraWhereInput
    orderBy?: PedidoCompraOrderByWithRelationInput | PedidoCompraOrderByWithRelationInput[]
    cursor?: PedidoCompraWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PedidoCompraScalarFieldEnum | PedidoCompraScalarFieldEnum[]
  }

  /**
   * Usuario.auth_logs
   */
  export type Usuario$auth_logsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthLog
     */
    select?: AuthLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuthLog
     */
    omit?: AuthLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuthLogInclude<ExtArgs> | null
    where?: AuthLogWhereInput
    orderBy?: AuthLogOrderByWithRelationInput | AuthLogOrderByWithRelationInput[]
    cursor?: AuthLogWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AuthLogScalarFieldEnum | AuthLogScalarFieldEnum[]
  }

  /**
   * Usuario.arquivos
   */
  export type Usuario$arquivosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Arquivo
     */
    select?: ArquivoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Arquivo
     */
    omit?: ArquivoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArquivoInclude<ExtArgs> | null
    where?: ArquivoWhereInput
    orderBy?: ArquivoOrderByWithRelationInput | ArquivoOrderByWithRelationInput[]
    cursor?: ArquivoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ArquivoScalarFieldEnum | ArquivoScalarFieldEnum[]
  }

  /**
   * Usuario without action
   */
  export type UsuarioDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
  }


  /**
   * Model Fornecedor
   */

  export type AggregateFornecedor = {
    _count: FornecedorCountAggregateOutputType | null
    _min: FornecedorMinAggregateOutputType | null
    _max: FornecedorMaxAggregateOutputType | null
  }

  export type FornecedorMinAggregateOutputType = {
    id: string | null
    nome_empresa: string | null
    cnpj: string | null
    email: string | null
    telefone: string | null
    endereco: string | null
    cidade: string | null
    estado: string | null
    cep: string | null
    contato_nome: string | null
    contato_cargo: string | null
    ativo: boolean | null
    data_criacao: Date | null
    data_atualizacao: Date | null
  }

  export type FornecedorMaxAggregateOutputType = {
    id: string | null
    nome_empresa: string | null
    cnpj: string | null
    email: string | null
    telefone: string | null
    endereco: string | null
    cidade: string | null
    estado: string | null
    cep: string | null
    contato_nome: string | null
    contato_cargo: string | null
    ativo: boolean | null
    data_criacao: Date | null
    data_atualizacao: Date | null
  }

  export type FornecedorCountAggregateOutputType = {
    id: number
    nome_empresa: number
    cnpj: number
    email: number
    telefone: number
    endereco: number
    cidade: number
    estado: number
    cep: number
    contato_nome: number
    contato_cargo: number
    ativo: number
    data_criacao: number
    data_atualizacao: number
    _all: number
  }


  export type FornecedorMinAggregateInputType = {
    id?: true
    nome_empresa?: true
    cnpj?: true
    email?: true
    telefone?: true
    endereco?: true
    cidade?: true
    estado?: true
    cep?: true
    contato_nome?: true
    contato_cargo?: true
    ativo?: true
    data_criacao?: true
    data_atualizacao?: true
  }

  export type FornecedorMaxAggregateInputType = {
    id?: true
    nome_empresa?: true
    cnpj?: true
    email?: true
    telefone?: true
    endereco?: true
    cidade?: true
    estado?: true
    cep?: true
    contato_nome?: true
    contato_cargo?: true
    ativo?: true
    data_criacao?: true
    data_atualizacao?: true
  }

  export type FornecedorCountAggregateInputType = {
    id?: true
    nome_empresa?: true
    cnpj?: true
    email?: true
    telefone?: true
    endereco?: true
    cidade?: true
    estado?: true
    cep?: true
    contato_nome?: true
    contato_cargo?: true
    ativo?: true
    data_criacao?: true
    data_atualizacao?: true
    _all?: true
  }

  export type FornecedorAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Fornecedor to aggregate.
     */
    where?: FornecedorWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fornecedors to fetch.
     */
    orderBy?: FornecedorOrderByWithRelationInput | FornecedorOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FornecedorWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fornecedors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fornecedors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Fornecedors
    **/
    _count?: true | FornecedorCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FornecedorMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FornecedorMaxAggregateInputType
  }

  export type GetFornecedorAggregateType<T extends FornecedorAggregateArgs> = {
        [P in keyof T & keyof AggregateFornecedor]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFornecedor[P]>
      : GetScalarType<T[P], AggregateFornecedor[P]>
  }




  export type FornecedorGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FornecedorWhereInput
    orderBy?: FornecedorOrderByWithAggregationInput | FornecedorOrderByWithAggregationInput[]
    by: FornecedorScalarFieldEnum[] | FornecedorScalarFieldEnum
    having?: FornecedorScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FornecedorCountAggregateInputType | true
    _min?: FornecedorMinAggregateInputType
    _max?: FornecedorMaxAggregateInputType
  }

  export type FornecedorGroupByOutputType = {
    id: string
    nome_empresa: string
    cnpj: string
    email: string | null
    telefone: string | null
    endereco: string | null
    cidade: string | null
    estado: string | null
    cep: string | null
    contato_nome: string | null
    contato_cargo: string | null
    ativo: boolean
    data_criacao: Date
    data_atualizacao: Date
    _count: FornecedorCountAggregateOutputType | null
    _min: FornecedorMinAggregateOutputType | null
    _max: FornecedorMaxAggregateOutputType | null
  }

  type GetFornecedorGroupByPayload<T extends FornecedorGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FornecedorGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FornecedorGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FornecedorGroupByOutputType[P]>
            : GetScalarType<T[P], FornecedorGroupByOutputType[P]>
        }
      >
    >


  export type FornecedorSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome_empresa?: boolean
    cnpj?: boolean
    email?: boolean
    telefone?: boolean
    endereco?: boolean
    cidade?: boolean
    estado?: boolean
    cep?: boolean
    contato_nome?: boolean
    contato_cargo?: boolean
    ativo?: boolean
    data_criacao?: boolean
    data_atualizacao?: boolean
    cotacoes?: boolean | Fornecedor$cotacoesArgs<ExtArgs>
    pedidos?: boolean | Fornecedor$pedidosArgs<ExtArgs>
    _count?: boolean | FornecedorCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["fornecedor"]>



  export type FornecedorSelectScalar = {
    id?: boolean
    nome_empresa?: boolean
    cnpj?: boolean
    email?: boolean
    telefone?: boolean
    endereco?: boolean
    cidade?: boolean
    estado?: boolean
    cep?: boolean
    contato_nome?: boolean
    contato_cargo?: boolean
    ativo?: boolean
    data_criacao?: boolean
    data_atualizacao?: boolean
  }

  export type FornecedorOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nome_empresa" | "cnpj" | "email" | "telefone" | "endereco" | "cidade" | "estado" | "cep" | "contato_nome" | "contato_cargo" | "ativo" | "data_criacao" | "data_atualizacao", ExtArgs["result"]["fornecedor"]>
  export type FornecedorInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cotacoes?: boolean | Fornecedor$cotacoesArgs<ExtArgs>
    pedidos?: boolean | Fornecedor$pedidosArgs<ExtArgs>
    _count?: boolean | FornecedorCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $FornecedorPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Fornecedor"
    objects: {
      cotacoes: Prisma.$CotacaoPayload<ExtArgs>[]
      pedidos: Prisma.$PedidoCompraPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nome_empresa: string
      cnpj: string
      email: string | null
      telefone: string | null
      endereco: string | null
      cidade: string | null
      estado: string | null
      cep: string | null
      contato_nome: string | null
      contato_cargo: string | null
      ativo: boolean
      data_criacao: Date
      data_atualizacao: Date
    }, ExtArgs["result"]["fornecedor"]>
    composites: {}
  }

  type FornecedorGetPayload<S extends boolean | null | undefined | FornecedorDefaultArgs> = $Result.GetResult<Prisma.$FornecedorPayload, S>

  type FornecedorCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FornecedorFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FornecedorCountAggregateInputType | true
    }

  export interface FornecedorDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Fornecedor'], meta: { name: 'Fornecedor' } }
    /**
     * Find zero or one Fornecedor that matches the filter.
     * @param {FornecedorFindUniqueArgs} args - Arguments to find a Fornecedor
     * @example
     * // Get one Fornecedor
     * const fornecedor = await prisma.fornecedor.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FornecedorFindUniqueArgs>(args: SelectSubset<T, FornecedorFindUniqueArgs<ExtArgs>>): Prisma__FornecedorClient<$Result.GetResult<Prisma.$FornecedorPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Fornecedor that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FornecedorFindUniqueOrThrowArgs} args - Arguments to find a Fornecedor
     * @example
     * // Get one Fornecedor
     * const fornecedor = await prisma.fornecedor.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FornecedorFindUniqueOrThrowArgs>(args: SelectSubset<T, FornecedorFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FornecedorClient<$Result.GetResult<Prisma.$FornecedorPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Fornecedor that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FornecedorFindFirstArgs} args - Arguments to find a Fornecedor
     * @example
     * // Get one Fornecedor
     * const fornecedor = await prisma.fornecedor.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FornecedorFindFirstArgs>(args?: SelectSubset<T, FornecedorFindFirstArgs<ExtArgs>>): Prisma__FornecedorClient<$Result.GetResult<Prisma.$FornecedorPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Fornecedor that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FornecedorFindFirstOrThrowArgs} args - Arguments to find a Fornecedor
     * @example
     * // Get one Fornecedor
     * const fornecedor = await prisma.fornecedor.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FornecedorFindFirstOrThrowArgs>(args?: SelectSubset<T, FornecedorFindFirstOrThrowArgs<ExtArgs>>): Prisma__FornecedorClient<$Result.GetResult<Prisma.$FornecedorPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Fornecedors that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FornecedorFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Fornecedors
     * const fornecedors = await prisma.fornecedor.findMany()
     * 
     * // Get first 10 Fornecedors
     * const fornecedors = await prisma.fornecedor.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const fornecedorWithIdOnly = await prisma.fornecedor.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FornecedorFindManyArgs>(args?: SelectSubset<T, FornecedorFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FornecedorPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Fornecedor.
     * @param {FornecedorCreateArgs} args - Arguments to create a Fornecedor.
     * @example
     * // Create one Fornecedor
     * const Fornecedor = await prisma.fornecedor.create({
     *   data: {
     *     // ... data to create a Fornecedor
     *   }
     * })
     * 
     */
    create<T extends FornecedorCreateArgs>(args: SelectSubset<T, FornecedorCreateArgs<ExtArgs>>): Prisma__FornecedorClient<$Result.GetResult<Prisma.$FornecedorPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Fornecedors.
     * @param {FornecedorCreateManyArgs} args - Arguments to create many Fornecedors.
     * @example
     * // Create many Fornecedors
     * const fornecedor = await prisma.fornecedor.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FornecedorCreateManyArgs>(args?: SelectSubset<T, FornecedorCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Fornecedor.
     * @param {FornecedorDeleteArgs} args - Arguments to delete one Fornecedor.
     * @example
     * // Delete one Fornecedor
     * const Fornecedor = await prisma.fornecedor.delete({
     *   where: {
     *     // ... filter to delete one Fornecedor
     *   }
     * })
     * 
     */
    delete<T extends FornecedorDeleteArgs>(args: SelectSubset<T, FornecedorDeleteArgs<ExtArgs>>): Prisma__FornecedorClient<$Result.GetResult<Prisma.$FornecedorPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Fornecedor.
     * @param {FornecedorUpdateArgs} args - Arguments to update one Fornecedor.
     * @example
     * // Update one Fornecedor
     * const fornecedor = await prisma.fornecedor.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FornecedorUpdateArgs>(args: SelectSubset<T, FornecedorUpdateArgs<ExtArgs>>): Prisma__FornecedorClient<$Result.GetResult<Prisma.$FornecedorPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Fornecedors.
     * @param {FornecedorDeleteManyArgs} args - Arguments to filter Fornecedors to delete.
     * @example
     * // Delete a few Fornecedors
     * const { count } = await prisma.fornecedor.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FornecedorDeleteManyArgs>(args?: SelectSubset<T, FornecedorDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Fornecedors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FornecedorUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Fornecedors
     * const fornecedor = await prisma.fornecedor.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FornecedorUpdateManyArgs>(args: SelectSubset<T, FornecedorUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Fornecedor.
     * @param {FornecedorUpsertArgs} args - Arguments to update or create a Fornecedor.
     * @example
     * // Update or create a Fornecedor
     * const fornecedor = await prisma.fornecedor.upsert({
     *   create: {
     *     // ... data to create a Fornecedor
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Fornecedor we want to update
     *   }
     * })
     */
    upsert<T extends FornecedorUpsertArgs>(args: SelectSubset<T, FornecedorUpsertArgs<ExtArgs>>): Prisma__FornecedorClient<$Result.GetResult<Prisma.$FornecedorPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Fornecedors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FornecedorCountArgs} args - Arguments to filter Fornecedors to count.
     * @example
     * // Count the number of Fornecedors
     * const count = await prisma.fornecedor.count({
     *   where: {
     *     // ... the filter for the Fornecedors we want to count
     *   }
     * })
    **/
    count<T extends FornecedorCountArgs>(
      args?: Subset<T, FornecedorCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FornecedorCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Fornecedor.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FornecedorAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends FornecedorAggregateArgs>(args: Subset<T, FornecedorAggregateArgs>): Prisma.PrismaPromise<GetFornecedorAggregateType<T>>

    /**
     * Group by Fornecedor.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FornecedorGroupByArgs} args - Group by arguments.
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
      T extends FornecedorGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FornecedorGroupByArgs['orderBy'] }
        : { orderBy?: FornecedorGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, FornecedorGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFornecedorGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Fornecedor model
   */
  readonly fields: FornecedorFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Fornecedor.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FornecedorClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    cotacoes<T extends Fornecedor$cotacoesArgs<ExtArgs> = {}>(args?: Subset<T, Fornecedor$cotacoesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CotacaoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    pedidos<T extends Fornecedor$pedidosArgs<ExtArgs> = {}>(args?: Subset<T, Fornecedor$pedidosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PedidoCompraPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Fornecedor model
   */
  interface FornecedorFieldRefs {
    readonly id: FieldRef<"Fornecedor", 'String'>
    readonly nome_empresa: FieldRef<"Fornecedor", 'String'>
    readonly cnpj: FieldRef<"Fornecedor", 'String'>
    readonly email: FieldRef<"Fornecedor", 'String'>
    readonly telefone: FieldRef<"Fornecedor", 'String'>
    readonly endereco: FieldRef<"Fornecedor", 'String'>
    readonly cidade: FieldRef<"Fornecedor", 'String'>
    readonly estado: FieldRef<"Fornecedor", 'String'>
    readonly cep: FieldRef<"Fornecedor", 'String'>
    readonly contato_nome: FieldRef<"Fornecedor", 'String'>
    readonly contato_cargo: FieldRef<"Fornecedor", 'String'>
    readonly ativo: FieldRef<"Fornecedor", 'Boolean'>
    readonly data_criacao: FieldRef<"Fornecedor", 'DateTime'>
    readonly data_atualizacao: FieldRef<"Fornecedor", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Fornecedor findUnique
   */
  export type FornecedorFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fornecedor
     */
    select?: FornecedorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fornecedor
     */
    omit?: FornecedorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FornecedorInclude<ExtArgs> | null
    /**
     * Filter, which Fornecedor to fetch.
     */
    where: FornecedorWhereUniqueInput
  }

  /**
   * Fornecedor findUniqueOrThrow
   */
  export type FornecedorFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fornecedor
     */
    select?: FornecedorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fornecedor
     */
    omit?: FornecedorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FornecedorInclude<ExtArgs> | null
    /**
     * Filter, which Fornecedor to fetch.
     */
    where: FornecedorWhereUniqueInput
  }

  /**
   * Fornecedor findFirst
   */
  export type FornecedorFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fornecedor
     */
    select?: FornecedorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fornecedor
     */
    omit?: FornecedorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FornecedorInclude<ExtArgs> | null
    /**
     * Filter, which Fornecedor to fetch.
     */
    where?: FornecedorWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fornecedors to fetch.
     */
    orderBy?: FornecedorOrderByWithRelationInput | FornecedorOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Fornecedors.
     */
    cursor?: FornecedorWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fornecedors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fornecedors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Fornecedors.
     */
    distinct?: FornecedorScalarFieldEnum | FornecedorScalarFieldEnum[]
  }

  /**
   * Fornecedor findFirstOrThrow
   */
  export type FornecedorFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fornecedor
     */
    select?: FornecedorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fornecedor
     */
    omit?: FornecedorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FornecedorInclude<ExtArgs> | null
    /**
     * Filter, which Fornecedor to fetch.
     */
    where?: FornecedorWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fornecedors to fetch.
     */
    orderBy?: FornecedorOrderByWithRelationInput | FornecedorOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Fornecedors.
     */
    cursor?: FornecedorWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fornecedors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fornecedors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Fornecedors.
     */
    distinct?: FornecedorScalarFieldEnum | FornecedorScalarFieldEnum[]
  }

  /**
   * Fornecedor findMany
   */
  export type FornecedorFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fornecedor
     */
    select?: FornecedorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fornecedor
     */
    omit?: FornecedorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FornecedorInclude<ExtArgs> | null
    /**
     * Filter, which Fornecedors to fetch.
     */
    where?: FornecedorWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fornecedors to fetch.
     */
    orderBy?: FornecedorOrderByWithRelationInput | FornecedorOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Fornecedors.
     */
    cursor?: FornecedorWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fornecedors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fornecedors.
     */
    skip?: number
    distinct?: FornecedorScalarFieldEnum | FornecedorScalarFieldEnum[]
  }

  /**
   * Fornecedor create
   */
  export type FornecedorCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fornecedor
     */
    select?: FornecedorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fornecedor
     */
    omit?: FornecedorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FornecedorInclude<ExtArgs> | null
    /**
     * The data needed to create a Fornecedor.
     */
    data: XOR<FornecedorCreateInput, FornecedorUncheckedCreateInput>
  }

  /**
   * Fornecedor createMany
   */
  export type FornecedorCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Fornecedors.
     */
    data: FornecedorCreateManyInput | FornecedorCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Fornecedor update
   */
  export type FornecedorUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fornecedor
     */
    select?: FornecedorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fornecedor
     */
    omit?: FornecedorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FornecedorInclude<ExtArgs> | null
    /**
     * The data needed to update a Fornecedor.
     */
    data: XOR<FornecedorUpdateInput, FornecedorUncheckedUpdateInput>
    /**
     * Choose, which Fornecedor to update.
     */
    where: FornecedorWhereUniqueInput
  }

  /**
   * Fornecedor updateMany
   */
  export type FornecedorUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Fornecedors.
     */
    data: XOR<FornecedorUpdateManyMutationInput, FornecedorUncheckedUpdateManyInput>
    /**
     * Filter which Fornecedors to update
     */
    where?: FornecedorWhereInput
    /**
     * Limit how many Fornecedors to update.
     */
    limit?: number
  }

  /**
   * Fornecedor upsert
   */
  export type FornecedorUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fornecedor
     */
    select?: FornecedorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fornecedor
     */
    omit?: FornecedorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FornecedorInclude<ExtArgs> | null
    /**
     * The filter to search for the Fornecedor to update in case it exists.
     */
    where: FornecedorWhereUniqueInput
    /**
     * In case the Fornecedor found by the `where` argument doesn't exist, create a new Fornecedor with this data.
     */
    create: XOR<FornecedorCreateInput, FornecedorUncheckedCreateInput>
    /**
     * In case the Fornecedor was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FornecedorUpdateInput, FornecedorUncheckedUpdateInput>
  }

  /**
   * Fornecedor delete
   */
  export type FornecedorDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fornecedor
     */
    select?: FornecedorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fornecedor
     */
    omit?: FornecedorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FornecedorInclude<ExtArgs> | null
    /**
     * Filter which Fornecedor to delete.
     */
    where: FornecedorWhereUniqueInput
  }

  /**
   * Fornecedor deleteMany
   */
  export type FornecedorDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Fornecedors to delete
     */
    where?: FornecedorWhereInput
    /**
     * Limit how many Fornecedors to delete.
     */
    limit?: number
  }

  /**
   * Fornecedor.cotacoes
   */
  export type Fornecedor$cotacoesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cotacao
     */
    select?: CotacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cotacao
     */
    omit?: CotacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CotacaoInclude<ExtArgs> | null
    where?: CotacaoWhereInput
    orderBy?: CotacaoOrderByWithRelationInput | CotacaoOrderByWithRelationInput[]
    cursor?: CotacaoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CotacaoScalarFieldEnum | CotacaoScalarFieldEnum[]
  }

  /**
   * Fornecedor.pedidos
   */
  export type Fornecedor$pedidosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PedidoCompra
     */
    select?: PedidoCompraSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PedidoCompra
     */
    omit?: PedidoCompraOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PedidoCompraInclude<ExtArgs> | null
    where?: PedidoCompraWhereInput
    orderBy?: PedidoCompraOrderByWithRelationInput | PedidoCompraOrderByWithRelationInput[]
    cursor?: PedidoCompraWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PedidoCompraScalarFieldEnum | PedidoCompraScalarFieldEnum[]
  }

  /**
   * Fornecedor without action
   */
  export type FornecedorDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fornecedor
     */
    select?: FornecedorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fornecedor
     */
    omit?: FornecedorOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FornecedorInclude<ExtArgs> | null
  }


  /**
   * Model Solicitacao
   */

  export type AggregateSolicitacao = {
    _count: SolicitacaoCountAggregateOutputType | null
    _avg: SolicitacaoAvgAggregateOutputType | null
    _sum: SolicitacaoSumAggregateOutputType | null
    _min: SolicitacaoMinAggregateOutputType | null
    _max: SolicitacaoMaxAggregateOutputType | null
  }

  export type SolicitacaoAvgAggregateOutputType = {
    valor_estimado: Decimal | null
  }

  export type SolicitacaoSumAggregateOutputType = {
    valor_estimado: Decimal | null
  }

  export type SolicitacaoMinAggregateOutputType = {
    id: string | null
    titulo: string | null
    descricao: string | null
    valor_estimado: Decimal | null
    prioridade: string | null
    status: $Enums.StatusSolicitacao | null
    justificativa: string | null
    observacoes: string | null
    data_necessidade: Date | null
    solicitante_id: string | null
    centro_custo_id: string | null
    data_criacao: Date | null
    data_atualizacao: Date | null
  }

  export type SolicitacaoMaxAggregateOutputType = {
    id: string | null
    titulo: string | null
    descricao: string | null
    valor_estimado: Decimal | null
    prioridade: string | null
    status: $Enums.StatusSolicitacao | null
    justificativa: string | null
    observacoes: string | null
    data_necessidade: Date | null
    solicitante_id: string | null
    centro_custo_id: string | null
    data_criacao: Date | null
    data_atualizacao: Date | null
  }

  export type SolicitacaoCountAggregateOutputType = {
    id: number
    titulo: number
    descricao: number
    valor_estimado: number
    prioridade: number
    status: number
    justificativa: number
    observacoes: number
    data_necessidade: number
    solicitante_id: number
    centro_custo_id: number
    data_criacao: number
    data_atualizacao: number
    _all: number
  }


  export type SolicitacaoAvgAggregateInputType = {
    valor_estimado?: true
  }

  export type SolicitacaoSumAggregateInputType = {
    valor_estimado?: true
  }

  export type SolicitacaoMinAggregateInputType = {
    id?: true
    titulo?: true
    descricao?: true
    valor_estimado?: true
    prioridade?: true
    status?: true
    justificativa?: true
    observacoes?: true
    data_necessidade?: true
    solicitante_id?: true
    centro_custo_id?: true
    data_criacao?: true
    data_atualizacao?: true
  }

  export type SolicitacaoMaxAggregateInputType = {
    id?: true
    titulo?: true
    descricao?: true
    valor_estimado?: true
    prioridade?: true
    status?: true
    justificativa?: true
    observacoes?: true
    data_necessidade?: true
    solicitante_id?: true
    centro_custo_id?: true
    data_criacao?: true
    data_atualizacao?: true
  }

  export type SolicitacaoCountAggregateInputType = {
    id?: true
    titulo?: true
    descricao?: true
    valor_estimado?: true
    prioridade?: true
    status?: true
    justificativa?: true
    observacoes?: true
    data_necessidade?: true
    solicitante_id?: true
    centro_custo_id?: true
    data_criacao?: true
    data_atualizacao?: true
    _all?: true
  }

  export type SolicitacaoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Solicitacao to aggregate.
     */
    where?: SolicitacaoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Solicitacaos to fetch.
     */
    orderBy?: SolicitacaoOrderByWithRelationInput | SolicitacaoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SolicitacaoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Solicitacaos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Solicitacaos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Solicitacaos
    **/
    _count?: true | SolicitacaoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SolicitacaoAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SolicitacaoSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SolicitacaoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SolicitacaoMaxAggregateInputType
  }

  export type GetSolicitacaoAggregateType<T extends SolicitacaoAggregateArgs> = {
        [P in keyof T & keyof AggregateSolicitacao]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSolicitacao[P]>
      : GetScalarType<T[P], AggregateSolicitacao[P]>
  }




  export type SolicitacaoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SolicitacaoWhereInput
    orderBy?: SolicitacaoOrderByWithAggregationInput | SolicitacaoOrderByWithAggregationInput[]
    by: SolicitacaoScalarFieldEnum[] | SolicitacaoScalarFieldEnum
    having?: SolicitacaoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SolicitacaoCountAggregateInputType | true
    _avg?: SolicitacaoAvgAggregateInputType
    _sum?: SolicitacaoSumAggregateInputType
    _min?: SolicitacaoMinAggregateInputType
    _max?: SolicitacaoMaxAggregateInputType
  }

  export type SolicitacaoGroupByOutputType = {
    id: string
    titulo: string
    descricao: string
    valor_estimado: Decimal | null
    prioridade: string
    status: $Enums.StatusSolicitacao
    justificativa: string | null
    observacoes: string | null
    data_necessidade: Date | null
    solicitante_id: string
    centro_custo_id: string
    data_criacao: Date
    data_atualizacao: Date
    _count: SolicitacaoCountAggregateOutputType | null
    _avg: SolicitacaoAvgAggregateOutputType | null
    _sum: SolicitacaoSumAggregateOutputType | null
    _min: SolicitacaoMinAggregateOutputType | null
    _max: SolicitacaoMaxAggregateOutputType | null
  }

  type GetSolicitacaoGroupByPayload<T extends SolicitacaoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SolicitacaoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SolicitacaoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SolicitacaoGroupByOutputType[P]>
            : GetScalarType<T[P], SolicitacaoGroupByOutputType[P]>
        }
      >
    >


  export type SolicitacaoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    titulo?: boolean
    descricao?: boolean
    valor_estimado?: boolean
    prioridade?: boolean
    status?: boolean
    justificativa?: boolean
    observacoes?: boolean
    data_necessidade?: boolean
    solicitante_id?: boolean
    centro_custo_id?: boolean
    data_criacao?: boolean
    data_atualizacao?: boolean
    solicitante?: boolean | UsuarioDefaultArgs<ExtArgs>
    centro_custo?: boolean | CentrosCustoDefaultArgs<ExtArgs>
    itens?: boolean | Solicitacao$itensArgs<ExtArgs>
    aprovacoes?: boolean | Solicitacao$aprovacoesArgs<ExtArgs>
    cotacoes?: boolean | Solicitacao$cotacoesArgs<ExtArgs>
    pedidos?: boolean | Solicitacao$pedidosArgs<ExtArgs>
    anexos?: boolean | Solicitacao$anexosArgs<ExtArgs>
    _count?: boolean | SolicitacaoCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["solicitacao"]>



  export type SolicitacaoSelectScalar = {
    id?: boolean
    titulo?: boolean
    descricao?: boolean
    valor_estimado?: boolean
    prioridade?: boolean
    status?: boolean
    justificativa?: boolean
    observacoes?: boolean
    data_necessidade?: boolean
    solicitante_id?: boolean
    centro_custo_id?: boolean
    data_criacao?: boolean
    data_atualizacao?: boolean
  }

  export type SolicitacaoOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "titulo" | "descricao" | "valor_estimado" | "prioridade" | "status" | "justificativa" | "observacoes" | "data_necessidade" | "solicitante_id" | "centro_custo_id" | "data_criacao" | "data_atualizacao", ExtArgs["result"]["solicitacao"]>
  export type SolicitacaoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    solicitante?: boolean | UsuarioDefaultArgs<ExtArgs>
    centro_custo?: boolean | CentrosCustoDefaultArgs<ExtArgs>
    itens?: boolean | Solicitacao$itensArgs<ExtArgs>
    aprovacoes?: boolean | Solicitacao$aprovacoesArgs<ExtArgs>
    cotacoes?: boolean | Solicitacao$cotacoesArgs<ExtArgs>
    pedidos?: boolean | Solicitacao$pedidosArgs<ExtArgs>
    anexos?: boolean | Solicitacao$anexosArgs<ExtArgs>
    _count?: boolean | SolicitacaoCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $SolicitacaoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Solicitacao"
    objects: {
      solicitante: Prisma.$UsuarioPayload<ExtArgs>
      centro_custo: Prisma.$CentrosCustoPayload<ExtArgs>
      itens: Prisma.$ItemSolicitacaoPayload<ExtArgs>[]
      aprovacoes: Prisma.$AprovacaoPayload<ExtArgs>[]
      cotacoes: Prisma.$CotacaoPayload<ExtArgs>[]
      pedidos: Prisma.$PedidoCompraPayload<ExtArgs>[]
      anexos: Prisma.$AnexoSolicitacaoPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      titulo: string
      descricao: string
      valor_estimado: Prisma.Decimal | null
      prioridade: string
      status: $Enums.StatusSolicitacao
      justificativa: string | null
      observacoes: string | null
      data_necessidade: Date | null
      solicitante_id: string
      centro_custo_id: string
      data_criacao: Date
      data_atualizacao: Date
    }, ExtArgs["result"]["solicitacao"]>
    composites: {}
  }

  type SolicitacaoGetPayload<S extends boolean | null | undefined | SolicitacaoDefaultArgs> = $Result.GetResult<Prisma.$SolicitacaoPayload, S>

  type SolicitacaoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SolicitacaoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SolicitacaoCountAggregateInputType | true
    }

  export interface SolicitacaoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Solicitacao'], meta: { name: 'Solicitacao' } }
    /**
     * Find zero or one Solicitacao that matches the filter.
     * @param {SolicitacaoFindUniqueArgs} args - Arguments to find a Solicitacao
     * @example
     * // Get one Solicitacao
     * const solicitacao = await prisma.solicitacao.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SolicitacaoFindUniqueArgs>(args: SelectSubset<T, SolicitacaoFindUniqueArgs<ExtArgs>>): Prisma__SolicitacaoClient<$Result.GetResult<Prisma.$SolicitacaoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Solicitacao that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SolicitacaoFindUniqueOrThrowArgs} args - Arguments to find a Solicitacao
     * @example
     * // Get one Solicitacao
     * const solicitacao = await prisma.solicitacao.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SolicitacaoFindUniqueOrThrowArgs>(args: SelectSubset<T, SolicitacaoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SolicitacaoClient<$Result.GetResult<Prisma.$SolicitacaoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Solicitacao that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SolicitacaoFindFirstArgs} args - Arguments to find a Solicitacao
     * @example
     * // Get one Solicitacao
     * const solicitacao = await prisma.solicitacao.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SolicitacaoFindFirstArgs>(args?: SelectSubset<T, SolicitacaoFindFirstArgs<ExtArgs>>): Prisma__SolicitacaoClient<$Result.GetResult<Prisma.$SolicitacaoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Solicitacao that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SolicitacaoFindFirstOrThrowArgs} args - Arguments to find a Solicitacao
     * @example
     * // Get one Solicitacao
     * const solicitacao = await prisma.solicitacao.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SolicitacaoFindFirstOrThrowArgs>(args?: SelectSubset<T, SolicitacaoFindFirstOrThrowArgs<ExtArgs>>): Prisma__SolicitacaoClient<$Result.GetResult<Prisma.$SolicitacaoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Solicitacaos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SolicitacaoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Solicitacaos
     * const solicitacaos = await prisma.solicitacao.findMany()
     * 
     * // Get first 10 Solicitacaos
     * const solicitacaos = await prisma.solicitacao.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const solicitacaoWithIdOnly = await prisma.solicitacao.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SolicitacaoFindManyArgs>(args?: SelectSubset<T, SolicitacaoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SolicitacaoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Solicitacao.
     * @param {SolicitacaoCreateArgs} args - Arguments to create a Solicitacao.
     * @example
     * // Create one Solicitacao
     * const Solicitacao = await prisma.solicitacao.create({
     *   data: {
     *     // ... data to create a Solicitacao
     *   }
     * })
     * 
     */
    create<T extends SolicitacaoCreateArgs>(args: SelectSubset<T, SolicitacaoCreateArgs<ExtArgs>>): Prisma__SolicitacaoClient<$Result.GetResult<Prisma.$SolicitacaoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Solicitacaos.
     * @param {SolicitacaoCreateManyArgs} args - Arguments to create many Solicitacaos.
     * @example
     * // Create many Solicitacaos
     * const solicitacao = await prisma.solicitacao.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SolicitacaoCreateManyArgs>(args?: SelectSubset<T, SolicitacaoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Solicitacao.
     * @param {SolicitacaoDeleteArgs} args - Arguments to delete one Solicitacao.
     * @example
     * // Delete one Solicitacao
     * const Solicitacao = await prisma.solicitacao.delete({
     *   where: {
     *     // ... filter to delete one Solicitacao
     *   }
     * })
     * 
     */
    delete<T extends SolicitacaoDeleteArgs>(args: SelectSubset<T, SolicitacaoDeleteArgs<ExtArgs>>): Prisma__SolicitacaoClient<$Result.GetResult<Prisma.$SolicitacaoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Solicitacao.
     * @param {SolicitacaoUpdateArgs} args - Arguments to update one Solicitacao.
     * @example
     * // Update one Solicitacao
     * const solicitacao = await prisma.solicitacao.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SolicitacaoUpdateArgs>(args: SelectSubset<T, SolicitacaoUpdateArgs<ExtArgs>>): Prisma__SolicitacaoClient<$Result.GetResult<Prisma.$SolicitacaoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Solicitacaos.
     * @param {SolicitacaoDeleteManyArgs} args - Arguments to filter Solicitacaos to delete.
     * @example
     * // Delete a few Solicitacaos
     * const { count } = await prisma.solicitacao.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SolicitacaoDeleteManyArgs>(args?: SelectSubset<T, SolicitacaoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Solicitacaos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SolicitacaoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Solicitacaos
     * const solicitacao = await prisma.solicitacao.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SolicitacaoUpdateManyArgs>(args: SelectSubset<T, SolicitacaoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Solicitacao.
     * @param {SolicitacaoUpsertArgs} args - Arguments to update or create a Solicitacao.
     * @example
     * // Update or create a Solicitacao
     * const solicitacao = await prisma.solicitacao.upsert({
     *   create: {
     *     // ... data to create a Solicitacao
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Solicitacao we want to update
     *   }
     * })
     */
    upsert<T extends SolicitacaoUpsertArgs>(args: SelectSubset<T, SolicitacaoUpsertArgs<ExtArgs>>): Prisma__SolicitacaoClient<$Result.GetResult<Prisma.$SolicitacaoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Solicitacaos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SolicitacaoCountArgs} args - Arguments to filter Solicitacaos to count.
     * @example
     * // Count the number of Solicitacaos
     * const count = await prisma.solicitacao.count({
     *   where: {
     *     // ... the filter for the Solicitacaos we want to count
     *   }
     * })
    **/
    count<T extends SolicitacaoCountArgs>(
      args?: Subset<T, SolicitacaoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SolicitacaoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Solicitacao.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SolicitacaoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SolicitacaoAggregateArgs>(args: Subset<T, SolicitacaoAggregateArgs>): Prisma.PrismaPromise<GetSolicitacaoAggregateType<T>>

    /**
     * Group by Solicitacao.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SolicitacaoGroupByArgs} args - Group by arguments.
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
      T extends SolicitacaoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SolicitacaoGroupByArgs['orderBy'] }
        : { orderBy?: SolicitacaoGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, SolicitacaoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSolicitacaoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Solicitacao model
   */
  readonly fields: SolicitacaoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Solicitacao.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SolicitacaoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    solicitante<T extends UsuarioDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UsuarioDefaultArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    centro_custo<T extends CentrosCustoDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CentrosCustoDefaultArgs<ExtArgs>>): Prisma__CentrosCustoClient<$Result.GetResult<Prisma.$CentrosCustoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    itens<T extends Solicitacao$itensArgs<ExtArgs> = {}>(args?: Subset<T, Solicitacao$itensArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ItemSolicitacaoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    aprovacoes<T extends Solicitacao$aprovacoesArgs<ExtArgs> = {}>(args?: Subset<T, Solicitacao$aprovacoesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AprovacaoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    cotacoes<T extends Solicitacao$cotacoesArgs<ExtArgs> = {}>(args?: Subset<T, Solicitacao$cotacoesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CotacaoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    pedidos<T extends Solicitacao$pedidosArgs<ExtArgs> = {}>(args?: Subset<T, Solicitacao$pedidosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PedidoCompraPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    anexos<T extends Solicitacao$anexosArgs<ExtArgs> = {}>(args?: Subset<T, Solicitacao$anexosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnexoSolicitacaoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Solicitacao model
   */
  interface SolicitacaoFieldRefs {
    readonly id: FieldRef<"Solicitacao", 'String'>
    readonly titulo: FieldRef<"Solicitacao", 'String'>
    readonly descricao: FieldRef<"Solicitacao", 'String'>
    readonly valor_estimado: FieldRef<"Solicitacao", 'Decimal'>
    readonly prioridade: FieldRef<"Solicitacao", 'String'>
    readonly status: FieldRef<"Solicitacao", 'StatusSolicitacao'>
    readonly justificativa: FieldRef<"Solicitacao", 'String'>
    readonly observacoes: FieldRef<"Solicitacao", 'String'>
    readonly data_necessidade: FieldRef<"Solicitacao", 'DateTime'>
    readonly solicitante_id: FieldRef<"Solicitacao", 'String'>
    readonly centro_custo_id: FieldRef<"Solicitacao", 'String'>
    readonly data_criacao: FieldRef<"Solicitacao", 'DateTime'>
    readonly data_atualizacao: FieldRef<"Solicitacao", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Solicitacao findUnique
   */
  export type SolicitacaoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Solicitacao
     */
    select?: SolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Solicitacao
     */
    omit?: SolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SolicitacaoInclude<ExtArgs> | null
    /**
     * Filter, which Solicitacao to fetch.
     */
    where: SolicitacaoWhereUniqueInput
  }

  /**
   * Solicitacao findUniqueOrThrow
   */
  export type SolicitacaoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Solicitacao
     */
    select?: SolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Solicitacao
     */
    omit?: SolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SolicitacaoInclude<ExtArgs> | null
    /**
     * Filter, which Solicitacao to fetch.
     */
    where: SolicitacaoWhereUniqueInput
  }

  /**
   * Solicitacao findFirst
   */
  export type SolicitacaoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Solicitacao
     */
    select?: SolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Solicitacao
     */
    omit?: SolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SolicitacaoInclude<ExtArgs> | null
    /**
     * Filter, which Solicitacao to fetch.
     */
    where?: SolicitacaoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Solicitacaos to fetch.
     */
    orderBy?: SolicitacaoOrderByWithRelationInput | SolicitacaoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Solicitacaos.
     */
    cursor?: SolicitacaoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Solicitacaos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Solicitacaos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Solicitacaos.
     */
    distinct?: SolicitacaoScalarFieldEnum | SolicitacaoScalarFieldEnum[]
  }

  /**
   * Solicitacao findFirstOrThrow
   */
  export type SolicitacaoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Solicitacao
     */
    select?: SolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Solicitacao
     */
    omit?: SolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SolicitacaoInclude<ExtArgs> | null
    /**
     * Filter, which Solicitacao to fetch.
     */
    where?: SolicitacaoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Solicitacaos to fetch.
     */
    orderBy?: SolicitacaoOrderByWithRelationInput | SolicitacaoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Solicitacaos.
     */
    cursor?: SolicitacaoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Solicitacaos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Solicitacaos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Solicitacaos.
     */
    distinct?: SolicitacaoScalarFieldEnum | SolicitacaoScalarFieldEnum[]
  }

  /**
   * Solicitacao findMany
   */
  export type SolicitacaoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Solicitacao
     */
    select?: SolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Solicitacao
     */
    omit?: SolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SolicitacaoInclude<ExtArgs> | null
    /**
     * Filter, which Solicitacaos to fetch.
     */
    where?: SolicitacaoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Solicitacaos to fetch.
     */
    orderBy?: SolicitacaoOrderByWithRelationInput | SolicitacaoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Solicitacaos.
     */
    cursor?: SolicitacaoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Solicitacaos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Solicitacaos.
     */
    skip?: number
    distinct?: SolicitacaoScalarFieldEnum | SolicitacaoScalarFieldEnum[]
  }

  /**
   * Solicitacao create
   */
  export type SolicitacaoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Solicitacao
     */
    select?: SolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Solicitacao
     */
    omit?: SolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SolicitacaoInclude<ExtArgs> | null
    /**
     * The data needed to create a Solicitacao.
     */
    data: XOR<SolicitacaoCreateInput, SolicitacaoUncheckedCreateInput>
  }

  /**
   * Solicitacao createMany
   */
  export type SolicitacaoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Solicitacaos.
     */
    data: SolicitacaoCreateManyInput | SolicitacaoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Solicitacao update
   */
  export type SolicitacaoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Solicitacao
     */
    select?: SolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Solicitacao
     */
    omit?: SolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SolicitacaoInclude<ExtArgs> | null
    /**
     * The data needed to update a Solicitacao.
     */
    data: XOR<SolicitacaoUpdateInput, SolicitacaoUncheckedUpdateInput>
    /**
     * Choose, which Solicitacao to update.
     */
    where: SolicitacaoWhereUniqueInput
  }

  /**
   * Solicitacao updateMany
   */
  export type SolicitacaoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Solicitacaos.
     */
    data: XOR<SolicitacaoUpdateManyMutationInput, SolicitacaoUncheckedUpdateManyInput>
    /**
     * Filter which Solicitacaos to update
     */
    where?: SolicitacaoWhereInput
    /**
     * Limit how many Solicitacaos to update.
     */
    limit?: number
  }

  /**
   * Solicitacao upsert
   */
  export type SolicitacaoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Solicitacao
     */
    select?: SolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Solicitacao
     */
    omit?: SolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SolicitacaoInclude<ExtArgs> | null
    /**
     * The filter to search for the Solicitacao to update in case it exists.
     */
    where: SolicitacaoWhereUniqueInput
    /**
     * In case the Solicitacao found by the `where` argument doesn't exist, create a new Solicitacao with this data.
     */
    create: XOR<SolicitacaoCreateInput, SolicitacaoUncheckedCreateInput>
    /**
     * In case the Solicitacao was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SolicitacaoUpdateInput, SolicitacaoUncheckedUpdateInput>
  }

  /**
   * Solicitacao delete
   */
  export type SolicitacaoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Solicitacao
     */
    select?: SolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Solicitacao
     */
    omit?: SolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SolicitacaoInclude<ExtArgs> | null
    /**
     * Filter which Solicitacao to delete.
     */
    where: SolicitacaoWhereUniqueInput
  }

  /**
   * Solicitacao deleteMany
   */
  export type SolicitacaoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Solicitacaos to delete
     */
    where?: SolicitacaoWhereInput
    /**
     * Limit how many Solicitacaos to delete.
     */
    limit?: number
  }

  /**
   * Solicitacao.itens
   */
  export type Solicitacao$itensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItemSolicitacao
     */
    select?: ItemSolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItemSolicitacao
     */
    omit?: ItemSolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemSolicitacaoInclude<ExtArgs> | null
    where?: ItemSolicitacaoWhereInput
    orderBy?: ItemSolicitacaoOrderByWithRelationInput | ItemSolicitacaoOrderByWithRelationInput[]
    cursor?: ItemSolicitacaoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ItemSolicitacaoScalarFieldEnum | ItemSolicitacaoScalarFieldEnum[]
  }

  /**
   * Solicitacao.aprovacoes
   */
  export type Solicitacao$aprovacoesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Aprovacao
     */
    select?: AprovacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Aprovacao
     */
    omit?: AprovacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AprovacaoInclude<ExtArgs> | null
    where?: AprovacaoWhereInput
    orderBy?: AprovacaoOrderByWithRelationInput | AprovacaoOrderByWithRelationInput[]
    cursor?: AprovacaoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AprovacaoScalarFieldEnum | AprovacaoScalarFieldEnum[]
  }

  /**
   * Solicitacao.cotacoes
   */
  export type Solicitacao$cotacoesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cotacao
     */
    select?: CotacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cotacao
     */
    omit?: CotacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CotacaoInclude<ExtArgs> | null
    where?: CotacaoWhereInput
    orderBy?: CotacaoOrderByWithRelationInput | CotacaoOrderByWithRelationInput[]
    cursor?: CotacaoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CotacaoScalarFieldEnum | CotacaoScalarFieldEnum[]
  }

  /**
   * Solicitacao.pedidos
   */
  export type Solicitacao$pedidosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PedidoCompra
     */
    select?: PedidoCompraSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PedidoCompra
     */
    omit?: PedidoCompraOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PedidoCompraInclude<ExtArgs> | null
    where?: PedidoCompraWhereInput
    orderBy?: PedidoCompraOrderByWithRelationInput | PedidoCompraOrderByWithRelationInput[]
    cursor?: PedidoCompraWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PedidoCompraScalarFieldEnum | PedidoCompraScalarFieldEnum[]
  }

  /**
   * Solicitacao.anexos
   */
  export type Solicitacao$anexosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnexoSolicitacao
     */
    select?: AnexoSolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnexoSolicitacao
     */
    omit?: AnexoSolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnexoSolicitacaoInclude<ExtArgs> | null
    where?: AnexoSolicitacaoWhereInput
    orderBy?: AnexoSolicitacaoOrderByWithRelationInput | AnexoSolicitacaoOrderByWithRelationInput[]
    cursor?: AnexoSolicitacaoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AnexoSolicitacaoScalarFieldEnum | AnexoSolicitacaoScalarFieldEnum[]
  }

  /**
   * Solicitacao without action
   */
  export type SolicitacaoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Solicitacao
     */
    select?: SolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Solicitacao
     */
    omit?: SolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SolicitacaoInclude<ExtArgs> | null
  }


  /**
   * Model ItemSolicitacao
   */

  export type AggregateItemSolicitacao = {
    _count: ItemSolicitacaoCountAggregateOutputType | null
    _avg: ItemSolicitacaoAvgAggregateOutputType | null
    _sum: ItemSolicitacaoSumAggregateOutputType | null
    _min: ItemSolicitacaoMinAggregateOutputType | null
    _max: ItemSolicitacaoMaxAggregateOutputType | null
  }

  export type ItemSolicitacaoAvgAggregateOutputType = {
    quantidade: number | null
    valor_unitario: Decimal | null
  }

  export type ItemSolicitacaoSumAggregateOutputType = {
    quantidade: number | null
    valor_unitario: Decimal | null
  }

  export type ItemSolicitacaoMinAggregateOutputType = {
    id: string | null
    solicitacao_id: string | null
    descricao_item: string | null
    quantidade: number | null
    unidade_medida: string | null
    valor_unitario: Decimal | null
    especificacoes: string | null
    marca_preferencial: string | null
    data_criacao: Date | null
  }

  export type ItemSolicitacaoMaxAggregateOutputType = {
    id: string | null
    solicitacao_id: string | null
    descricao_item: string | null
    quantidade: number | null
    unidade_medida: string | null
    valor_unitario: Decimal | null
    especificacoes: string | null
    marca_preferencial: string | null
    data_criacao: Date | null
  }

  export type ItemSolicitacaoCountAggregateOutputType = {
    id: number
    solicitacao_id: number
    descricao_item: number
    quantidade: number
    unidade_medida: number
    valor_unitario: number
    especificacoes: number
    marca_preferencial: number
    data_criacao: number
    _all: number
  }


  export type ItemSolicitacaoAvgAggregateInputType = {
    quantidade?: true
    valor_unitario?: true
  }

  export type ItemSolicitacaoSumAggregateInputType = {
    quantidade?: true
    valor_unitario?: true
  }

  export type ItemSolicitacaoMinAggregateInputType = {
    id?: true
    solicitacao_id?: true
    descricao_item?: true
    quantidade?: true
    unidade_medida?: true
    valor_unitario?: true
    especificacoes?: true
    marca_preferencial?: true
    data_criacao?: true
  }

  export type ItemSolicitacaoMaxAggregateInputType = {
    id?: true
    solicitacao_id?: true
    descricao_item?: true
    quantidade?: true
    unidade_medida?: true
    valor_unitario?: true
    especificacoes?: true
    marca_preferencial?: true
    data_criacao?: true
  }

  export type ItemSolicitacaoCountAggregateInputType = {
    id?: true
    solicitacao_id?: true
    descricao_item?: true
    quantidade?: true
    unidade_medida?: true
    valor_unitario?: true
    especificacoes?: true
    marca_preferencial?: true
    data_criacao?: true
    _all?: true
  }

  export type ItemSolicitacaoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ItemSolicitacao to aggregate.
     */
    where?: ItemSolicitacaoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ItemSolicitacaos to fetch.
     */
    orderBy?: ItemSolicitacaoOrderByWithRelationInput | ItemSolicitacaoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ItemSolicitacaoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ItemSolicitacaos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ItemSolicitacaos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ItemSolicitacaos
    **/
    _count?: true | ItemSolicitacaoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ItemSolicitacaoAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ItemSolicitacaoSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ItemSolicitacaoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ItemSolicitacaoMaxAggregateInputType
  }

  export type GetItemSolicitacaoAggregateType<T extends ItemSolicitacaoAggregateArgs> = {
        [P in keyof T & keyof AggregateItemSolicitacao]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateItemSolicitacao[P]>
      : GetScalarType<T[P], AggregateItemSolicitacao[P]>
  }




  export type ItemSolicitacaoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ItemSolicitacaoWhereInput
    orderBy?: ItemSolicitacaoOrderByWithAggregationInput | ItemSolicitacaoOrderByWithAggregationInput[]
    by: ItemSolicitacaoScalarFieldEnum[] | ItemSolicitacaoScalarFieldEnum
    having?: ItemSolicitacaoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ItemSolicitacaoCountAggregateInputType | true
    _avg?: ItemSolicitacaoAvgAggregateInputType
    _sum?: ItemSolicitacaoSumAggregateInputType
    _min?: ItemSolicitacaoMinAggregateInputType
    _max?: ItemSolicitacaoMaxAggregateInputType
  }

  export type ItemSolicitacaoGroupByOutputType = {
    id: string
    solicitacao_id: string
    descricao_item: string
    quantidade: number
    unidade_medida: string
    valor_unitario: Decimal | null
    especificacoes: string | null
    marca_preferencial: string | null
    data_criacao: Date
    _count: ItemSolicitacaoCountAggregateOutputType | null
    _avg: ItemSolicitacaoAvgAggregateOutputType | null
    _sum: ItemSolicitacaoSumAggregateOutputType | null
    _min: ItemSolicitacaoMinAggregateOutputType | null
    _max: ItemSolicitacaoMaxAggregateOutputType | null
  }

  type GetItemSolicitacaoGroupByPayload<T extends ItemSolicitacaoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ItemSolicitacaoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ItemSolicitacaoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ItemSolicitacaoGroupByOutputType[P]>
            : GetScalarType<T[P], ItemSolicitacaoGroupByOutputType[P]>
        }
      >
    >


  export type ItemSolicitacaoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    solicitacao_id?: boolean
    descricao_item?: boolean
    quantidade?: boolean
    unidade_medida?: boolean
    valor_unitario?: boolean
    especificacoes?: boolean
    marca_preferencial?: boolean
    data_criacao?: boolean
    solicitacao?: boolean | SolicitacaoDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["itemSolicitacao"]>



  export type ItemSolicitacaoSelectScalar = {
    id?: boolean
    solicitacao_id?: boolean
    descricao_item?: boolean
    quantidade?: boolean
    unidade_medida?: boolean
    valor_unitario?: boolean
    especificacoes?: boolean
    marca_preferencial?: boolean
    data_criacao?: boolean
  }

  export type ItemSolicitacaoOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "solicitacao_id" | "descricao_item" | "quantidade" | "unidade_medida" | "valor_unitario" | "especificacoes" | "marca_preferencial" | "data_criacao", ExtArgs["result"]["itemSolicitacao"]>
  export type ItemSolicitacaoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    solicitacao?: boolean | SolicitacaoDefaultArgs<ExtArgs>
  }

  export type $ItemSolicitacaoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ItemSolicitacao"
    objects: {
      solicitacao: Prisma.$SolicitacaoPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      solicitacao_id: string
      descricao_item: string
      quantidade: number
      unidade_medida: string
      valor_unitario: Prisma.Decimal | null
      especificacoes: string | null
      marca_preferencial: string | null
      data_criacao: Date
    }, ExtArgs["result"]["itemSolicitacao"]>
    composites: {}
  }

  type ItemSolicitacaoGetPayload<S extends boolean | null | undefined | ItemSolicitacaoDefaultArgs> = $Result.GetResult<Prisma.$ItemSolicitacaoPayload, S>

  type ItemSolicitacaoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ItemSolicitacaoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ItemSolicitacaoCountAggregateInputType | true
    }

  export interface ItemSolicitacaoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ItemSolicitacao'], meta: { name: 'ItemSolicitacao' } }
    /**
     * Find zero or one ItemSolicitacao that matches the filter.
     * @param {ItemSolicitacaoFindUniqueArgs} args - Arguments to find a ItemSolicitacao
     * @example
     * // Get one ItemSolicitacao
     * const itemSolicitacao = await prisma.itemSolicitacao.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ItemSolicitacaoFindUniqueArgs>(args: SelectSubset<T, ItemSolicitacaoFindUniqueArgs<ExtArgs>>): Prisma__ItemSolicitacaoClient<$Result.GetResult<Prisma.$ItemSolicitacaoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ItemSolicitacao that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ItemSolicitacaoFindUniqueOrThrowArgs} args - Arguments to find a ItemSolicitacao
     * @example
     * // Get one ItemSolicitacao
     * const itemSolicitacao = await prisma.itemSolicitacao.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ItemSolicitacaoFindUniqueOrThrowArgs>(args: SelectSubset<T, ItemSolicitacaoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ItemSolicitacaoClient<$Result.GetResult<Prisma.$ItemSolicitacaoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ItemSolicitacao that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemSolicitacaoFindFirstArgs} args - Arguments to find a ItemSolicitacao
     * @example
     * // Get one ItemSolicitacao
     * const itemSolicitacao = await prisma.itemSolicitacao.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ItemSolicitacaoFindFirstArgs>(args?: SelectSubset<T, ItemSolicitacaoFindFirstArgs<ExtArgs>>): Prisma__ItemSolicitacaoClient<$Result.GetResult<Prisma.$ItemSolicitacaoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ItemSolicitacao that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemSolicitacaoFindFirstOrThrowArgs} args - Arguments to find a ItemSolicitacao
     * @example
     * // Get one ItemSolicitacao
     * const itemSolicitacao = await prisma.itemSolicitacao.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ItemSolicitacaoFindFirstOrThrowArgs>(args?: SelectSubset<T, ItemSolicitacaoFindFirstOrThrowArgs<ExtArgs>>): Prisma__ItemSolicitacaoClient<$Result.GetResult<Prisma.$ItemSolicitacaoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ItemSolicitacaos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemSolicitacaoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ItemSolicitacaos
     * const itemSolicitacaos = await prisma.itemSolicitacao.findMany()
     * 
     * // Get first 10 ItemSolicitacaos
     * const itemSolicitacaos = await prisma.itemSolicitacao.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const itemSolicitacaoWithIdOnly = await prisma.itemSolicitacao.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ItemSolicitacaoFindManyArgs>(args?: SelectSubset<T, ItemSolicitacaoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ItemSolicitacaoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ItemSolicitacao.
     * @param {ItemSolicitacaoCreateArgs} args - Arguments to create a ItemSolicitacao.
     * @example
     * // Create one ItemSolicitacao
     * const ItemSolicitacao = await prisma.itemSolicitacao.create({
     *   data: {
     *     // ... data to create a ItemSolicitacao
     *   }
     * })
     * 
     */
    create<T extends ItemSolicitacaoCreateArgs>(args: SelectSubset<T, ItemSolicitacaoCreateArgs<ExtArgs>>): Prisma__ItemSolicitacaoClient<$Result.GetResult<Prisma.$ItemSolicitacaoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ItemSolicitacaos.
     * @param {ItemSolicitacaoCreateManyArgs} args - Arguments to create many ItemSolicitacaos.
     * @example
     * // Create many ItemSolicitacaos
     * const itemSolicitacao = await prisma.itemSolicitacao.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ItemSolicitacaoCreateManyArgs>(args?: SelectSubset<T, ItemSolicitacaoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a ItemSolicitacao.
     * @param {ItemSolicitacaoDeleteArgs} args - Arguments to delete one ItemSolicitacao.
     * @example
     * // Delete one ItemSolicitacao
     * const ItemSolicitacao = await prisma.itemSolicitacao.delete({
     *   where: {
     *     // ... filter to delete one ItemSolicitacao
     *   }
     * })
     * 
     */
    delete<T extends ItemSolicitacaoDeleteArgs>(args: SelectSubset<T, ItemSolicitacaoDeleteArgs<ExtArgs>>): Prisma__ItemSolicitacaoClient<$Result.GetResult<Prisma.$ItemSolicitacaoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ItemSolicitacao.
     * @param {ItemSolicitacaoUpdateArgs} args - Arguments to update one ItemSolicitacao.
     * @example
     * // Update one ItemSolicitacao
     * const itemSolicitacao = await prisma.itemSolicitacao.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ItemSolicitacaoUpdateArgs>(args: SelectSubset<T, ItemSolicitacaoUpdateArgs<ExtArgs>>): Prisma__ItemSolicitacaoClient<$Result.GetResult<Prisma.$ItemSolicitacaoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ItemSolicitacaos.
     * @param {ItemSolicitacaoDeleteManyArgs} args - Arguments to filter ItemSolicitacaos to delete.
     * @example
     * // Delete a few ItemSolicitacaos
     * const { count } = await prisma.itemSolicitacao.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ItemSolicitacaoDeleteManyArgs>(args?: SelectSubset<T, ItemSolicitacaoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ItemSolicitacaos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemSolicitacaoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ItemSolicitacaos
     * const itemSolicitacao = await prisma.itemSolicitacao.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ItemSolicitacaoUpdateManyArgs>(args: SelectSubset<T, ItemSolicitacaoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ItemSolicitacao.
     * @param {ItemSolicitacaoUpsertArgs} args - Arguments to update or create a ItemSolicitacao.
     * @example
     * // Update or create a ItemSolicitacao
     * const itemSolicitacao = await prisma.itemSolicitacao.upsert({
     *   create: {
     *     // ... data to create a ItemSolicitacao
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ItemSolicitacao we want to update
     *   }
     * })
     */
    upsert<T extends ItemSolicitacaoUpsertArgs>(args: SelectSubset<T, ItemSolicitacaoUpsertArgs<ExtArgs>>): Prisma__ItemSolicitacaoClient<$Result.GetResult<Prisma.$ItemSolicitacaoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ItemSolicitacaos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemSolicitacaoCountArgs} args - Arguments to filter ItemSolicitacaos to count.
     * @example
     * // Count the number of ItemSolicitacaos
     * const count = await prisma.itemSolicitacao.count({
     *   where: {
     *     // ... the filter for the ItemSolicitacaos we want to count
     *   }
     * })
    **/
    count<T extends ItemSolicitacaoCountArgs>(
      args?: Subset<T, ItemSolicitacaoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ItemSolicitacaoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ItemSolicitacao.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemSolicitacaoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ItemSolicitacaoAggregateArgs>(args: Subset<T, ItemSolicitacaoAggregateArgs>): Prisma.PrismaPromise<GetItemSolicitacaoAggregateType<T>>

    /**
     * Group by ItemSolicitacao.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ItemSolicitacaoGroupByArgs} args - Group by arguments.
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
      T extends ItemSolicitacaoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ItemSolicitacaoGroupByArgs['orderBy'] }
        : { orderBy?: ItemSolicitacaoGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ItemSolicitacaoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetItemSolicitacaoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ItemSolicitacao model
   */
  readonly fields: ItemSolicitacaoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ItemSolicitacao.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ItemSolicitacaoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    solicitacao<T extends SolicitacaoDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SolicitacaoDefaultArgs<ExtArgs>>): Prisma__SolicitacaoClient<$Result.GetResult<Prisma.$SolicitacaoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the ItemSolicitacao model
   */
  interface ItemSolicitacaoFieldRefs {
    readonly id: FieldRef<"ItemSolicitacao", 'String'>
    readonly solicitacao_id: FieldRef<"ItemSolicitacao", 'String'>
    readonly descricao_item: FieldRef<"ItemSolicitacao", 'String'>
    readonly quantidade: FieldRef<"ItemSolicitacao", 'Int'>
    readonly unidade_medida: FieldRef<"ItemSolicitacao", 'String'>
    readonly valor_unitario: FieldRef<"ItemSolicitacao", 'Decimal'>
    readonly especificacoes: FieldRef<"ItemSolicitacao", 'String'>
    readonly marca_preferencial: FieldRef<"ItemSolicitacao", 'String'>
    readonly data_criacao: FieldRef<"ItemSolicitacao", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ItemSolicitacao findUnique
   */
  export type ItemSolicitacaoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItemSolicitacao
     */
    select?: ItemSolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItemSolicitacao
     */
    omit?: ItemSolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemSolicitacaoInclude<ExtArgs> | null
    /**
     * Filter, which ItemSolicitacao to fetch.
     */
    where: ItemSolicitacaoWhereUniqueInput
  }

  /**
   * ItemSolicitacao findUniqueOrThrow
   */
  export type ItemSolicitacaoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItemSolicitacao
     */
    select?: ItemSolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItemSolicitacao
     */
    omit?: ItemSolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemSolicitacaoInclude<ExtArgs> | null
    /**
     * Filter, which ItemSolicitacao to fetch.
     */
    where: ItemSolicitacaoWhereUniqueInput
  }

  /**
   * ItemSolicitacao findFirst
   */
  export type ItemSolicitacaoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItemSolicitacao
     */
    select?: ItemSolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItemSolicitacao
     */
    omit?: ItemSolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemSolicitacaoInclude<ExtArgs> | null
    /**
     * Filter, which ItemSolicitacao to fetch.
     */
    where?: ItemSolicitacaoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ItemSolicitacaos to fetch.
     */
    orderBy?: ItemSolicitacaoOrderByWithRelationInput | ItemSolicitacaoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ItemSolicitacaos.
     */
    cursor?: ItemSolicitacaoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ItemSolicitacaos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ItemSolicitacaos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ItemSolicitacaos.
     */
    distinct?: ItemSolicitacaoScalarFieldEnum | ItemSolicitacaoScalarFieldEnum[]
  }

  /**
   * ItemSolicitacao findFirstOrThrow
   */
  export type ItemSolicitacaoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItemSolicitacao
     */
    select?: ItemSolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItemSolicitacao
     */
    omit?: ItemSolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemSolicitacaoInclude<ExtArgs> | null
    /**
     * Filter, which ItemSolicitacao to fetch.
     */
    where?: ItemSolicitacaoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ItemSolicitacaos to fetch.
     */
    orderBy?: ItemSolicitacaoOrderByWithRelationInput | ItemSolicitacaoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ItemSolicitacaos.
     */
    cursor?: ItemSolicitacaoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ItemSolicitacaos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ItemSolicitacaos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ItemSolicitacaos.
     */
    distinct?: ItemSolicitacaoScalarFieldEnum | ItemSolicitacaoScalarFieldEnum[]
  }

  /**
   * ItemSolicitacao findMany
   */
  export type ItemSolicitacaoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItemSolicitacao
     */
    select?: ItemSolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItemSolicitacao
     */
    omit?: ItemSolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemSolicitacaoInclude<ExtArgs> | null
    /**
     * Filter, which ItemSolicitacaos to fetch.
     */
    where?: ItemSolicitacaoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ItemSolicitacaos to fetch.
     */
    orderBy?: ItemSolicitacaoOrderByWithRelationInput | ItemSolicitacaoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ItemSolicitacaos.
     */
    cursor?: ItemSolicitacaoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ItemSolicitacaos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ItemSolicitacaos.
     */
    skip?: number
    distinct?: ItemSolicitacaoScalarFieldEnum | ItemSolicitacaoScalarFieldEnum[]
  }

  /**
   * ItemSolicitacao create
   */
  export type ItemSolicitacaoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItemSolicitacao
     */
    select?: ItemSolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItemSolicitacao
     */
    omit?: ItemSolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemSolicitacaoInclude<ExtArgs> | null
    /**
     * The data needed to create a ItemSolicitacao.
     */
    data: XOR<ItemSolicitacaoCreateInput, ItemSolicitacaoUncheckedCreateInput>
  }

  /**
   * ItemSolicitacao createMany
   */
  export type ItemSolicitacaoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ItemSolicitacaos.
     */
    data: ItemSolicitacaoCreateManyInput | ItemSolicitacaoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ItemSolicitacao update
   */
  export type ItemSolicitacaoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItemSolicitacao
     */
    select?: ItemSolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItemSolicitacao
     */
    omit?: ItemSolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemSolicitacaoInclude<ExtArgs> | null
    /**
     * The data needed to update a ItemSolicitacao.
     */
    data: XOR<ItemSolicitacaoUpdateInput, ItemSolicitacaoUncheckedUpdateInput>
    /**
     * Choose, which ItemSolicitacao to update.
     */
    where: ItemSolicitacaoWhereUniqueInput
  }

  /**
   * ItemSolicitacao updateMany
   */
  export type ItemSolicitacaoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ItemSolicitacaos.
     */
    data: XOR<ItemSolicitacaoUpdateManyMutationInput, ItemSolicitacaoUncheckedUpdateManyInput>
    /**
     * Filter which ItemSolicitacaos to update
     */
    where?: ItemSolicitacaoWhereInput
    /**
     * Limit how many ItemSolicitacaos to update.
     */
    limit?: number
  }

  /**
   * ItemSolicitacao upsert
   */
  export type ItemSolicitacaoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItemSolicitacao
     */
    select?: ItemSolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItemSolicitacao
     */
    omit?: ItemSolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemSolicitacaoInclude<ExtArgs> | null
    /**
     * The filter to search for the ItemSolicitacao to update in case it exists.
     */
    where: ItemSolicitacaoWhereUniqueInput
    /**
     * In case the ItemSolicitacao found by the `where` argument doesn't exist, create a new ItemSolicitacao with this data.
     */
    create: XOR<ItemSolicitacaoCreateInput, ItemSolicitacaoUncheckedCreateInput>
    /**
     * In case the ItemSolicitacao was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ItemSolicitacaoUpdateInput, ItemSolicitacaoUncheckedUpdateInput>
  }

  /**
   * ItemSolicitacao delete
   */
  export type ItemSolicitacaoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItemSolicitacao
     */
    select?: ItemSolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItemSolicitacao
     */
    omit?: ItemSolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemSolicitacaoInclude<ExtArgs> | null
    /**
     * Filter which ItemSolicitacao to delete.
     */
    where: ItemSolicitacaoWhereUniqueInput
  }

  /**
   * ItemSolicitacao deleteMany
   */
  export type ItemSolicitacaoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ItemSolicitacaos to delete
     */
    where?: ItemSolicitacaoWhereInput
    /**
     * Limit how many ItemSolicitacaos to delete.
     */
    limit?: number
  }

  /**
   * ItemSolicitacao without action
   */
  export type ItemSolicitacaoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ItemSolicitacao
     */
    select?: ItemSolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ItemSolicitacao
     */
    omit?: ItemSolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ItemSolicitacaoInclude<ExtArgs> | null
  }


  /**
   * Model AnexoSolicitacao
   */

  export type AggregateAnexoSolicitacao = {
    _count: AnexoSolicitacaoCountAggregateOutputType | null
    _avg: AnexoSolicitacaoAvgAggregateOutputType | null
    _sum: AnexoSolicitacaoSumAggregateOutputType | null
    _min: AnexoSolicitacaoMinAggregateOutputType | null
    _max: AnexoSolicitacaoMaxAggregateOutputType | null
  }

  export type AnexoSolicitacaoAvgAggregateOutputType = {
    tamanho_arquivo: number | null
  }

  export type AnexoSolicitacaoSumAggregateOutputType = {
    tamanho_arquivo: number | null
  }

  export type AnexoSolicitacaoMinAggregateOutputType = {
    id: string | null
    solicitacao_id: string | null
    nome_arquivo: string | null
    nome_original: string | null
    tipo_arquivo: string | null
    tamanho_arquivo: number | null
    caminho_arquivo: string | null
    data_upload: Date | null
  }

  export type AnexoSolicitacaoMaxAggregateOutputType = {
    id: string | null
    solicitacao_id: string | null
    nome_arquivo: string | null
    nome_original: string | null
    tipo_arquivo: string | null
    tamanho_arquivo: number | null
    caminho_arquivo: string | null
    data_upload: Date | null
  }

  export type AnexoSolicitacaoCountAggregateOutputType = {
    id: number
    solicitacao_id: number
    nome_arquivo: number
    nome_original: number
    tipo_arquivo: number
    tamanho_arquivo: number
    caminho_arquivo: number
    data_upload: number
    _all: number
  }


  export type AnexoSolicitacaoAvgAggregateInputType = {
    tamanho_arquivo?: true
  }

  export type AnexoSolicitacaoSumAggregateInputType = {
    tamanho_arquivo?: true
  }

  export type AnexoSolicitacaoMinAggregateInputType = {
    id?: true
    solicitacao_id?: true
    nome_arquivo?: true
    nome_original?: true
    tipo_arquivo?: true
    tamanho_arquivo?: true
    caminho_arquivo?: true
    data_upload?: true
  }

  export type AnexoSolicitacaoMaxAggregateInputType = {
    id?: true
    solicitacao_id?: true
    nome_arquivo?: true
    nome_original?: true
    tipo_arquivo?: true
    tamanho_arquivo?: true
    caminho_arquivo?: true
    data_upload?: true
  }

  export type AnexoSolicitacaoCountAggregateInputType = {
    id?: true
    solicitacao_id?: true
    nome_arquivo?: true
    nome_original?: true
    tipo_arquivo?: true
    tamanho_arquivo?: true
    caminho_arquivo?: true
    data_upload?: true
    _all?: true
  }

  export type AnexoSolicitacaoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AnexoSolicitacao to aggregate.
     */
    where?: AnexoSolicitacaoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnexoSolicitacaos to fetch.
     */
    orderBy?: AnexoSolicitacaoOrderByWithRelationInput | AnexoSolicitacaoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AnexoSolicitacaoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnexoSolicitacaos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnexoSolicitacaos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AnexoSolicitacaos
    **/
    _count?: true | AnexoSolicitacaoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AnexoSolicitacaoAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AnexoSolicitacaoSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AnexoSolicitacaoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AnexoSolicitacaoMaxAggregateInputType
  }

  export type GetAnexoSolicitacaoAggregateType<T extends AnexoSolicitacaoAggregateArgs> = {
        [P in keyof T & keyof AggregateAnexoSolicitacao]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAnexoSolicitacao[P]>
      : GetScalarType<T[P], AggregateAnexoSolicitacao[P]>
  }




  export type AnexoSolicitacaoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AnexoSolicitacaoWhereInput
    orderBy?: AnexoSolicitacaoOrderByWithAggregationInput | AnexoSolicitacaoOrderByWithAggregationInput[]
    by: AnexoSolicitacaoScalarFieldEnum[] | AnexoSolicitacaoScalarFieldEnum
    having?: AnexoSolicitacaoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AnexoSolicitacaoCountAggregateInputType | true
    _avg?: AnexoSolicitacaoAvgAggregateInputType
    _sum?: AnexoSolicitacaoSumAggregateInputType
    _min?: AnexoSolicitacaoMinAggregateInputType
    _max?: AnexoSolicitacaoMaxAggregateInputType
  }

  export type AnexoSolicitacaoGroupByOutputType = {
    id: string
    solicitacao_id: string
    nome_arquivo: string
    nome_original: string
    tipo_arquivo: string
    tamanho_arquivo: number
    caminho_arquivo: string
    data_upload: Date
    _count: AnexoSolicitacaoCountAggregateOutputType | null
    _avg: AnexoSolicitacaoAvgAggregateOutputType | null
    _sum: AnexoSolicitacaoSumAggregateOutputType | null
    _min: AnexoSolicitacaoMinAggregateOutputType | null
    _max: AnexoSolicitacaoMaxAggregateOutputType | null
  }

  type GetAnexoSolicitacaoGroupByPayload<T extends AnexoSolicitacaoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AnexoSolicitacaoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AnexoSolicitacaoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AnexoSolicitacaoGroupByOutputType[P]>
            : GetScalarType<T[P], AnexoSolicitacaoGroupByOutputType[P]>
        }
      >
    >


  export type AnexoSolicitacaoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    solicitacao_id?: boolean
    nome_arquivo?: boolean
    nome_original?: boolean
    tipo_arquivo?: boolean
    tamanho_arquivo?: boolean
    caminho_arquivo?: boolean
    data_upload?: boolean
    solicitacao?: boolean | SolicitacaoDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["anexoSolicitacao"]>



  export type AnexoSolicitacaoSelectScalar = {
    id?: boolean
    solicitacao_id?: boolean
    nome_arquivo?: boolean
    nome_original?: boolean
    tipo_arquivo?: boolean
    tamanho_arquivo?: boolean
    caminho_arquivo?: boolean
    data_upload?: boolean
  }

  export type AnexoSolicitacaoOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "solicitacao_id" | "nome_arquivo" | "nome_original" | "tipo_arquivo" | "tamanho_arquivo" | "caminho_arquivo" | "data_upload", ExtArgs["result"]["anexoSolicitacao"]>
  export type AnexoSolicitacaoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    solicitacao?: boolean | SolicitacaoDefaultArgs<ExtArgs>
  }

  export type $AnexoSolicitacaoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AnexoSolicitacao"
    objects: {
      solicitacao: Prisma.$SolicitacaoPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      solicitacao_id: string
      nome_arquivo: string
      nome_original: string
      tipo_arquivo: string
      tamanho_arquivo: number
      caminho_arquivo: string
      data_upload: Date
    }, ExtArgs["result"]["anexoSolicitacao"]>
    composites: {}
  }

  type AnexoSolicitacaoGetPayload<S extends boolean | null | undefined | AnexoSolicitacaoDefaultArgs> = $Result.GetResult<Prisma.$AnexoSolicitacaoPayload, S>

  type AnexoSolicitacaoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AnexoSolicitacaoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AnexoSolicitacaoCountAggregateInputType | true
    }

  export interface AnexoSolicitacaoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AnexoSolicitacao'], meta: { name: 'AnexoSolicitacao' } }
    /**
     * Find zero or one AnexoSolicitacao that matches the filter.
     * @param {AnexoSolicitacaoFindUniqueArgs} args - Arguments to find a AnexoSolicitacao
     * @example
     * // Get one AnexoSolicitacao
     * const anexoSolicitacao = await prisma.anexoSolicitacao.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AnexoSolicitacaoFindUniqueArgs>(args: SelectSubset<T, AnexoSolicitacaoFindUniqueArgs<ExtArgs>>): Prisma__AnexoSolicitacaoClient<$Result.GetResult<Prisma.$AnexoSolicitacaoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AnexoSolicitacao that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AnexoSolicitacaoFindUniqueOrThrowArgs} args - Arguments to find a AnexoSolicitacao
     * @example
     * // Get one AnexoSolicitacao
     * const anexoSolicitacao = await prisma.anexoSolicitacao.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AnexoSolicitacaoFindUniqueOrThrowArgs>(args: SelectSubset<T, AnexoSolicitacaoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AnexoSolicitacaoClient<$Result.GetResult<Prisma.$AnexoSolicitacaoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AnexoSolicitacao that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnexoSolicitacaoFindFirstArgs} args - Arguments to find a AnexoSolicitacao
     * @example
     * // Get one AnexoSolicitacao
     * const anexoSolicitacao = await prisma.anexoSolicitacao.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AnexoSolicitacaoFindFirstArgs>(args?: SelectSubset<T, AnexoSolicitacaoFindFirstArgs<ExtArgs>>): Prisma__AnexoSolicitacaoClient<$Result.GetResult<Prisma.$AnexoSolicitacaoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AnexoSolicitacao that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnexoSolicitacaoFindFirstOrThrowArgs} args - Arguments to find a AnexoSolicitacao
     * @example
     * // Get one AnexoSolicitacao
     * const anexoSolicitacao = await prisma.anexoSolicitacao.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AnexoSolicitacaoFindFirstOrThrowArgs>(args?: SelectSubset<T, AnexoSolicitacaoFindFirstOrThrowArgs<ExtArgs>>): Prisma__AnexoSolicitacaoClient<$Result.GetResult<Prisma.$AnexoSolicitacaoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AnexoSolicitacaos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnexoSolicitacaoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AnexoSolicitacaos
     * const anexoSolicitacaos = await prisma.anexoSolicitacao.findMany()
     * 
     * // Get first 10 AnexoSolicitacaos
     * const anexoSolicitacaos = await prisma.anexoSolicitacao.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const anexoSolicitacaoWithIdOnly = await prisma.anexoSolicitacao.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AnexoSolicitacaoFindManyArgs>(args?: SelectSubset<T, AnexoSolicitacaoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnexoSolicitacaoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AnexoSolicitacao.
     * @param {AnexoSolicitacaoCreateArgs} args - Arguments to create a AnexoSolicitacao.
     * @example
     * // Create one AnexoSolicitacao
     * const AnexoSolicitacao = await prisma.anexoSolicitacao.create({
     *   data: {
     *     // ... data to create a AnexoSolicitacao
     *   }
     * })
     * 
     */
    create<T extends AnexoSolicitacaoCreateArgs>(args: SelectSubset<T, AnexoSolicitacaoCreateArgs<ExtArgs>>): Prisma__AnexoSolicitacaoClient<$Result.GetResult<Prisma.$AnexoSolicitacaoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AnexoSolicitacaos.
     * @param {AnexoSolicitacaoCreateManyArgs} args - Arguments to create many AnexoSolicitacaos.
     * @example
     * // Create many AnexoSolicitacaos
     * const anexoSolicitacao = await prisma.anexoSolicitacao.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AnexoSolicitacaoCreateManyArgs>(args?: SelectSubset<T, AnexoSolicitacaoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a AnexoSolicitacao.
     * @param {AnexoSolicitacaoDeleteArgs} args - Arguments to delete one AnexoSolicitacao.
     * @example
     * // Delete one AnexoSolicitacao
     * const AnexoSolicitacao = await prisma.anexoSolicitacao.delete({
     *   where: {
     *     // ... filter to delete one AnexoSolicitacao
     *   }
     * })
     * 
     */
    delete<T extends AnexoSolicitacaoDeleteArgs>(args: SelectSubset<T, AnexoSolicitacaoDeleteArgs<ExtArgs>>): Prisma__AnexoSolicitacaoClient<$Result.GetResult<Prisma.$AnexoSolicitacaoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AnexoSolicitacao.
     * @param {AnexoSolicitacaoUpdateArgs} args - Arguments to update one AnexoSolicitacao.
     * @example
     * // Update one AnexoSolicitacao
     * const anexoSolicitacao = await prisma.anexoSolicitacao.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AnexoSolicitacaoUpdateArgs>(args: SelectSubset<T, AnexoSolicitacaoUpdateArgs<ExtArgs>>): Prisma__AnexoSolicitacaoClient<$Result.GetResult<Prisma.$AnexoSolicitacaoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AnexoSolicitacaos.
     * @param {AnexoSolicitacaoDeleteManyArgs} args - Arguments to filter AnexoSolicitacaos to delete.
     * @example
     * // Delete a few AnexoSolicitacaos
     * const { count } = await prisma.anexoSolicitacao.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AnexoSolicitacaoDeleteManyArgs>(args?: SelectSubset<T, AnexoSolicitacaoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AnexoSolicitacaos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnexoSolicitacaoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AnexoSolicitacaos
     * const anexoSolicitacao = await prisma.anexoSolicitacao.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AnexoSolicitacaoUpdateManyArgs>(args: SelectSubset<T, AnexoSolicitacaoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one AnexoSolicitacao.
     * @param {AnexoSolicitacaoUpsertArgs} args - Arguments to update or create a AnexoSolicitacao.
     * @example
     * // Update or create a AnexoSolicitacao
     * const anexoSolicitacao = await prisma.anexoSolicitacao.upsert({
     *   create: {
     *     // ... data to create a AnexoSolicitacao
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AnexoSolicitacao we want to update
     *   }
     * })
     */
    upsert<T extends AnexoSolicitacaoUpsertArgs>(args: SelectSubset<T, AnexoSolicitacaoUpsertArgs<ExtArgs>>): Prisma__AnexoSolicitacaoClient<$Result.GetResult<Prisma.$AnexoSolicitacaoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AnexoSolicitacaos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnexoSolicitacaoCountArgs} args - Arguments to filter AnexoSolicitacaos to count.
     * @example
     * // Count the number of AnexoSolicitacaos
     * const count = await prisma.anexoSolicitacao.count({
     *   where: {
     *     // ... the filter for the AnexoSolicitacaos we want to count
     *   }
     * })
    **/
    count<T extends AnexoSolicitacaoCountArgs>(
      args?: Subset<T, AnexoSolicitacaoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AnexoSolicitacaoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AnexoSolicitacao.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnexoSolicitacaoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AnexoSolicitacaoAggregateArgs>(args: Subset<T, AnexoSolicitacaoAggregateArgs>): Prisma.PrismaPromise<GetAnexoSolicitacaoAggregateType<T>>

    /**
     * Group by AnexoSolicitacao.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnexoSolicitacaoGroupByArgs} args - Group by arguments.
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
      T extends AnexoSolicitacaoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AnexoSolicitacaoGroupByArgs['orderBy'] }
        : { orderBy?: AnexoSolicitacaoGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AnexoSolicitacaoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAnexoSolicitacaoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AnexoSolicitacao model
   */
  readonly fields: AnexoSolicitacaoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AnexoSolicitacao.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AnexoSolicitacaoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    solicitacao<T extends SolicitacaoDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SolicitacaoDefaultArgs<ExtArgs>>): Prisma__SolicitacaoClient<$Result.GetResult<Prisma.$SolicitacaoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the AnexoSolicitacao model
   */
  interface AnexoSolicitacaoFieldRefs {
    readonly id: FieldRef<"AnexoSolicitacao", 'String'>
    readonly solicitacao_id: FieldRef<"AnexoSolicitacao", 'String'>
    readonly nome_arquivo: FieldRef<"AnexoSolicitacao", 'String'>
    readonly nome_original: FieldRef<"AnexoSolicitacao", 'String'>
    readonly tipo_arquivo: FieldRef<"AnexoSolicitacao", 'String'>
    readonly tamanho_arquivo: FieldRef<"AnexoSolicitacao", 'Int'>
    readonly caminho_arquivo: FieldRef<"AnexoSolicitacao", 'String'>
    readonly data_upload: FieldRef<"AnexoSolicitacao", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AnexoSolicitacao findUnique
   */
  export type AnexoSolicitacaoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnexoSolicitacao
     */
    select?: AnexoSolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnexoSolicitacao
     */
    omit?: AnexoSolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnexoSolicitacaoInclude<ExtArgs> | null
    /**
     * Filter, which AnexoSolicitacao to fetch.
     */
    where: AnexoSolicitacaoWhereUniqueInput
  }

  /**
   * AnexoSolicitacao findUniqueOrThrow
   */
  export type AnexoSolicitacaoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnexoSolicitacao
     */
    select?: AnexoSolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnexoSolicitacao
     */
    omit?: AnexoSolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnexoSolicitacaoInclude<ExtArgs> | null
    /**
     * Filter, which AnexoSolicitacao to fetch.
     */
    where: AnexoSolicitacaoWhereUniqueInput
  }

  /**
   * AnexoSolicitacao findFirst
   */
  export type AnexoSolicitacaoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnexoSolicitacao
     */
    select?: AnexoSolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnexoSolicitacao
     */
    omit?: AnexoSolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnexoSolicitacaoInclude<ExtArgs> | null
    /**
     * Filter, which AnexoSolicitacao to fetch.
     */
    where?: AnexoSolicitacaoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnexoSolicitacaos to fetch.
     */
    orderBy?: AnexoSolicitacaoOrderByWithRelationInput | AnexoSolicitacaoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AnexoSolicitacaos.
     */
    cursor?: AnexoSolicitacaoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnexoSolicitacaos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnexoSolicitacaos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AnexoSolicitacaos.
     */
    distinct?: AnexoSolicitacaoScalarFieldEnum | AnexoSolicitacaoScalarFieldEnum[]
  }

  /**
   * AnexoSolicitacao findFirstOrThrow
   */
  export type AnexoSolicitacaoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnexoSolicitacao
     */
    select?: AnexoSolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnexoSolicitacao
     */
    omit?: AnexoSolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnexoSolicitacaoInclude<ExtArgs> | null
    /**
     * Filter, which AnexoSolicitacao to fetch.
     */
    where?: AnexoSolicitacaoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnexoSolicitacaos to fetch.
     */
    orderBy?: AnexoSolicitacaoOrderByWithRelationInput | AnexoSolicitacaoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AnexoSolicitacaos.
     */
    cursor?: AnexoSolicitacaoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnexoSolicitacaos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnexoSolicitacaos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AnexoSolicitacaos.
     */
    distinct?: AnexoSolicitacaoScalarFieldEnum | AnexoSolicitacaoScalarFieldEnum[]
  }

  /**
   * AnexoSolicitacao findMany
   */
  export type AnexoSolicitacaoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnexoSolicitacao
     */
    select?: AnexoSolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnexoSolicitacao
     */
    omit?: AnexoSolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnexoSolicitacaoInclude<ExtArgs> | null
    /**
     * Filter, which AnexoSolicitacaos to fetch.
     */
    where?: AnexoSolicitacaoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnexoSolicitacaos to fetch.
     */
    orderBy?: AnexoSolicitacaoOrderByWithRelationInput | AnexoSolicitacaoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AnexoSolicitacaos.
     */
    cursor?: AnexoSolicitacaoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnexoSolicitacaos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnexoSolicitacaos.
     */
    skip?: number
    distinct?: AnexoSolicitacaoScalarFieldEnum | AnexoSolicitacaoScalarFieldEnum[]
  }

  /**
   * AnexoSolicitacao create
   */
  export type AnexoSolicitacaoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnexoSolicitacao
     */
    select?: AnexoSolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnexoSolicitacao
     */
    omit?: AnexoSolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnexoSolicitacaoInclude<ExtArgs> | null
    /**
     * The data needed to create a AnexoSolicitacao.
     */
    data: XOR<AnexoSolicitacaoCreateInput, AnexoSolicitacaoUncheckedCreateInput>
  }

  /**
   * AnexoSolicitacao createMany
   */
  export type AnexoSolicitacaoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AnexoSolicitacaos.
     */
    data: AnexoSolicitacaoCreateManyInput | AnexoSolicitacaoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AnexoSolicitacao update
   */
  export type AnexoSolicitacaoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnexoSolicitacao
     */
    select?: AnexoSolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnexoSolicitacao
     */
    omit?: AnexoSolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnexoSolicitacaoInclude<ExtArgs> | null
    /**
     * The data needed to update a AnexoSolicitacao.
     */
    data: XOR<AnexoSolicitacaoUpdateInput, AnexoSolicitacaoUncheckedUpdateInput>
    /**
     * Choose, which AnexoSolicitacao to update.
     */
    where: AnexoSolicitacaoWhereUniqueInput
  }

  /**
   * AnexoSolicitacao updateMany
   */
  export type AnexoSolicitacaoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AnexoSolicitacaos.
     */
    data: XOR<AnexoSolicitacaoUpdateManyMutationInput, AnexoSolicitacaoUncheckedUpdateManyInput>
    /**
     * Filter which AnexoSolicitacaos to update
     */
    where?: AnexoSolicitacaoWhereInput
    /**
     * Limit how many AnexoSolicitacaos to update.
     */
    limit?: number
  }

  /**
   * AnexoSolicitacao upsert
   */
  export type AnexoSolicitacaoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnexoSolicitacao
     */
    select?: AnexoSolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnexoSolicitacao
     */
    omit?: AnexoSolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnexoSolicitacaoInclude<ExtArgs> | null
    /**
     * The filter to search for the AnexoSolicitacao to update in case it exists.
     */
    where: AnexoSolicitacaoWhereUniqueInput
    /**
     * In case the AnexoSolicitacao found by the `where` argument doesn't exist, create a new AnexoSolicitacao with this data.
     */
    create: XOR<AnexoSolicitacaoCreateInput, AnexoSolicitacaoUncheckedCreateInput>
    /**
     * In case the AnexoSolicitacao was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AnexoSolicitacaoUpdateInput, AnexoSolicitacaoUncheckedUpdateInput>
  }

  /**
   * AnexoSolicitacao delete
   */
  export type AnexoSolicitacaoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnexoSolicitacao
     */
    select?: AnexoSolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnexoSolicitacao
     */
    omit?: AnexoSolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnexoSolicitacaoInclude<ExtArgs> | null
    /**
     * Filter which AnexoSolicitacao to delete.
     */
    where: AnexoSolicitacaoWhereUniqueInput
  }

  /**
   * AnexoSolicitacao deleteMany
   */
  export type AnexoSolicitacaoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AnexoSolicitacaos to delete
     */
    where?: AnexoSolicitacaoWhereInput
    /**
     * Limit how many AnexoSolicitacaos to delete.
     */
    limit?: number
  }

  /**
   * AnexoSolicitacao without action
   */
  export type AnexoSolicitacaoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnexoSolicitacao
     */
    select?: AnexoSolicitacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnexoSolicitacao
     */
    omit?: AnexoSolicitacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnexoSolicitacaoInclude<ExtArgs> | null
  }


  /**
   * Model Aprovacao
   */

  export type AggregateAprovacao = {
    _count: AprovacaoCountAggregateOutputType | null
    _min: AprovacaoMinAggregateOutputType | null
    _max: AprovacaoMaxAggregateOutputType | null
  }

  export type AprovacaoMinAggregateOutputType = {
    id: string | null
    solicitacao_id: string | null
    aprovador_id: string | null
    status: string | null
    comentarios: string | null
    data_aprovacao: Date | null
    data_criacao: Date | null
  }

  export type AprovacaoMaxAggregateOutputType = {
    id: string | null
    solicitacao_id: string | null
    aprovador_id: string | null
    status: string | null
    comentarios: string | null
    data_aprovacao: Date | null
    data_criacao: Date | null
  }

  export type AprovacaoCountAggregateOutputType = {
    id: number
    solicitacao_id: number
    aprovador_id: number
    status: number
    comentarios: number
    data_aprovacao: number
    data_criacao: number
    _all: number
  }


  export type AprovacaoMinAggregateInputType = {
    id?: true
    solicitacao_id?: true
    aprovador_id?: true
    status?: true
    comentarios?: true
    data_aprovacao?: true
    data_criacao?: true
  }

  export type AprovacaoMaxAggregateInputType = {
    id?: true
    solicitacao_id?: true
    aprovador_id?: true
    status?: true
    comentarios?: true
    data_aprovacao?: true
    data_criacao?: true
  }

  export type AprovacaoCountAggregateInputType = {
    id?: true
    solicitacao_id?: true
    aprovador_id?: true
    status?: true
    comentarios?: true
    data_aprovacao?: true
    data_criacao?: true
    _all?: true
  }

  export type AprovacaoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Aprovacao to aggregate.
     */
    where?: AprovacaoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Aprovacaos to fetch.
     */
    orderBy?: AprovacaoOrderByWithRelationInput | AprovacaoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AprovacaoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Aprovacaos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Aprovacaos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Aprovacaos
    **/
    _count?: true | AprovacaoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AprovacaoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AprovacaoMaxAggregateInputType
  }

  export type GetAprovacaoAggregateType<T extends AprovacaoAggregateArgs> = {
        [P in keyof T & keyof AggregateAprovacao]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAprovacao[P]>
      : GetScalarType<T[P], AggregateAprovacao[P]>
  }




  export type AprovacaoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AprovacaoWhereInput
    orderBy?: AprovacaoOrderByWithAggregationInput | AprovacaoOrderByWithAggregationInput[]
    by: AprovacaoScalarFieldEnum[] | AprovacaoScalarFieldEnum
    having?: AprovacaoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AprovacaoCountAggregateInputType | true
    _min?: AprovacaoMinAggregateInputType
    _max?: AprovacaoMaxAggregateInputType
  }

  export type AprovacaoGroupByOutputType = {
    id: string
    solicitacao_id: string
    aprovador_id: string
    status: string
    comentarios: string | null
    data_aprovacao: Date | null
    data_criacao: Date
    _count: AprovacaoCountAggregateOutputType | null
    _min: AprovacaoMinAggregateOutputType | null
    _max: AprovacaoMaxAggregateOutputType | null
  }

  type GetAprovacaoGroupByPayload<T extends AprovacaoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AprovacaoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AprovacaoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AprovacaoGroupByOutputType[P]>
            : GetScalarType<T[P], AprovacaoGroupByOutputType[P]>
        }
      >
    >


  export type AprovacaoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    solicitacao_id?: boolean
    aprovador_id?: boolean
    status?: boolean
    comentarios?: boolean
    data_aprovacao?: boolean
    data_criacao?: boolean
    solicitacao?: boolean | SolicitacaoDefaultArgs<ExtArgs>
    aprovador?: boolean | UsuarioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["aprovacao"]>



  export type AprovacaoSelectScalar = {
    id?: boolean
    solicitacao_id?: boolean
    aprovador_id?: boolean
    status?: boolean
    comentarios?: boolean
    data_aprovacao?: boolean
    data_criacao?: boolean
  }

  export type AprovacaoOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "solicitacao_id" | "aprovador_id" | "status" | "comentarios" | "data_aprovacao" | "data_criacao", ExtArgs["result"]["aprovacao"]>
  export type AprovacaoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    solicitacao?: boolean | SolicitacaoDefaultArgs<ExtArgs>
    aprovador?: boolean | UsuarioDefaultArgs<ExtArgs>
  }

  export type $AprovacaoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Aprovacao"
    objects: {
      solicitacao: Prisma.$SolicitacaoPayload<ExtArgs>
      aprovador: Prisma.$UsuarioPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      solicitacao_id: string
      aprovador_id: string
      status: string
      comentarios: string | null
      data_aprovacao: Date | null
      data_criacao: Date
    }, ExtArgs["result"]["aprovacao"]>
    composites: {}
  }

  type AprovacaoGetPayload<S extends boolean | null | undefined | AprovacaoDefaultArgs> = $Result.GetResult<Prisma.$AprovacaoPayload, S>

  type AprovacaoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AprovacaoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AprovacaoCountAggregateInputType | true
    }

  export interface AprovacaoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Aprovacao'], meta: { name: 'Aprovacao' } }
    /**
     * Find zero or one Aprovacao that matches the filter.
     * @param {AprovacaoFindUniqueArgs} args - Arguments to find a Aprovacao
     * @example
     * // Get one Aprovacao
     * const aprovacao = await prisma.aprovacao.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AprovacaoFindUniqueArgs>(args: SelectSubset<T, AprovacaoFindUniqueArgs<ExtArgs>>): Prisma__AprovacaoClient<$Result.GetResult<Prisma.$AprovacaoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Aprovacao that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AprovacaoFindUniqueOrThrowArgs} args - Arguments to find a Aprovacao
     * @example
     * // Get one Aprovacao
     * const aprovacao = await prisma.aprovacao.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AprovacaoFindUniqueOrThrowArgs>(args: SelectSubset<T, AprovacaoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AprovacaoClient<$Result.GetResult<Prisma.$AprovacaoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Aprovacao that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AprovacaoFindFirstArgs} args - Arguments to find a Aprovacao
     * @example
     * // Get one Aprovacao
     * const aprovacao = await prisma.aprovacao.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AprovacaoFindFirstArgs>(args?: SelectSubset<T, AprovacaoFindFirstArgs<ExtArgs>>): Prisma__AprovacaoClient<$Result.GetResult<Prisma.$AprovacaoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Aprovacao that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AprovacaoFindFirstOrThrowArgs} args - Arguments to find a Aprovacao
     * @example
     * // Get one Aprovacao
     * const aprovacao = await prisma.aprovacao.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AprovacaoFindFirstOrThrowArgs>(args?: SelectSubset<T, AprovacaoFindFirstOrThrowArgs<ExtArgs>>): Prisma__AprovacaoClient<$Result.GetResult<Prisma.$AprovacaoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Aprovacaos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AprovacaoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Aprovacaos
     * const aprovacaos = await prisma.aprovacao.findMany()
     * 
     * // Get first 10 Aprovacaos
     * const aprovacaos = await prisma.aprovacao.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const aprovacaoWithIdOnly = await prisma.aprovacao.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AprovacaoFindManyArgs>(args?: SelectSubset<T, AprovacaoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AprovacaoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Aprovacao.
     * @param {AprovacaoCreateArgs} args - Arguments to create a Aprovacao.
     * @example
     * // Create one Aprovacao
     * const Aprovacao = await prisma.aprovacao.create({
     *   data: {
     *     // ... data to create a Aprovacao
     *   }
     * })
     * 
     */
    create<T extends AprovacaoCreateArgs>(args: SelectSubset<T, AprovacaoCreateArgs<ExtArgs>>): Prisma__AprovacaoClient<$Result.GetResult<Prisma.$AprovacaoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Aprovacaos.
     * @param {AprovacaoCreateManyArgs} args - Arguments to create many Aprovacaos.
     * @example
     * // Create many Aprovacaos
     * const aprovacao = await prisma.aprovacao.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AprovacaoCreateManyArgs>(args?: SelectSubset<T, AprovacaoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Aprovacao.
     * @param {AprovacaoDeleteArgs} args - Arguments to delete one Aprovacao.
     * @example
     * // Delete one Aprovacao
     * const Aprovacao = await prisma.aprovacao.delete({
     *   where: {
     *     // ... filter to delete one Aprovacao
     *   }
     * })
     * 
     */
    delete<T extends AprovacaoDeleteArgs>(args: SelectSubset<T, AprovacaoDeleteArgs<ExtArgs>>): Prisma__AprovacaoClient<$Result.GetResult<Prisma.$AprovacaoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Aprovacao.
     * @param {AprovacaoUpdateArgs} args - Arguments to update one Aprovacao.
     * @example
     * // Update one Aprovacao
     * const aprovacao = await prisma.aprovacao.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AprovacaoUpdateArgs>(args: SelectSubset<T, AprovacaoUpdateArgs<ExtArgs>>): Prisma__AprovacaoClient<$Result.GetResult<Prisma.$AprovacaoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Aprovacaos.
     * @param {AprovacaoDeleteManyArgs} args - Arguments to filter Aprovacaos to delete.
     * @example
     * // Delete a few Aprovacaos
     * const { count } = await prisma.aprovacao.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AprovacaoDeleteManyArgs>(args?: SelectSubset<T, AprovacaoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Aprovacaos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AprovacaoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Aprovacaos
     * const aprovacao = await prisma.aprovacao.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AprovacaoUpdateManyArgs>(args: SelectSubset<T, AprovacaoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Aprovacao.
     * @param {AprovacaoUpsertArgs} args - Arguments to update or create a Aprovacao.
     * @example
     * // Update or create a Aprovacao
     * const aprovacao = await prisma.aprovacao.upsert({
     *   create: {
     *     // ... data to create a Aprovacao
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Aprovacao we want to update
     *   }
     * })
     */
    upsert<T extends AprovacaoUpsertArgs>(args: SelectSubset<T, AprovacaoUpsertArgs<ExtArgs>>): Prisma__AprovacaoClient<$Result.GetResult<Prisma.$AprovacaoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Aprovacaos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AprovacaoCountArgs} args - Arguments to filter Aprovacaos to count.
     * @example
     * // Count the number of Aprovacaos
     * const count = await prisma.aprovacao.count({
     *   where: {
     *     // ... the filter for the Aprovacaos we want to count
     *   }
     * })
    **/
    count<T extends AprovacaoCountArgs>(
      args?: Subset<T, AprovacaoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AprovacaoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Aprovacao.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AprovacaoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AprovacaoAggregateArgs>(args: Subset<T, AprovacaoAggregateArgs>): Prisma.PrismaPromise<GetAprovacaoAggregateType<T>>

    /**
     * Group by Aprovacao.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AprovacaoGroupByArgs} args - Group by arguments.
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
      T extends AprovacaoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AprovacaoGroupByArgs['orderBy'] }
        : { orderBy?: AprovacaoGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AprovacaoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAprovacaoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Aprovacao model
   */
  readonly fields: AprovacaoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Aprovacao.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AprovacaoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    solicitacao<T extends SolicitacaoDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SolicitacaoDefaultArgs<ExtArgs>>): Prisma__SolicitacaoClient<$Result.GetResult<Prisma.$SolicitacaoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    aprovador<T extends UsuarioDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UsuarioDefaultArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the Aprovacao model
   */
  interface AprovacaoFieldRefs {
    readonly id: FieldRef<"Aprovacao", 'String'>
    readonly solicitacao_id: FieldRef<"Aprovacao", 'String'>
    readonly aprovador_id: FieldRef<"Aprovacao", 'String'>
    readonly status: FieldRef<"Aprovacao", 'String'>
    readonly comentarios: FieldRef<"Aprovacao", 'String'>
    readonly data_aprovacao: FieldRef<"Aprovacao", 'DateTime'>
    readonly data_criacao: FieldRef<"Aprovacao", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Aprovacao findUnique
   */
  export type AprovacaoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Aprovacao
     */
    select?: AprovacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Aprovacao
     */
    omit?: AprovacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AprovacaoInclude<ExtArgs> | null
    /**
     * Filter, which Aprovacao to fetch.
     */
    where: AprovacaoWhereUniqueInput
  }

  /**
   * Aprovacao findUniqueOrThrow
   */
  export type AprovacaoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Aprovacao
     */
    select?: AprovacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Aprovacao
     */
    omit?: AprovacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AprovacaoInclude<ExtArgs> | null
    /**
     * Filter, which Aprovacao to fetch.
     */
    where: AprovacaoWhereUniqueInput
  }

  /**
   * Aprovacao findFirst
   */
  export type AprovacaoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Aprovacao
     */
    select?: AprovacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Aprovacao
     */
    omit?: AprovacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AprovacaoInclude<ExtArgs> | null
    /**
     * Filter, which Aprovacao to fetch.
     */
    where?: AprovacaoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Aprovacaos to fetch.
     */
    orderBy?: AprovacaoOrderByWithRelationInput | AprovacaoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Aprovacaos.
     */
    cursor?: AprovacaoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Aprovacaos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Aprovacaos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Aprovacaos.
     */
    distinct?: AprovacaoScalarFieldEnum | AprovacaoScalarFieldEnum[]
  }

  /**
   * Aprovacao findFirstOrThrow
   */
  export type AprovacaoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Aprovacao
     */
    select?: AprovacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Aprovacao
     */
    omit?: AprovacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AprovacaoInclude<ExtArgs> | null
    /**
     * Filter, which Aprovacao to fetch.
     */
    where?: AprovacaoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Aprovacaos to fetch.
     */
    orderBy?: AprovacaoOrderByWithRelationInput | AprovacaoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Aprovacaos.
     */
    cursor?: AprovacaoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Aprovacaos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Aprovacaos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Aprovacaos.
     */
    distinct?: AprovacaoScalarFieldEnum | AprovacaoScalarFieldEnum[]
  }

  /**
   * Aprovacao findMany
   */
  export type AprovacaoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Aprovacao
     */
    select?: AprovacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Aprovacao
     */
    omit?: AprovacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AprovacaoInclude<ExtArgs> | null
    /**
     * Filter, which Aprovacaos to fetch.
     */
    where?: AprovacaoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Aprovacaos to fetch.
     */
    orderBy?: AprovacaoOrderByWithRelationInput | AprovacaoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Aprovacaos.
     */
    cursor?: AprovacaoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Aprovacaos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Aprovacaos.
     */
    skip?: number
    distinct?: AprovacaoScalarFieldEnum | AprovacaoScalarFieldEnum[]
  }

  /**
   * Aprovacao create
   */
  export type AprovacaoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Aprovacao
     */
    select?: AprovacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Aprovacao
     */
    omit?: AprovacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AprovacaoInclude<ExtArgs> | null
    /**
     * The data needed to create a Aprovacao.
     */
    data: XOR<AprovacaoCreateInput, AprovacaoUncheckedCreateInput>
  }

  /**
   * Aprovacao createMany
   */
  export type AprovacaoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Aprovacaos.
     */
    data: AprovacaoCreateManyInput | AprovacaoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Aprovacao update
   */
  export type AprovacaoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Aprovacao
     */
    select?: AprovacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Aprovacao
     */
    omit?: AprovacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AprovacaoInclude<ExtArgs> | null
    /**
     * The data needed to update a Aprovacao.
     */
    data: XOR<AprovacaoUpdateInput, AprovacaoUncheckedUpdateInput>
    /**
     * Choose, which Aprovacao to update.
     */
    where: AprovacaoWhereUniqueInput
  }

  /**
   * Aprovacao updateMany
   */
  export type AprovacaoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Aprovacaos.
     */
    data: XOR<AprovacaoUpdateManyMutationInput, AprovacaoUncheckedUpdateManyInput>
    /**
     * Filter which Aprovacaos to update
     */
    where?: AprovacaoWhereInput
    /**
     * Limit how many Aprovacaos to update.
     */
    limit?: number
  }

  /**
   * Aprovacao upsert
   */
  export type AprovacaoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Aprovacao
     */
    select?: AprovacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Aprovacao
     */
    omit?: AprovacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AprovacaoInclude<ExtArgs> | null
    /**
     * The filter to search for the Aprovacao to update in case it exists.
     */
    where: AprovacaoWhereUniqueInput
    /**
     * In case the Aprovacao found by the `where` argument doesn't exist, create a new Aprovacao with this data.
     */
    create: XOR<AprovacaoCreateInput, AprovacaoUncheckedCreateInput>
    /**
     * In case the Aprovacao was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AprovacaoUpdateInput, AprovacaoUncheckedUpdateInput>
  }

  /**
   * Aprovacao delete
   */
  export type AprovacaoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Aprovacao
     */
    select?: AprovacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Aprovacao
     */
    omit?: AprovacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AprovacaoInclude<ExtArgs> | null
    /**
     * Filter which Aprovacao to delete.
     */
    where: AprovacaoWhereUniqueInput
  }

  /**
   * Aprovacao deleteMany
   */
  export type AprovacaoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Aprovacaos to delete
     */
    where?: AprovacaoWhereInput
    /**
     * Limit how many Aprovacaos to delete.
     */
    limit?: number
  }

  /**
   * Aprovacao without action
   */
  export type AprovacaoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Aprovacao
     */
    select?: AprovacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Aprovacao
     */
    omit?: AprovacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AprovacaoInclude<ExtArgs> | null
  }


  /**
   * Model Cotacao
   */

  export type AggregateCotacao = {
    _count: CotacaoCountAggregateOutputType | null
    _avg: CotacaoAvgAggregateOutputType | null
    _sum: CotacaoSumAggregateOutputType | null
    _min: CotacaoMinAggregateOutputType | null
    _max: CotacaoMaxAggregateOutputType | null
  }

  export type CotacaoAvgAggregateOutputType = {
    valor_total: Decimal | null
    prazo_entrega: number | null
  }

  export type CotacaoSumAggregateOutputType = {
    valor_total: Decimal | null
    prazo_entrega: number | null
  }

  export type CotacaoMinAggregateOutputType = {
    id: string | null
    solicitacao_id: string | null
    fornecedor_id: string | null
    valor_total: Decimal | null
    prazo_entrega: number | null
    condicoes_pagamento: string | null
    validade_proposta: Date | null
    observacoes: string | null
    is_vencedora: boolean | null
    data_criacao: Date | null
  }

  export type CotacaoMaxAggregateOutputType = {
    id: string | null
    solicitacao_id: string | null
    fornecedor_id: string | null
    valor_total: Decimal | null
    prazo_entrega: number | null
    condicoes_pagamento: string | null
    validade_proposta: Date | null
    observacoes: string | null
    is_vencedora: boolean | null
    data_criacao: Date | null
  }

  export type CotacaoCountAggregateOutputType = {
    id: number
    solicitacao_id: number
    fornecedor_id: number
    valor_total: number
    prazo_entrega: number
    condicoes_pagamento: number
    validade_proposta: number
    observacoes: number
    is_vencedora: number
    data_criacao: number
    _all: number
  }


  export type CotacaoAvgAggregateInputType = {
    valor_total?: true
    prazo_entrega?: true
  }

  export type CotacaoSumAggregateInputType = {
    valor_total?: true
    prazo_entrega?: true
  }

  export type CotacaoMinAggregateInputType = {
    id?: true
    solicitacao_id?: true
    fornecedor_id?: true
    valor_total?: true
    prazo_entrega?: true
    condicoes_pagamento?: true
    validade_proposta?: true
    observacoes?: true
    is_vencedora?: true
    data_criacao?: true
  }

  export type CotacaoMaxAggregateInputType = {
    id?: true
    solicitacao_id?: true
    fornecedor_id?: true
    valor_total?: true
    prazo_entrega?: true
    condicoes_pagamento?: true
    validade_proposta?: true
    observacoes?: true
    is_vencedora?: true
    data_criacao?: true
  }

  export type CotacaoCountAggregateInputType = {
    id?: true
    solicitacao_id?: true
    fornecedor_id?: true
    valor_total?: true
    prazo_entrega?: true
    condicoes_pagamento?: true
    validade_proposta?: true
    observacoes?: true
    is_vencedora?: true
    data_criacao?: true
    _all?: true
  }

  export type CotacaoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Cotacao to aggregate.
     */
    where?: CotacaoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Cotacaos to fetch.
     */
    orderBy?: CotacaoOrderByWithRelationInput | CotacaoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CotacaoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Cotacaos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Cotacaos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Cotacaos
    **/
    _count?: true | CotacaoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CotacaoAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CotacaoSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CotacaoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CotacaoMaxAggregateInputType
  }

  export type GetCotacaoAggregateType<T extends CotacaoAggregateArgs> = {
        [P in keyof T & keyof AggregateCotacao]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCotacao[P]>
      : GetScalarType<T[P], AggregateCotacao[P]>
  }




  export type CotacaoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CotacaoWhereInput
    orderBy?: CotacaoOrderByWithAggregationInput | CotacaoOrderByWithAggregationInput[]
    by: CotacaoScalarFieldEnum[] | CotacaoScalarFieldEnum
    having?: CotacaoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CotacaoCountAggregateInputType | true
    _avg?: CotacaoAvgAggregateInputType
    _sum?: CotacaoSumAggregateInputType
    _min?: CotacaoMinAggregateInputType
    _max?: CotacaoMaxAggregateInputType
  }

  export type CotacaoGroupByOutputType = {
    id: string
    solicitacao_id: string
    fornecedor_id: string
    valor_total: Decimal
    prazo_entrega: number
    condicoes_pagamento: string | null
    validade_proposta: Date | null
    observacoes: string | null
    is_vencedora: boolean
    data_criacao: Date
    _count: CotacaoCountAggregateOutputType | null
    _avg: CotacaoAvgAggregateOutputType | null
    _sum: CotacaoSumAggregateOutputType | null
    _min: CotacaoMinAggregateOutputType | null
    _max: CotacaoMaxAggregateOutputType | null
  }

  type GetCotacaoGroupByPayload<T extends CotacaoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CotacaoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CotacaoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CotacaoGroupByOutputType[P]>
            : GetScalarType<T[P], CotacaoGroupByOutputType[P]>
        }
      >
    >


  export type CotacaoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    solicitacao_id?: boolean
    fornecedor_id?: boolean
    valor_total?: boolean
    prazo_entrega?: boolean
    condicoes_pagamento?: boolean
    validade_proposta?: boolean
    observacoes?: boolean
    is_vencedora?: boolean
    data_criacao?: boolean
    solicitacao?: boolean | SolicitacaoDefaultArgs<ExtArgs>
    fornecedor?: boolean | FornecedorDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["cotacao"]>



  export type CotacaoSelectScalar = {
    id?: boolean
    solicitacao_id?: boolean
    fornecedor_id?: boolean
    valor_total?: boolean
    prazo_entrega?: boolean
    condicoes_pagamento?: boolean
    validade_proposta?: boolean
    observacoes?: boolean
    is_vencedora?: boolean
    data_criacao?: boolean
  }

  export type CotacaoOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "solicitacao_id" | "fornecedor_id" | "valor_total" | "prazo_entrega" | "condicoes_pagamento" | "validade_proposta" | "observacoes" | "is_vencedora" | "data_criacao", ExtArgs["result"]["cotacao"]>
  export type CotacaoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    solicitacao?: boolean | SolicitacaoDefaultArgs<ExtArgs>
    fornecedor?: boolean | FornecedorDefaultArgs<ExtArgs>
  }

  export type $CotacaoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Cotacao"
    objects: {
      solicitacao: Prisma.$SolicitacaoPayload<ExtArgs>
      fornecedor: Prisma.$FornecedorPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      solicitacao_id: string
      fornecedor_id: string
      valor_total: Prisma.Decimal
      prazo_entrega: number
      condicoes_pagamento: string | null
      validade_proposta: Date | null
      observacoes: string | null
      is_vencedora: boolean
      data_criacao: Date
    }, ExtArgs["result"]["cotacao"]>
    composites: {}
  }

  type CotacaoGetPayload<S extends boolean | null | undefined | CotacaoDefaultArgs> = $Result.GetResult<Prisma.$CotacaoPayload, S>

  type CotacaoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CotacaoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CotacaoCountAggregateInputType | true
    }

  export interface CotacaoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Cotacao'], meta: { name: 'Cotacao' } }
    /**
     * Find zero or one Cotacao that matches the filter.
     * @param {CotacaoFindUniqueArgs} args - Arguments to find a Cotacao
     * @example
     * // Get one Cotacao
     * const cotacao = await prisma.cotacao.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CotacaoFindUniqueArgs>(args: SelectSubset<T, CotacaoFindUniqueArgs<ExtArgs>>): Prisma__CotacaoClient<$Result.GetResult<Prisma.$CotacaoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Cotacao that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CotacaoFindUniqueOrThrowArgs} args - Arguments to find a Cotacao
     * @example
     * // Get one Cotacao
     * const cotacao = await prisma.cotacao.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CotacaoFindUniqueOrThrowArgs>(args: SelectSubset<T, CotacaoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CotacaoClient<$Result.GetResult<Prisma.$CotacaoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Cotacao that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CotacaoFindFirstArgs} args - Arguments to find a Cotacao
     * @example
     * // Get one Cotacao
     * const cotacao = await prisma.cotacao.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CotacaoFindFirstArgs>(args?: SelectSubset<T, CotacaoFindFirstArgs<ExtArgs>>): Prisma__CotacaoClient<$Result.GetResult<Prisma.$CotacaoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Cotacao that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CotacaoFindFirstOrThrowArgs} args - Arguments to find a Cotacao
     * @example
     * // Get one Cotacao
     * const cotacao = await prisma.cotacao.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CotacaoFindFirstOrThrowArgs>(args?: SelectSubset<T, CotacaoFindFirstOrThrowArgs<ExtArgs>>): Prisma__CotacaoClient<$Result.GetResult<Prisma.$CotacaoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Cotacaos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CotacaoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Cotacaos
     * const cotacaos = await prisma.cotacao.findMany()
     * 
     * // Get first 10 Cotacaos
     * const cotacaos = await prisma.cotacao.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const cotacaoWithIdOnly = await prisma.cotacao.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CotacaoFindManyArgs>(args?: SelectSubset<T, CotacaoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CotacaoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Cotacao.
     * @param {CotacaoCreateArgs} args - Arguments to create a Cotacao.
     * @example
     * // Create one Cotacao
     * const Cotacao = await prisma.cotacao.create({
     *   data: {
     *     // ... data to create a Cotacao
     *   }
     * })
     * 
     */
    create<T extends CotacaoCreateArgs>(args: SelectSubset<T, CotacaoCreateArgs<ExtArgs>>): Prisma__CotacaoClient<$Result.GetResult<Prisma.$CotacaoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Cotacaos.
     * @param {CotacaoCreateManyArgs} args - Arguments to create many Cotacaos.
     * @example
     * // Create many Cotacaos
     * const cotacao = await prisma.cotacao.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CotacaoCreateManyArgs>(args?: SelectSubset<T, CotacaoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Cotacao.
     * @param {CotacaoDeleteArgs} args - Arguments to delete one Cotacao.
     * @example
     * // Delete one Cotacao
     * const Cotacao = await prisma.cotacao.delete({
     *   where: {
     *     // ... filter to delete one Cotacao
     *   }
     * })
     * 
     */
    delete<T extends CotacaoDeleteArgs>(args: SelectSubset<T, CotacaoDeleteArgs<ExtArgs>>): Prisma__CotacaoClient<$Result.GetResult<Prisma.$CotacaoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Cotacao.
     * @param {CotacaoUpdateArgs} args - Arguments to update one Cotacao.
     * @example
     * // Update one Cotacao
     * const cotacao = await prisma.cotacao.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CotacaoUpdateArgs>(args: SelectSubset<T, CotacaoUpdateArgs<ExtArgs>>): Prisma__CotacaoClient<$Result.GetResult<Prisma.$CotacaoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Cotacaos.
     * @param {CotacaoDeleteManyArgs} args - Arguments to filter Cotacaos to delete.
     * @example
     * // Delete a few Cotacaos
     * const { count } = await prisma.cotacao.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CotacaoDeleteManyArgs>(args?: SelectSubset<T, CotacaoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Cotacaos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CotacaoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Cotacaos
     * const cotacao = await prisma.cotacao.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CotacaoUpdateManyArgs>(args: SelectSubset<T, CotacaoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Cotacao.
     * @param {CotacaoUpsertArgs} args - Arguments to update or create a Cotacao.
     * @example
     * // Update or create a Cotacao
     * const cotacao = await prisma.cotacao.upsert({
     *   create: {
     *     // ... data to create a Cotacao
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Cotacao we want to update
     *   }
     * })
     */
    upsert<T extends CotacaoUpsertArgs>(args: SelectSubset<T, CotacaoUpsertArgs<ExtArgs>>): Prisma__CotacaoClient<$Result.GetResult<Prisma.$CotacaoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Cotacaos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CotacaoCountArgs} args - Arguments to filter Cotacaos to count.
     * @example
     * // Count the number of Cotacaos
     * const count = await prisma.cotacao.count({
     *   where: {
     *     // ... the filter for the Cotacaos we want to count
     *   }
     * })
    **/
    count<T extends CotacaoCountArgs>(
      args?: Subset<T, CotacaoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CotacaoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Cotacao.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CotacaoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CotacaoAggregateArgs>(args: Subset<T, CotacaoAggregateArgs>): Prisma.PrismaPromise<GetCotacaoAggregateType<T>>

    /**
     * Group by Cotacao.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CotacaoGroupByArgs} args - Group by arguments.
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
      T extends CotacaoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CotacaoGroupByArgs['orderBy'] }
        : { orderBy?: CotacaoGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, CotacaoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCotacaoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Cotacao model
   */
  readonly fields: CotacaoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Cotacao.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CotacaoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    solicitacao<T extends SolicitacaoDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SolicitacaoDefaultArgs<ExtArgs>>): Prisma__SolicitacaoClient<$Result.GetResult<Prisma.$SolicitacaoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    fornecedor<T extends FornecedorDefaultArgs<ExtArgs> = {}>(args?: Subset<T, FornecedorDefaultArgs<ExtArgs>>): Prisma__FornecedorClient<$Result.GetResult<Prisma.$FornecedorPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the Cotacao model
   */
  interface CotacaoFieldRefs {
    readonly id: FieldRef<"Cotacao", 'String'>
    readonly solicitacao_id: FieldRef<"Cotacao", 'String'>
    readonly fornecedor_id: FieldRef<"Cotacao", 'String'>
    readonly valor_total: FieldRef<"Cotacao", 'Decimal'>
    readonly prazo_entrega: FieldRef<"Cotacao", 'Int'>
    readonly condicoes_pagamento: FieldRef<"Cotacao", 'String'>
    readonly validade_proposta: FieldRef<"Cotacao", 'DateTime'>
    readonly observacoes: FieldRef<"Cotacao", 'String'>
    readonly is_vencedora: FieldRef<"Cotacao", 'Boolean'>
    readonly data_criacao: FieldRef<"Cotacao", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Cotacao findUnique
   */
  export type CotacaoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cotacao
     */
    select?: CotacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cotacao
     */
    omit?: CotacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CotacaoInclude<ExtArgs> | null
    /**
     * Filter, which Cotacao to fetch.
     */
    where: CotacaoWhereUniqueInput
  }

  /**
   * Cotacao findUniqueOrThrow
   */
  export type CotacaoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cotacao
     */
    select?: CotacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cotacao
     */
    omit?: CotacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CotacaoInclude<ExtArgs> | null
    /**
     * Filter, which Cotacao to fetch.
     */
    where: CotacaoWhereUniqueInput
  }

  /**
   * Cotacao findFirst
   */
  export type CotacaoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cotacao
     */
    select?: CotacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cotacao
     */
    omit?: CotacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CotacaoInclude<ExtArgs> | null
    /**
     * Filter, which Cotacao to fetch.
     */
    where?: CotacaoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Cotacaos to fetch.
     */
    orderBy?: CotacaoOrderByWithRelationInput | CotacaoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Cotacaos.
     */
    cursor?: CotacaoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Cotacaos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Cotacaos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Cotacaos.
     */
    distinct?: CotacaoScalarFieldEnum | CotacaoScalarFieldEnum[]
  }

  /**
   * Cotacao findFirstOrThrow
   */
  export type CotacaoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cotacao
     */
    select?: CotacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cotacao
     */
    omit?: CotacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CotacaoInclude<ExtArgs> | null
    /**
     * Filter, which Cotacao to fetch.
     */
    where?: CotacaoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Cotacaos to fetch.
     */
    orderBy?: CotacaoOrderByWithRelationInput | CotacaoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Cotacaos.
     */
    cursor?: CotacaoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Cotacaos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Cotacaos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Cotacaos.
     */
    distinct?: CotacaoScalarFieldEnum | CotacaoScalarFieldEnum[]
  }

  /**
   * Cotacao findMany
   */
  export type CotacaoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cotacao
     */
    select?: CotacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cotacao
     */
    omit?: CotacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CotacaoInclude<ExtArgs> | null
    /**
     * Filter, which Cotacaos to fetch.
     */
    where?: CotacaoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Cotacaos to fetch.
     */
    orderBy?: CotacaoOrderByWithRelationInput | CotacaoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Cotacaos.
     */
    cursor?: CotacaoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Cotacaos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Cotacaos.
     */
    skip?: number
    distinct?: CotacaoScalarFieldEnum | CotacaoScalarFieldEnum[]
  }

  /**
   * Cotacao create
   */
  export type CotacaoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cotacao
     */
    select?: CotacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cotacao
     */
    omit?: CotacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CotacaoInclude<ExtArgs> | null
    /**
     * The data needed to create a Cotacao.
     */
    data: XOR<CotacaoCreateInput, CotacaoUncheckedCreateInput>
  }

  /**
   * Cotacao createMany
   */
  export type CotacaoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Cotacaos.
     */
    data: CotacaoCreateManyInput | CotacaoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Cotacao update
   */
  export type CotacaoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cotacao
     */
    select?: CotacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cotacao
     */
    omit?: CotacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CotacaoInclude<ExtArgs> | null
    /**
     * The data needed to update a Cotacao.
     */
    data: XOR<CotacaoUpdateInput, CotacaoUncheckedUpdateInput>
    /**
     * Choose, which Cotacao to update.
     */
    where: CotacaoWhereUniqueInput
  }

  /**
   * Cotacao updateMany
   */
  export type CotacaoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Cotacaos.
     */
    data: XOR<CotacaoUpdateManyMutationInput, CotacaoUncheckedUpdateManyInput>
    /**
     * Filter which Cotacaos to update
     */
    where?: CotacaoWhereInput
    /**
     * Limit how many Cotacaos to update.
     */
    limit?: number
  }

  /**
   * Cotacao upsert
   */
  export type CotacaoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cotacao
     */
    select?: CotacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cotacao
     */
    omit?: CotacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CotacaoInclude<ExtArgs> | null
    /**
     * The filter to search for the Cotacao to update in case it exists.
     */
    where: CotacaoWhereUniqueInput
    /**
     * In case the Cotacao found by the `where` argument doesn't exist, create a new Cotacao with this data.
     */
    create: XOR<CotacaoCreateInput, CotacaoUncheckedCreateInput>
    /**
     * In case the Cotacao was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CotacaoUpdateInput, CotacaoUncheckedUpdateInput>
  }

  /**
   * Cotacao delete
   */
  export type CotacaoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cotacao
     */
    select?: CotacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cotacao
     */
    omit?: CotacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CotacaoInclude<ExtArgs> | null
    /**
     * Filter which Cotacao to delete.
     */
    where: CotacaoWhereUniqueInput
  }

  /**
   * Cotacao deleteMany
   */
  export type CotacaoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Cotacaos to delete
     */
    where?: CotacaoWhereInput
    /**
     * Limit how many Cotacaos to delete.
     */
    limit?: number
  }

  /**
   * Cotacao without action
   */
  export type CotacaoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cotacao
     */
    select?: CotacaoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cotacao
     */
    omit?: CotacaoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CotacaoInclude<ExtArgs> | null
  }


  /**
   * Model PedidoCompra
   */

  export type AggregatePedidoCompra = {
    _count: PedidoCompraCountAggregateOutputType | null
    _avg: PedidoCompraAvgAggregateOutputType | null
    _sum: PedidoCompraSumAggregateOutputType | null
    _min: PedidoCompraMinAggregateOutputType | null
    _max: PedidoCompraMaxAggregateOutputType | null
  }

  export type PedidoCompraAvgAggregateOutputType = {
    valor_total: Decimal | null
  }

  export type PedidoCompraSumAggregateOutputType = {
    valor_total: Decimal | null
  }

  export type PedidoCompraMinAggregateOutputType = {
    id: string | null
    numero_pedido: string | null
    solicitacao_id: string | null
    fornecedor_id: string | null
    comprador_id: string | null
    valor_total: Decimal | null
    status: string | null
    data_emissao: Date | null
    data_entrega_prevista: Date | null
    observacoes: string | null
    data_criacao: Date | null
    data_atualizacao: Date | null
  }

  export type PedidoCompraMaxAggregateOutputType = {
    id: string | null
    numero_pedido: string | null
    solicitacao_id: string | null
    fornecedor_id: string | null
    comprador_id: string | null
    valor_total: Decimal | null
    status: string | null
    data_emissao: Date | null
    data_entrega_prevista: Date | null
    observacoes: string | null
    data_criacao: Date | null
    data_atualizacao: Date | null
  }

  export type PedidoCompraCountAggregateOutputType = {
    id: number
    numero_pedido: number
    solicitacao_id: number
    fornecedor_id: number
    comprador_id: number
    valor_total: number
    status: number
    data_emissao: number
    data_entrega_prevista: number
    observacoes: number
    data_criacao: number
    data_atualizacao: number
    _all: number
  }


  export type PedidoCompraAvgAggregateInputType = {
    valor_total?: true
  }

  export type PedidoCompraSumAggregateInputType = {
    valor_total?: true
  }

  export type PedidoCompraMinAggregateInputType = {
    id?: true
    numero_pedido?: true
    solicitacao_id?: true
    fornecedor_id?: true
    comprador_id?: true
    valor_total?: true
    status?: true
    data_emissao?: true
    data_entrega_prevista?: true
    observacoes?: true
    data_criacao?: true
    data_atualizacao?: true
  }

  export type PedidoCompraMaxAggregateInputType = {
    id?: true
    numero_pedido?: true
    solicitacao_id?: true
    fornecedor_id?: true
    comprador_id?: true
    valor_total?: true
    status?: true
    data_emissao?: true
    data_entrega_prevista?: true
    observacoes?: true
    data_criacao?: true
    data_atualizacao?: true
  }

  export type PedidoCompraCountAggregateInputType = {
    id?: true
    numero_pedido?: true
    solicitacao_id?: true
    fornecedor_id?: true
    comprador_id?: true
    valor_total?: true
    status?: true
    data_emissao?: true
    data_entrega_prevista?: true
    observacoes?: true
    data_criacao?: true
    data_atualizacao?: true
    _all?: true
  }

  export type PedidoCompraAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PedidoCompra to aggregate.
     */
    where?: PedidoCompraWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PedidoCompras to fetch.
     */
    orderBy?: PedidoCompraOrderByWithRelationInput | PedidoCompraOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PedidoCompraWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PedidoCompras from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PedidoCompras.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PedidoCompras
    **/
    _count?: true | PedidoCompraCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PedidoCompraAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PedidoCompraSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PedidoCompraMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PedidoCompraMaxAggregateInputType
  }

  export type GetPedidoCompraAggregateType<T extends PedidoCompraAggregateArgs> = {
        [P in keyof T & keyof AggregatePedidoCompra]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePedidoCompra[P]>
      : GetScalarType<T[P], AggregatePedidoCompra[P]>
  }




  export type PedidoCompraGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PedidoCompraWhereInput
    orderBy?: PedidoCompraOrderByWithAggregationInput | PedidoCompraOrderByWithAggregationInput[]
    by: PedidoCompraScalarFieldEnum[] | PedidoCompraScalarFieldEnum
    having?: PedidoCompraScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PedidoCompraCountAggregateInputType | true
    _avg?: PedidoCompraAvgAggregateInputType
    _sum?: PedidoCompraSumAggregateInputType
    _min?: PedidoCompraMinAggregateInputType
    _max?: PedidoCompraMaxAggregateInputType
  }

  export type PedidoCompraGroupByOutputType = {
    id: string
    numero_pedido: string
    solicitacao_id: string
    fornecedor_id: string
    comprador_id: string
    valor_total: Decimal
    status: string
    data_emissao: Date
    data_entrega_prevista: Date | null
    observacoes: string | null
    data_criacao: Date
    data_atualizacao: Date
    _count: PedidoCompraCountAggregateOutputType | null
    _avg: PedidoCompraAvgAggregateOutputType | null
    _sum: PedidoCompraSumAggregateOutputType | null
    _min: PedidoCompraMinAggregateOutputType | null
    _max: PedidoCompraMaxAggregateOutputType | null
  }

  type GetPedidoCompraGroupByPayload<T extends PedidoCompraGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PedidoCompraGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PedidoCompraGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PedidoCompraGroupByOutputType[P]>
            : GetScalarType<T[P], PedidoCompraGroupByOutputType[P]>
        }
      >
    >


  export type PedidoCompraSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    numero_pedido?: boolean
    solicitacao_id?: boolean
    fornecedor_id?: boolean
    comprador_id?: boolean
    valor_total?: boolean
    status?: boolean
    data_emissao?: boolean
    data_entrega_prevista?: boolean
    observacoes?: boolean
    data_criacao?: boolean
    data_atualizacao?: boolean
    solicitacao?: boolean | SolicitacaoDefaultArgs<ExtArgs>
    fornecedor?: boolean | FornecedorDefaultArgs<ExtArgs>
    comprador?: boolean | UsuarioDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["pedidoCompra"]>



  export type PedidoCompraSelectScalar = {
    id?: boolean
    numero_pedido?: boolean
    solicitacao_id?: boolean
    fornecedor_id?: boolean
    comprador_id?: boolean
    valor_total?: boolean
    status?: boolean
    data_emissao?: boolean
    data_entrega_prevista?: boolean
    observacoes?: boolean
    data_criacao?: boolean
    data_atualizacao?: boolean
  }

  export type PedidoCompraOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "numero_pedido" | "solicitacao_id" | "fornecedor_id" | "comprador_id" | "valor_total" | "status" | "data_emissao" | "data_entrega_prevista" | "observacoes" | "data_criacao" | "data_atualizacao", ExtArgs["result"]["pedidoCompra"]>
  export type PedidoCompraInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    solicitacao?: boolean | SolicitacaoDefaultArgs<ExtArgs>
    fornecedor?: boolean | FornecedorDefaultArgs<ExtArgs>
    comprador?: boolean | UsuarioDefaultArgs<ExtArgs>
  }

  export type $PedidoCompraPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PedidoCompra"
    objects: {
      solicitacao: Prisma.$SolicitacaoPayload<ExtArgs>
      fornecedor: Prisma.$FornecedorPayload<ExtArgs>
      comprador: Prisma.$UsuarioPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      numero_pedido: string
      solicitacao_id: string
      fornecedor_id: string
      comprador_id: string
      valor_total: Prisma.Decimal
      status: string
      data_emissao: Date
      data_entrega_prevista: Date | null
      observacoes: string | null
      data_criacao: Date
      data_atualizacao: Date
    }, ExtArgs["result"]["pedidoCompra"]>
    composites: {}
  }

  type PedidoCompraGetPayload<S extends boolean | null | undefined | PedidoCompraDefaultArgs> = $Result.GetResult<Prisma.$PedidoCompraPayload, S>

  type PedidoCompraCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PedidoCompraFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PedidoCompraCountAggregateInputType | true
    }

  export interface PedidoCompraDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PedidoCompra'], meta: { name: 'PedidoCompra' } }
    /**
     * Find zero or one PedidoCompra that matches the filter.
     * @param {PedidoCompraFindUniqueArgs} args - Arguments to find a PedidoCompra
     * @example
     * // Get one PedidoCompra
     * const pedidoCompra = await prisma.pedidoCompra.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PedidoCompraFindUniqueArgs>(args: SelectSubset<T, PedidoCompraFindUniqueArgs<ExtArgs>>): Prisma__PedidoCompraClient<$Result.GetResult<Prisma.$PedidoCompraPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PedidoCompra that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PedidoCompraFindUniqueOrThrowArgs} args - Arguments to find a PedidoCompra
     * @example
     * // Get one PedidoCompra
     * const pedidoCompra = await prisma.pedidoCompra.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PedidoCompraFindUniqueOrThrowArgs>(args: SelectSubset<T, PedidoCompraFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PedidoCompraClient<$Result.GetResult<Prisma.$PedidoCompraPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PedidoCompra that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PedidoCompraFindFirstArgs} args - Arguments to find a PedidoCompra
     * @example
     * // Get one PedidoCompra
     * const pedidoCompra = await prisma.pedidoCompra.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PedidoCompraFindFirstArgs>(args?: SelectSubset<T, PedidoCompraFindFirstArgs<ExtArgs>>): Prisma__PedidoCompraClient<$Result.GetResult<Prisma.$PedidoCompraPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PedidoCompra that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PedidoCompraFindFirstOrThrowArgs} args - Arguments to find a PedidoCompra
     * @example
     * // Get one PedidoCompra
     * const pedidoCompra = await prisma.pedidoCompra.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PedidoCompraFindFirstOrThrowArgs>(args?: SelectSubset<T, PedidoCompraFindFirstOrThrowArgs<ExtArgs>>): Prisma__PedidoCompraClient<$Result.GetResult<Prisma.$PedidoCompraPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PedidoCompras that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PedidoCompraFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PedidoCompras
     * const pedidoCompras = await prisma.pedidoCompra.findMany()
     * 
     * // Get first 10 PedidoCompras
     * const pedidoCompras = await prisma.pedidoCompra.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const pedidoCompraWithIdOnly = await prisma.pedidoCompra.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PedidoCompraFindManyArgs>(args?: SelectSubset<T, PedidoCompraFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PedidoCompraPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PedidoCompra.
     * @param {PedidoCompraCreateArgs} args - Arguments to create a PedidoCompra.
     * @example
     * // Create one PedidoCompra
     * const PedidoCompra = await prisma.pedidoCompra.create({
     *   data: {
     *     // ... data to create a PedidoCompra
     *   }
     * })
     * 
     */
    create<T extends PedidoCompraCreateArgs>(args: SelectSubset<T, PedidoCompraCreateArgs<ExtArgs>>): Prisma__PedidoCompraClient<$Result.GetResult<Prisma.$PedidoCompraPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PedidoCompras.
     * @param {PedidoCompraCreateManyArgs} args - Arguments to create many PedidoCompras.
     * @example
     * // Create many PedidoCompras
     * const pedidoCompra = await prisma.pedidoCompra.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PedidoCompraCreateManyArgs>(args?: SelectSubset<T, PedidoCompraCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a PedidoCompra.
     * @param {PedidoCompraDeleteArgs} args - Arguments to delete one PedidoCompra.
     * @example
     * // Delete one PedidoCompra
     * const PedidoCompra = await prisma.pedidoCompra.delete({
     *   where: {
     *     // ... filter to delete one PedidoCompra
     *   }
     * })
     * 
     */
    delete<T extends PedidoCompraDeleteArgs>(args: SelectSubset<T, PedidoCompraDeleteArgs<ExtArgs>>): Prisma__PedidoCompraClient<$Result.GetResult<Prisma.$PedidoCompraPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PedidoCompra.
     * @param {PedidoCompraUpdateArgs} args - Arguments to update one PedidoCompra.
     * @example
     * // Update one PedidoCompra
     * const pedidoCompra = await prisma.pedidoCompra.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PedidoCompraUpdateArgs>(args: SelectSubset<T, PedidoCompraUpdateArgs<ExtArgs>>): Prisma__PedidoCompraClient<$Result.GetResult<Prisma.$PedidoCompraPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PedidoCompras.
     * @param {PedidoCompraDeleteManyArgs} args - Arguments to filter PedidoCompras to delete.
     * @example
     * // Delete a few PedidoCompras
     * const { count } = await prisma.pedidoCompra.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PedidoCompraDeleteManyArgs>(args?: SelectSubset<T, PedidoCompraDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PedidoCompras.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PedidoCompraUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PedidoCompras
     * const pedidoCompra = await prisma.pedidoCompra.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PedidoCompraUpdateManyArgs>(args: SelectSubset<T, PedidoCompraUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one PedidoCompra.
     * @param {PedidoCompraUpsertArgs} args - Arguments to update or create a PedidoCompra.
     * @example
     * // Update or create a PedidoCompra
     * const pedidoCompra = await prisma.pedidoCompra.upsert({
     *   create: {
     *     // ... data to create a PedidoCompra
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PedidoCompra we want to update
     *   }
     * })
     */
    upsert<T extends PedidoCompraUpsertArgs>(args: SelectSubset<T, PedidoCompraUpsertArgs<ExtArgs>>): Prisma__PedidoCompraClient<$Result.GetResult<Prisma.$PedidoCompraPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PedidoCompras.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PedidoCompraCountArgs} args - Arguments to filter PedidoCompras to count.
     * @example
     * // Count the number of PedidoCompras
     * const count = await prisma.pedidoCompra.count({
     *   where: {
     *     // ... the filter for the PedidoCompras we want to count
     *   }
     * })
    **/
    count<T extends PedidoCompraCountArgs>(
      args?: Subset<T, PedidoCompraCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PedidoCompraCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PedidoCompra.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PedidoCompraAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PedidoCompraAggregateArgs>(args: Subset<T, PedidoCompraAggregateArgs>): Prisma.PrismaPromise<GetPedidoCompraAggregateType<T>>

    /**
     * Group by PedidoCompra.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PedidoCompraGroupByArgs} args - Group by arguments.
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
      T extends PedidoCompraGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PedidoCompraGroupByArgs['orderBy'] }
        : { orderBy?: PedidoCompraGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, PedidoCompraGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPedidoCompraGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PedidoCompra model
   */
  readonly fields: PedidoCompraFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PedidoCompra.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PedidoCompraClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    solicitacao<T extends SolicitacaoDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SolicitacaoDefaultArgs<ExtArgs>>): Prisma__SolicitacaoClient<$Result.GetResult<Prisma.$SolicitacaoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    fornecedor<T extends FornecedorDefaultArgs<ExtArgs> = {}>(args?: Subset<T, FornecedorDefaultArgs<ExtArgs>>): Prisma__FornecedorClient<$Result.GetResult<Prisma.$FornecedorPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    comprador<T extends UsuarioDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UsuarioDefaultArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the PedidoCompra model
   */
  interface PedidoCompraFieldRefs {
    readonly id: FieldRef<"PedidoCompra", 'String'>
    readonly numero_pedido: FieldRef<"PedidoCompra", 'String'>
    readonly solicitacao_id: FieldRef<"PedidoCompra", 'String'>
    readonly fornecedor_id: FieldRef<"PedidoCompra", 'String'>
    readonly comprador_id: FieldRef<"PedidoCompra", 'String'>
    readonly valor_total: FieldRef<"PedidoCompra", 'Decimal'>
    readonly status: FieldRef<"PedidoCompra", 'String'>
    readonly data_emissao: FieldRef<"PedidoCompra", 'DateTime'>
    readonly data_entrega_prevista: FieldRef<"PedidoCompra", 'DateTime'>
    readonly observacoes: FieldRef<"PedidoCompra", 'String'>
    readonly data_criacao: FieldRef<"PedidoCompra", 'DateTime'>
    readonly data_atualizacao: FieldRef<"PedidoCompra", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PedidoCompra findUnique
   */
  export type PedidoCompraFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PedidoCompra
     */
    select?: PedidoCompraSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PedidoCompra
     */
    omit?: PedidoCompraOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PedidoCompraInclude<ExtArgs> | null
    /**
     * Filter, which PedidoCompra to fetch.
     */
    where: PedidoCompraWhereUniqueInput
  }

  /**
   * PedidoCompra findUniqueOrThrow
   */
  export type PedidoCompraFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PedidoCompra
     */
    select?: PedidoCompraSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PedidoCompra
     */
    omit?: PedidoCompraOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PedidoCompraInclude<ExtArgs> | null
    /**
     * Filter, which PedidoCompra to fetch.
     */
    where: PedidoCompraWhereUniqueInput
  }

  /**
   * PedidoCompra findFirst
   */
  export type PedidoCompraFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PedidoCompra
     */
    select?: PedidoCompraSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PedidoCompra
     */
    omit?: PedidoCompraOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PedidoCompraInclude<ExtArgs> | null
    /**
     * Filter, which PedidoCompra to fetch.
     */
    where?: PedidoCompraWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PedidoCompras to fetch.
     */
    orderBy?: PedidoCompraOrderByWithRelationInput | PedidoCompraOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PedidoCompras.
     */
    cursor?: PedidoCompraWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PedidoCompras from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PedidoCompras.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PedidoCompras.
     */
    distinct?: PedidoCompraScalarFieldEnum | PedidoCompraScalarFieldEnum[]
  }

  /**
   * PedidoCompra findFirstOrThrow
   */
  export type PedidoCompraFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PedidoCompra
     */
    select?: PedidoCompraSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PedidoCompra
     */
    omit?: PedidoCompraOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PedidoCompraInclude<ExtArgs> | null
    /**
     * Filter, which PedidoCompra to fetch.
     */
    where?: PedidoCompraWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PedidoCompras to fetch.
     */
    orderBy?: PedidoCompraOrderByWithRelationInput | PedidoCompraOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PedidoCompras.
     */
    cursor?: PedidoCompraWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PedidoCompras from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PedidoCompras.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PedidoCompras.
     */
    distinct?: PedidoCompraScalarFieldEnum | PedidoCompraScalarFieldEnum[]
  }

  /**
   * PedidoCompra findMany
   */
  export type PedidoCompraFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PedidoCompra
     */
    select?: PedidoCompraSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PedidoCompra
     */
    omit?: PedidoCompraOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PedidoCompraInclude<ExtArgs> | null
    /**
     * Filter, which PedidoCompras to fetch.
     */
    where?: PedidoCompraWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PedidoCompras to fetch.
     */
    orderBy?: PedidoCompraOrderByWithRelationInput | PedidoCompraOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PedidoCompras.
     */
    cursor?: PedidoCompraWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PedidoCompras from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PedidoCompras.
     */
    skip?: number
    distinct?: PedidoCompraScalarFieldEnum | PedidoCompraScalarFieldEnum[]
  }

  /**
   * PedidoCompra create
   */
  export type PedidoCompraCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PedidoCompra
     */
    select?: PedidoCompraSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PedidoCompra
     */
    omit?: PedidoCompraOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PedidoCompraInclude<ExtArgs> | null
    /**
     * The data needed to create a PedidoCompra.
     */
    data: XOR<PedidoCompraCreateInput, PedidoCompraUncheckedCreateInput>
  }

  /**
   * PedidoCompra createMany
   */
  export type PedidoCompraCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PedidoCompras.
     */
    data: PedidoCompraCreateManyInput | PedidoCompraCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PedidoCompra update
   */
  export type PedidoCompraUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PedidoCompra
     */
    select?: PedidoCompraSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PedidoCompra
     */
    omit?: PedidoCompraOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PedidoCompraInclude<ExtArgs> | null
    /**
     * The data needed to update a PedidoCompra.
     */
    data: XOR<PedidoCompraUpdateInput, PedidoCompraUncheckedUpdateInput>
    /**
     * Choose, which PedidoCompra to update.
     */
    where: PedidoCompraWhereUniqueInput
  }

  /**
   * PedidoCompra updateMany
   */
  export type PedidoCompraUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PedidoCompras.
     */
    data: XOR<PedidoCompraUpdateManyMutationInput, PedidoCompraUncheckedUpdateManyInput>
    /**
     * Filter which PedidoCompras to update
     */
    where?: PedidoCompraWhereInput
    /**
     * Limit how many PedidoCompras to update.
     */
    limit?: number
  }

  /**
   * PedidoCompra upsert
   */
  export type PedidoCompraUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PedidoCompra
     */
    select?: PedidoCompraSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PedidoCompra
     */
    omit?: PedidoCompraOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PedidoCompraInclude<ExtArgs> | null
    /**
     * The filter to search for the PedidoCompra to update in case it exists.
     */
    where: PedidoCompraWhereUniqueInput
    /**
     * In case the PedidoCompra found by the `where` argument doesn't exist, create a new PedidoCompra with this data.
     */
    create: XOR<PedidoCompraCreateInput, PedidoCompraUncheckedCreateInput>
    /**
     * In case the PedidoCompra was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PedidoCompraUpdateInput, PedidoCompraUncheckedUpdateInput>
  }

  /**
   * PedidoCompra delete
   */
  export type PedidoCompraDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PedidoCompra
     */
    select?: PedidoCompraSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PedidoCompra
     */
    omit?: PedidoCompraOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PedidoCompraInclude<ExtArgs> | null
    /**
     * Filter which PedidoCompra to delete.
     */
    where: PedidoCompraWhereUniqueInput
  }

  /**
   * PedidoCompra deleteMany
   */
  export type PedidoCompraDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PedidoCompras to delete
     */
    where?: PedidoCompraWhereInput
    /**
     * Limit how many PedidoCompras to delete.
     */
    limit?: number
  }

  /**
   * PedidoCompra without action
   */
  export type PedidoCompraDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PedidoCompra
     */
    select?: PedidoCompraSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PedidoCompra
     */
    omit?: PedidoCompraOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PedidoCompraInclude<ExtArgs> | null
  }


  /**
   * Model AuthLog
   */

  export type AggregateAuthLog = {
    _count: AuthLogCountAggregateOutputType | null
    _min: AuthLogMinAggregateOutputType | null
    _max: AuthLogMaxAggregateOutputType | null
  }

  export type AuthLogMinAggregateOutputType = {
    id: string | null
    usuario_id: string | null
    evento: string | null
    ip_address: string | null
    user_agent: string | null
    detalhes: string | null
    data_evento: Date | null
  }

  export type AuthLogMaxAggregateOutputType = {
    id: string | null
    usuario_id: string | null
    evento: string | null
    ip_address: string | null
    user_agent: string | null
    detalhes: string | null
    data_evento: Date | null
  }

  export type AuthLogCountAggregateOutputType = {
    id: number
    usuario_id: number
    evento: number
    ip_address: number
    user_agent: number
    detalhes: number
    data_evento: number
    _all: number
  }


  export type AuthLogMinAggregateInputType = {
    id?: true
    usuario_id?: true
    evento?: true
    ip_address?: true
    user_agent?: true
    detalhes?: true
    data_evento?: true
  }

  export type AuthLogMaxAggregateInputType = {
    id?: true
    usuario_id?: true
    evento?: true
    ip_address?: true
    user_agent?: true
    detalhes?: true
    data_evento?: true
  }

  export type AuthLogCountAggregateInputType = {
    id?: true
    usuario_id?: true
    evento?: true
    ip_address?: true
    user_agent?: true
    detalhes?: true
    data_evento?: true
    _all?: true
  }

  export type AuthLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AuthLog to aggregate.
     */
    where?: AuthLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuthLogs to fetch.
     */
    orderBy?: AuthLogOrderByWithRelationInput | AuthLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AuthLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuthLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuthLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AuthLogs
    **/
    _count?: true | AuthLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AuthLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AuthLogMaxAggregateInputType
  }

  export type GetAuthLogAggregateType<T extends AuthLogAggregateArgs> = {
        [P in keyof T & keyof AggregateAuthLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAuthLog[P]>
      : GetScalarType<T[P], AggregateAuthLog[P]>
  }




  export type AuthLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AuthLogWhereInput
    orderBy?: AuthLogOrderByWithAggregationInput | AuthLogOrderByWithAggregationInput[]
    by: AuthLogScalarFieldEnum[] | AuthLogScalarFieldEnum
    having?: AuthLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AuthLogCountAggregateInputType | true
    _min?: AuthLogMinAggregateInputType
    _max?: AuthLogMaxAggregateInputType
  }

  export type AuthLogGroupByOutputType = {
    id: string
    usuario_id: string | null
    evento: string
    ip_address: string | null
    user_agent: string | null
    detalhes: string | null
    data_evento: Date
    _count: AuthLogCountAggregateOutputType | null
    _min: AuthLogMinAggregateOutputType | null
    _max: AuthLogMaxAggregateOutputType | null
  }

  type GetAuthLogGroupByPayload<T extends AuthLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AuthLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AuthLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AuthLogGroupByOutputType[P]>
            : GetScalarType<T[P], AuthLogGroupByOutputType[P]>
        }
      >
    >


  export type AuthLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    usuario_id?: boolean
    evento?: boolean
    ip_address?: boolean
    user_agent?: boolean
    detalhes?: boolean
    data_evento?: boolean
    usuario?: boolean | AuthLog$usuarioArgs<ExtArgs>
  }, ExtArgs["result"]["authLog"]>



  export type AuthLogSelectScalar = {
    id?: boolean
    usuario_id?: boolean
    evento?: boolean
    ip_address?: boolean
    user_agent?: boolean
    detalhes?: boolean
    data_evento?: boolean
  }

  export type AuthLogOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "usuario_id" | "evento" | "ip_address" | "user_agent" | "detalhes" | "data_evento", ExtArgs["result"]["authLog"]>
  export type AuthLogInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuario?: boolean | AuthLog$usuarioArgs<ExtArgs>
  }

  export type $AuthLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AuthLog"
    objects: {
      usuario: Prisma.$UsuarioPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      usuario_id: string | null
      evento: string
      ip_address: string | null
      user_agent: string | null
      detalhes: string | null
      data_evento: Date
    }, ExtArgs["result"]["authLog"]>
    composites: {}
  }

  type AuthLogGetPayload<S extends boolean | null | undefined | AuthLogDefaultArgs> = $Result.GetResult<Prisma.$AuthLogPayload, S>

  type AuthLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AuthLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AuthLogCountAggregateInputType | true
    }

  export interface AuthLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AuthLog'], meta: { name: 'AuthLog' } }
    /**
     * Find zero or one AuthLog that matches the filter.
     * @param {AuthLogFindUniqueArgs} args - Arguments to find a AuthLog
     * @example
     * // Get one AuthLog
     * const authLog = await prisma.authLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AuthLogFindUniqueArgs>(args: SelectSubset<T, AuthLogFindUniqueArgs<ExtArgs>>): Prisma__AuthLogClient<$Result.GetResult<Prisma.$AuthLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AuthLog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AuthLogFindUniqueOrThrowArgs} args - Arguments to find a AuthLog
     * @example
     * // Get one AuthLog
     * const authLog = await prisma.authLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AuthLogFindUniqueOrThrowArgs>(args: SelectSubset<T, AuthLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AuthLogClient<$Result.GetResult<Prisma.$AuthLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AuthLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuthLogFindFirstArgs} args - Arguments to find a AuthLog
     * @example
     * // Get one AuthLog
     * const authLog = await prisma.authLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AuthLogFindFirstArgs>(args?: SelectSubset<T, AuthLogFindFirstArgs<ExtArgs>>): Prisma__AuthLogClient<$Result.GetResult<Prisma.$AuthLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AuthLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuthLogFindFirstOrThrowArgs} args - Arguments to find a AuthLog
     * @example
     * // Get one AuthLog
     * const authLog = await prisma.authLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AuthLogFindFirstOrThrowArgs>(args?: SelectSubset<T, AuthLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__AuthLogClient<$Result.GetResult<Prisma.$AuthLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AuthLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuthLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AuthLogs
     * const authLogs = await prisma.authLog.findMany()
     * 
     * // Get first 10 AuthLogs
     * const authLogs = await prisma.authLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const authLogWithIdOnly = await prisma.authLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AuthLogFindManyArgs>(args?: SelectSubset<T, AuthLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuthLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AuthLog.
     * @param {AuthLogCreateArgs} args - Arguments to create a AuthLog.
     * @example
     * // Create one AuthLog
     * const AuthLog = await prisma.authLog.create({
     *   data: {
     *     // ... data to create a AuthLog
     *   }
     * })
     * 
     */
    create<T extends AuthLogCreateArgs>(args: SelectSubset<T, AuthLogCreateArgs<ExtArgs>>): Prisma__AuthLogClient<$Result.GetResult<Prisma.$AuthLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AuthLogs.
     * @param {AuthLogCreateManyArgs} args - Arguments to create many AuthLogs.
     * @example
     * // Create many AuthLogs
     * const authLog = await prisma.authLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AuthLogCreateManyArgs>(args?: SelectSubset<T, AuthLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a AuthLog.
     * @param {AuthLogDeleteArgs} args - Arguments to delete one AuthLog.
     * @example
     * // Delete one AuthLog
     * const AuthLog = await prisma.authLog.delete({
     *   where: {
     *     // ... filter to delete one AuthLog
     *   }
     * })
     * 
     */
    delete<T extends AuthLogDeleteArgs>(args: SelectSubset<T, AuthLogDeleteArgs<ExtArgs>>): Prisma__AuthLogClient<$Result.GetResult<Prisma.$AuthLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AuthLog.
     * @param {AuthLogUpdateArgs} args - Arguments to update one AuthLog.
     * @example
     * // Update one AuthLog
     * const authLog = await prisma.authLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AuthLogUpdateArgs>(args: SelectSubset<T, AuthLogUpdateArgs<ExtArgs>>): Prisma__AuthLogClient<$Result.GetResult<Prisma.$AuthLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AuthLogs.
     * @param {AuthLogDeleteManyArgs} args - Arguments to filter AuthLogs to delete.
     * @example
     * // Delete a few AuthLogs
     * const { count } = await prisma.authLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AuthLogDeleteManyArgs>(args?: SelectSubset<T, AuthLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AuthLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuthLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AuthLogs
     * const authLog = await prisma.authLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AuthLogUpdateManyArgs>(args: SelectSubset<T, AuthLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one AuthLog.
     * @param {AuthLogUpsertArgs} args - Arguments to update or create a AuthLog.
     * @example
     * // Update or create a AuthLog
     * const authLog = await prisma.authLog.upsert({
     *   create: {
     *     // ... data to create a AuthLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AuthLog we want to update
     *   }
     * })
     */
    upsert<T extends AuthLogUpsertArgs>(args: SelectSubset<T, AuthLogUpsertArgs<ExtArgs>>): Prisma__AuthLogClient<$Result.GetResult<Prisma.$AuthLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AuthLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuthLogCountArgs} args - Arguments to filter AuthLogs to count.
     * @example
     * // Count the number of AuthLogs
     * const count = await prisma.authLog.count({
     *   where: {
     *     // ... the filter for the AuthLogs we want to count
     *   }
     * })
    **/
    count<T extends AuthLogCountArgs>(
      args?: Subset<T, AuthLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AuthLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AuthLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuthLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AuthLogAggregateArgs>(args: Subset<T, AuthLogAggregateArgs>): Prisma.PrismaPromise<GetAuthLogAggregateType<T>>

    /**
     * Group by AuthLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuthLogGroupByArgs} args - Group by arguments.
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
      T extends AuthLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AuthLogGroupByArgs['orderBy'] }
        : { orderBy?: AuthLogGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AuthLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAuthLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AuthLog model
   */
  readonly fields: AuthLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AuthLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AuthLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    usuario<T extends AuthLog$usuarioArgs<ExtArgs> = {}>(args?: Subset<T, AuthLog$usuarioArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the AuthLog model
   */
  interface AuthLogFieldRefs {
    readonly id: FieldRef<"AuthLog", 'String'>
    readonly usuario_id: FieldRef<"AuthLog", 'String'>
    readonly evento: FieldRef<"AuthLog", 'String'>
    readonly ip_address: FieldRef<"AuthLog", 'String'>
    readonly user_agent: FieldRef<"AuthLog", 'String'>
    readonly detalhes: FieldRef<"AuthLog", 'String'>
    readonly data_evento: FieldRef<"AuthLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AuthLog findUnique
   */
  export type AuthLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthLog
     */
    select?: AuthLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuthLog
     */
    omit?: AuthLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuthLogInclude<ExtArgs> | null
    /**
     * Filter, which AuthLog to fetch.
     */
    where: AuthLogWhereUniqueInput
  }

  /**
   * AuthLog findUniqueOrThrow
   */
  export type AuthLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthLog
     */
    select?: AuthLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuthLog
     */
    omit?: AuthLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuthLogInclude<ExtArgs> | null
    /**
     * Filter, which AuthLog to fetch.
     */
    where: AuthLogWhereUniqueInput
  }

  /**
   * AuthLog findFirst
   */
  export type AuthLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthLog
     */
    select?: AuthLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuthLog
     */
    omit?: AuthLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuthLogInclude<ExtArgs> | null
    /**
     * Filter, which AuthLog to fetch.
     */
    where?: AuthLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuthLogs to fetch.
     */
    orderBy?: AuthLogOrderByWithRelationInput | AuthLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AuthLogs.
     */
    cursor?: AuthLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuthLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuthLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuthLogs.
     */
    distinct?: AuthLogScalarFieldEnum | AuthLogScalarFieldEnum[]
  }

  /**
   * AuthLog findFirstOrThrow
   */
  export type AuthLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthLog
     */
    select?: AuthLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuthLog
     */
    omit?: AuthLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuthLogInclude<ExtArgs> | null
    /**
     * Filter, which AuthLog to fetch.
     */
    where?: AuthLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuthLogs to fetch.
     */
    orderBy?: AuthLogOrderByWithRelationInput | AuthLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AuthLogs.
     */
    cursor?: AuthLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuthLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuthLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuthLogs.
     */
    distinct?: AuthLogScalarFieldEnum | AuthLogScalarFieldEnum[]
  }

  /**
   * AuthLog findMany
   */
  export type AuthLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthLog
     */
    select?: AuthLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuthLog
     */
    omit?: AuthLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuthLogInclude<ExtArgs> | null
    /**
     * Filter, which AuthLogs to fetch.
     */
    where?: AuthLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuthLogs to fetch.
     */
    orderBy?: AuthLogOrderByWithRelationInput | AuthLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AuthLogs.
     */
    cursor?: AuthLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuthLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuthLogs.
     */
    skip?: number
    distinct?: AuthLogScalarFieldEnum | AuthLogScalarFieldEnum[]
  }

  /**
   * AuthLog create
   */
  export type AuthLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthLog
     */
    select?: AuthLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuthLog
     */
    omit?: AuthLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuthLogInclude<ExtArgs> | null
    /**
     * The data needed to create a AuthLog.
     */
    data: XOR<AuthLogCreateInput, AuthLogUncheckedCreateInput>
  }

  /**
   * AuthLog createMany
   */
  export type AuthLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AuthLogs.
     */
    data: AuthLogCreateManyInput | AuthLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AuthLog update
   */
  export type AuthLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthLog
     */
    select?: AuthLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuthLog
     */
    omit?: AuthLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuthLogInclude<ExtArgs> | null
    /**
     * The data needed to update a AuthLog.
     */
    data: XOR<AuthLogUpdateInput, AuthLogUncheckedUpdateInput>
    /**
     * Choose, which AuthLog to update.
     */
    where: AuthLogWhereUniqueInput
  }

  /**
   * AuthLog updateMany
   */
  export type AuthLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AuthLogs.
     */
    data: XOR<AuthLogUpdateManyMutationInput, AuthLogUncheckedUpdateManyInput>
    /**
     * Filter which AuthLogs to update
     */
    where?: AuthLogWhereInput
    /**
     * Limit how many AuthLogs to update.
     */
    limit?: number
  }

  /**
   * AuthLog upsert
   */
  export type AuthLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthLog
     */
    select?: AuthLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuthLog
     */
    omit?: AuthLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuthLogInclude<ExtArgs> | null
    /**
     * The filter to search for the AuthLog to update in case it exists.
     */
    where: AuthLogWhereUniqueInput
    /**
     * In case the AuthLog found by the `where` argument doesn't exist, create a new AuthLog with this data.
     */
    create: XOR<AuthLogCreateInput, AuthLogUncheckedCreateInput>
    /**
     * In case the AuthLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AuthLogUpdateInput, AuthLogUncheckedUpdateInput>
  }

  /**
   * AuthLog delete
   */
  export type AuthLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthLog
     */
    select?: AuthLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuthLog
     */
    omit?: AuthLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuthLogInclude<ExtArgs> | null
    /**
     * Filter which AuthLog to delete.
     */
    where: AuthLogWhereUniqueInput
  }

  /**
   * AuthLog deleteMany
   */
  export type AuthLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AuthLogs to delete
     */
    where?: AuthLogWhereInput
    /**
     * Limit how many AuthLogs to delete.
     */
    limit?: number
  }

  /**
   * AuthLog.usuario
   */
  export type AuthLog$usuarioArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    where?: UsuarioWhereInput
  }

  /**
   * AuthLog without action
   */
  export type AuthLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthLog
     */
    select?: AuthLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuthLog
     */
    omit?: AuthLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuthLogInclude<ExtArgs> | null
  }


  /**
   * Model Arquivo
   */

  export type AggregateArquivo = {
    _count: ArquivoCountAggregateOutputType | null
    _avg: ArquivoAvgAggregateOutputType | null
    _sum: ArquivoSumAggregateOutputType | null
    _min: ArquivoMinAggregateOutputType | null
    _max: ArquivoMaxAggregateOutputType | null
  }

  export type ArquivoAvgAggregateOutputType = {
    tamanho: number | null
  }

  export type ArquivoSumAggregateOutputType = {
    tamanho: number | null
  }

  export type ArquivoMinAggregateOutputType = {
    id: string | null
    nome_original: string | null
    nome_arquivo: string | null
    tipo_mime: string | null
    tamanho: number | null
    caminho_arquivo: string | null
    url_acesso: string | null
    data_upload: Date | null
    publico: boolean | null
    usuario_upload: string | null
  }

  export type ArquivoMaxAggregateOutputType = {
    id: string | null
    nome_original: string | null
    nome_arquivo: string | null
    tipo_mime: string | null
    tamanho: number | null
    caminho_arquivo: string | null
    url_acesso: string | null
    data_upload: Date | null
    publico: boolean | null
    usuario_upload: string | null
  }

  export type ArquivoCountAggregateOutputType = {
    id: number
    nome_original: number
    nome_arquivo: number
    tipo_mime: number
    tamanho: number
    caminho_arquivo: number
    url_acesso: number
    data_upload: number
    metadata: number
    publico: number
    usuario_upload: number
    _all: number
  }


  export type ArquivoAvgAggregateInputType = {
    tamanho?: true
  }

  export type ArquivoSumAggregateInputType = {
    tamanho?: true
  }

  export type ArquivoMinAggregateInputType = {
    id?: true
    nome_original?: true
    nome_arquivo?: true
    tipo_mime?: true
    tamanho?: true
    caminho_arquivo?: true
    url_acesso?: true
    data_upload?: true
    publico?: true
    usuario_upload?: true
  }

  export type ArquivoMaxAggregateInputType = {
    id?: true
    nome_original?: true
    nome_arquivo?: true
    tipo_mime?: true
    tamanho?: true
    caminho_arquivo?: true
    url_acesso?: true
    data_upload?: true
    publico?: true
    usuario_upload?: true
  }

  export type ArquivoCountAggregateInputType = {
    id?: true
    nome_original?: true
    nome_arquivo?: true
    tipo_mime?: true
    tamanho?: true
    caminho_arquivo?: true
    url_acesso?: true
    data_upload?: true
    metadata?: true
    publico?: true
    usuario_upload?: true
    _all?: true
  }

  export type ArquivoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Arquivo to aggregate.
     */
    where?: ArquivoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Arquivos to fetch.
     */
    orderBy?: ArquivoOrderByWithRelationInput | ArquivoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ArquivoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Arquivos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Arquivos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Arquivos
    **/
    _count?: true | ArquivoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ArquivoAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ArquivoSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ArquivoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ArquivoMaxAggregateInputType
  }

  export type GetArquivoAggregateType<T extends ArquivoAggregateArgs> = {
        [P in keyof T & keyof AggregateArquivo]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateArquivo[P]>
      : GetScalarType<T[P], AggregateArquivo[P]>
  }




  export type ArquivoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArquivoWhereInput
    orderBy?: ArquivoOrderByWithAggregationInput | ArquivoOrderByWithAggregationInput[]
    by: ArquivoScalarFieldEnum[] | ArquivoScalarFieldEnum
    having?: ArquivoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ArquivoCountAggregateInputType | true
    _avg?: ArquivoAvgAggregateInputType
    _sum?: ArquivoSumAggregateInputType
    _min?: ArquivoMinAggregateInputType
    _max?: ArquivoMaxAggregateInputType
  }

  export type ArquivoGroupByOutputType = {
    id: string
    nome_original: string
    nome_arquivo: string
    tipo_mime: string
    tamanho: number
    caminho_arquivo: string
    url_acesso: string
    data_upload: Date
    metadata: JsonValue | null
    publico: boolean
    usuario_upload: string | null
    _count: ArquivoCountAggregateOutputType | null
    _avg: ArquivoAvgAggregateOutputType | null
    _sum: ArquivoSumAggregateOutputType | null
    _min: ArquivoMinAggregateOutputType | null
    _max: ArquivoMaxAggregateOutputType | null
  }

  type GetArquivoGroupByPayload<T extends ArquivoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ArquivoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ArquivoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ArquivoGroupByOutputType[P]>
            : GetScalarType<T[P], ArquivoGroupByOutputType[P]>
        }
      >
    >


  export type ArquivoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome_original?: boolean
    nome_arquivo?: boolean
    tipo_mime?: boolean
    tamanho?: boolean
    caminho_arquivo?: boolean
    url_acesso?: boolean
    data_upload?: boolean
    metadata?: boolean
    publico?: boolean
    usuario_upload?: boolean
    usuario?: boolean | Arquivo$usuarioArgs<ExtArgs>
  }, ExtArgs["result"]["arquivo"]>



  export type ArquivoSelectScalar = {
    id?: boolean
    nome_original?: boolean
    nome_arquivo?: boolean
    tipo_mime?: boolean
    tamanho?: boolean
    caminho_arquivo?: boolean
    url_acesso?: boolean
    data_upload?: boolean
    metadata?: boolean
    publico?: boolean
    usuario_upload?: boolean
  }

  export type ArquivoOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nome_original" | "nome_arquivo" | "tipo_mime" | "tamanho" | "caminho_arquivo" | "url_acesso" | "data_upload" | "metadata" | "publico" | "usuario_upload", ExtArgs["result"]["arquivo"]>
  export type ArquivoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuario?: boolean | Arquivo$usuarioArgs<ExtArgs>
  }

  export type $ArquivoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Arquivo"
    objects: {
      usuario: Prisma.$UsuarioPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nome_original: string
      nome_arquivo: string
      tipo_mime: string
      tamanho: number
      caminho_arquivo: string
      url_acesso: string
      data_upload: Date
      metadata: Prisma.JsonValue | null
      publico: boolean
      usuario_upload: string | null
    }, ExtArgs["result"]["arquivo"]>
    composites: {}
  }

  type ArquivoGetPayload<S extends boolean | null | undefined | ArquivoDefaultArgs> = $Result.GetResult<Prisma.$ArquivoPayload, S>

  type ArquivoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ArquivoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ArquivoCountAggregateInputType | true
    }

  export interface ArquivoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Arquivo'], meta: { name: 'Arquivo' } }
    /**
     * Find zero or one Arquivo that matches the filter.
     * @param {ArquivoFindUniqueArgs} args - Arguments to find a Arquivo
     * @example
     * // Get one Arquivo
     * const arquivo = await prisma.arquivo.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ArquivoFindUniqueArgs>(args: SelectSubset<T, ArquivoFindUniqueArgs<ExtArgs>>): Prisma__ArquivoClient<$Result.GetResult<Prisma.$ArquivoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Arquivo that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ArquivoFindUniqueOrThrowArgs} args - Arguments to find a Arquivo
     * @example
     * // Get one Arquivo
     * const arquivo = await prisma.arquivo.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ArquivoFindUniqueOrThrowArgs>(args: SelectSubset<T, ArquivoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ArquivoClient<$Result.GetResult<Prisma.$ArquivoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Arquivo that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArquivoFindFirstArgs} args - Arguments to find a Arquivo
     * @example
     * // Get one Arquivo
     * const arquivo = await prisma.arquivo.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ArquivoFindFirstArgs>(args?: SelectSubset<T, ArquivoFindFirstArgs<ExtArgs>>): Prisma__ArquivoClient<$Result.GetResult<Prisma.$ArquivoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Arquivo that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArquivoFindFirstOrThrowArgs} args - Arguments to find a Arquivo
     * @example
     * // Get one Arquivo
     * const arquivo = await prisma.arquivo.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ArquivoFindFirstOrThrowArgs>(args?: SelectSubset<T, ArquivoFindFirstOrThrowArgs<ExtArgs>>): Prisma__ArquivoClient<$Result.GetResult<Prisma.$ArquivoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Arquivos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArquivoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Arquivos
     * const arquivos = await prisma.arquivo.findMany()
     * 
     * // Get first 10 Arquivos
     * const arquivos = await prisma.arquivo.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const arquivoWithIdOnly = await prisma.arquivo.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ArquivoFindManyArgs>(args?: SelectSubset<T, ArquivoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArquivoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Arquivo.
     * @param {ArquivoCreateArgs} args - Arguments to create a Arquivo.
     * @example
     * // Create one Arquivo
     * const Arquivo = await prisma.arquivo.create({
     *   data: {
     *     // ... data to create a Arquivo
     *   }
     * })
     * 
     */
    create<T extends ArquivoCreateArgs>(args: SelectSubset<T, ArquivoCreateArgs<ExtArgs>>): Prisma__ArquivoClient<$Result.GetResult<Prisma.$ArquivoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Arquivos.
     * @param {ArquivoCreateManyArgs} args - Arguments to create many Arquivos.
     * @example
     * // Create many Arquivos
     * const arquivo = await prisma.arquivo.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ArquivoCreateManyArgs>(args?: SelectSubset<T, ArquivoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Arquivo.
     * @param {ArquivoDeleteArgs} args - Arguments to delete one Arquivo.
     * @example
     * // Delete one Arquivo
     * const Arquivo = await prisma.arquivo.delete({
     *   where: {
     *     // ... filter to delete one Arquivo
     *   }
     * })
     * 
     */
    delete<T extends ArquivoDeleteArgs>(args: SelectSubset<T, ArquivoDeleteArgs<ExtArgs>>): Prisma__ArquivoClient<$Result.GetResult<Prisma.$ArquivoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Arquivo.
     * @param {ArquivoUpdateArgs} args - Arguments to update one Arquivo.
     * @example
     * // Update one Arquivo
     * const arquivo = await prisma.arquivo.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ArquivoUpdateArgs>(args: SelectSubset<T, ArquivoUpdateArgs<ExtArgs>>): Prisma__ArquivoClient<$Result.GetResult<Prisma.$ArquivoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Arquivos.
     * @param {ArquivoDeleteManyArgs} args - Arguments to filter Arquivos to delete.
     * @example
     * // Delete a few Arquivos
     * const { count } = await prisma.arquivo.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ArquivoDeleteManyArgs>(args?: SelectSubset<T, ArquivoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Arquivos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArquivoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Arquivos
     * const arquivo = await prisma.arquivo.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ArquivoUpdateManyArgs>(args: SelectSubset<T, ArquivoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Arquivo.
     * @param {ArquivoUpsertArgs} args - Arguments to update or create a Arquivo.
     * @example
     * // Update or create a Arquivo
     * const arquivo = await prisma.arquivo.upsert({
     *   create: {
     *     // ... data to create a Arquivo
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Arquivo we want to update
     *   }
     * })
     */
    upsert<T extends ArquivoUpsertArgs>(args: SelectSubset<T, ArquivoUpsertArgs<ExtArgs>>): Prisma__ArquivoClient<$Result.GetResult<Prisma.$ArquivoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Arquivos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArquivoCountArgs} args - Arguments to filter Arquivos to count.
     * @example
     * // Count the number of Arquivos
     * const count = await prisma.arquivo.count({
     *   where: {
     *     // ... the filter for the Arquivos we want to count
     *   }
     * })
    **/
    count<T extends ArquivoCountArgs>(
      args?: Subset<T, ArquivoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ArquivoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Arquivo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArquivoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ArquivoAggregateArgs>(args: Subset<T, ArquivoAggregateArgs>): Prisma.PrismaPromise<GetArquivoAggregateType<T>>

    /**
     * Group by Arquivo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArquivoGroupByArgs} args - Group by arguments.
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
      T extends ArquivoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ArquivoGroupByArgs['orderBy'] }
        : { orderBy?: ArquivoGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ArquivoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetArquivoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Arquivo model
   */
  readonly fields: ArquivoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Arquivo.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ArquivoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    usuario<T extends Arquivo$usuarioArgs<ExtArgs> = {}>(args?: Subset<T, Arquivo$usuarioArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the Arquivo model
   */
  interface ArquivoFieldRefs {
    readonly id: FieldRef<"Arquivo", 'String'>
    readonly nome_original: FieldRef<"Arquivo", 'String'>
    readonly nome_arquivo: FieldRef<"Arquivo", 'String'>
    readonly tipo_mime: FieldRef<"Arquivo", 'String'>
    readonly tamanho: FieldRef<"Arquivo", 'Int'>
    readonly caminho_arquivo: FieldRef<"Arquivo", 'String'>
    readonly url_acesso: FieldRef<"Arquivo", 'String'>
    readonly data_upload: FieldRef<"Arquivo", 'DateTime'>
    readonly metadata: FieldRef<"Arquivo", 'Json'>
    readonly publico: FieldRef<"Arquivo", 'Boolean'>
    readonly usuario_upload: FieldRef<"Arquivo", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Arquivo findUnique
   */
  export type ArquivoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Arquivo
     */
    select?: ArquivoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Arquivo
     */
    omit?: ArquivoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArquivoInclude<ExtArgs> | null
    /**
     * Filter, which Arquivo to fetch.
     */
    where: ArquivoWhereUniqueInput
  }

  /**
   * Arquivo findUniqueOrThrow
   */
  export type ArquivoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Arquivo
     */
    select?: ArquivoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Arquivo
     */
    omit?: ArquivoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArquivoInclude<ExtArgs> | null
    /**
     * Filter, which Arquivo to fetch.
     */
    where: ArquivoWhereUniqueInput
  }

  /**
   * Arquivo findFirst
   */
  export type ArquivoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Arquivo
     */
    select?: ArquivoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Arquivo
     */
    omit?: ArquivoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArquivoInclude<ExtArgs> | null
    /**
     * Filter, which Arquivo to fetch.
     */
    where?: ArquivoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Arquivos to fetch.
     */
    orderBy?: ArquivoOrderByWithRelationInput | ArquivoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Arquivos.
     */
    cursor?: ArquivoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Arquivos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Arquivos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Arquivos.
     */
    distinct?: ArquivoScalarFieldEnum | ArquivoScalarFieldEnum[]
  }

  /**
   * Arquivo findFirstOrThrow
   */
  export type ArquivoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Arquivo
     */
    select?: ArquivoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Arquivo
     */
    omit?: ArquivoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArquivoInclude<ExtArgs> | null
    /**
     * Filter, which Arquivo to fetch.
     */
    where?: ArquivoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Arquivos to fetch.
     */
    orderBy?: ArquivoOrderByWithRelationInput | ArquivoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Arquivos.
     */
    cursor?: ArquivoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Arquivos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Arquivos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Arquivos.
     */
    distinct?: ArquivoScalarFieldEnum | ArquivoScalarFieldEnum[]
  }

  /**
   * Arquivo findMany
   */
  export type ArquivoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Arquivo
     */
    select?: ArquivoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Arquivo
     */
    omit?: ArquivoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArquivoInclude<ExtArgs> | null
    /**
     * Filter, which Arquivos to fetch.
     */
    where?: ArquivoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Arquivos to fetch.
     */
    orderBy?: ArquivoOrderByWithRelationInput | ArquivoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Arquivos.
     */
    cursor?: ArquivoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Arquivos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Arquivos.
     */
    skip?: number
    distinct?: ArquivoScalarFieldEnum | ArquivoScalarFieldEnum[]
  }

  /**
   * Arquivo create
   */
  export type ArquivoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Arquivo
     */
    select?: ArquivoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Arquivo
     */
    omit?: ArquivoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArquivoInclude<ExtArgs> | null
    /**
     * The data needed to create a Arquivo.
     */
    data: XOR<ArquivoCreateInput, ArquivoUncheckedCreateInput>
  }

  /**
   * Arquivo createMany
   */
  export type ArquivoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Arquivos.
     */
    data: ArquivoCreateManyInput | ArquivoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Arquivo update
   */
  export type ArquivoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Arquivo
     */
    select?: ArquivoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Arquivo
     */
    omit?: ArquivoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArquivoInclude<ExtArgs> | null
    /**
     * The data needed to update a Arquivo.
     */
    data: XOR<ArquivoUpdateInput, ArquivoUncheckedUpdateInput>
    /**
     * Choose, which Arquivo to update.
     */
    where: ArquivoWhereUniqueInput
  }

  /**
   * Arquivo updateMany
   */
  export type ArquivoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Arquivos.
     */
    data: XOR<ArquivoUpdateManyMutationInput, ArquivoUncheckedUpdateManyInput>
    /**
     * Filter which Arquivos to update
     */
    where?: ArquivoWhereInput
    /**
     * Limit how many Arquivos to update.
     */
    limit?: number
  }

  /**
   * Arquivo upsert
   */
  export type ArquivoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Arquivo
     */
    select?: ArquivoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Arquivo
     */
    omit?: ArquivoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArquivoInclude<ExtArgs> | null
    /**
     * The filter to search for the Arquivo to update in case it exists.
     */
    where: ArquivoWhereUniqueInput
    /**
     * In case the Arquivo found by the `where` argument doesn't exist, create a new Arquivo with this data.
     */
    create: XOR<ArquivoCreateInput, ArquivoUncheckedCreateInput>
    /**
     * In case the Arquivo was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ArquivoUpdateInput, ArquivoUncheckedUpdateInput>
  }

  /**
   * Arquivo delete
   */
  export type ArquivoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Arquivo
     */
    select?: ArquivoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Arquivo
     */
    omit?: ArquivoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArquivoInclude<ExtArgs> | null
    /**
     * Filter which Arquivo to delete.
     */
    where: ArquivoWhereUniqueInput
  }

  /**
   * Arquivo deleteMany
   */
  export type ArquivoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Arquivos to delete
     */
    where?: ArquivoWhereInput
    /**
     * Limit how many Arquivos to delete.
     */
    limit?: number
  }

  /**
   * Arquivo.usuario
   */
  export type Arquivo$usuarioArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Usuario
     */
    omit?: UsuarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    where?: UsuarioWhereInput
  }

  /**
   * Arquivo without action
   */
  export type ArquivoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Arquivo
     */
    select?: ArquivoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Arquivo
     */
    omit?: ArquivoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArquivoInclude<ExtArgs> | null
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


  export const CentrosCustoScalarFieldEnum: {
    id: 'id',
    codigo: 'codigo',
    nome: 'nome',
    descricao: 'descricao',
    ativo: 'ativo',
    data_criacao: 'data_criacao',
    data_atualizacao: 'data_atualizacao'
  };

  export type CentrosCustoScalarFieldEnum = (typeof CentrosCustoScalarFieldEnum)[keyof typeof CentrosCustoScalarFieldEnum]


  export const UsuarioScalarFieldEnum: {
    id: 'id',
    email: 'email',
    nome_completo: 'nome_completo',
    password_hash: 'password_hash',
    telefone: 'telefone',
    departamento: 'departamento',
    papel: 'papel',
    centro_custo_id: 'centro_custo_id',
    ativo: 'ativo',
    data_criacao: 'data_criacao',
    data_atualizacao: 'data_atualizacao'
  };

  export type UsuarioScalarFieldEnum = (typeof UsuarioScalarFieldEnum)[keyof typeof UsuarioScalarFieldEnum]


  export const FornecedorScalarFieldEnum: {
    id: 'id',
    nome_empresa: 'nome_empresa',
    cnpj: 'cnpj',
    email: 'email',
    telefone: 'telefone',
    endereco: 'endereco',
    cidade: 'cidade',
    estado: 'estado',
    cep: 'cep',
    contato_nome: 'contato_nome',
    contato_cargo: 'contato_cargo',
    ativo: 'ativo',
    data_criacao: 'data_criacao',
    data_atualizacao: 'data_atualizacao'
  };

  export type FornecedorScalarFieldEnum = (typeof FornecedorScalarFieldEnum)[keyof typeof FornecedorScalarFieldEnum]


  export const SolicitacaoScalarFieldEnum: {
    id: 'id',
    titulo: 'titulo',
    descricao: 'descricao',
    valor_estimado: 'valor_estimado',
    prioridade: 'prioridade',
    status: 'status',
    justificativa: 'justificativa',
    observacoes: 'observacoes',
    data_necessidade: 'data_necessidade',
    solicitante_id: 'solicitante_id',
    centro_custo_id: 'centro_custo_id',
    data_criacao: 'data_criacao',
    data_atualizacao: 'data_atualizacao'
  };

  export type SolicitacaoScalarFieldEnum = (typeof SolicitacaoScalarFieldEnum)[keyof typeof SolicitacaoScalarFieldEnum]


  export const ItemSolicitacaoScalarFieldEnum: {
    id: 'id',
    solicitacao_id: 'solicitacao_id',
    descricao_item: 'descricao_item',
    quantidade: 'quantidade',
    unidade_medida: 'unidade_medida',
    valor_unitario: 'valor_unitario',
    especificacoes: 'especificacoes',
    marca_preferencial: 'marca_preferencial',
    data_criacao: 'data_criacao'
  };

  export type ItemSolicitacaoScalarFieldEnum = (typeof ItemSolicitacaoScalarFieldEnum)[keyof typeof ItemSolicitacaoScalarFieldEnum]


  export const AnexoSolicitacaoScalarFieldEnum: {
    id: 'id',
    solicitacao_id: 'solicitacao_id',
    nome_arquivo: 'nome_arquivo',
    nome_original: 'nome_original',
    tipo_arquivo: 'tipo_arquivo',
    tamanho_arquivo: 'tamanho_arquivo',
    caminho_arquivo: 'caminho_arquivo',
    data_upload: 'data_upload'
  };

  export type AnexoSolicitacaoScalarFieldEnum = (typeof AnexoSolicitacaoScalarFieldEnum)[keyof typeof AnexoSolicitacaoScalarFieldEnum]


  export const AprovacaoScalarFieldEnum: {
    id: 'id',
    solicitacao_id: 'solicitacao_id',
    aprovador_id: 'aprovador_id',
    status: 'status',
    comentarios: 'comentarios',
    data_aprovacao: 'data_aprovacao',
    data_criacao: 'data_criacao'
  };

  export type AprovacaoScalarFieldEnum = (typeof AprovacaoScalarFieldEnum)[keyof typeof AprovacaoScalarFieldEnum]


  export const CotacaoScalarFieldEnum: {
    id: 'id',
    solicitacao_id: 'solicitacao_id',
    fornecedor_id: 'fornecedor_id',
    valor_total: 'valor_total',
    prazo_entrega: 'prazo_entrega',
    condicoes_pagamento: 'condicoes_pagamento',
    validade_proposta: 'validade_proposta',
    observacoes: 'observacoes',
    is_vencedora: 'is_vencedora',
    data_criacao: 'data_criacao'
  };

  export type CotacaoScalarFieldEnum = (typeof CotacaoScalarFieldEnum)[keyof typeof CotacaoScalarFieldEnum]


  export const PedidoCompraScalarFieldEnum: {
    id: 'id',
    numero_pedido: 'numero_pedido',
    solicitacao_id: 'solicitacao_id',
    fornecedor_id: 'fornecedor_id',
    comprador_id: 'comprador_id',
    valor_total: 'valor_total',
    status: 'status',
    data_emissao: 'data_emissao',
    data_entrega_prevista: 'data_entrega_prevista',
    observacoes: 'observacoes',
    data_criacao: 'data_criacao',
    data_atualizacao: 'data_atualizacao'
  };

  export type PedidoCompraScalarFieldEnum = (typeof PedidoCompraScalarFieldEnum)[keyof typeof PedidoCompraScalarFieldEnum]


  export const AuthLogScalarFieldEnum: {
    id: 'id',
    usuario_id: 'usuario_id',
    evento: 'evento',
    ip_address: 'ip_address',
    user_agent: 'user_agent',
    detalhes: 'detalhes',
    data_evento: 'data_evento'
  };

  export type AuthLogScalarFieldEnum = (typeof AuthLogScalarFieldEnum)[keyof typeof AuthLogScalarFieldEnum]


  export const ArquivoScalarFieldEnum: {
    id: 'id',
    nome_original: 'nome_original',
    nome_arquivo: 'nome_arquivo',
    tipo_mime: 'tipo_mime',
    tamanho: 'tamanho',
    caminho_arquivo: 'caminho_arquivo',
    url_acesso: 'url_acesso',
    data_upload: 'data_upload',
    metadata: 'metadata',
    publico: 'publico',
    usuario_upload: 'usuario_upload'
  };

  export type ArquivoScalarFieldEnum = (typeof ArquivoScalarFieldEnum)[keyof typeof ArquivoScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const CentrosCustoOrderByRelevanceFieldEnum: {
    id: 'id',
    codigo: 'codigo',
    nome: 'nome',
    descricao: 'descricao'
  };

  export type CentrosCustoOrderByRelevanceFieldEnum = (typeof CentrosCustoOrderByRelevanceFieldEnum)[keyof typeof CentrosCustoOrderByRelevanceFieldEnum]


  export const UsuarioOrderByRelevanceFieldEnum: {
    id: 'id',
    email: 'email',
    nome_completo: 'nome_completo',
    password_hash: 'password_hash',
    telefone: 'telefone',
    departamento: 'departamento',
    centro_custo_id: 'centro_custo_id'
  };

  export type UsuarioOrderByRelevanceFieldEnum = (typeof UsuarioOrderByRelevanceFieldEnum)[keyof typeof UsuarioOrderByRelevanceFieldEnum]


  export const FornecedorOrderByRelevanceFieldEnum: {
    id: 'id',
    nome_empresa: 'nome_empresa',
    cnpj: 'cnpj',
    email: 'email',
    telefone: 'telefone',
    endereco: 'endereco',
    cidade: 'cidade',
    estado: 'estado',
    cep: 'cep',
    contato_nome: 'contato_nome',
    contato_cargo: 'contato_cargo'
  };

  export type FornecedorOrderByRelevanceFieldEnum = (typeof FornecedorOrderByRelevanceFieldEnum)[keyof typeof FornecedorOrderByRelevanceFieldEnum]


  export const SolicitacaoOrderByRelevanceFieldEnum: {
    id: 'id',
    titulo: 'titulo',
    descricao: 'descricao',
    prioridade: 'prioridade',
    justificativa: 'justificativa',
    observacoes: 'observacoes',
    solicitante_id: 'solicitante_id',
    centro_custo_id: 'centro_custo_id'
  };

  export type SolicitacaoOrderByRelevanceFieldEnum = (typeof SolicitacaoOrderByRelevanceFieldEnum)[keyof typeof SolicitacaoOrderByRelevanceFieldEnum]


  export const ItemSolicitacaoOrderByRelevanceFieldEnum: {
    id: 'id',
    solicitacao_id: 'solicitacao_id',
    descricao_item: 'descricao_item',
    unidade_medida: 'unidade_medida',
    especificacoes: 'especificacoes',
    marca_preferencial: 'marca_preferencial'
  };

  export type ItemSolicitacaoOrderByRelevanceFieldEnum = (typeof ItemSolicitacaoOrderByRelevanceFieldEnum)[keyof typeof ItemSolicitacaoOrderByRelevanceFieldEnum]


  export const AnexoSolicitacaoOrderByRelevanceFieldEnum: {
    id: 'id',
    solicitacao_id: 'solicitacao_id',
    nome_arquivo: 'nome_arquivo',
    nome_original: 'nome_original',
    tipo_arquivo: 'tipo_arquivo',
    caminho_arquivo: 'caminho_arquivo'
  };

  export type AnexoSolicitacaoOrderByRelevanceFieldEnum = (typeof AnexoSolicitacaoOrderByRelevanceFieldEnum)[keyof typeof AnexoSolicitacaoOrderByRelevanceFieldEnum]


  export const AprovacaoOrderByRelevanceFieldEnum: {
    id: 'id',
    solicitacao_id: 'solicitacao_id',
    aprovador_id: 'aprovador_id',
    status: 'status',
    comentarios: 'comentarios'
  };

  export type AprovacaoOrderByRelevanceFieldEnum = (typeof AprovacaoOrderByRelevanceFieldEnum)[keyof typeof AprovacaoOrderByRelevanceFieldEnum]


  export const CotacaoOrderByRelevanceFieldEnum: {
    id: 'id',
    solicitacao_id: 'solicitacao_id',
    fornecedor_id: 'fornecedor_id',
    condicoes_pagamento: 'condicoes_pagamento',
    observacoes: 'observacoes'
  };

  export type CotacaoOrderByRelevanceFieldEnum = (typeof CotacaoOrderByRelevanceFieldEnum)[keyof typeof CotacaoOrderByRelevanceFieldEnum]


  export const PedidoCompraOrderByRelevanceFieldEnum: {
    id: 'id',
    numero_pedido: 'numero_pedido',
    solicitacao_id: 'solicitacao_id',
    fornecedor_id: 'fornecedor_id',
    comprador_id: 'comprador_id',
    status: 'status',
    observacoes: 'observacoes'
  };

  export type PedidoCompraOrderByRelevanceFieldEnum = (typeof PedidoCompraOrderByRelevanceFieldEnum)[keyof typeof PedidoCompraOrderByRelevanceFieldEnum]


  export const AuthLogOrderByRelevanceFieldEnum: {
    id: 'id',
    usuario_id: 'usuario_id',
    evento: 'evento',
    ip_address: 'ip_address',
    user_agent: 'user_agent',
    detalhes: 'detalhes'
  };

  export type AuthLogOrderByRelevanceFieldEnum = (typeof AuthLogOrderByRelevanceFieldEnum)[keyof typeof AuthLogOrderByRelevanceFieldEnum]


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


  export const ArquivoOrderByRelevanceFieldEnum: {
    id: 'id',
    nome_original: 'nome_original',
    nome_arquivo: 'nome_arquivo',
    tipo_mime: 'tipo_mime',
    caminho_arquivo: 'caminho_arquivo',
    url_acesso: 'url_acesso',
    usuario_upload: 'usuario_upload'
  };

  export type ArquivoOrderByRelevanceFieldEnum = (typeof ArquivoOrderByRelevanceFieldEnum)[keyof typeof ArquivoOrderByRelevanceFieldEnum]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Role'
   */
  export type EnumRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Role'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'StatusSolicitacao'
   */
  export type EnumStatusSolicitacaoFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusSolicitacao'>
    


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
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type CentrosCustoWhereInput = {
    AND?: CentrosCustoWhereInput | CentrosCustoWhereInput[]
    OR?: CentrosCustoWhereInput[]
    NOT?: CentrosCustoWhereInput | CentrosCustoWhereInput[]
    id?: StringFilter<"CentrosCusto"> | string
    codigo?: StringFilter<"CentrosCusto"> | string
    nome?: StringFilter<"CentrosCusto"> | string
    descricao?: StringNullableFilter<"CentrosCusto"> | string | null
    ativo?: BoolFilter<"CentrosCusto"> | boolean
    data_criacao?: DateTimeFilter<"CentrosCusto"> | Date | string
    data_atualizacao?: DateTimeFilter<"CentrosCusto"> | Date | string
    usuarios?: UsuarioListRelationFilter
    solicitacoes?: SolicitacaoListRelationFilter
  }

  export type CentrosCustoOrderByWithRelationInput = {
    id?: SortOrder
    codigo?: SortOrder
    nome?: SortOrder
    descricao?: SortOrderInput | SortOrder
    ativo?: SortOrder
    data_criacao?: SortOrder
    data_atualizacao?: SortOrder
    usuarios?: UsuarioOrderByRelationAggregateInput
    solicitacoes?: SolicitacaoOrderByRelationAggregateInput
    _relevance?: CentrosCustoOrderByRelevanceInput
  }

  export type CentrosCustoWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    codigo?: string
    AND?: CentrosCustoWhereInput | CentrosCustoWhereInput[]
    OR?: CentrosCustoWhereInput[]
    NOT?: CentrosCustoWhereInput | CentrosCustoWhereInput[]
    nome?: StringFilter<"CentrosCusto"> | string
    descricao?: StringNullableFilter<"CentrosCusto"> | string | null
    ativo?: BoolFilter<"CentrosCusto"> | boolean
    data_criacao?: DateTimeFilter<"CentrosCusto"> | Date | string
    data_atualizacao?: DateTimeFilter<"CentrosCusto"> | Date | string
    usuarios?: UsuarioListRelationFilter
    solicitacoes?: SolicitacaoListRelationFilter
  }, "id" | "codigo">

  export type CentrosCustoOrderByWithAggregationInput = {
    id?: SortOrder
    codigo?: SortOrder
    nome?: SortOrder
    descricao?: SortOrderInput | SortOrder
    ativo?: SortOrder
    data_criacao?: SortOrder
    data_atualizacao?: SortOrder
    _count?: CentrosCustoCountOrderByAggregateInput
    _max?: CentrosCustoMaxOrderByAggregateInput
    _min?: CentrosCustoMinOrderByAggregateInput
  }

  export type CentrosCustoScalarWhereWithAggregatesInput = {
    AND?: CentrosCustoScalarWhereWithAggregatesInput | CentrosCustoScalarWhereWithAggregatesInput[]
    OR?: CentrosCustoScalarWhereWithAggregatesInput[]
    NOT?: CentrosCustoScalarWhereWithAggregatesInput | CentrosCustoScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"CentrosCusto"> | string
    codigo?: StringWithAggregatesFilter<"CentrosCusto"> | string
    nome?: StringWithAggregatesFilter<"CentrosCusto"> | string
    descricao?: StringNullableWithAggregatesFilter<"CentrosCusto"> | string | null
    ativo?: BoolWithAggregatesFilter<"CentrosCusto"> | boolean
    data_criacao?: DateTimeWithAggregatesFilter<"CentrosCusto"> | Date | string
    data_atualizacao?: DateTimeWithAggregatesFilter<"CentrosCusto"> | Date | string
  }

  export type UsuarioWhereInput = {
    AND?: UsuarioWhereInput | UsuarioWhereInput[]
    OR?: UsuarioWhereInput[]
    NOT?: UsuarioWhereInput | UsuarioWhereInput[]
    id?: StringFilter<"Usuario"> | string
    email?: StringFilter<"Usuario"> | string
    nome_completo?: StringFilter<"Usuario"> | string
    password_hash?: StringNullableFilter<"Usuario"> | string | null
    telefone?: StringNullableFilter<"Usuario"> | string | null
    departamento?: StringNullableFilter<"Usuario"> | string | null
    papel?: EnumRoleFilter<"Usuario"> | $Enums.Role
    centro_custo_id?: StringFilter<"Usuario"> | string
    ativo?: BoolFilter<"Usuario"> | boolean
    data_criacao?: DateTimeFilter<"Usuario"> | Date | string
    data_atualizacao?: DateTimeFilter<"Usuario"> | Date | string
    centro_custo?: XOR<CentrosCustoScalarRelationFilter, CentrosCustoWhereInput>
    solicitacoes_criadas?: SolicitacaoListRelationFilter
    aprovacoes?: AprovacaoListRelationFilter
    pedidos_criados?: PedidoCompraListRelationFilter
    auth_logs?: AuthLogListRelationFilter
    arquivos?: ArquivoListRelationFilter
  }

  export type UsuarioOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    nome_completo?: SortOrder
    password_hash?: SortOrderInput | SortOrder
    telefone?: SortOrderInput | SortOrder
    departamento?: SortOrderInput | SortOrder
    papel?: SortOrder
    centro_custo_id?: SortOrder
    ativo?: SortOrder
    data_criacao?: SortOrder
    data_atualizacao?: SortOrder
    centro_custo?: CentrosCustoOrderByWithRelationInput
    solicitacoes_criadas?: SolicitacaoOrderByRelationAggregateInput
    aprovacoes?: AprovacaoOrderByRelationAggregateInput
    pedidos_criados?: PedidoCompraOrderByRelationAggregateInput
    auth_logs?: AuthLogOrderByRelationAggregateInput
    arquivos?: ArquivoOrderByRelationAggregateInput
    _relevance?: UsuarioOrderByRelevanceInput
  }

  export type UsuarioWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: UsuarioWhereInput | UsuarioWhereInput[]
    OR?: UsuarioWhereInput[]
    NOT?: UsuarioWhereInput | UsuarioWhereInput[]
    nome_completo?: StringFilter<"Usuario"> | string
    password_hash?: StringNullableFilter<"Usuario"> | string | null
    telefone?: StringNullableFilter<"Usuario"> | string | null
    departamento?: StringNullableFilter<"Usuario"> | string | null
    papel?: EnumRoleFilter<"Usuario"> | $Enums.Role
    centro_custo_id?: StringFilter<"Usuario"> | string
    ativo?: BoolFilter<"Usuario"> | boolean
    data_criacao?: DateTimeFilter<"Usuario"> | Date | string
    data_atualizacao?: DateTimeFilter<"Usuario"> | Date | string
    centro_custo?: XOR<CentrosCustoScalarRelationFilter, CentrosCustoWhereInput>
    solicitacoes_criadas?: SolicitacaoListRelationFilter
    aprovacoes?: AprovacaoListRelationFilter
    pedidos_criados?: PedidoCompraListRelationFilter
    auth_logs?: AuthLogListRelationFilter
    arquivos?: ArquivoListRelationFilter
  }, "id" | "email">

  export type UsuarioOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    nome_completo?: SortOrder
    password_hash?: SortOrderInput | SortOrder
    telefone?: SortOrderInput | SortOrder
    departamento?: SortOrderInput | SortOrder
    papel?: SortOrder
    centro_custo_id?: SortOrder
    ativo?: SortOrder
    data_criacao?: SortOrder
    data_atualizacao?: SortOrder
    _count?: UsuarioCountOrderByAggregateInput
    _max?: UsuarioMaxOrderByAggregateInput
    _min?: UsuarioMinOrderByAggregateInput
  }

  export type UsuarioScalarWhereWithAggregatesInput = {
    AND?: UsuarioScalarWhereWithAggregatesInput | UsuarioScalarWhereWithAggregatesInput[]
    OR?: UsuarioScalarWhereWithAggregatesInput[]
    NOT?: UsuarioScalarWhereWithAggregatesInput | UsuarioScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Usuario"> | string
    email?: StringWithAggregatesFilter<"Usuario"> | string
    nome_completo?: StringWithAggregatesFilter<"Usuario"> | string
    password_hash?: StringNullableWithAggregatesFilter<"Usuario"> | string | null
    telefone?: StringNullableWithAggregatesFilter<"Usuario"> | string | null
    departamento?: StringNullableWithAggregatesFilter<"Usuario"> | string | null
    papel?: EnumRoleWithAggregatesFilter<"Usuario"> | $Enums.Role
    centro_custo_id?: StringWithAggregatesFilter<"Usuario"> | string
    ativo?: BoolWithAggregatesFilter<"Usuario"> | boolean
    data_criacao?: DateTimeWithAggregatesFilter<"Usuario"> | Date | string
    data_atualizacao?: DateTimeWithAggregatesFilter<"Usuario"> | Date | string
  }

  export type FornecedorWhereInput = {
    AND?: FornecedorWhereInput | FornecedorWhereInput[]
    OR?: FornecedorWhereInput[]
    NOT?: FornecedorWhereInput | FornecedorWhereInput[]
    id?: StringFilter<"Fornecedor"> | string
    nome_empresa?: StringFilter<"Fornecedor"> | string
    cnpj?: StringFilter<"Fornecedor"> | string
    email?: StringNullableFilter<"Fornecedor"> | string | null
    telefone?: StringNullableFilter<"Fornecedor"> | string | null
    endereco?: StringNullableFilter<"Fornecedor"> | string | null
    cidade?: StringNullableFilter<"Fornecedor"> | string | null
    estado?: StringNullableFilter<"Fornecedor"> | string | null
    cep?: StringNullableFilter<"Fornecedor"> | string | null
    contato_nome?: StringNullableFilter<"Fornecedor"> | string | null
    contato_cargo?: StringNullableFilter<"Fornecedor"> | string | null
    ativo?: BoolFilter<"Fornecedor"> | boolean
    data_criacao?: DateTimeFilter<"Fornecedor"> | Date | string
    data_atualizacao?: DateTimeFilter<"Fornecedor"> | Date | string
    cotacoes?: CotacaoListRelationFilter
    pedidos?: PedidoCompraListRelationFilter
  }

  export type FornecedorOrderByWithRelationInput = {
    id?: SortOrder
    nome_empresa?: SortOrder
    cnpj?: SortOrder
    email?: SortOrderInput | SortOrder
    telefone?: SortOrderInput | SortOrder
    endereco?: SortOrderInput | SortOrder
    cidade?: SortOrderInput | SortOrder
    estado?: SortOrderInput | SortOrder
    cep?: SortOrderInput | SortOrder
    contato_nome?: SortOrderInput | SortOrder
    contato_cargo?: SortOrderInput | SortOrder
    ativo?: SortOrder
    data_criacao?: SortOrder
    data_atualizacao?: SortOrder
    cotacoes?: CotacaoOrderByRelationAggregateInput
    pedidos?: PedidoCompraOrderByRelationAggregateInput
    _relevance?: FornecedorOrderByRelevanceInput
  }

  export type FornecedorWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    cnpj?: string
    AND?: FornecedorWhereInput | FornecedorWhereInput[]
    OR?: FornecedorWhereInput[]
    NOT?: FornecedorWhereInput | FornecedorWhereInput[]
    nome_empresa?: StringFilter<"Fornecedor"> | string
    email?: StringNullableFilter<"Fornecedor"> | string | null
    telefone?: StringNullableFilter<"Fornecedor"> | string | null
    endereco?: StringNullableFilter<"Fornecedor"> | string | null
    cidade?: StringNullableFilter<"Fornecedor"> | string | null
    estado?: StringNullableFilter<"Fornecedor"> | string | null
    cep?: StringNullableFilter<"Fornecedor"> | string | null
    contato_nome?: StringNullableFilter<"Fornecedor"> | string | null
    contato_cargo?: StringNullableFilter<"Fornecedor"> | string | null
    ativo?: BoolFilter<"Fornecedor"> | boolean
    data_criacao?: DateTimeFilter<"Fornecedor"> | Date | string
    data_atualizacao?: DateTimeFilter<"Fornecedor"> | Date | string
    cotacoes?: CotacaoListRelationFilter
    pedidos?: PedidoCompraListRelationFilter
  }, "id" | "cnpj">

  export type FornecedorOrderByWithAggregationInput = {
    id?: SortOrder
    nome_empresa?: SortOrder
    cnpj?: SortOrder
    email?: SortOrderInput | SortOrder
    telefone?: SortOrderInput | SortOrder
    endereco?: SortOrderInput | SortOrder
    cidade?: SortOrderInput | SortOrder
    estado?: SortOrderInput | SortOrder
    cep?: SortOrderInput | SortOrder
    contato_nome?: SortOrderInput | SortOrder
    contato_cargo?: SortOrderInput | SortOrder
    ativo?: SortOrder
    data_criacao?: SortOrder
    data_atualizacao?: SortOrder
    _count?: FornecedorCountOrderByAggregateInput
    _max?: FornecedorMaxOrderByAggregateInput
    _min?: FornecedorMinOrderByAggregateInput
  }

  export type FornecedorScalarWhereWithAggregatesInput = {
    AND?: FornecedorScalarWhereWithAggregatesInput | FornecedorScalarWhereWithAggregatesInput[]
    OR?: FornecedorScalarWhereWithAggregatesInput[]
    NOT?: FornecedorScalarWhereWithAggregatesInput | FornecedorScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Fornecedor"> | string
    nome_empresa?: StringWithAggregatesFilter<"Fornecedor"> | string
    cnpj?: StringWithAggregatesFilter<"Fornecedor"> | string
    email?: StringNullableWithAggregatesFilter<"Fornecedor"> | string | null
    telefone?: StringNullableWithAggregatesFilter<"Fornecedor"> | string | null
    endereco?: StringNullableWithAggregatesFilter<"Fornecedor"> | string | null
    cidade?: StringNullableWithAggregatesFilter<"Fornecedor"> | string | null
    estado?: StringNullableWithAggregatesFilter<"Fornecedor"> | string | null
    cep?: StringNullableWithAggregatesFilter<"Fornecedor"> | string | null
    contato_nome?: StringNullableWithAggregatesFilter<"Fornecedor"> | string | null
    contato_cargo?: StringNullableWithAggregatesFilter<"Fornecedor"> | string | null
    ativo?: BoolWithAggregatesFilter<"Fornecedor"> | boolean
    data_criacao?: DateTimeWithAggregatesFilter<"Fornecedor"> | Date | string
    data_atualizacao?: DateTimeWithAggregatesFilter<"Fornecedor"> | Date | string
  }

  export type SolicitacaoWhereInput = {
    AND?: SolicitacaoWhereInput | SolicitacaoWhereInput[]
    OR?: SolicitacaoWhereInput[]
    NOT?: SolicitacaoWhereInput | SolicitacaoWhereInput[]
    id?: StringFilter<"Solicitacao"> | string
    titulo?: StringFilter<"Solicitacao"> | string
    descricao?: StringFilter<"Solicitacao"> | string
    valor_estimado?: DecimalNullableFilter<"Solicitacao"> | Decimal | DecimalJsLike | number | string | null
    prioridade?: StringFilter<"Solicitacao"> | string
    status?: EnumStatusSolicitacaoFilter<"Solicitacao"> | $Enums.StatusSolicitacao
    justificativa?: StringNullableFilter<"Solicitacao"> | string | null
    observacoes?: StringNullableFilter<"Solicitacao"> | string | null
    data_necessidade?: DateTimeNullableFilter<"Solicitacao"> | Date | string | null
    solicitante_id?: StringFilter<"Solicitacao"> | string
    centro_custo_id?: StringFilter<"Solicitacao"> | string
    data_criacao?: DateTimeFilter<"Solicitacao"> | Date | string
    data_atualizacao?: DateTimeFilter<"Solicitacao"> | Date | string
    solicitante?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
    centro_custo?: XOR<CentrosCustoScalarRelationFilter, CentrosCustoWhereInput>
    itens?: ItemSolicitacaoListRelationFilter
    aprovacoes?: AprovacaoListRelationFilter
    cotacoes?: CotacaoListRelationFilter
    pedidos?: PedidoCompraListRelationFilter
    anexos?: AnexoSolicitacaoListRelationFilter
  }

  export type SolicitacaoOrderByWithRelationInput = {
    id?: SortOrder
    titulo?: SortOrder
    descricao?: SortOrder
    valor_estimado?: SortOrderInput | SortOrder
    prioridade?: SortOrder
    status?: SortOrder
    justificativa?: SortOrderInput | SortOrder
    observacoes?: SortOrderInput | SortOrder
    data_necessidade?: SortOrderInput | SortOrder
    solicitante_id?: SortOrder
    centro_custo_id?: SortOrder
    data_criacao?: SortOrder
    data_atualizacao?: SortOrder
    solicitante?: UsuarioOrderByWithRelationInput
    centro_custo?: CentrosCustoOrderByWithRelationInput
    itens?: ItemSolicitacaoOrderByRelationAggregateInput
    aprovacoes?: AprovacaoOrderByRelationAggregateInput
    cotacoes?: CotacaoOrderByRelationAggregateInput
    pedidos?: PedidoCompraOrderByRelationAggregateInput
    anexos?: AnexoSolicitacaoOrderByRelationAggregateInput
    _relevance?: SolicitacaoOrderByRelevanceInput
  }

  export type SolicitacaoWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SolicitacaoWhereInput | SolicitacaoWhereInput[]
    OR?: SolicitacaoWhereInput[]
    NOT?: SolicitacaoWhereInput | SolicitacaoWhereInput[]
    titulo?: StringFilter<"Solicitacao"> | string
    descricao?: StringFilter<"Solicitacao"> | string
    valor_estimado?: DecimalNullableFilter<"Solicitacao"> | Decimal | DecimalJsLike | number | string | null
    prioridade?: StringFilter<"Solicitacao"> | string
    status?: EnumStatusSolicitacaoFilter<"Solicitacao"> | $Enums.StatusSolicitacao
    justificativa?: StringNullableFilter<"Solicitacao"> | string | null
    observacoes?: StringNullableFilter<"Solicitacao"> | string | null
    data_necessidade?: DateTimeNullableFilter<"Solicitacao"> | Date | string | null
    solicitante_id?: StringFilter<"Solicitacao"> | string
    centro_custo_id?: StringFilter<"Solicitacao"> | string
    data_criacao?: DateTimeFilter<"Solicitacao"> | Date | string
    data_atualizacao?: DateTimeFilter<"Solicitacao"> | Date | string
    solicitante?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
    centro_custo?: XOR<CentrosCustoScalarRelationFilter, CentrosCustoWhereInput>
    itens?: ItemSolicitacaoListRelationFilter
    aprovacoes?: AprovacaoListRelationFilter
    cotacoes?: CotacaoListRelationFilter
    pedidos?: PedidoCompraListRelationFilter
    anexos?: AnexoSolicitacaoListRelationFilter
  }, "id">

  export type SolicitacaoOrderByWithAggregationInput = {
    id?: SortOrder
    titulo?: SortOrder
    descricao?: SortOrder
    valor_estimado?: SortOrderInput | SortOrder
    prioridade?: SortOrder
    status?: SortOrder
    justificativa?: SortOrderInput | SortOrder
    observacoes?: SortOrderInput | SortOrder
    data_necessidade?: SortOrderInput | SortOrder
    solicitante_id?: SortOrder
    centro_custo_id?: SortOrder
    data_criacao?: SortOrder
    data_atualizacao?: SortOrder
    _count?: SolicitacaoCountOrderByAggregateInput
    _avg?: SolicitacaoAvgOrderByAggregateInput
    _max?: SolicitacaoMaxOrderByAggregateInput
    _min?: SolicitacaoMinOrderByAggregateInput
    _sum?: SolicitacaoSumOrderByAggregateInput
  }

  export type SolicitacaoScalarWhereWithAggregatesInput = {
    AND?: SolicitacaoScalarWhereWithAggregatesInput | SolicitacaoScalarWhereWithAggregatesInput[]
    OR?: SolicitacaoScalarWhereWithAggregatesInput[]
    NOT?: SolicitacaoScalarWhereWithAggregatesInput | SolicitacaoScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Solicitacao"> | string
    titulo?: StringWithAggregatesFilter<"Solicitacao"> | string
    descricao?: StringWithAggregatesFilter<"Solicitacao"> | string
    valor_estimado?: DecimalNullableWithAggregatesFilter<"Solicitacao"> | Decimal | DecimalJsLike | number | string | null
    prioridade?: StringWithAggregatesFilter<"Solicitacao"> | string
    status?: EnumStatusSolicitacaoWithAggregatesFilter<"Solicitacao"> | $Enums.StatusSolicitacao
    justificativa?: StringNullableWithAggregatesFilter<"Solicitacao"> | string | null
    observacoes?: StringNullableWithAggregatesFilter<"Solicitacao"> | string | null
    data_necessidade?: DateTimeNullableWithAggregatesFilter<"Solicitacao"> | Date | string | null
    solicitante_id?: StringWithAggregatesFilter<"Solicitacao"> | string
    centro_custo_id?: StringWithAggregatesFilter<"Solicitacao"> | string
    data_criacao?: DateTimeWithAggregatesFilter<"Solicitacao"> | Date | string
    data_atualizacao?: DateTimeWithAggregatesFilter<"Solicitacao"> | Date | string
  }

  export type ItemSolicitacaoWhereInput = {
    AND?: ItemSolicitacaoWhereInput | ItemSolicitacaoWhereInput[]
    OR?: ItemSolicitacaoWhereInput[]
    NOT?: ItemSolicitacaoWhereInput | ItemSolicitacaoWhereInput[]
    id?: StringFilter<"ItemSolicitacao"> | string
    solicitacao_id?: StringFilter<"ItemSolicitacao"> | string
    descricao_item?: StringFilter<"ItemSolicitacao"> | string
    quantidade?: IntFilter<"ItemSolicitacao"> | number
    unidade_medida?: StringFilter<"ItemSolicitacao"> | string
    valor_unitario?: DecimalNullableFilter<"ItemSolicitacao"> | Decimal | DecimalJsLike | number | string | null
    especificacoes?: StringNullableFilter<"ItemSolicitacao"> | string | null
    marca_preferencial?: StringNullableFilter<"ItemSolicitacao"> | string | null
    data_criacao?: DateTimeFilter<"ItemSolicitacao"> | Date | string
    solicitacao?: XOR<SolicitacaoScalarRelationFilter, SolicitacaoWhereInput>
  }

  export type ItemSolicitacaoOrderByWithRelationInput = {
    id?: SortOrder
    solicitacao_id?: SortOrder
    descricao_item?: SortOrder
    quantidade?: SortOrder
    unidade_medida?: SortOrder
    valor_unitario?: SortOrderInput | SortOrder
    especificacoes?: SortOrderInput | SortOrder
    marca_preferencial?: SortOrderInput | SortOrder
    data_criacao?: SortOrder
    solicitacao?: SolicitacaoOrderByWithRelationInput
    _relevance?: ItemSolicitacaoOrderByRelevanceInput
  }

  export type ItemSolicitacaoWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ItemSolicitacaoWhereInput | ItemSolicitacaoWhereInput[]
    OR?: ItemSolicitacaoWhereInput[]
    NOT?: ItemSolicitacaoWhereInput | ItemSolicitacaoWhereInput[]
    solicitacao_id?: StringFilter<"ItemSolicitacao"> | string
    descricao_item?: StringFilter<"ItemSolicitacao"> | string
    quantidade?: IntFilter<"ItemSolicitacao"> | number
    unidade_medida?: StringFilter<"ItemSolicitacao"> | string
    valor_unitario?: DecimalNullableFilter<"ItemSolicitacao"> | Decimal | DecimalJsLike | number | string | null
    especificacoes?: StringNullableFilter<"ItemSolicitacao"> | string | null
    marca_preferencial?: StringNullableFilter<"ItemSolicitacao"> | string | null
    data_criacao?: DateTimeFilter<"ItemSolicitacao"> | Date | string
    solicitacao?: XOR<SolicitacaoScalarRelationFilter, SolicitacaoWhereInput>
  }, "id">

  export type ItemSolicitacaoOrderByWithAggregationInput = {
    id?: SortOrder
    solicitacao_id?: SortOrder
    descricao_item?: SortOrder
    quantidade?: SortOrder
    unidade_medida?: SortOrder
    valor_unitario?: SortOrderInput | SortOrder
    especificacoes?: SortOrderInput | SortOrder
    marca_preferencial?: SortOrderInput | SortOrder
    data_criacao?: SortOrder
    _count?: ItemSolicitacaoCountOrderByAggregateInput
    _avg?: ItemSolicitacaoAvgOrderByAggregateInput
    _max?: ItemSolicitacaoMaxOrderByAggregateInput
    _min?: ItemSolicitacaoMinOrderByAggregateInput
    _sum?: ItemSolicitacaoSumOrderByAggregateInput
  }

  export type ItemSolicitacaoScalarWhereWithAggregatesInput = {
    AND?: ItemSolicitacaoScalarWhereWithAggregatesInput | ItemSolicitacaoScalarWhereWithAggregatesInput[]
    OR?: ItemSolicitacaoScalarWhereWithAggregatesInput[]
    NOT?: ItemSolicitacaoScalarWhereWithAggregatesInput | ItemSolicitacaoScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ItemSolicitacao"> | string
    solicitacao_id?: StringWithAggregatesFilter<"ItemSolicitacao"> | string
    descricao_item?: StringWithAggregatesFilter<"ItemSolicitacao"> | string
    quantidade?: IntWithAggregatesFilter<"ItemSolicitacao"> | number
    unidade_medida?: StringWithAggregatesFilter<"ItemSolicitacao"> | string
    valor_unitario?: DecimalNullableWithAggregatesFilter<"ItemSolicitacao"> | Decimal | DecimalJsLike | number | string | null
    especificacoes?: StringNullableWithAggregatesFilter<"ItemSolicitacao"> | string | null
    marca_preferencial?: StringNullableWithAggregatesFilter<"ItemSolicitacao"> | string | null
    data_criacao?: DateTimeWithAggregatesFilter<"ItemSolicitacao"> | Date | string
  }

  export type AnexoSolicitacaoWhereInput = {
    AND?: AnexoSolicitacaoWhereInput | AnexoSolicitacaoWhereInput[]
    OR?: AnexoSolicitacaoWhereInput[]
    NOT?: AnexoSolicitacaoWhereInput | AnexoSolicitacaoWhereInput[]
    id?: StringFilter<"AnexoSolicitacao"> | string
    solicitacao_id?: StringFilter<"AnexoSolicitacao"> | string
    nome_arquivo?: StringFilter<"AnexoSolicitacao"> | string
    nome_original?: StringFilter<"AnexoSolicitacao"> | string
    tipo_arquivo?: StringFilter<"AnexoSolicitacao"> | string
    tamanho_arquivo?: IntFilter<"AnexoSolicitacao"> | number
    caminho_arquivo?: StringFilter<"AnexoSolicitacao"> | string
    data_upload?: DateTimeFilter<"AnexoSolicitacao"> | Date | string
    solicitacao?: XOR<SolicitacaoScalarRelationFilter, SolicitacaoWhereInput>
  }

  export type AnexoSolicitacaoOrderByWithRelationInput = {
    id?: SortOrder
    solicitacao_id?: SortOrder
    nome_arquivo?: SortOrder
    nome_original?: SortOrder
    tipo_arquivo?: SortOrder
    tamanho_arquivo?: SortOrder
    caminho_arquivo?: SortOrder
    data_upload?: SortOrder
    solicitacao?: SolicitacaoOrderByWithRelationInput
    _relevance?: AnexoSolicitacaoOrderByRelevanceInput
  }

  export type AnexoSolicitacaoWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AnexoSolicitacaoWhereInput | AnexoSolicitacaoWhereInput[]
    OR?: AnexoSolicitacaoWhereInput[]
    NOT?: AnexoSolicitacaoWhereInput | AnexoSolicitacaoWhereInput[]
    solicitacao_id?: StringFilter<"AnexoSolicitacao"> | string
    nome_arquivo?: StringFilter<"AnexoSolicitacao"> | string
    nome_original?: StringFilter<"AnexoSolicitacao"> | string
    tipo_arquivo?: StringFilter<"AnexoSolicitacao"> | string
    tamanho_arquivo?: IntFilter<"AnexoSolicitacao"> | number
    caminho_arquivo?: StringFilter<"AnexoSolicitacao"> | string
    data_upload?: DateTimeFilter<"AnexoSolicitacao"> | Date | string
    solicitacao?: XOR<SolicitacaoScalarRelationFilter, SolicitacaoWhereInput>
  }, "id">

  export type AnexoSolicitacaoOrderByWithAggregationInput = {
    id?: SortOrder
    solicitacao_id?: SortOrder
    nome_arquivo?: SortOrder
    nome_original?: SortOrder
    tipo_arquivo?: SortOrder
    tamanho_arquivo?: SortOrder
    caminho_arquivo?: SortOrder
    data_upload?: SortOrder
    _count?: AnexoSolicitacaoCountOrderByAggregateInput
    _avg?: AnexoSolicitacaoAvgOrderByAggregateInput
    _max?: AnexoSolicitacaoMaxOrderByAggregateInput
    _min?: AnexoSolicitacaoMinOrderByAggregateInput
    _sum?: AnexoSolicitacaoSumOrderByAggregateInput
  }

  export type AnexoSolicitacaoScalarWhereWithAggregatesInput = {
    AND?: AnexoSolicitacaoScalarWhereWithAggregatesInput | AnexoSolicitacaoScalarWhereWithAggregatesInput[]
    OR?: AnexoSolicitacaoScalarWhereWithAggregatesInput[]
    NOT?: AnexoSolicitacaoScalarWhereWithAggregatesInput | AnexoSolicitacaoScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AnexoSolicitacao"> | string
    solicitacao_id?: StringWithAggregatesFilter<"AnexoSolicitacao"> | string
    nome_arquivo?: StringWithAggregatesFilter<"AnexoSolicitacao"> | string
    nome_original?: StringWithAggregatesFilter<"AnexoSolicitacao"> | string
    tipo_arquivo?: StringWithAggregatesFilter<"AnexoSolicitacao"> | string
    tamanho_arquivo?: IntWithAggregatesFilter<"AnexoSolicitacao"> | number
    caminho_arquivo?: StringWithAggregatesFilter<"AnexoSolicitacao"> | string
    data_upload?: DateTimeWithAggregatesFilter<"AnexoSolicitacao"> | Date | string
  }

  export type AprovacaoWhereInput = {
    AND?: AprovacaoWhereInput | AprovacaoWhereInput[]
    OR?: AprovacaoWhereInput[]
    NOT?: AprovacaoWhereInput | AprovacaoWhereInput[]
    id?: StringFilter<"Aprovacao"> | string
    solicitacao_id?: StringFilter<"Aprovacao"> | string
    aprovador_id?: StringFilter<"Aprovacao"> | string
    status?: StringFilter<"Aprovacao"> | string
    comentarios?: StringNullableFilter<"Aprovacao"> | string | null
    data_aprovacao?: DateTimeNullableFilter<"Aprovacao"> | Date | string | null
    data_criacao?: DateTimeFilter<"Aprovacao"> | Date | string
    solicitacao?: XOR<SolicitacaoScalarRelationFilter, SolicitacaoWhereInput>
    aprovador?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
  }

  export type AprovacaoOrderByWithRelationInput = {
    id?: SortOrder
    solicitacao_id?: SortOrder
    aprovador_id?: SortOrder
    status?: SortOrder
    comentarios?: SortOrderInput | SortOrder
    data_aprovacao?: SortOrderInput | SortOrder
    data_criacao?: SortOrder
    solicitacao?: SolicitacaoOrderByWithRelationInput
    aprovador?: UsuarioOrderByWithRelationInput
    _relevance?: AprovacaoOrderByRelevanceInput
  }

  export type AprovacaoWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AprovacaoWhereInput | AprovacaoWhereInput[]
    OR?: AprovacaoWhereInput[]
    NOT?: AprovacaoWhereInput | AprovacaoWhereInput[]
    solicitacao_id?: StringFilter<"Aprovacao"> | string
    aprovador_id?: StringFilter<"Aprovacao"> | string
    status?: StringFilter<"Aprovacao"> | string
    comentarios?: StringNullableFilter<"Aprovacao"> | string | null
    data_aprovacao?: DateTimeNullableFilter<"Aprovacao"> | Date | string | null
    data_criacao?: DateTimeFilter<"Aprovacao"> | Date | string
    solicitacao?: XOR<SolicitacaoScalarRelationFilter, SolicitacaoWhereInput>
    aprovador?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
  }, "id">

  export type AprovacaoOrderByWithAggregationInput = {
    id?: SortOrder
    solicitacao_id?: SortOrder
    aprovador_id?: SortOrder
    status?: SortOrder
    comentarios?: SortOrderInput | SortOrder
    data_aprovacao?: SortOrderInput | SortOrder
    data_criacao?: SortOrder
    _count?: AprovacaoCountOrderByAggregateInput
    _max?: AprovacaoMaxOrderByAggregateInput
    _min?: AprovacaoMinOrderByAggregateInput
  }

  export type AprovacaoScalarWhereWithAggregatesInput = {
    AND?: AprovacaoScalarWhereWithAggregatesInput | AprovacaoScalarWhereWithAggregatesInput[]
    OR?: AprovacaoScalarWhereWithAggregatesInput[]
    NOT?: AprovacaoScalarWhereWithAggregatesInput | AprovacaoScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Aprovacao"> | string
    solicitacao_id?: StringWithAggregatesFilter<"Aprovacao"> | string
    aprovador_id?: StringWithAggregatesFilter<"Aprovacao"> | string
    status?: StringWithAggregatesFilter<"Aprovacao"> | string
    comentarios?: StringNullableWithAggregatesFilter<"Aprovacao"> | string | null
    data_aprovacao?: DateTimeNullableWithAggregatesFilter<"Aprovacao"> | Date | string | null
    data_criacao?: DateTimeWithAggregatesFilter<"Aprovacao"> | Date | string
  }

  export type CotacaoWhereInput = {
    AND?: CotacaoWhereInput | CotacaoWhereInput[]
    OR?: CotacaoWhereInput[]
    NOT?: CotacaoWhereInput | CotacaoWhereInput[]
    id?: StringFilter<"Cotacao"> | string
    solicitacao_id?: StringFilter<"Cotacao"> | string
    fornecedor_id?: StringFilter<"Cotacao"> | string
    valor_total?: DecimalFilter<"Cotacao"> | Decimal | DecimalJsLike | number | string
    prazo_entrega?: IntFilter<"Cotacao"> | number
    condicoes_pagamento?: StringNullableFilter<"Cotacao"> | string | null
    validade_proposta?: DateTimeNullableFilter<"Cotacao"> | Date | string | null
    observacoes?: StringNullableFilter<"Cotacao"> | string | null
    is_vencedora?: BoolFilter<"Cotacao"> | boolean
    data_criacao?: DateTimeFilter<"Cotacao"> | Date | string
    solicitacao?: XOR<SolicitacaoScalarRelationFilter, SolicitacaoWhereInput>
    fornecedor?: XOR<FornecedorScalarRelationFilter, FornecedorWhereInput>
  }

  export type CotacaoOrderByWithRelationInput = {
    id?: SortOrder
    solicitacao_id?: SortOrder
    fornecedor_id?: SortOrder
    valor_total?: SortOrder
    prazo_entrega?: SortOrder
    condicoes_pagamento?: SortOrderInput | SortOrder
    validade_proposta?: SortOrderInput | SortOrder
    observacoes?: SortOrderInput | SortOrder
    is_vencedora?: SortOrder
    data_criacao?: SortOrder
    solicitacao?: SolicitacaoOrderByWithRelationInput
    fornecedor?: FornecedorOrderByWithRelationInput
    _relevance?: CotacaoOrderByRelevanceInput
  }

  export type CotacaoWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CotacaoWhereInput | CotacaoWhereInput[]
    OR?: CotacaoWhereInput[]
    NOT?: CotacaoWhereInput | CotacaoWhereInput[]
    solicitacao_id?: StringFilter<"Cotacao"> | string
    fornecedor_id?: StringFilter<"Cotacao"> | string
    valor_total?: DecimalFilter<"Cotacao"> | Decimal | DecimalJsLike | number | string
    prazo_entrega?: IntFilter<"Cotacao"> | number
    condicoes_pagamento?: StringNullableFilter<"Cotacao"> | string | null
    validade_proposta?: DateTimeNullableFilter<"Cotacao"> | Date | string | null
    observacoes?: StringNullableFilter<"Cotacao"> | string | null
    is_vencedora?: BoolFilter<"Cotacao"> | boolean
    data_criacao?: DateTimeFilter<"Cotacao"> | Date | string
    solicitacao?: XOR<SolicitacaoScalarRelationFilter, SolicitacaoWhereInput>
    fornecedor?: XOR<FornecedorScalarRelationFilter, FornecedorWhereInput>
  }, "id">

  export type CotacaoOrderByWithAggregationInput = {
    id?: SortOrder
    solicitacao_id?: SortOrder
    fornecedor_id?: SortOrder
    valor_total?: SortOrder
    prazo_entrega?: SortOrder
    condicoes_pagamento?: SortOrderInput | SortOrder
    validade_proposta?: SortOrderInput | SortOrder
    observacoes?: SortOrderInput | SortOrder
    is_vencedora?: SortOrder
    data_criacao?: SortOrder
    _count?: CotacaoCountOrderByAggregateInput
    _avg?: CotacaoAvgOrderByAggregateInput
    _max?: CotacaoMaxOrderByAggregateInput
    _min?: CotacaoMinOrderByAggregateInput
    _sum?: CotacaoSumOrderByAggregateInput
  }

  export type CotacaoScalarWhereWithAggregatesInput = {
    AND?: CotacaoScalarWhereWithAggregatesInput | CotacaoScalarWhereWithAggregatesInput[]
    OR?: CotacaoScalarWhereWithAggregatesInput[]
    NOT?: CotacaoScalarWhereWithAggregatesInput | CotacaoScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Cotacao"> | string
    solicitacao_id?: StringWithAggregatesFilter<"Cotacao"> | string
    fornecedor_id?: StringWithAggregatesFilter<"Cotacao"> | string
    valor_total?: DecimalWithAggregatesFilter<"Cotacao"> | Decimal | DecimalJsLike | number | string
    prazo_entrega?: IntWithAggregatesFilter<"Cotacao"> | number
    condicoes_pagamento?: StringNullableWithAggregatesFilter<"Cotacao"> | string | null
    validade_proposta?: DateTimeNullableWithAggregatesFilter<"Cotacao"> | Date | string | null
    observacoes?: StringNullableWithAggregatesFilter<"Cotacao"> | string | null
    is_vencedora?: BoolWithAggregatesFilter<"Cotacao"> | boolean
    data_criacao?: DateTimeWithAggregatesFilter<"Cotacao"> | Date | string
  }

  export type PedidoCompraWhereInput = {
    AND?: PedidoCompraWhereInput | PedidoCompraWhereInput[]
    OR?: PedidoCompraWhereInput[]
    NOT?: PedidoCompraWhereInput | PedidoCompraWhereInput[]
    id?: StringFilter<"PedidoCompra"> | string
    numero_pedido?: StringFilter<"PedidoCompra"> | string
    solicitacao_id?: StringFilter<"PedidoCompra"> | string
    fornecedor_id?: StringFilter<"PedidoCompra"> | string
    comprador_id?: StringFilter<"PedidoCompra"> | string
    valor_total?: DecimalFilter<"PedidoCompra"> | Decimal | DecimalJsLike | number | string
    status?: StringFilter<"PedidoCompra"> | string
    data_emissao?: DateTimeFilter<"PedidoCompra"> | Date | string
    data_entrega_prevista?: DateTimeNullableFilter<"PedidoCompra"> | Date | string | null
    observacoes?: StringNullableFilter<"PedidoCompra"> | string | null
    data_criacao?: DateTimeFilter<"PedidoCompra"> | Date | string
    data_atualizacao?: DateTimeFilter<"PedidoCompra"> | Date | string
    solicitacao?: XOR<SolicitacaoScalarRelationFilter, SolicitacaoWhereInput>
    fornecedor?: XOR<FornecedorScalarRelationFilter, FornecedorWhereInput>
    comprador?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
  }

  export type PedidoCompraOrderByWithRelationInput = {
    id?: SortOrder
    numero_pedido?: SortOrder
    solicitacao_id?: SortOrder
    fornecedor_id?: SortOrder
    comprador_id?: SortOrder
    valor_total?: SortOrder
    status?: SortOrder
    data_emissao?: SortOrder
    data_entrega_prevista?: SortOrderInput | SortOrder
    observacoes?: SortOrderInput | SortOrder
    data_criacao?: SortOrder
    data_atualizacao?: SortOrder
    solicitacao?: SolicitacaoOrderByWithRelationInput
    fornecedor?: FornecedorOrderByWithRelationInput
    comprador?: UsuarioOrderByWithRelationInput
    _relevance?: PedidoCompraOrderByRelevanceInput
  }

  export type PedidoCompraWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    numero_pedido?: string
    AND?: PedidoCompraWhereInput | PedidoCompraWhereInput[]
    OR?: PedidoCompraWhereInput[]
    NOT?: PedidoCompraWhereInput | PedidoCompraWhereInput[]
    solicitacao_id?: StringFilter<"PedidoCompra"> | string
    fornecedor_id?: StringFilter<"PedidoCompra"> | string
    comprador_id?: StringFilter<"PedidoCompra"> | string
    valor_total?: DecimalFilter<"PedidoCompra"> | Decimal | DecimalJsLike | number | string
    status?: StringFilter<"PedidoCompra"> | string
    data_emissao?: DateTimeFilter<"PedidoCompra"> | Date | string
    data_entrega_prevista?: DateTimeNullableFilter<"PedidoCompra"> | Date | string | null
    observacoes?: StringNullableFilter<"PedidoCompra"> | string | null
    data_criacao?: DateTimeFilter<"PedidoCompra"> | Date | string
    data_atualizacao?: DateTimeFilter<"PedidoCompra"> | Date | string
    solicitacao?: XOR<SolicitacaoScalarRelationFilter, SolicitacaoWhereInput>
    fornecedor?: XOR<FornecedorScalarRelationFilter, FornecedorWhereInput>
    comprador?: XOR<UsuarioScalarRelationFilter, UsuarioWhereInput>
  }, "id" | "numero_pedido">

  export type PedidoCompraOrderByWithAggregationInput = {
    id?: SortOrder
    numero_pedido?: SortOrder
    solicitacao_id?: SortOrder
    fornecedor_id?: SortOrder
    comprador_id?: SortOrder
    valor_total?: SortOrder
    status?: SortOrder
    data_emissao?: SortOrder
    data_entrega_prevista?: SortOrderInput | SortOrder
    observacoes?: SortOrderInput | SortOrder
    data_criacao?: SortOrder
    data_atualizacao?: SortOrder
    _count?: PedidoCompraCountOrderByAggregateInput
    _avg?: PedidoCompraAvgOrderByAggregateInput
    _max?: PedidoCompraMaxOrderByAggregateInput
    _min?: PedidoCompraMinOrderByAggregateInput
    _sum?: PedidoCompraSumOrderByAggregateInput
  }

  export type PedidoCompraScalarWhereWithAggregatesInput = {
    AND?: PedidoCompraScalarWhereWithAggregatesInput | PedidoCompraScalarWhereWithAggregatesInput[]
    OR?: PedidoCompraScalarWhereWithAggregatesInput[]
    NOT?: PedidoCompraScalarWhereWithAggregatesInput | PedidoCompraScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PedidoCompra"> | string
    numero_pedido?: StringWithAggregatesFilter<"PedidoCompra"> | string
    solicitacao_id?: StringWithAggregatesFilter<"PedidoCompra"> | string
    fornecedor_id?: StringWithAggregatesFilter<"PedidoCompra"> | string
    comprador_id?: StringWithAggregatesFilter<"PedidoCompra"> | string
    valor_total?: DecimalWithAggregatesFilter<"PedidoCompra"> | Decimal | DecimalJsLike | number | string
    status?: StringWithAggregatesFilter<"PedidoCompra"> | string
    data_emissao?: DateTimeWithAggregatesFilter<"PedidoCompra"> | Date | string
    data_entrega_prevista?: DateTimeNullableWithAggregatesFilter<"PedidoCompra"> | Date | string | null
    observacoes?: StringNullableWithAggregatesFilter<"PedidoCompra"> | string | null
    data_criacao?: DateTimeWithAggregatesFilter<"PedidoCompra"> | Date | string
    data_atualizacao?: DateTimeWithAggregatesFilter<"PedidoCompra"> | Date | string
  }

  export type AuthLogWhereInput = {
    AND?: AuthLogWhereInput | AuthLogWhereInput[]
    OR?: AuthLogWhereInput[]
    NOT?: AuthLogWhereInput | AuthLogWhereInput[]
    id?: StringFilter<"AuthLog"> | string
    usuario_id?: StringNullableFilter<"AuthLog"> | string | null
    evento?: StringFilter<"AuthLog"> | string
    ip_address?: StringNullableFilter<"AuthLog"> | string | null
    user_agent?: StringNullableFilter<"AuthLog"> | string | null
    detalhes?: StringNullableFilter<"AuthLog"> | string | null
    data_evento?: DateTimeFilter<"AuthLog"> | Date | string
    usuario?: XOR<UsuarioNullableScalarRelationFilter, UsuarioWhereInput> | null
  }

  export type AuthLogOrderByWithRelationInput = {
    id?: SortOrder
    usuario_id?: SortOrderInput | SortOrder
    evento?: SortOrder
    ip_address?: SortOrderInput | SortOrder
    user_agent?: SortOrderInput | SortOrder
    detalhes?: SortOrderInput | SortOrder
    data_evento?: SortOrder
    usuario?: UsuarioOrderByWithRelationInput
    _relevance?: AuthLogOrderByRelevanceInput
  }

  export type AuthLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AuthLogWhereInput | AuthLogWhereInput[]
    OR?: AuthLogWhereInput[]
    NOT?: AuthLogWhereInput | AuthLogWhereInput[]
    usuario_id?: StringNullableFilter<"AuthLog"> | string | null
    evento?: StringFilter<"AuthLog"> | string
    ip_address?: StringNullableFilter<"AuthLog"> | string | null
    user_agent?: StringNullableFilter<"AuthLog"> | string | null
    detalhes?: StringNullableFilter<"AuthLog"> | string | null
    data_evento?: DateTimeFilter<"AuthLog"> | Date | string
    usuario?: XOR<UsuarioNullableScalarRelationFilter, UsuarioWhereInput> | null
  }, "id">

  export type AuthLogOrderByWithAggregationInput = {
    id?: SortOrder
    usuario_id?: SortOrderInput | SortOrder
    evento?: SortOrder
    ip_address?: SortOrderInput | SortOrder
    user_agent?: SortOrderInput | SortOrder
    detalhes?: SortOrderInput | SortOrder
    data_evento?: SortOrder
    _count?: AuthLogCountOrderByAggregateInput
    _max?: AuthLogMaxOrderByAggregateInput
    _min?: AuthLogMinOrderByAggregateInput
  }

  export type AuthLogScalarWhereWithAggregatesInput = {
    AND?: AuthLogScalarWhereWithAggregatesInput | AuthLogScalarWhereWithAggregatesInput[]
    OR?: AuthLogScalarWhereWithAggregatesInput[]
    NOT?: AuthLogScalarWhereWithAggregatesInput | AuthLogScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AuthLog"> | string
    usuario_id?: StringNullableWithAggregatesFilter<"AuthLog"> | string | null
    evento?: StringWithAggregatesFilter<"AuthLog"> | string
    ip_address?: StringNullableWithAggregatesFilter<"AuthLog"> | string | null
    user_agent?: StringNullableWithAggregatesFilter<"AuthLog"> | string | null
    detalhes?: StringNullableWithAggregatesFilter<"AuthLog"> | string | null
    data_evento?: DateTimeWithAggregatesFilter<"AuthLog"> | Date | string
  }

  export type ArquivoWhereInput = {
    AND?: ArquivoWhereInput | ArquivoWhereInput[]
    OR?: ArquivoWhereInput[]
    NOT?: ArquivoWhereInput | ArquivoWhereInput[]
    id?: StringFilter<"Arquivo"> | string
    nome_original?: StringFilter<"Arquivo"> | string
    nome_arquivo?: StringFilter<"Arquivo"> | string
    tipo_mime?: StringFilter<"Arquivo"> | string
    tamanho?: IntFilter<"Arquivo"> | number
    caminho_arquivo?: StringFilter<"Arquivo"> | string
    url_acesso?: StringFilter<"Arquivo"> | string
    data_upload?: DateTimeFilter<"Arquivo"> | Date | string
    metadata?: JsonNullableFilter<"Arquivo">
    publico?: BoolFilter<"Arquivo"> | boolean
    usuario_upload?: StringNullableFilter<"Arquivo"> | string | null
    usuario?: XOR<UsuarioNullableScalarRelationFilter, UsuarioWhereInput> | null
  }

  export type ArquivoOrderByWithRelationInput = {
    id?: SortOrder
    nome_original?: SortOrder
    nome_arquivo?: SortOrder
    tipo_mime?: SortOrder
    tamanho?: SortOrder
    caminho_arquivo?: SortOrder
    url_acesso?: SortOrder
    data_upload?: SortOrder
    metadata?: SortOrderInput | SortOrder
    publico?: SortOrder
    usuario_upload?: SortOrderInput | SortOrder
    usuario?: UsuarioOrderByWithRelationInput
    _relevance?: ArquivoOrderByRelevanceInput
  }

  export type ArquivoWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ArquivoWhereInput | ArquivoWhereInput[]
    OR?: ArquivoWhereInput[]
    NOT?: ArquivoWhereInput | ArquivoWhereInput[]
    nome_original?: StringFilter<"Arquivo"> | string
    nome_arquivo?: StringFilter<"Arquivo"> | string
    tipo_mime?: StringFilter<"Arquivo"> | string
    tamanho?: IntFilter<"Arquivo"> | number
    caminho_arquivo?: StringFilter<"Arquivo"> | string
    url_acesso?: StringFilter<"Arquivo"> | string
    data_upload?: DateTimeFilter<"Arquivo"> | Date | string
    metadata?: JsonNullableFilter<"Arquivo">
    publico?: BoolFilter<"Arquivo"> | boolean
    usuario_upload?: StringNullableFilter<"Arquivo"> | string | null
    usuario?: XOR<UsuarioNullableScalarRelationFilter, UsuarioWhereInput> | null
  }, "id">

  export type ArquivoOrderByWithAggregationInput = {
    id?: SortOrder
    nome_original?: SortOrder
    nome_arquivo?: SortOrder
    tipo_mime?: SortOrder
    tamanho?: SortOrder
    caminho_arquivo?: SortOrder
    url_acesso?: SortOrder
    data_upload?: SortOrder
    metadata?: SortOrderInput | SortOrder
    publico?: SortOrder
    usuario_upload?: SortOrderInput | SortOrder
    _count?: ArquivoCountOrderByAggregateInput
    _avg?: ArquivoAvgOrderByAggregateInput
    _max?: ArquivoMaxOrderByAggregateInput
    _min?: ArquivoMinOrderByAggregateInput
    _sum?: ArquivoSumOrderByAggregateInput
  }

  export type ArquivoScalarWhereWithAggregatesInput = {
    AND?: ArquivoScalarWhereWithAggregatesInput | ArquivoScalarWhereWithAggregatesInput[]
    OR?: ArquivoScalarWhereWithAggregatesInput[]
    NOT?: ArquivoScalarWhereWithAggregatesInput | ArquivoScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Arquivo"> | string
    nome_original?: StringWithAggregatesFilter<"Arquivo"> | string
    nome_arquivo?: StringWithAggregatesFilter<"Arquivo"> | string
    tipo_mime?: StringWithAggregatesFilter<"Arquivo"> | string
    tamanho?: IntWithAggregatesFilter<"Arquivo"> | number
    caminho_arquivo?: StringWithAggregatesFilter<"Arquivo"> | string
    url_acesso?: StringWithAggregatesFilter<"Arquivo"> | string
    data_upload?: DateTimeWithAggregatesFilter<"Arquivo"> | Date | string
    metadata?: JsonNullableWithAggregatesFilter<"Arquivo">
    publico?: BoolWithAggregatesFilter<"Arquivo"> | boolean
    usuario_upload?: StringNullableWithAggregatesFilter<"Arquivo"> | string | null
  }

  export type CentrosCustoCreateInput = {
    id?: string
    codigo: string
    nome: string
    descricao?: string | null
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    usuarios?: UsuarioCreateNestedManyWithoutCentro_custoInput
    solicitacoes?: SolicitacaoCreateNestedManyWithoutCentro_custoInput
  }

  export type CentrosCustoUncheckedCreateInput = {
    id?: string
    codigo: string
    nome: string
    descricao?: string | null
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    usuarios?: UsuarioUncheckedCreateNestedManyWithoutCentro_custoInput
    solicitacoes?: SolicitacaoUncheckedCreateNestedManyWithoutCentro_custoInput
  }

  export type CentrosCustoUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    descricao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    usuarios?: UsuarioUpdateManyWithoutCentro_custoNestedInput
    solicitacoes?: SolicitacaoUpdateManyWithoutCentro_custoNestedInput
  }

  export type CentrosCustoUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    descricao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    usuarios?: UsuarioUncheckedUpdateManyWithoutCentro_custoNestedInput
    solicitacoes?: SolicitacaoUncheckedUpdateManyWithoutCentro_custoNestedInput
  }

  export type CentrosCustoCreateManyInput = {
    id?: string
    codigo: string
    nome: string
    descricao?: string | null
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
  }

  export type CentrosCustoUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    descricao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CentrosCustoUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    descricao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UsuarioCreateInput = {
    id?: string
    email: string
    nome_completo: string
    password_hash?: string | null
    telefone?: string | null
    departamento?: string | null
    papel?: $Enums.Role
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    centro_custo: CentrosCustoCreateNestedOneWithoutUsuariosInput
    solicitacoes_criadas?: SolicitacaoCreateNestedManyWithoutSolicitanteInput
    aprovacoes?: AprovacaoCreateNestedManyWithoutAprovadorInput
    pedidos_criados?: PedidoCompraCreateNestedManyWithoutCompradorInput
    auth_logs?: AuthLogCreateNestedManyWithoutUsuarioInput
    arquivos?: ArquivoCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioUncheckedCreateInput = {
    id?: string
    email: string
    nome_completo: string
    password_hash?: string | null
    telefone?: string | null
    departamento?: string | null
    papel?: $Enums.Role
    centro_custo_id: string
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    solicitacoes_criadas?: SolicitacaoUncheckedCreateNestedManyWithoutSolicitanteInput
    aprovacoes?: AprovacaoUncheckedCreateNestedManyWithoutAprovadorInput
    pedidos_criados?: PedidoCompraUncheckedCreateNestedManyWithoutCompradorInput
    auth_logs?: AuthLogUncheckedCreateNestedManyWithoutUsuarioInput
    arquivos?: ArquivoUncheckedCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nome_completo?: StringFieldUpdateOperationsInput | string
    password_hash?: NullableStringFieldUpdateOperationsInput | string | null
    telefone?: NullableStringFieldUpdateOperationsInput | string | null
    departamento?: NullableStringFieldUpdateOperationsInput | string | null
    papel?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    centro_custo?: CentrosCustoUpdateOneRequiredWithoutUsuariosNestedInput
    solicitacoes_criadas?: SolicitacaoUpdateManyWithoutSolicitanteNestedInput
    aprovacoes?: AprovacaoUpdateManyWithoutAprovadorNestedInput
    pedidos_criados?: PedidoCompraUpdateManyWithoutCompradorNestedInput
    auth_logs?: AuthLogUpdateManyWithoutUsuarioNestedInput
    arquivos?: ArquivoUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nome_completo?: StringFieldUpdateOperationsInput | string
    password_hash?: NullableStringFieldUpdateOperationsInput | string | null
    telefone?: NullableStringFieldUpdateOperationsInput | string | null
    departamento?: NullableStringFieldUpdateOperationsInput | string | null
    papel?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    centro_custo_id?: StringFieldUpdateOperationsInput | string
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    solicitacoes_criadas?: SolicitacaoUncheckedUpdateManyWithoutSolicitanteNestedInput
    aprovacoes?: AprovacaoUncheckedUpdateManyWithoutAprovadorNestedInput
    pedidos_criados?: PedidoCompraUncheckedUpdateManyWithoutCompradorNestedInput
    auth_logs?: AuthLogUncheckedUpdateManyWithoutUsuarioNestedInput
    arquivos?: ArquivoUncheckedUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioCreateManyInput = {
    id?: string
    email: string
    nome_completo: string
    password_hash?: string | null
    telefone?: string | null
    departamento?: string | null
    papel?: $Enums.Role
    centro_custo_id: string
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
  }

  export type UsuarioUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nome_completo?: StringFieldUpdateOperationsInput | string
    password_hash?: NullableStringFieldUpdateOperationsInput | string | null
    telefone?: NullableStringFieldUpdateOperationsInput | string | null
    departamento?: NullableStringFieldUpdateOperationsInput | string | null
    papel?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UsuarioUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nome_completo?: StringFieldUpdateOperationsInput | string
    password_hash?: NullableStringFieldUpdateOperationsInput | string | null
    telefone?: NullableStringFieldUpdateOperationsInput | string | null
    departamento?: NullableStringFieldUpdateOperationsInput | string | null
    papel?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    centro_custo_id?: StringFieldUpdateOperationsInput | string
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FornecedorCreateInput = {
    id?: string
    nome_empresa: string
    cnpj: string
    email?: string | null
    telefone?: string | null
    endereco?: string | null
    cidade?: string | null
    estado?: string | null
    cep?: string | null
    contato_nome?: string | null
    contato_cargo?: string | null
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    cotacoes?: CotacaoCreateNestedManyWithoutFornecedorInput
    pedidos?: PedidoCompraCreateNestedManyWithoutFornecedorInput
  }

  export type FornecedorUncheckedCreateInput = {
    id?: string
    nome_empresa: string
    cnpj: string
    email?: string | null
    telefone?: string | null
    endereco?: string | null
    cidade?: string | null
    estado?: string | null
    cep?: string | null
    contato_nome?: string | null
    contato_cargo?: string | null
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    cotacoes?: CotacaoUncheckedCreateNestedManyWithoutFornecedorInput
    pedidos?: PedidoCompraUncheckedCreateNestedManyWithoutFornecedorInput
  }

  export type FornecedorUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome_empresa?: StringFieldUpdateOperationsInput | string
    cnpj?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    telefone?: NullableStringFieldUpdateOperationsInput | string | null
    endereco?: NullableStringFieldUpdateOperationsInput | string | null
    cidade?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: NullableStringFieldUpdateOperationsInput | string | null
    cep?: NullableStringFieldUpdateOperationsInput | string | null
    contato_nome?: NullableStringFieldUpdateOperationsInput | string | null
    contato_cargo?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    cotacoes?: CotacaoUpdateManyWithoutFornecedorNestedInput
    pedidos?: PedidoCompraUpdateManyWithoutFornecedorNestedInput
  }

  export type FornecedorUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome_empresa?: StringFieldUpdateOperationsInput | string
    cnpj?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    telefone?: NullableStringFieldUpdateOperationsInput | string | null
    endereco?: NullableStringFieldUpdateOperationsInput | string | null
    cidade?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: NullableStringFieldUpdateOperationsInput | string | null
    cep?: NullableStringFieldUpdateOperationsInput | string | null
    contato_nome?: NullableStringFieldUpdateOperationsInput | string | null
    contato_cargo?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    cotacoes?: CotacaoUncheckedUpdateManyWithoutFornecedorNestedInput
    pedidos?: PedidoCompraUncheckedUpdateManyWithoutFornecedorNestedInput
  }

  export type FornecedorCreateManyInput = {
    id?: string
    nome_empresa: string
    cnpj: string
    email?: string | null
    telefone?: string | null
    endereco?: string | null
    cidade?: string | null
    estado?: string | null
    cep?: string | null
    contato_nome?: string | null
    contato_cargo?: string | null
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
  }

  export type FornecedorUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome_empresa?: StringFieldUpdateOperationsInput | string
    cnpj?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    telefone?: NullableStringFieldUpdateOperationsInput | string | null
    endereco?: NullableStringFieldUpdateOperationsInput | string | null
    cidade?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: NullableStringFieldUpdateOperationsInput | string | null
    cep?: NullableStringFieldUpdateOperationsInput | string | null
    contato_nome?: NullableStringFieldUpdateOperationsInput | string | null
    contato_cargo?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FornecedorUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome_empresa?: StringFieldUpdateOperationsInput | string
    cnpj?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    telefone?: NullableStringFieldUpdateOperationsInput | string | null
    endereco?: NullableStringFieldUpdateOperationsInput | string | null
    cidade?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: NullableStringFieldUpdateOperationsInput | string | null
    cep?: NullableStringFieldUpdateOperationsInput | string | null
    contato_nome?: NullableStringFieldUpdateOperationsInput | string | null
    contato_cargo?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SolicitacaoCreateInput = {
    id?: string
    titulo: string
    descricao: string
    valor_estimado?: Decimal | DecimalJsLike | number | string | null
    prioridade?: string
    status?: $Enums.StatusSolicitacao
    justificativa?: string | null
    observacoes?: string | null
    data_necessidade?: Date | string | null
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    solicitante: UsuarioCreateNestedOneWithoutSolicitacoes_criadasInput
    centro_custo: CentrosCustoCreateNestedOneWithoutSolicitacoesInput
    itens?: ItemSolicitacaoCreateNestedManyWithoutSolicitacaoInput
    aprovacoes?: AprovacaoCreateNestedManyWithoutSolicitacaoInput
    cotacoes?: CotacaoCreateNestedManyWithoutSolicitacaoInput
    pedidos?: PedidoCompraCreateNestedManyWithoutSolicitacaoInput
    anexos?: AnexoSolicitacaoCreateNestedManyWithoutSolicitacaoInput
  }

  export type SolicitacaoUncheckedCreateInput = {
    id?: string
    titulo: string
    descricao: string
    valor_estimado?: Decimal | DecimalJsLike | number | string | null
    prioridade?: string
    status?: $Enums.StatusSolicitacao
    justificativa?: string | null
    observacoes?: string | null
    data_necessidade?: Date | string | null
    solicitante_id: string
    centro_custo_id: string
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    itens?: ItemSolicitacaoUncheckedCreateNestedManyWithoutSolicitacaoInput
    aprovacoes?: AprovacaoUncheckedCreateNestedManyWithoutSolicitacaoInput
    cotacoes?: CotacaoUncheckedCreateNestedManyWithoutSolicitacaoInput
    pedidos?: PedidoCompraUncheckedCreateNestedManyWithoutSolicitacaoInput
    anexos?: AnexoSolicitacaoUncheckedCreateNestedManyWithoutSolicitacaoInput
  }

  export type SolicitacaoUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    valor_estimado?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    prioridade?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusSolicitacaoFieldUpdateOperationsInput | $Enums.StatusSolicitacao
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_necessidade?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    solicitante?: UsuarioUpdateOneRequiredWithoutSolicitacoes_criadasNestedInput
    centro_custo?: CentrosCustoUpdateOneRequiredWithoutSolicitacoesNestedInput
    itens?: ItemSolicitacaoUpdateManyWithoutSolicitacaoNestedInput
    aprovacoes?: AprovacaoUpdateManyWithoutSolicitacaoNestedInput
    cotacoes?: CotacaoUpdateManyWithoutSolicitacaoNestedInput
    pedidos?: PedidoCompraUpdateManyWithoutSolicitacaoNestedInput
    anexos?: AnexoSolicitacaoUpdateManyWithoutSolicitacaoNestedInput
  }

  export type SolicitacaoUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    valor_estimado?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    prioridade?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusSolicitacaoFieldUpdateOperationsInput | $Enums.StatusSolicitacao
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_necessidade?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    solicitante_id?: StringFieldUpdateOperationsInput | string
    centro_custo_id?: StringFieldUpdateOperationsInput | string
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    itens?: ItemSolicitacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput
    aprovacoes?: AprovacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput
    cotacoes?: CotacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput
    pedidos?: PedidoCompraUncheckedUpdateManyWithoutSolicitacaoNestedInput
    anexos?: AnexoSolicitacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput
  }

  export type SolicitacaoCreateManyInput = {
    id?: string
    titulo: string
    descricao: string
    valor_estimado?: Decimal | DecimalJsLike | number | string | null
    prioridade?: string
    status?: $Enums.StatusSolicitacao
    justificativa?: string | null
    observacoes?: string | null
    data_necessidade?: Date | string | null
    solicitante_id: string
    centro_custo_id: string
    data_criacao?: Date | string
    data_atualizacao?: Date | string
  }

  export type SolicitacaoUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    valor_estimado?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    prioridade?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusSolicitacaoFieldUpdateOperationsInput | $Enums.StatusSolicitacao
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_necessidade?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SolicitacaoUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    valor_estimado?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    prioridade?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusSolicitacaoFieldUpdateOperationsInput | $Enums.StatusSolicitacao
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_necessidade?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    solicitante_id?: StringFieldUpdateOperationsInput | string
    centro_custo_id?: StringFieldUpdateOperationsInput | string
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ItemSolicitacaoCreateInput = {
    id?: string
    descricao_item: string
    quantidade: number
    unidade_medida: string
    valor_unitario?: Decimal | DecimalJsLike | number | string | null
    especificacoes?: string | null
    marca_preferencial?: string | null
    data_criacao?: Date | string
    solicitacao: SolicitacaoCreateNestedOneWithoutItensInput
  }

  export type ItemSolicitacaoUncheckedCreateInput = {
    id?: string
    solicitacao_id: string
    descricao_item: string
    quantidade: number
    unidade_medida: string
    valor_unitario?: Decimal | DecimalJsLike | number | string | null
    especificacoes?: string | null
    marca_preferencial?: string | null
    data_criacao?: Date | string
  }

  export type ItemSolicitacaoUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    descricao_item?: StringFieldUpdateOperationsInput | string
    quantidade?: IntFieldUpdateOperationsInput | number
    unidade_medida?: StringFieldUpdateOperationsInput | string
    valor_unitario?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    especificacoes?: NullableStringFieldUpdateOperationsInput | string | null
    marca_preferencial?: NullableStringFieldUpdateOperationsInput | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    solicitacao?: SolicitacaoUpdateOneRequiredWithoutItensNestedInput
  }

  export type ItemSolicitacaoUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    solicitacao_id?: StringFieldUpdateOperationsInput | string
    descricao_item?: StringFieldUpdateOperationsInput | string
    quantidade?: IntFieldUpdateOperationsInput | number
    unidade_medida?: StringFieldUpdateOperationsInput | string
    valor_unitario?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    especificacoes?: NullableStringFieldUpdateOperationsInput | string | null
    marca_preferencial?: NullableStringFieldUpdateOperationsInput | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ItemSolicitacaoCreateManyInput = {
    id?: string
    solicitacao_id: string
    descricao_item: string
    quantidade: number
    unidade_medida: string
    valor_unitario?: Decimal | DecimalJsLike | number | string | null
    especificacoes?: string | null
    marca_preferencial?: string | null
    data_criacao?: Date | string
  }

  export type ItemSolicitacaoUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    descricao_item?: StringFieldUpdateOperationsInput | string
    quantidade?: IntFieldUpdateOperationsInput | number
    unidade_medida?: StringFieldUpdateOperationsInput | string
    valor_unitario?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    especificacoes?: NullableStringFieldUpdateOperationsInput | string | null
    marca_preferencial?: NullableStringFieldUpdateOperationsInput | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ItemSolicitacaoUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    solicitacao_id?: StringFieldUpdateOperationsInput | string
    descricao_item?: StringFieldUpdateOperationsInput | string
    quantidade?: IntFieldUpdateOperationsInput | number
    unidade_medida?: StringFieldUpdateOperationsInput | string
    valor_unitario?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    especificacoes?: NullableStringFieldUpdateOperationsInput | string | null
    marca_preferencial?: NullableStringFieldUpdateOperationsInput | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnexoSolicitacaoCreateInput = {
    id?: string
    nome_arquivo: string
    nome_original: string
    tipo_arquivo: string
    tamanho_arquivo: number
    caminho_arquivo: string
    data_upload?: Date | string
    solicitacao: SolicitacaoCreateNestedOneWithoutAnexosInput
  }

  export type AnexoSolicitacaoUncheckedCreateInput = {
    id?: string
    solicitacao_id: string
    nome_arquivo: string
    nome_original: string
    tipo_arquivo: string
    tamanho_arquivo: number
    caminho_arquivo: string
    data_upload?: Date | string
  }

  export type AnexoSolicitacaoUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome_arquivo?: StringFieldUpdateOperationsInput | string
    nome_original?: StringFieldUpdateOperationsInput | string
    tipo_arquivo?: StringFieldUpdateOperationsInput | string
    tamanho_arquivo?: IntFieldUpdateOperationsInput | number
    caminho_arquivo?: StringFieldUpdateOperationsInput | string
    data_upload?: DateTimeFieldUpdateOperationsInput | Date | string
    solicitacao?: SolicitacaoUpdateOneRequiredWithoutAnexosNestedInput
  }

  export type AnexoSolicitacaoUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    solicitacao_id?: StringFieldUpdateOperationsInput | string
    nome_arquivo?: StringFieldUpdateOperationsInput | string
    nome_original?: StringFieldUpdateOperationsInput | string
    tipo_arquivo?: StringFieldUpdateOperationsInput | string
    tamanho_arquivo?: IntFieldUpdateOperationsInput | number
    caminho_arquivo?: StringFieldUpdateOperationsInput | string
    data_upload?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnexoSolicitacaoCreateManyInput = {
    id?: string
    solicitacao_id: string
    nome_arquivo: string
    nome_original: string
    tipo_arquivo: string
    tamanho_arquivo: number
    caminho_arquivo: string
    data_upload?: Date | string
  }

  export type AnexoSolicitacaoUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome_arquivo?: StringFieldUpdateOperationsInput | string
    nome_original?: StringFieldUpdateOperationsInput | string
    tipo_arquivo?: StringFieldUpdateOperationsInput | string
    tamanho_arquivo?: IntFieldUpdateOperationsInput | number
    caminho_arquivo?: StringFieldUpdateOperationsInput | string
    data_upload?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnexoSolicitacaoUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    solicitacao_id?: StringFieldUpdateOperationsInput | string
    nome_arquivo?: StringFieldUpdateOperationsInput | string
    nome_original?: StringFieldUpdateOperationsInput | string
    tipo_arquivo?: StringFieldUpdateOperationsInput | string
    tamanho_arquivo?: IntFieldUpdateOperationsInput | number
    caminho_arquivo?: StringFieldUpdateOperationsInput | string
    data_upload?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AprovacaoCreateInput = {
    id?: string
    status: string
    comentarios?: string | null
    data_aprovacao?: Date | string | null
    data_criacao?: Date | string
    solicitacao: SolicitacaoCreateNestedOneWithoutAprovacoesInput
    aprovador: UsuarioCreateNestedOneWithoutAprovacoesInput
  }

  export type AprovacaoUncheckedCreateInput = {
    id?: string
    solicitacao_id: string
    aprovador_id: string
    status: string
    comentarios?: string | null
    data_aprovacao?: Date | string | null
    data_criacao?: Date | string
  }

  export type AprovacaoUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    comentarios?: NullableStringFieldUpdateOperationsInput | string | null
    data_aprovacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    solicitacao?: SolicitacaoUpdateOneRequiredWithoutAprovacoesNestedInput
    aprovador?: UsuarioUpdateOneRequiredWithoutAprovacoesNestedInput
  }

  export type AprovacaoUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    solicitacao_id?: StringFieldUpdateOperationsInput | string
    aprovador_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    comentarios?: NullableStringFieldUpdateOperationsInput | string | null
    data_aprovacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AprovacaoCreateManyInput = {
    id?: string
    solicitacao_id: string
    aprovador_id: string
    status: string
    comentarios?: string | null
    data_aprovacao?: Date | string | null
    data_criacao?: Date | string
  }

  export type AprovacaoUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    comentarios?: NullableStringFieldUpdateOperationsInput | string | null
    data_aprovacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AprovacaoUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    solicitacao_id?: StringFieldUpdateOperationsInput | string
    aprovador_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    comentarios?: NullableStringFieldUpdateOperationsInput | string | null
    data_aprovacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CotacaoCreateInput = {
    id?: string
    valor_total: Decimal | DecimalJsLike | number | string
    prazo_entrega: number
    condicoes_pagamento?: string | null
    validade_proposta?: Date | string | null
    observacoes?: string | null
    is_vencedora?: boolean
    data_criacao?: Date | string
    solicitacao: SolicitacaoCreateNestedOneWithoutCotacoesInput
    fornecedor: FornecedorCreateNestedOneWithoutCotacoesInput
  }

  export type CotacaoUncheckedCreateInput = {
    id?: string
    solicitacao_id: string
    fornecedor_id: string
    valor_total: Decimal | DecimalJsLike | number | string
    prazo_entrega: number
    condicoes_pagamento?: string | null
    validade_proposta?: Date | string | null
    observacoes?: string | null
    is_vencedora?: boolean
    data_criacao?: Date | string
  }

  export type CotacaoUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    valor_total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    prazo_entrega?: IntFieldUpdateOperationsInput | number
    condicoes_pagamento?: NullableStringFieldUpdateOperationsInput | string | null
    validade_proposta?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    is_vencedora?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    solicitacao?: SolicitacaoUpdateOneRequiredWithoutCotacoesNestedInput
    fornecedor?: FornecedorUpdateOneRequiredWithoutCotacoesNestedInput
  }

  export type CotacaoUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    solicitacao_id?: StringFieldUpdateOperationsInput | string
    fornecedor_id?: StringFieldUpdateOperationsInput | string
    valor_total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    prazo_entrega?: IntFieldUpdateOperationsInput | number
    condicoes_pagamento?: NullableStringFieldUpdateOperationsInput | string | null
    validade_proposta?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    is_vencedora?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CotacaoCreateManyInput = {
    id?: string
    solicitacao_id: string
    fornecedor_id: string
    valor_total: Decimal | DecimalJsLike | number | string
    prazo_entrega: number
    condicoes_pagamento?: string | null
    validade_proposta?: Date | string | null
    observacoes?: string | null
    is_vencedora?: boolean
    data_criacao?: Date | string
  }

  export type CotacaoUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    valor_total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    prazo_entrega?: IntFieldUpdateOperationsInput | number
    condicoes_pagamento?: NullableStringFieldUpdateOperationsInput | string | null
    validade_proposta?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    is_vencedora?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CotacaoUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    solicitacao_id?: StringFieldUpdateOperationsInput | string
    fornecedor_id?: StringFieldUpdateOperationsInput | string
    valor_total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    prazo_entrega?: IntFieldUpdateOperationsInput | number
    condicoes_pagamento?: NullableStringFieldUpdateOperationsInput | string | null
    validade_proposta?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    is_vencedora?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PedidoCompraCreateInput = {
    id?: string
    numero_pedido: string
    valor_total: Decimal | DecimalJsLike | number | string
    status?: string
    data_emissao?: Date | string
    data_entrega_prevista?: Date | string | null
    observacoes?: string | null
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    solicitacao: SolicitacaoCreateNestedOneWithoutPedidosInput
    fornecedor: FornecedorCreateNestedOneWithoutPedidosInput
    comprador: UsuarioCreateNestedOneWithoutPedidos_criadosInput
  }

  export type PedidoCompraUncheckedCreateInput = {
    id?: string
    numero_pedido: string
    solicitacao_id: string
    fornecedor_id: string
    comprador_id: string
    valor_total: Decimal | DecimalJsLike | number | string
    status?: string
    data_emissao?: Date | string
    data_entrega_prevista?: Date | string | null
    observacoes?: string | null
    data_criacao?: Date | string
    data_atualizacao?: Date | string
  }

  export type PedidoCompraUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    numero_pedido?: StringFieldUpdateOperationsInput | string
    valor_total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: StringFieldUpdateOperationsInput | string
    data_emissao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_entrega_prevista?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    solicitacao?: SolicitacaoUpdateOneRequiredWithoutPedidosNestedInput
    fornecedor?: FornecedorUpdateOneRequiredWithoutPedidosNestedInput
    comprador?: UsuarioUpdateOneRequiredWithoutPedidos_criadosNestedInput
  }

  export type PedidoCompraUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    numero_pedido?: StringFieldUpdateOperationsInput | string
    solicitacao_id?: StringFieldUpdateOperationsInput | string
    fornecedor_id?: StringFieldUpdateOperationsInput | string
    comprador_id?: StringFieldUpdateOperationsInput | string
    valor_total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: StringFieldUpdateOperationsInput | string
    data_emissao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_entrega_prevista?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PedidoCompraCreateManyInput = {
    id?: string
    numero_pedido: string
    solicitacao_id: string
    fornecedor_id: string
    comprador_id: string
    valor_total: Decimal | DecimalJsLike | number | string
    status?: string
    data_emissao?: Date | string
    data_entrega_prevista?: Date | string | null
    observacoes?: string | null
    data_criacao?: Date | string
    data_atualizacao?: Date | string
  }

  export type PedidoCompraUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    numero_pedido?: StringFieldUpdateOperationsInput | string
    valor_total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: StringFieldUpdateOperationsInput | string
    data_emissao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_entrega_prevista?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PedidoCompraUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    numero_pedido?: StringFieldUpdateOperationsInput | string
    solicitacao_id?: StringFieldUpdateOperationsInput | string
    fornecedor_id?: StringFieldUpdateOperationsInput | string
    comprador_id?: StringFieldUpdateOperationsInput | string
    valor_total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: StringFieldUpdateOperationsInput | string
    data_emissao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_entrega_prevista?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuthLogCreateInput = {
    id?: string
    evento: string
    ip_address?: string | null
    user_agent?: string | null
    detalhes?: string | null
    data_evento?: Date | string
    usuario?: UsuarioCreateNestedOneWithoutAuth_logsInput
  }

  export type AuthLogUncheckedCreateInput = {
    id?: string
    usuario_id?: string | null
    evento: string
    ip_address?: string | null
    user_agent?: string | null
    detalhes?: string | null
    data_evento?: Date | string
  }

  export type AuthLogUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    evento?: StringFieldUpdateOperationsInput | string
    ip_address?: NullableStringFieldUpdateOperationsInput | string | null
    user_agent?: NullableStringFieldUpdateOperationsInput | string | null
    detalhes?: NullableStringFieldUpdateOperationsInput | string | null
    data_evento?: DateTimeFieldUpdateOperationsInput | Date | string
    usuario?: UsuarioUpdateOneWithoutAuth_logsNestedInput
  }

  export type AuthLogUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    usuario_id?: NullableStringFieldUpdateOperationsInput | string | null
    evento?: StringFieldUpdateOperationsInput | string
    ip_address?: NullableStringFieldUpdateOperationsInput | string | null
    user_agent?: NullableStringFieldUpdateOperationsInput | string | null
    detalhes?: NullableStringFieldUpdateOperationsInput | string | null
    data_evento?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuthLogCreateManyInput = {
    id?: string
    usuario_id?: string | null
    evento: string
    ip_address?: string | null
    user_agent?: string | null
    detalhes?: string | null
    data_evento?: Date | string
  }

  export type AuthLogUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    evento?: StringFieldUpdateOperationsInput | string
    ip_address?: NullableStringFieldUpdateOperationsInput | string | null
    user_agent?: NullableStringFieldUpdateOperationsInput | string | null
    detalhes?: NullableStringFieldUpdateOperationsInput | string | null
    data_evento?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuthLogUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    usuario_id?: NullableStringFieldUpdateOperationsInput | string | null
    evento?: StringFieldUpdateOperationsInput | string
    ip_address?: NullableStringFieldUpdateOperationsInput | string | null
    user_agent?: NullableStringFieldUpdateOperationsInput | string | null
    detalhes?: NullableStringFieldUpdateOperationsInput | string | null
    data_evento?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArquivoCreateInput = {
    id?: string
    nome_original: string
    nome_arquivo: string
    tipo_mime: string
    tamanho: number
    caminho_arquivo: string
    url_acesso: string
    data_upload?: Date | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    publico?: boolean
    usuario?: UsuarioCreateNestedOneWithoutArquivosInput
  }

  export type ArquivoUncheckedCreateInput = {
    id?: string
    nome_original: string
    nome_arquivo: string
    tipo_mime: string
    tamanho: number
    caminho_arquivo: string
    url_acesso: string
    data_upload?: Date | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    publico?: boolean
    usuario_upload?: string | null
  }

  export type ArquivoUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome_original?: StringFieldUpdateOperationsInput | string
    nome_arquivo?: StringFieldUpdateOperationsInput | string
    tipo_mime?: StringFieldUpdateOperationsInput | string
    tamanho?: IntFieldUpdateOperationsInput | number
    caminho_arquivo?: StringFieldUpdateOperationsInput | string
    url_acesso?: StringFieldUpdateOperationsInput | string
    data_upload?: DateTimeFieldUpdateOperationsInput | Date | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    publico?: BoolFieldUpdateOperationsInput | boolean
    usuario?: UsuarioUpdateOneWithoutArquivosNestedInput
  }

  export type ArquivoUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome_original?: StringFieldUpdateOperationsInput | string
    nome_arquivo?: StringFieldUpdateOperationsInput | string
    tipo_mime?: StringFieldUpdateOperationsInput | string
    tamanho?: IntFieldUpdateOperationsInput | number
    caminho_arquivo?: StringFieldUpdateOperationsInput | string
    url_acesso?: StringFieldUpdateOperationsInput | string
    data_upload?: DateTimeFieldUpdateOperationsInput | Date | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    publico?: BoolFieldUpdateOperationsInput | boolean
    usuario_upload?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ArquivoCreateManyInput = {
    id?: string
    nome_original: string
    nome_arquivo: string
    tipo_mime: string
    tamanho: number
    caminho_arquivo: string
    url_acesso: string
    data_upload?: Date | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    publico?: boolean
    usuario_upload?: string | null
  }

  export type ArquivoUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome_original?: StringFieldUpdateOperationsInput | string
    nome_arquivo?: StringFieldUpdateOperationsInput | string
    tipo_mime?: StringFieldUpdateOperationsInput | string
    tamanho?: IntFieldUpdateOperationsInput | number
    caminho_arquivo?: StringFieldUpdateOperationsInput | string
    url_acesso?: StringFieldUpdateOperationsInput | string
    data_upload?: DateTimeFieldUpdateOperationsInput | Date | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    publico?: BoolFieldUpdateOperationsInput | boolean
  }

  export type ArquivoUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome_original?: StringFieldUpdateOperationsInput | string
    nome_arquivo?: StringFieldUpdateOperationsInput | string
    tipo_mime?: StringFieldUpdateOperationsInput | string
    tamanho?: IntFieldUpdateOperationsInput | number
    caminho_arquivo?: StringFieldUpdateOperationsInput | string
    url_acesso?: StringFieldUpdateOperationsInput | string
    data_upload?: DateTimeFieldUpdateOperationsInput | Date | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    publico?: BoolFieldUpdateOperationsInput | boolean
    usuario_upload?: NullableStringFieldUpdateOperationsInput | string | null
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

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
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

  export type UsuarioListRelationFilter = {
    every?: UsuarioWhereInput
    some?: UsuarioWhereInput
    none?: UsuarioWhereInput
  }

  export type SolicitacaoListRelationFilter = {
    every?: SolicitacaoWhereInput
    some?: SolicitacaoWhereInput
    none?: SolicitacaoWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type UsuarioOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SolicitacaoOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CentrosCustoOrderByRelevanceInput = {
    fields: CentrosCustoOrderByRelevanceFieldEnum | CentrosCustoOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type CentrosCustoCountOrderByAggregateInput = {
    id?: SortOrder
    codigo?: SortOrder
    nome?: SortOrder
    descricao?: SortOrder
    ativo?: SortOrder
    data_criacao?: SortOrder
    data_atualizacao?: SortOrder
  }

  export type CentrosCustoMaxOrderByAggregateInput = {
    id?: SortOrder
    codigo?: SortOrder
    nome?: SortOrder
    descricao?: SortOrder
    ativo?: SortOrder
    data_criacao?: SortOrder
    data_atualizacao?: SortOrder
  }

  export type CentrosCustoMinOrderByAggregateInput = {
    id?: SortOrder
    codigo?: SortOrder
    nome?: SortOrder
    descricao?: SortOrder
    ativo?: SortOrder
    data_criacao?: SortOrder
    data_atualizacao?: SortOrder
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

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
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

  export type EnumRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[]
    notIn?: $Enums.Role[]
    not?: NestedEnumRoleFilter<$PrismaModel> | $Enums.Role
  }

  export type CentrosCustoScalarRelationFilter = {
    is?: CentrosCustoWhereInput
    isNot?: CentrosCustoWhereInput
  }

  export type AprovacaoListRelationFilter = {
    every?: AprovacaoWhereInput
    some?: AprovacaoWhereInput
    none?: AprovacaoWhereInput
  }

  export type PedidoCompraListRelationFilter = {
    every?: PedidoCompraWhereInput
    some?: PedidoCompraWhereInput
    none?: PedidoCompraWhereInput
  }

  export type AuthLogListRelationFilter = {
    every?: AuthLogWhereInput
    some?: AuthLogWhereInput
    none?: AuthLogWhereInput
  }

  export type ArquivoListRelationFilter = {
    every?: ArquivoWhereInput
    some?: ArquivoWhereInput
    none?: ArquivoWhereInput
  }

  export type AprovacaoOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PedidoCompraOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AuthLogOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ArquivoOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UsuarioOrderByRelevanceInput = {
    fields: UsuarioOrderByRelevanceFieldEnum | UsuarioOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type UsuarioCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    nome_completo?: SortOrder
    password_hash?: SortOrder
    telefone?: SortOrder
    departamento?: SortOrder
    papel?: SortOrder
    centro_custo_id?: SortOrder
    ativo?: SortOrder
    data_criacao?: SortOrder
    data_atualizacao?: SortOrder
  }

  export type UsuarioMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    nome_completo?: SortOrder
    password_hash?: SortOrder
    telefone?: SortOrder
    departamento?: SortOrder
    papel?: SortOrder
    centro_custo_id?: SortOrder
    ativo?: SortOrder
    data_criacao?: SortOrder
    data_atualizacao?: SortOrder
  }

  export type UsuarioMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    nome_completo?: SortOrder
    password_hash?: SortOrder
    telefone?: SortOrder
    departamento?: SortOrder
    papel?: SortOrder
    centro_custo_id?: SortOrder
    ativo?: SortOrder
    data_criacao?: SortOrder
    data_atualizacao?: SortOrder
  }

  export type EnumRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[]
    notIn?: $Enums.Role[]
    not?: NestedEnumRoleWithAggregatesFilter<$PrismaModel> | $Enums.Role
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRoleFilter<$PrismaModel>
    _max?: NestedEnumRoleFilter<$PrismaModel>
  }

  export type CotacaoListRelationFilter = {
    every?: CotacaoWhereInput
    some?: CotacaoWhereInput
    none?: CotacaoWhereInput
  }

  export type CotacaoOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type FornecedorOrderByRelevanceInput = {
    fields: FornecedorOrderByRelevanceFieldEnum | FornecedorOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type FornecedorCountOrderByAggregateInput = {
    id?: SortOrder
    nome_empresa?: SortOrder
    cnpj?: SortOrder
    email?: SortOrder
    telefone?: SortOrder
    endereco?: SortOrder
    cidade?: SortOrder
    estado?: SortOrder
    cep?: SortOrder
    contato_nome?: SortOrder
    contato_cargo?: SortOrder
    ativo?: SortOrder
    data_criacao?: SortOrder
    data_atualizacao?: SortOrder
  }

  export type FornecedorMaxOrderByAggregateInput = {
    id?: SortOrder
    nome_empresa?: SortOrder
    cnpj?: SortOrder
    email?: SortOrder
    telefone?: SortOrder
    endereco?: SortOrder
    cidade?: SortOrder
    estado?: SortOrder
    cep?: SortOrder
    contato_nome?: SortOrder
    contato_cargo?: SortOrder
    ativo?: SortOrder
    data_criacao?: SortOrder
    data_atualizacao?: SortOrder
  }

  export type FornecedorMinOrderByAggregateInput = {
    id?: SortOrder
    nome_empresa?: SortOrder
    cnpj?: SortOrder
    email?: SortOrder
    telefone?: SortOrder
    endereco?: SortOrder
    cidade?: SortOrder
    estado?: SortOrder
    cep?: SortOrder
    contato_nome?: SortOrder
    contato_cargo?: SortOrder
    ativo?: SortOrder
    data_criacao?: SortOrder
    data_atualizacao?: SortOrder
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

  export type EnumStatusSolicitacaoFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusSolicitacao | EnumStatusSolicitacaoFieldRefInput<$PrismaModel>
    in?: $Enums.StatusSolicitacao[]
    notIn?: $Enums.StatusSolicitacao[]
    not?: NestedEnumStatusSolicitacaoFilter<$PrismaModel> | $Enums.StatusSolicitacao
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

  export type UsuarioScalarRelationFilter = {
    is?: UsuarioWhereInput
    isNot?: UsuarioWhereInput
  }

  export type ItemSolicitacaoListRelationFilter = {
    every?: ItemSolicitacaoWhereInput
    some?: ItemSolicitacaoWhereInput
    none?: ItemSolicitacaoWhereInput
  }

  export type AnexoSolicitacaoListRelationFilter = {
    every?: AnexoSolicitacaoWhereInput
    some?: AnexoSolicitacaoWhereInput
    none?: AnexoSolicitacaoWhereInput
  }

  export type ItemSolicitacaoOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AnexoSolicitacaoOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SolicitacaoOrderByRelevanceInput = {
    fields: SolicitacaoOrderByRelevanceFieldEnum | SolicitacaoOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type SolicitacaoCountOrderByAggregateInput = {
    id?: SortOrder
    titulo?: SortOrder
    descricao?: SortOrder
    valor_estimado?: SortOrder
    prioridade?: SortOrder
    status?: SortOrder
    justificativa?: SortOrder
    observacoes?: SortOrder
    data_necessidade?: SortOrder
    solicitante_id?: SortOrder
    centro_custo_id?: SortOrder
    data_criacao?: SortOrder
    data_atualizacao?: SortOrder
  }

  export type SolicitacaoAvgOrderByAggregateInput = {
    valor_estimado?: SortOrder
  }

  export type SolicitacaoMaxOrderByAggregateInput = {
    id?: SortOrder
    titulo?: SortOrder
    descricao?: SortOrder
    valor_estimado?: SortOrder
    prioridade?: SortOrder
    status?: SortOrder
    justificativa?: SortOrder
    observacoes?: SortOrder
    data_necessidade?: SortOrder
    solicitante_id?: SortOrder
    centro_custo_id?: SortOrder
    data_criacao?: SortOrder
    data_atualizacao?: SortOrder
  }

  export type SolicitacaoMinOrderByAggregateInput = {
    id?: SortOrder
    titulo?: SortOrder
    descricao?: SortOrder
    valor_estimado?: SortOrder
    prioridade?: SortOrder
    status?: SortOrder
    justificativa?: SortOrder
    observacoes?: SortOrder
    data_necessidade?: SortOrder
    solicitante_id?: SortOrder
    centro_custo_id?: SortOrder
    data_criacao?: SortOrder
    data_atualizacao?: SortOrder
  }

  export type SolicitacaoSumOrderByAggregateInput = {
    valor_estimado?: SortOrder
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

  export type EnumStatusSolicitacaoWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusSolicitacao | EnumStatusSolicitacaoFieldRefInput<$PrismaModel>
    in?: $Enums.StatusSolicitacao[]
    notIn?: $Enums.StatusSolicitacao[]
    not?: NestedEnumStatusSolicitacaoWithAggregatesFilter<$PrismaModel> | $Enums.StatusSolicitacao
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusSolicitacaoFilter<$PrismaModel>
    _max?: NestedEnumStatusSolicitacaoFilter<$PrismaModel>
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

  export type SolicitacaoScalarRelationFilter = {
    is?: SolicitacaoWhereInput
    isNot?: SolicitacaoWhereInput
  }

  export type ItemSolicitacaoOrderByRelevanceInput = {
    fields: ItemSolicitacaoOrderByRelevanceFieldEnum | ItemSolicitacaoOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type ItemSolicitacaoCountOrderByAggregateInput = {
    id?: SortOrder
    solicitacao_id?: SortOrder
    descricao_item?: SortOrder
    quantidade?: SortOrder
    unidade_medida?: SortOrder
    valor_unitario?: SortOrder
    especificacoes?: SortOrder
    marca_preferencial?: SortOrder
    data_criacao?: SortOrder
  }

  export type ItemSolicitacaoAvgOrderByAggregateInput = {
    quantidade?: SortOrder
    valor_unitario?: SortOrder
  }

  export type ItemSolicitacaoMaxOrderByAggregateInput = {
    id?: SortOrder
    solicitacao_id?: SortOrder
    descricao_item?: SortOrder
    quantidade?: SortOrder
    unidade_medida?: SortOrder
    valor_unitario?: SortOrder
    especificacoes?: SortOrder
    marca_preferencial?: SortOrder
    data_criacao?: SortOrder
  }

  export type ItemSolicitacaoMinOrderByAggregateInput = {
    id?: SortOrder
    solicitacao_id?: SortOrder
    descricao_item?: SortOrder
    quantidade?: SortOrder
    unidade_medida?: SortOrder
    valor_unitario?: SortOrder
    especificacoes?: SortOrder
    marca_preferencial?: SortOrder
    data_criacao?: SortOrder
  }

  export type ItemSolicitacaoSumOrderByAggregateInput = {
    quantidade?: SortOrder
    valor_unitario?: SortOrder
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

  export type AnexoSolicitacaoOrderByRelevanceInput = {
    fields: AnexoSolicitacaoOrderByRelevanceFieldEnum | AnexoSolicitacaoOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type AnexoSolicitacaoCountOrderByAggregateInput = {
    id?: SortOrder
    solicitacao_id?: SortOrder
    nome_arquivo?: SortOrder
    nome_original?: SortOrder
    tipo_arquivo?: SortOrder
    tamanho_arquivo?: SortOrder
    caminho_arquivo?: SortOrder
    data_upload?: SortOrder
  }

  export type AnexoSolicitacaoAvgOrderByAggregateInput = {
    tamanho_arquivo?: SortOrder
  }

  export type AnexoSolicitacaoMaxOrderByAggregateInput = {
    id?: SortOrder
    solicitacao_id?: SortOrder
    nome_arquivo?: SortOrder
    nome_original?: SortOrder
    tipo_arquivo?: SortOrder
    tamanho_arquivo?: SortOrder
    caminho_arquivo?: SortOrder
    data_upload?: SortOrder
  }

  export type AnexoSolicitacaoMinOrderByAggregateInput = {
    id?: SortOrder
    solicitacao_id?: SortOrder
    nome_arquivo?: SortOrder
    nome_original?: SortOrder
    tipo_arquivo?: SortOrder
    tamanho_arquivo?: SortOrder
    caminho_arquivo?: SortOrder
    data_upload?: SortOrder
  }

  export type AnexoSolicitacaoSumOrderByAggregateInput = {
    tamanho_arquivo?: SortOrder
  }

  export type AprovacaoOrderByRelevanceInput = {
    fields: AprovacaoOrderByRelevanceFieldEnum | AprovacaoOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type AprovacaoCountOrderByAggregateInput = {
    id?: SortOrder
    solicitacao_id?: SortOrder
    aprovador_id?: SortOrder
    status?: SortOrder
    comentarios?: SortOrder
    data_aprovacao?: SortOrder
    data_criacao?: SortOrder
  }

  export type AprovacaoMaxOrderByAggregateInput = {
    id?: SortOrder
    solicitacao_id?: SortOrder
    aprovador_id?: SortOrder
    status?: SortOrder
    comentarios?: SortOrder
    data_aprovacao?: SortOrder
    data_criacao?: SortOrder
  }

  export type AprovacaoMinOrderByAggregateInput = {
    id?: SortOrder
    solicitacao_id?: SortOrder
    aprovador_id?: SortOrder
    status?: SortOrder
    comentarios?: SortOrder
    data_aprovacao?: SortOrder
    data_criacao?: SortOrder
  }

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[]
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[]
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type FornecedorScalarRelationFilter = {
    is?: FornecedorWhereInput
    isNot?: FornecedorWhereInput
  }

  export type CotacaoOrderByRelevanceInput = {
    fields: CotacaoOrderByRelevanceFieldEnum | CotacaoOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type CotacaoCountOrderByAggregateInput = {
    id?: SortOrder
    solicitacao_id?: SortOrder
    fornecedor_id?: SortOrder
    valor_total?: SortOrder
    prazo_entrega?: SortOrder
    condicoes_pagamento?: SortOrder
    validade_proposta?: SortOrder
    observacoes?: SortOrder
    is_vencedora?: SortOrder
    data_criacao?: SortOrder
  }

  export type CotacaoAvgOrderByAggregateInput = {
    valor_total?: SortOrder
    prazo_entrega?: SortOrder
  }

  export type CotacaoMaxOrderByAggregateInput = {
    id?: SortOrder
    solicitacao_id?: SortOrder
    fornecedor_id?: SortOrder
    valor_total?: SortOrder
    prazo_entrega?: SortOrder
    condicoes_pagamento?: SortOrder
    validade_proposta?: SortOrder
    observacoes?: SortOrder
    is_vencedora?: SortOrder
    data_criacao?: SortOrder
  }

  export type CotacaoMinOrderByAggregateInput = {
    id?: SortOrder
    solicitacao_id?: SortOrder
    fornecedor_id?: SortOrder
    valor_total?: SortOrder
    prazo_entrega?: SortOrder
    condicoes_pagamento?: SortOrder
    validade_proposta?: SortOrder
    observacoes?: SortOrder
    is_vencedora?: SortOrder
    data_criacao?: SortOrder
  }

  export type CotacaoSumOrderByAggregateInput = {
    valor_total?: SortOrder
    prazo_entrega?: SortOrder
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[]
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[]
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type PedidoCompraOrderByRelevanceInput = {
    fields: PedidoCompraOrderByRelevanceFieldEnum | PedidoCompraOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type PedidoCompraCountOrderByAggregateInput = {
    id?: SortOrder
    numero_pedido?: SortOrder
    solicitacao_id?: SortOrder
    fornecedor_id?: SortOrder
    comprador_id?: SortOrder
    valor_total?: SortOrder
    status?: SortOrder
    data_emissao?: SortOrder
    data_entrega_prevista?: SortOrder
    observacoes?: SortOrder
    data_criacao?: SortOrder
    data_atualizacao?: SortOrder
  }

  export type PedidoCompraAvgOrderByAggregateInput = {
    valor_total?: SortOrder
  }

  export type PedidoCompraMaxOrderByAggregateInput = {
    id?: SortOrder
    numero_pedido?: SortOrder
    solicitacao_id?: SortOrder
    fornecedor_id?: SortOrder
    comprador_id?: SortOrder
    valor_total?: SortOrder
    status?: SortOrder
    data_emissao?: SortOrder
    data_entrega_prevista?: SortOrder
    observacoes?: SortOrder
    data_criacao?: SortOrder
    data_atualizacao?: SortOrder
  }

  export type PedidoCompraMinOrderByAggregateInput = {
    id?: SortOrder
    numero_pedido?: SortOrder
    solicitacao_id?: SortOrder
    fornecedor_id?: SortOrder
    comprador_id?: SortOrder
    valor_total?: SortOrder
    status?: SortOrder
    data_emissao?: SortOrder
    data_entrega_prevista?: SortOrder
    observacoes?: SortOrder
    data_criacao?: SortOrder
    data_atualizacao?: SortOrder
  }

  export type PedidoCompraSumOrderByAggregateInput = {
    valor_total?: SortOrder
  }

  export type UsuarioNullableScalarRelationFilter = {
    is?: UsuarioWhereInput | null
    isNot?: UsuarioWhereInput | null
  }

  export type AuthLogOrderByRelevanceInput = {
    fields: AuthLogOrderByRelevanceFieldEnum | AuthLogOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type AuthLogCountOrderByAggregateInput = {
    id?: SortOrder
    usuario_id?: SortOrder
    evento?: SortOrder
    ip_address?: SortOrder
    user_agent?: SortOrder
    detalhes?: SortOrder
    data_evento?: SortOrder
  }

  export type AuthLogMaxOrderByAggregateInput = {
    id?: SortOrder
    usuario_id?: SortOrder
    evento?: SortOrder
    ip_address?: SortOrder
    user_agent?: SortOrder
    detalhes?: SortOrder
    data_evento?: SortOrder
  }

  export type AuthLogMinOrderByAggregateInput = {
    id?: SortOrder
    usuario_id?: SortOrder
    evento?: SortOrder
    ip_address?: SortOrder
    user_agent?: SortOrder
    detalhes?: SortOrder
    data_evento?: SortOrder
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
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

  export type ArquivoOrderByRelevanceInput = {
    fields: ArquivoOrderByRelevanceFieldEnum | ArquivoOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type ArquivoCountOrderByAggregateInput = {
    id?: SortOrder
    nome_original?: SortOrder
    nome_arquivo?: SortOrder
    tipo_mime?: SortOrder
    tamanho?: SortOrder
    caminho_arquivo?: SortOrder
    url_acesso?: SortOrder
    data_upload?: SortOrder
    metadata?: SortOrder
    publico?: SortOrder
    usuario_upload?: SortOrder
  }

  export type ArquivoAvgOrderByAggregateInput = {
    tamanho?: SortOrder
  }

  export type ArquivoMaxOrderByAggregateInput = {
    id?: SortOrder
    nome_original?: SortOrder
    nome_arquivo?: SortOrder
    tipo_mime?: SortOrder
    tamanho?: SortOrder
    caminho_arquivo?: SortOrder
    url_acesso?: SortOrder
    data_upload?: SortOrder
    publico?: SortOrder
    usuario_upload?: SortOrder
  }

  export type ArquivoMinOrderByAggregateInput = {
    id?: SortOrder
    nome_original?: SortOrder
    nome_arquivo?: SortOrder
    tipo_mime?: SortOrder
    tamanho?: SortOrder
    caminho_arquivo?: SortOrder
    url_acesso?: SortOrder
    data_upload?: SortOrder
    publico?: SortOrder
    usuario_upload?: SortOrder
  }

  export type ArquivoSumOrderByAggregateInput = {
    tamanho?: SortOrder
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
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
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type UsuarioCreateNestedManyWithoutCentro_custoInput = {
    create?: XOR<UsuarioCreateWithoutCentro_custoInput, UsuarioUncheckedCreateWithoutCentro_custoInput> | UsuarioCreateWithoutCentro_custoInput[] | UsuarioUncheckedCreateWithoutCentro_custoInput[]
    connectOrCreate?: UsuarioCreateOrConnectWithoutCentro_custoInput | UsuarioCreateOrConnectWithoutCentro_custoInput[]
    createMany?: UsuarioCreateManyCentro_custoInputEnvelope
    connect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
  }

  export type SolicitacaoCreateNestedManyWithoutCentro_custoInput = {
    create?: XOR<SolicitacaoCreateWithoutCentro_custoInput, SolicitacaoUncheckedCreateWithoutCentro_custoInput> | SolicitacaoCreateWithoutCentro_custoInput[] | SolicitacaoUncheckedCreateWithoutCentro_custoInput[]
    connectOrCreate?: SolicitacaoCreateOrConnectWithoutCentro_custoInput | SolicitacaoCreateOrConnectWithoutCentro_custoInput[]
    createMany?: SolicitacaoCreateManyCentro_custoInputEnvelope
    connect?: SolicitacaoWhereUniqueInput | SolicitacaoWhereUniqueInput[]
  }

  export type UsuarioUncheckedCreateNestedManyWithoutCentro_custoInput = {
    create?: XOR<UsuarioCreateWithoutCentro_custoInput, UsuarioUncheckedCreateWithoutCentro_custoInput> | UsuarioCreateWithoutCentro_custoInput[] | UsuarioUncheckedCreateWithoutCentro_custoInput[]
    connectOrCreate?: UsuarioCreateOrConnectWithoutCentro_custoInput | UsuarioCreateOrConnectWithoutCentro_custoInput[]
    createMany?: UsuarioCreateManyCentro_custoInputEnvelope
    connect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
  }

  export type SolicitacaoUncheckedCreateNestedManyWithoutCentro_custoInput = {
    create?: XOR<SolicitacaoCreateWithoutCentro_custoInput, SolicitacaoUncheckedCreateWithoutCentro_custoInput> | SolicitacaoCreateWithoutCentro_custoInput[] | SolicitacaoUncheckedCreateWithoutCentro_custoInput[]
    connectOrCreate?: SolicitacaoCreateOrConnectWithoutCentro_custoInput | SolicitacaoCreateOrConnectWithoutCentro_custoInput[]
    createMany?: SolicitacaoCreateManyCentro_custoInputEnvelope
    connect?: SolicitacaoWhereUniqueInput | SolicitacaoWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type UsuarioUpdateManyWithoutCentro_custoNestedInput = {
    create?: XOR<UsuarioCreateWithoutCentro_custoInput, UsuarioUncheckedCreateWithoutCentro_custoInput> | UsuarioCreateWithoutCentro_custoInput[] | UsuarioUncheckedCreateWithoutCentro_custoInput[]
    connectOrCreate?: UsuarioCreateOrConnectWithoutCentro_custoInput | UsuarioCreateOrConnectWithoutCentro_custoInput[]
    upsert?: UsuarioUpsertWithWhereUniqueWithoutCentro_custoInput | UsuarioUpsertWithWhereUniqueWithoutCentro_custoInput[]
    createMany?: UsuarioCreateManyCentro_custoInputEnvelope
    set?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    disconnect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    delete?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    connect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    update?: UsuarioUpdateWithWhereUniqueWithoutCentro_custoInput | UsuarioUpdateWithWhereUniqueWithoutCentro_custoInput[]
    updateMany?: UsuarioUpdateManyWithWhereWithoutCentro_custoInput | UsuarioUpdateManyWithWhereWithoutCentro_custoInput[]
    deleteMany?: UsuarioScalarWhereInput | UsuarioScalarWhereInput[]
  }

  export type SolicitacaoUpdateManyWithoutCentro_custoNestedInput = {
    create?: XOR<SolicitacaoCreateWithoutCentro_custoInput, SolicitacaoUncheckedCreateWithoutCentro_custoInput> | SolicitacaoCreateWithoutCentro_custoInput[] | SolicitacaoUncheckedCreateWithoutCentro_custoInput[]
    connectOrCreate?: SolicitacaoCreateOrConnectWithoutCentro_custoInput | SolicitacaoCreateOrConnectWithoutCentro_custoInput[]
    upsert?: SolicitacaoUpsertWithWhereUniqueWithoutCentro_custoInput | SolicitacaoUpsertWithWhereUniqueWithoutCentro_custoInput[]
    createMany?: SolicitacaoCreateManyCentro_custoInputEnvelope
    set?: SolicitacaoWhereUniqueInput | SolicitacaoWhereUniqueInput[]
    disconnect?: SolicitacaoWhereUniqueInput | SolicitacaoWhereUniqueInput[]
    delete?: SolicitacaoWhereUniqueInput | SolicitacaoWhereUniqueInput[]
    connect?: SolicitacaoWhereUniqueInput | SolicitacaoWhereUniqueInput[]
    update?: SolicitacaoUpdateWithWhereUniqueWithoutCentro_custoInput | SolicitacaoUpdateWithWhereUniqueWithoutCentro_custoInput[]
    updateMany?: SolicitacaoUpdateManyWithWhereWithoutCentro_custoInput | SolicitacaoUpdateManyWithWhereWithoutCentro_custoInput[]
    deleteMany?: SolicitacaoScalarWhereInput | SolicitacaoScalarWhereInput[]
  }

  export type UsuarioUncheckedUpdateManyWithoutCentro_custoNestedInput = {
    create?: XOR<UsuarioCreateWithoutCentro_custoInput, UsuarioUncheckedCreateWithoutCentro_custoInput> | UsuarioCreateWithoutCentro_custoInput[] | UsuarioUncheckedCreateWithoutCentro_custoInput[]
    connectOrCreate?: UsuarioCreateOrConnectWithoutCentro_custoInput | UsuarioCreateOrConnectWithoutCentro_custoInput[]
    upsert?: UsuarioUpsertWithWhereUniqueWithoutCentro_custoInput | UsuarioUpsertWithWhereUniqueWithoutCentro_custoInput[]
    createMany?: UsuarioCreateManyCentro_custoInputEnvelope
    set?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    disconnect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    delete?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    connect?: UsuarioWhereUniqueInput | UsuarioWhereUniqueInput[]
    update?: UsuarioUpdateWithWhereUniqueWithoutCentro_custoInput | UsuarioUpdateWithWhereUniqueWithoutCentro_custoInput[]
    updateMany?: UsuarioUpdateManyWithWhereWithoutCentro_custoInput | UsuarioUpdateManyWithWhereWithoutCentro_custoInput[]
    deleteMany?: UsuarioScalarWhereInput | UsuarioScalarWhereInput[]
  }

  export type SolicitacaoUncheckedUpdateManyWithoutCentro_custoNestedInput = {
    create?: XOR<SolicitacaoCreateWithoutCentro_custoInput, SolicitacaoUncheckedCreateWithoutCentro_custoInput> | SolicitacaoCreateWithoutCentro_custoInput[] | SolicitacaoUncheckedCreateWithoutCentro_custoInput[]
    connectOrCreate?: SolicitacaoCreateOrConnectWithoutCentro_custoInput | SolicitacaoCreateOrConnectWithoutCentro_custoInput[]
    upsert?: SolicitacaoUpsertWithWhereUniqueWithoutCentro_custoInput | SolicitacaoUpsertWithWhereUniqueWithoutCentro_custoInput[]
    createMany?: SolicitacaoCreateManyCentro_custoInputEnvelope
    set?: SolicitacaoWhereUniqueInput | SolicitacaoWhereUniqueInput[]
    disconnect?: SolicitacaoWhereUniqueInput | SolicitacaoWhereUniqueInput[]
    delete?: SolicitacaoWhereUniqueInput | SolicitacaoWhereUniqueInput[]
    connect?: SolicitacaoWhereUniqueInput | SolicitacaoWhereUniqueInput[]
    update?: SolicitacaoUpdateWithWhereUniqueWithoutCentro_custoInput | SolicitacaoUpdateWithWhereUniqueWithoutCentro_custoInput[]
    updateMany?: SolicitacaoUpdateManyWithWhereWithoutCentro_custoInput | SolicitacaoUpdateManyWithWhereWithoutCentro_custoInput[]
    deleteMany?: SolicitacaoScalarWhereInput | SolicitacaoScalarWhereInput[]
  }

  export type CentrosCustoCreateNestedOneWithoutUsuariosInput = {
    create?: XOR<CentrosCustoCreateWithoutUsuariosInput, CentrosCustoUncheckedCreateWithoutUsuariosInput>
    connectOrCreate?: CentrosCustoCreateOrConnectWithoutUsuariosInput
    connect?: CentrosCustoWhereUniqueInput
  }

  export type SolicitacaoCreateNestedManyWithoutSolicitanteInput = {
    create?: XOR<SolicitacaoCreateWithoutSolicitanteInput, SolicitacaoUncheckedCreateWithoutSolicitanteInput> | SolicitacaoCreateWithoutSolicitanteInput[] | SolicitacaoUncheckedCreateWithoutSolicitanteInput[]
    connectOrCreate?: SolicitacaoCreateOrConnectWithoutSolicitanteInput | SolicitacaoCreateOrConnectWithoutSolicitanteInput[]
    createMany?: SolicitacaoCreateManySolicitanteInputEnvelope
    connect?: SolicitacaoWhereUniqueInput | SolicitacaoWhereUniqueInput[]
  }

  export type AprovacaoCreateNestedManyWithoutAprovadorInput = {
    create?: XOR<AprovacaoCreateWithoutAprovadorInput, AprovacaoUncheckedCreateWithoutAprovadorInput> | AprovacaoCreateWithoutAprovadorInput[] | AprovacaoUncheckedCreateWithoutAprovadorInput[]
    connectOrCreate?: AprovacaoCreateOrConnectWithoutAprovadorInput | AprovacaoCreateOrConnectWithoutAprovadorInput[]
    createMany?: AprovacaoCreateManyAprovadorInputEnvelope
    connect?: AprovacaoWhereUniqueInput | AprovacaoWhereUniqueInput[]
  }

  export type PedidoCompraCreateNestedManyWithoutCompradorInput = {
    create?: XOR<PedidoCompraCreateWithoutCompradorInput, PedidoCompraUncheckedCreateWithoutCompradorInput> | PedidoCompraCreateWithoutCompradorInput[] | PedidoCompraUncheckedCreateWithoutCompradorInput[]
    connectOrCreate?: PedidoCompraCreateOrConnectWithoutCompradorInput | PedidoCompraCreateOrConnectWithoutCompradorInput[]
    createMany?: PedidoCompraCreateManyCompradorInputEnvelope
    connect?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
  }

  export type AuthLogCreateNestedManyWithoutUsuarioInput = {
    create?: XOR<AuthLogCreateWithoutUsuarioInput, AuthLogUncheckedCreateWithoutUsuarioInput> | AuthLogCreateWithoutUsuarioInput[] | AuthLogUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: AuthLogCreateOrConnectWithoutUsuarioInput | AuthLogCreateOrConnectWithoutUsuarioInput[]
    createMany?: AuthLogCreateManyUsuarioInputEnvelope
    connect?: AuthLogWhereUniqueInput | AuthLogWhereUniqueInput[]
  }

  export type ArquivoCreateNestedManyWithoutUsuarioInput = {
    create?: XOR<ArquivoCreateWithoutUsuarioInput, ArquivoUncheckedCreateWithoutUsuarioInput> | ArquivoCreateWithoutUsuarioInput[] | ArquivoUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: ArquivoCreateOrConnectWithoutUsuarioInput | ArquivoCreateOrConnectWithoutUsuarioInput[]
    createMany?: ArquivoCreateManyUsuarioInputEnvelope
    connect?: ArquivoWhereUniqueInput | ArquivoWhereUniqueInput[]
  }

  export type SolicitacaoUncheckedCreateNestedManyWithoutSolicitanteInput = {
    create?: XOR<SolicitacaoCreateWithoutSolicitanteInput, SolicitacaoUncheckedCreateWithoutSolicitanteInput> | SolicitacaoCreateWithoutSolicitanteInput[] | SolicitacaoUncheckedCreateWithoutSolicitanteInput[]
    connectOrCreate?: SolicitacaoCreateOrConnectWithoutSolicitanteInput | SolicitacaoCreateOrConnectWithoutSolicitanteInput[]
    createMany?: SolicitacaoCreateManySolicitanteInputEnvelope
    connect?: SolicitacaoWhereUniqueInput | SolicitacaoWhereUniqueInput[]
  }

  export type AprovacaoUncheckedCreateNestedManyWithoutAprovadorInput = {
    create?: XOR<AprovacaoCreateWithoutAprovadorInput, AprovacaoUncheckedCreateWithoutAprovadorInput> | AprovacaoCreateWithoutAprovadorInput[] | AprovacaoUncheckedCreateWithoutAprovadorInput[]
    connectOrCreate?: AprovacaoCreateOrConnectWithoutAprovadorInput | AprovacaoCreateOrConnectWithoutAprovadorInput[]
    createMany?: AprovacaoCreateManyAprovadorInputEnvelope
    connect?: AprovacaoWhereUniqueInput | AprovacaoWhereUniqueInput[]
  }

  export type PedidoCompraUncheckedCreateNestedManyWithoutCompradorInput = {
    create?: XOR<PedidoCompraCreateWithoutCompradorInput, PedidoCompraUncheckedCreateWithoutCompradorInput> | PedidoCompraCreateWithoutCompradorInput[] | PedidoCompraUncheckedCreateWithoutCompradorInput[]
    connectOrCreate?: PedidoCompraCreateOrConnectWithoutCompradorInput | PedidoCompraCreateOrConnectWithoutCompradorInput[]
    createMany?: PedidoCompraCreateManyCompradorInputEnvelope
    connect?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
  }

  export type AuthLogUncheckedCreateNestedManyWithoutUsuarioInput = {
    create?: XOR<AuthLogCreateWithoutUsuarioInput, AuthLogUncheckedCreateWithoutUsuarioInput> | AuthLogCreateWithoutUsuarioInput[] | AuthLogUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: AuthLogCreateOrConnectWithoutUsuarioInput | AuthLogCreateOrConnectWithoutUsuarioInput[]
    createMany?: AuthLogCreateManyUsuarioInputEnvelope
    connect?: AuthLogWhereUniqueInput | AuthLogWhereUniqueInput[]
  }

  export type ArquivoUncheckedCreateNestedManyWithoutUsuarioInput = {
    create?: XOR<ArquivoCreateWithoutUsuarioInput, ArquivoUncheckedCreateWithoutUsuarioInput> | ArquivoCreateWithoutUsuarioInput[] | ArquivoUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: ArquivoCreateOrConnectWithoutUsuarioInput | ArquivoCreateOrConnectWithoutUsuarioInput[]
    createMany?: ArquivoCreateManyUsuarioInputEnvelope
    connect?: ArquivoWhereUniqueInput | ArquivoWhereUniqueInput[]
  }

  export type EnumRoleFieldUpdateOperationsInput = {
    set?: $Enums.Role
  }

  export type CentrosCustoUpdateOneRequiredWithoutUsuariosNestedInput = {
    create?: XOR<CentrosCustoCreateWithoutUsuariosInput, CentrosCustoUncheckedCreateWithoutUsuariosInput>
    connectOrCreate?: CentrosCustoCreateOrConnectWithoutUsuariosInput
    upsert?: CentrosCustoUpsertWithoutUsuariosInput
    connect?: CentrosCustoWhereUniqueInput
    update?: XOR<XOR<CentrosCustoUpdateToOneWithWhereWithoutUsuariosInput, CentrosCustoUpdateWithoutUsuariosInput>, CentrosCustoUncheckedUpdateWithoutUsuariosInput>
  }

  export type SolicitacaoUpdateManyWithoutSolicitanteNestedInput = {
    create?: XOR<SolicitacaoCreateWithoutSolicitanteInput, SolicitacaoUncheckedCreateWithoutSolicitanteInput> | SolicitacaoCreateWithoutSolicitanteInput[] | SolicitacaoUncheckedCreateWithoutSolicitanteInput[]
    connectOrCreate?: SolicitacaoCreateOrConnectWithoutSolicitanteInput | SolicitacaoCreateOrConnectWithoutSolicitanteInput[]
    upsert?: SolicitacaoUpsertWithWhereUniqueWithoutSolicitanteInput | SolicitacaoUpsertWithWhereUniqueWithoutSolicitanteInput[]
    createMany?: SolicitacaoCreateManySolicitanteInputEnvelope
    set?: SolicitacaoWhereUniqueInput | SolicitacaoWhereUniqueInput[]
    disconnect?: SolicitacaoWhereUniqueInput | SolicitacaoWhereUniqueInput[]
    delete?: SolicitacaoWhereUniqueInput | SolicitacaoWhereUniqueInput[]
    connect?: SolicitacaoWhereUniqueInput | SolicitacaoWhereUniqueInput[]
    update?: SolicitacaoUpdateWithWhereUniqueWithoutSolicitanteInput | SolicitacaoUpdateWithWhereUniqueWithoutSolicitanteInput[]
    updateMany?: SolicitacaoUpdateManyWithWhereWithoutSolicitanteInput | SolicitacaoUpdateManyWithWhereWithoutSolicitanteInput[]
    deleteMany?: SolicitacaoScalarWhereInput | SolicitacaoScalarWhereInput[]
  }

  export type AprovacaoUpdateManyWithoutAprovadorNestedInput = {
    create?: XOR<AprovacaoCreateWithoutAprovadorInput, AprovacaoUncheckedCreateWithoutAprovadorInput> | AprovacaoCreateWithoutAprovadorInput[] | AprovacaoUncheckedCreateWithoutAprovadorInput[]
    connectOrCreate?: AprovacaoCreateOrConnectWithoutAprovadorInput | AprovacaoCreateOrConnectWithoutAprovadorInput[]
    upsert?: AprovacaoUpsertWithWhereUniqueWithoutAprovadorInput | AprovacaoUpsertWithWhereUniqueWithoutAprovadorInput[]
    createMany?: AprovacaoCreateManyAprovadorInputEnvelope
    set?: AprovacaoWhereUniqueInput | AprovacaoWhereUniqueInput[]
    disconnect?: AprovacaoWhereUniqueInput | AprovacaoWhereUniqueInput[]
    delete?: AprovacaoWhereUniqueInput | AprovacaoWhereUniqueInput[]
    connect?: AprovacaoWhereUniqueInput | AprovacaoWhereUniqueInput[]
    update?: AprovacaoUpdateWithWhereUniqueWithoutAprovadorInput | AprovacaoUpdateWithWhereUniqueWithoutAprovadorInput[]
    updateMany?: AprovacaoUpdateManyWithWhereWithoutAprovadorInput | AprovacaoUpdateManyWithWhereWithoutAprovadorInput[]
    deleteMany?: AprovacaoScalarWhereInput | AprovacaoScalarWhereInput[]
  }

  export type PedidoCompraUpdateManyWithoutCompradorNestedInput = {
    create?: XOR<PedidoCompraCreateWithoutCompradorInput, PedidoCompraUncheckedCreateWithoutCompradorInput> | PedidoCompraCreateWithoutCompradorInput[] | PedidoCompraUncheckedCreateWithoutCompradorInput[]
    connectOrCreate?: PedidoCompraCreateOrConnectWithoutCompradorInput | PedidoCompraCreateOrConnectWithoutCompradorInput[]
    upsert?: PedidoCompraUpsertWithWhereUniqueWithoutCompradorInput | PedidoCompraUpsertWithWhereUniqueWithoutCompradorInput[]
    createMany?: PedidoCompraCreateManyCompradorInputEnvelope
    set?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
    disconnect?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
    delete?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
    connect?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
    update?: PedidoCompraUpdateWithWhereUniqueWithoutCompradorInput | PedidoCompraUpdateWithWhereUniqueWithoutCompradorInput[]
    updateMany?: PedidoCompraUpdateManyWithWhereWithoutCompradorInput | PedidoCompraUpdateManyWithWhereWithoutCompradorInput[]
    deleteMany?: PedidoCompraScalarWhereInput | PedidoCompraScalarWhereInput[]
  }

  export type AuthLogUpdateManyWithoutUsuarioNestedInput = {
    create?: XOR<AuthLogCreateWithoutUsuarioInput, AuthLogUncheckedCreateWithoutUsuarioInput> | AuthLogCreateWithoutUsuarioInput[] | AuthLogUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: AuthLogCreateOrConnectWithoutUsuarioInput | AuthLogCreateOrConnectWithoutUsuarioInput[]
    upsert?: AuthLogUpsertWithWhereUniqueWithoutUsuarioInput | AuthLogUpsertWithWhereUniqueWithoutUsuarioInput[]
    createMany?: AuthLogCreateManyUsuarioInputEnvelope
    set?: AuthLogWhereUniqueInput | AuthLogWhereUniqueInput[]
    disconnect?: AuthLogWhereUniqueInput | AuthLogWhereUniqueInput[]
    delete?: AuthLogWhereUniqueInput | AuthLogWhereUniqueInput[]
    connect?: AuthLogWhereUniqueInput | AuthLogWhereUniqueInput[]
    update?: AuthLogUpdateWithWhereUniqueWithoutUsuarioInput | AuthLogUpdateWithWhereUniqueWithoutUsuarioInput[]
    updateMany?: AuthLogUpdateManyWithWhereWithoutUsuarioInput | AuthLogUpdateManyWithWhereWithoutUsuarioInput[]
    deleteMany?: AuthLogScalarWhereInput | AuthLogScalarWhereInput[]
  }

  export type ArquivoUpdateManyWithoutUsuarioNestedInput = {
    create?: XOR<ArquivoCreateWithoutUsuarioInput, ArquivoUncheckedCreateWithoutUsuarioInput> | ArquivoCreateWithoutUsuarioInput[] | ArquivoUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: ArquivoCreateOrConnectWithoutUsuarioInput | ArquivoCreateOrConnectWithoutUsuarioInput[]
    upsert?: ArquivoUpsertWithWhereUniqueWithoutUsuarioInput | ArquivoUpsertWithWhereUniqueWithoutUsuarioInput[]
    createMany?: ArquivoCreateManyUsuarioInputEnvelope
    set?: ArquivoWhereUniqueInput | ArquivoWhereUniqueInput[]
    disconnect?: ArquivoWhereUniqueInput | ArquivoWhereUniqueInput[]
    delete?: ArquivoWhereUniqueInput | ArquivoWhereUniqueInput[]
    connect?: ArquivoWhereUniqueInput | ArquivoWhereUniqueInput[]
    update?: ArquivoUpdateWithWhereUniqueWithoutUsuarioInput | ArquivoUpdateWithWhereUniqueWithoutUsuarioInput[]
    updateMany?: ArquivoUpdateManyWithWhereWithoutUsuarioInput | ArquivoUpdateManyWithWhereWithoutUsuarioInput[]
    deleteMany?: ArquivoScalarWhereInput | ArquivoScalarWhereInput[]
  }

  export type SolicitacaoUncheckedUpdateManyWithoutSolicitanteNestedInput = {
    create?: XOR<SolicitacaoCreateWithoutSolicitanteInput, SolicitacaoUncheckedCreateWithoutSolicitanteInput> | SolicitacaoCreateWithoutSolicitanteInput[] | SolicitacaoUncheckedCreateWithoutSolicitanteInput[]
    connectOrCreate?: SolicitacaoCreateOrConnectWithoutSolicitanteInput | SolicitacaoCreateOrConnectWithoutSolicitanteInput[]
    upsert?: SolicitacaoUpsertWithWhereUniqueWithoutSolicitanteInput | SolicitacaoUpsertWithWhereUniqueWithoutSolicitanteInput[]
    createMany?: SolicitacaoCreateManySolicitanteInputEnvelope
    set?: SolicitacaoWhereUniqueInput | SolicitacaoWhereUniqueInput[]
    disconnect?: SolicitacaoWhereUniqueInput | SolicitacaoWhereUniqueInput[]
    delete?: SolicitacaoWhereUniqueInput | SolicitacaoWhereUniqueInput[]
    connect?: SolicitacaoWhereUniqueInput | SolicitacaoWhereUniqueInput[]
    update?: SolicitacaoUpdateWithWhereUniqueWithoutSolicitanteInput | SolicitacaoUpdateWithWhereUniqueWithoutSolicitanteInput[]
    updateMany?: SolicitacaoUpdateManyWithWhereWithoutSolicitanteInput | SolicitacaoUpdateManyWithWhereWithoutSolicitanteInput[]
    deleteMany?: SolicitacaoScalarWhereInput | SolicitacaoScalarWhereInput[]
  }

  export type AprovacaoUncheckedUpdateManyWithoutAprovadorNestedInput = {
    create?: XOR<AprovacaoCreateWithoutAprovadorInput, AprovacaoUncheckedCreateWithoutAprovadorInput> | AprovacaoCreateWithoutAprovadorInput[] | AprovacaoUncheckedCreateWithoutAprovadorInput[]
    connectOrCreate?: AprovacaoCreateOrConnectWithoutAprovadorInput | AprovacaoCreateOrConnectWithoutAprovadorInput[]
    upsert?: AprovacaoUpsertWithWhereUniqueWithoutAprovadorInput | AprovacaoUpsertWithWhereUniqueWithoutAprovadorInput[]
    createMany?: AprovacaoCreateManyAprovadorInputEnvelope
    set?: AprovacaoWhereUniqueInput | AprovacaoWhereUniqueInput[]
    disconnect?: AprovacaoWhereUniqueInput | AprovacaoWhereUniqueInput[]
    delete?: AprovacaoWhereUniqueInput | AprovacaoWhereUniqueInput[]
    connect?: AprovacaoWhereUniqueInput | AprovacaoWhereUniqueInput[]
    update?: AprovacaoUpdateWithWhereUniqueWithoutAprovadorInput | AprovacaoUpdateWithWhereUniqueWithoutAprovadorInput[]
    updateMany?: AprovacaoUpdateManyWithWhereWithoutAprovadorInput | AprovacaoUpdateManyWithWhereWithoutAprovadorInput[]
    deleteMany?: AprovacaoScalarWhereInput | AprovacaoScalarWhereInput[]
  }

  export type PedidoCompraUncheckedUpdateManyWithoutCompradorNestedInput = {
    create?: XOR<PedidoCompraCreateWithoutCompradorInput, PedidoCompraUncheckedCreateWithoutCompradorInput> | PedidoCompraCreateWithoutCompradorInput[] | PedidoCompraUncheckedCreateWithoutCompradorInput[]
    connectOrCreate?: PedidoCompraCreateOrConnectWithoutCompradorInput | PedidoCompraCreateOrConnectWithoutCompradorInput[]
    upsert?: PedidoCompraUpsertWithWhereUniqueWithoutCompradorInput | PedidoCompraUpsertWithWhereUniqueWithoutCompradorInput[]
    createMany?: PedidoCompraCreateManyCompradorInputEnvelope
    set?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
    disconnect?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
    delete?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
    connect?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
    update?: PedidoCompraUpdateWithWhereUniqueWithoutCompradorInput | PedidoCompraUpdateWithWhereUniqueWithoutCompradorInput[]
    updateMany?: PedidoCompraUpdateManyWithWhereWithoutCompradorInput | PedidoCompraUpdateManyWithWhereWithoutCompradorInput[]
    deleteMany?: PedidoCompraScalarWhereInput | PedidoCompraScalarWhereInput[]
  }

  export type AuthLogUncheckedUpdateManyWithoutUsuarioNestedInput = {
    create?: XOR<AuthLogCreateWithoutUsuarioInput, AuthLogUncheckedCreateWithoutUsuarioInput> | AuthLogCreateWithoutUsuarioInput[] | AuthLogUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: AuthLogCreateOrConnectWithoutUsuarioInput | AuthLogCreateOrConnectWithoutUsuarioInput[]
    upsert?: AuthLogUpsertWithWhereUniqueWithoutUsuarioInput | AuthLogUpsertWithWhereUniqueWithoutUsuarioInput[]
    createMany?: AuthLogCreateManyUsuarioInputEnvelope
    set?: AuthLogWhereUniqueInput | AuthLogWhereUniqueInput[]
    disconnect?: AuthLogWhereUniqueInput | AuthLogWhereUniqueInput[]
    delete?: AuthLogWhereUniqueInput | AuthLogWhereUniqueInput[]
    connect?: AuthLogWhereUniqueInput | AuthLogWhereUniqueInput[]
    update?: AuthLogUpdateWithWhereUniqueWithoutUsuarioInput | AuthLogUpdateWithWhereUniqueWithoutUsuarioInput[]
    updateMany?: AuthLogUpdateManyWithWhereWithoutUsuarioInput | AuthLogUpdateManyWithWhereWithoutUsuarioInput[]
    deleteMany?: AuthLogScalarWhereInput | AuthLogScalarWhereInput[]
  }

  export type ArquivoUncheckedUpdateManyWithoutUsuarioNestedInput = {
    create?: XOR<ArquivoCreateWithoutUsuarioInput, ArquivoUncheckedCreateWithoutUsuarioInput> | ArquivoCreateWithoutUsuarioInput[] | ArquivoUncheckedCreateWithoutUsuarioInput[]
    connectOrCreate?: ArquivoCreateOrConnectWithoutUsuarioInput | ArquivoCreateOrConnectWithoutUsuarioInput[]
    upsert?: ArquivoUpsertWithWhereUniqueWithoutUsuarioInput | ArquivoUpsertWithWhereUniqueWithoutUsuarioInput[]
    createMany?: ArquivoCreateManyUsuarioInputEnvelope
    set?: ArquivoWhereUniqueInput | ArquivoWhereUniqueInput[]
    disconnect?: ArquivoWhereUniqueInput | ArquivoWhereUniqueInput[]
    delete?: ArquivoWhereUniqueInput | ArquivoWhereUniqueInput[]
    connect?: ArquivoWhereUniqueInput | ArquivoWhereUniqueInput[]
    update?: ArquivoUpdateWithWhereUniqueWithoutUsuarioInput | ArquivoUpdateWithWhereUniqueWithoutUsuarioInput[]
    updateMany?: ArquivoUpdateManyWithWhereWithoutUsuarioInput | ArquivoUpdateManyWithWhereWithoutUsuarioInput[]
    deleteMany?: ArquivoScalarWhereInput | ArquivoScalarWhereInput[]
  }

  export type CotacaoCreateNestedManyWithoutFornecedorInput = {
    create?: XOR<CotacaoCreateWithoutFornecedorInput, CotacaoUncheckedCreateWithoutFornecedorInput> | CotacaoCreateWithoutFornecedorInput[] | CotacaoUncheckedCreateWithoutFornecedorInput[]
    connectOrCreate?: CotacaoCreateOrConnectWithoutFornecedorInput | CotacaoCreateOrConnectWithoutFornecedorInput[]
    createMany?: CotacaoCreateManyFornecedorInputEnvelope
    connect?: CotacaoWhereUniqueInput | CotacaoWhereUniqueInput[]
  }

  export type PedidoCompraCreateNestedManyWithoutFornecedorInput = {
    create?: XOR<PedidoCompraCreateWithoutFornecedorInput, PedidoCompraUncheckedCreateWithoutFornecedorInput> | PedidoCompraCreateWithoutFornecedorInput[] | PedidoCompraUncheckedCreateWithoutFornecedorInput[]
    connectOrCreate?: PedidoCompraCreateOrConnectWithoutFornecedorInput | PedidoCompraCreateOrConnectWithoutFornecedorInput[]
    createMany?: PedidoCompraCreateManyFornecedorInputEnvelope
    connect?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
  }

  export type CotacaoUncheckedCreateNestedManyWithoutFornecedorInput = {
    create?: XOR<CotacaoCreateWithoutFornecedorInput, CotacaoUncheckedCreateWithoutFornecedorInput> | CotacaoCreateWithoutFornecedorInput[] | CotacaoUncheckedCreateWithoutFornecedorInput[]
    connectOrCreate?: CotacaoCreateOrConnectWithoutFornecedorInput | CotacaoCreateOrConnectWithoutFornecedorInput[]
    createMany?: CotacaoCreateManyFornecedorInputEnvelope
    connect?: CotacaoWhereUniqueInput | CotacaoWhereUniqueInput[]
  }

  export type PedidoCompraUncheckedCreateNestedManyWithoutFornecedorInput = {
    create?: XOR<PedidoCompraCreateWithoutFornecedorInput, PedidoCompraUncheckedCreateWithoutFornecedorInput> | PedidoCompraCreateWithoutFornecedorInput[] | PedidoCompraUncheckedCreateWithoutFornecedorInput[]
    connectOrCreate?: PedidoCompraCreateOrConnectWithoutFornecedorInput | PedidoCompraCreateOrConnectWithoutFornecedorInput[]
    createMany?: PedidoCompraCreateManyFornecedorInputEnvelope
    connect?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
  }

  export type CotacaoUpdateManyWithoutFornecedorNestedInput = {
    create?: XOR<CotacaoCreateWithoutFornecedorInput, CotacaoUncheckedCreateWithoutFornecedorInput> | CotacaoCreateWithoutFornecedorInput[] | CotacaoUncheckedCreateWithoutFornecedorInput[]
    connectOrCreate?: CotacaoCreateOrConnectWithoutFornecedorInput | CotacaoCreateOrConnectWithoutFornecedorInput[]
    upsert?: CotacaoUpsertWithWhereUniqueWithoutFornecedorInput | CotacaoUpsertWithWhereUniqueWithoutFornecedorInput[]
    createMany?: CotacaoCreateManyFornecedorInputEnvelope
    set?: CotacaoWhereUniqueInput | CotacaoWhereUniqueInput[]
    disconnect?: CotacaoWhereUniqueInput | CotacaoWhereUniqueInput[]
    delete?: CotacaoWhereUniqueInput | CotacaoWhereUniqueInput[]
    connect?: CotacaoWhereUniqueInput | CotacaoWhereUniqueInput[]
    update?: CotacaoUpdateWithWhereUniqueWithoutFornecedorInput | CotacaoUpdateWithWhereUniqueWithoutFornecedorInput[]
    updateMany?: CotacaoUpdateManyWithWhereWithoutFornecedorInput | CotacaoUpdateManyWithWhereWithoutFornecedorInput[]
    deleteMany?: CotacaoScalarWhereInput | CotacaoScalarWhereInput[]
  }

  export type PedidoCompraUpdateManyWithoutFornecedorNestedInput = {
    create?: XOR<PedidoCompraCreateWithoutFornecedorInput, PedidoCompraUncheckedCreateWithoutFornecedorInput> | PedidoCompraCreateWithoutFornecedorInput[] | PedidoCompraUncheckedCreateWithoutFornecedorInput[]
    connectOrCreate?: PedidoCompraCreateOrConnectWithoutFornecedorInput | PedidoCompraCreateOrConnectWithoutFornecedorInput[]
    upsert?: PedidoCompraUpsertWithWhereUniqueWithoutFornecedorInput | PedidoCompraUpsertWithWhereUniqueWithoutFornecedorInput[]
    createMany?: PedidoCompraCreateManyFornecedorInputEnvelope
    set?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
    disconnect?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
    delete?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
    connect?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
    update?: PedidoCompraUpdateWithWhereUniqueWithoutFornecedorInput | PedidoCompraUpdateWithWhereUniqueWithoutFornecedorInput[]
    updateMany?: PedidoCompraUpdateManyWithWhereWithoutFornecedorInput | PedidoCompraUpdateManyWithWhereWithoutFornecedorInput[]
    deleteMany?: PedidoCompraScalarWhereInput | PedidoCompraScalarWhereInput[]
  }

  export type CotacaoUncheckedUpdateManyWithoutFornecedorNestedInput = {
    create?: XOR<CotacaoCreateWithoutFornecedorInput, CotacaoUncheckedCreateWithoutFornecedorInput> | CotacaoCreateWithoutFornecedorInput[] | CotacaoUncheckedCreateWithoutFornecedorInput[]
    connectOrCreate?: CotacaoCreateOrConnectWithoutFornecedorInput | CotacaoCreateOrConnectWithoutFornecedorInput[]
    upsert?: CotacaoUpsertWithWhereUniqueWithoutFornecedorInput | CotacaoUpsertWithWhereUniqueWithoutFornecedorInput[]
    createMany?: CotacaoCreateManyFornecedorInputEnvelope
    set?: CotacaoWhereUniqueInput | CotacaoWhereUniqueInput[]
    disconnect?: CotacaoWhereUniqueInput | CotacaoWhereUniqueInput[]
    delete?: CotacaoWhereUniqueInput | CotacaoWhereUniqueInput[]
    connect?: CotacaoWhereUniqueInput | CotacaoWhereUniqueInput[]
    update?: CotacaoUpdateWithWhereUniqueWithoutFornecedorInput | CotacaoUpdateWithWhereUniqueWithoutFornecedorInput[]
    updateMany?: CotacaoUpdateManyWithWhereWithoutFornecedorInput | CotacaoUpdateManyWithWhereWithoutFornecedorInput[]
    deleteMany?: CotacaoScalarWhereInput | CotacaoScalarWhereInput[]
  }

  export type PedidoCompraUncheckedUpdateManyWithoutFornecedorNestedInput = {
    create?: XOR<PedidoCompraCreateWithoutFornecedorInput, PedidoCompraUncheckedCreateWithoutFornecedorInput> | PedidoCompraCreateWithoutFornecedorInput[] | PedidoCompraUncheckedCreateWithoutFornecedorInput[]
    connectOrCreate?: PedidoCompraCreateOrConnectWithoutFornecedorInput | PedidoCompraCreateOrConnectWithoutFornecedorInput[]
    upsert?: PedidoCompraUpsertWithWhereUniqueWithoutFornecedorInput | PedidoCompraUpsertWithWhereUniqueWithoutFornecedorInput[]
    createMany?: PedidoCompraCreateManyFornecedorInputEnvelope
    set?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
    disconnect?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
    delete?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
    connect?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
    update?: PedidoCompraUpdateWithWhereUniqueWithoutFornecedorInput | PedidoCompraUpdateWithWhereUniqueWithoutFornecedorInput[]
    updateMany?: PedidoCompraUpdateManyWithWhereWithoutFornecedorInput | PedidoCompraUpdateManyWithWhereWithoutFornecedorInput[]
    deleteMany?: PedidoCompraScalarWhereInput | PedidoCompraScalarWhereInput[]
  }

  export type UsuarioCreateNestedOneWithoutSolicitacoes_criadasInput = {
    create?: XOR<UsuarioCreateWithoutSolicitacoes_criadasInput, UsuarioUncheckedCreateWithoutSolicitacoes_criadasInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutSolicitacoes_criadasInput
    connect?: UsuarioWhereUniqueInput
  }

  export type CentrosCustoCreateNestedOneWithoutSolicitacoesInput = {
    create?: XOR<CentrosCustoCreateWithoutSolicitacoesInput, CentrosCustoUncheckedCreateWithoutSolicitacoesInput>
    connectOrCreate?: CentrosCustoCreateOrConnectWithoutSolicitacoesInput
    connect?: CentrosCustoWhereUniqueInput
  }

  export type ItemSolicitacaoCreateNestedManyWithoutSolicitacaoInput = {
    create?: XOR<ItemSolicitacaoCreateWithoutSolicitacaoInput, ItemSolicitacaoUncheckedCreateWithoutSolicitacaoInput> | ItemSolicitacaoCreateWithoutSolicitacaoInput[] | ItemSolicitacaoUncheckedCreateWithoutSolicitacaoInput[]
    connectOrCreate?: ItemSolicitacaoCreateOrConnectWithoutSolicitacaoInput | ItemSolicitacaoCreateOrConnectWithoutSolicitacaoInput[]
    createMany?: ItemSolicitacaoCreateManySolicitacaoInputEnvelope
    connect?: ItemSolicitacaoWhereUniqueInput | ItemSolicitacaoWhereUniqueInput[]
  }

  export type AprovacaoCreateNestedManyWithoutSolicitacaoInput = {
    create?: XOR<AprovacaoCreateWithoutSolicitacaoInput, AprovacaoUncheckedCreateWithoutSolicitacaoInput> | AprovacaoCreateWithoutSolicitacaoInput[] | AprovacaoUncheckedCreateWithoutSolicitacaoInput[]
    connectOrCreate?: AprovacaoCreateOrConnectWithoutSolicitacaoInput | AprovacaoCreateOrConnectWithoutSolicitacaoInput[]
    createMany?: AprovacaoCreateManySolicitacaoInputEnvelope
    connect?: AprovacaoWhereUniqueInput | AprovacaoWhereUniqueInput[]
  }

  export type CotacaoCreateNestedManyWithoutSolicitacaoInput = {
    create?: XOR<CotacaoCreateWithoutSolicitacaoInput, CotacaoUncheckedCreateWithoutSolicitacaoInput> | CotacaoCreateWithoutSolicitacaoInput[] | CotacaoUncheckedCreateWithoutSolicitacaoInput[]
    connectOrCreate?: CotacaoCreateOrConnectWithoutSolicitacaoInput | CotacaoCreateOrConnectWithoutSolicitacaoInput[]
    createMany?: CotacaoCreateManySolicitacaoInputEnvelope
    connect?: CotacaoWhereUniqueInput | CotacaoWhereUniqueInput[]
  }

  export type PedidoCompraCreateNestedManyWithoutSolicitacaoInput = {
    create?: XOR<PedidoCompraCreateWithoutSolicitacaoInput, PedidoCompraUncheckedCreateWithoutSolicitacaoInput> | PedidoCompraCreateWithoutSolicitacaoInput[] | PedidoCompraUncheckedCreateWithoutSolicitacaoInput[]
    connectOrCreate?: PedidoCompraCreateOrConnectWithoutSolicitacaoInput | PedidoCompraCreateOrConnectWithoutSolicitacaoInput[]
    createMany?: PedidoCompraCreateManySolicitacaoInputEnvelope
    connect?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
  }

  export type AnexoSolicitacaoCreateNestedManyWithoutSolicitacaoInput = {
    create?: XOR<AnexoSolicitacaoCreateWithoutSolicitacaoInput, AnexoSolicitacaoUncheckedCreateWithoutSolicitacaoInput> | AnexoSolicitacaoCreateWithoutSolicitacaoInput[] | AnexoSolicitacaoUncheckedCreateWithoutSolicitacaoInput[]
    connectOrCreate?: AnexoSolicitacaoCreateOrConnectWithoutSolicitacaoInput | AnexoSolicitacaoCreateOrConnectWithoutSolicitacaoInput[]
    createMany?: AnexoSolicitacaoCreateManySolicitacaoInputEnvelope
    connect?: AnexoSolicitacaoWhereUniqueInput | AnexoSolicitacaoWhereUniqueInput[]
  }

  export type ItemSolicitacaoUncheckedCreateNestedManyWithoutSolicitacaoInput = {
    create?: XOR<ItemSolicitacaoCreateWithoutSolicitacaoInput, ItemSolicitacaoUncheckedCreateWithoutSolicitacaoInput> | ItemSolicitacaoCreateWithoutSolicitacaoInput[] | ItemSolicitacaoUncheckedCreateWithoutSolicitacaoInput[]
    connectOrCreate?: ItemSolicitacaoCreateOrConnectWithoutSolicitacaoInput | ItemSolicitacaoCreateOrConnectWithoutSolicitacaoInput[]
    createMany?: ItemSolicitacaoCreateManySolicitacaoInputEnvelope
    connect?: ItemSolicitacaoWhereUniqueInput | ItemSolicitacaoWhereUniqueInput[]
  }

  export type AprovacaoUncheckedCreateNestedManyWithoutSolicitacaoInput = {
    create?: XOR<AprovacaoCreateWithoutSolicitacaoInput, AprovacaoUncheckedCreateWithoutSolicitacaoInput> | AprovacaoCreateWithoutSolicitacaoInput[] | AprovacaoUncheckedCreateWithoutSolicitacaoInput[]
    connectOrCreate?: AprovacaoCreateOrConnectWithoutSolicitacaoInput | AprovacaoCreateOrConnectWithoutSolicitacaoInput[]
    createMany?: AprovacaoCreateManySolicitacaoInputEnvelope
    connect?: AprovacaoWhereUniqueInput | AprovacaoWhereUniqueInput[]
  }

  export type CotacaoUncheckedCreateNestedManyWithoutSolicitacaoInput = {
    create?: XOR<CotacaoCreateWithoutSolicitacaoInput, CotacaoUncheckedCreateWithoutSolicitacaoInput> | CotacaoCreateWithoutSolicitacaoInput[] | CotacaoUncheckedCreateWithoutSolicitacaoInput[]
    connectOrCreate?: CotacaoCreateOrConnectWithoutSolicitacaoInput | CotacaoCreateOrConnectWithoutSolicitacaoInput[]
    createMany?: CotacaoCreateManySolicitacaoInputEnvelope
    connect?: CotacaoWhereUniqueInput | CotacaoWhereUniqueInput[]
  }

  export type PedidoCompraUncheckedCreateNestedManyWithoutSolicitacaoInput = {
    create?: XOR<PedidoCompraCreateWithoutSolicitacaoInput, PedidoCompraUncheckedCreateWithoutSolicitacaoInput> | PedidoCompraCreateWithoutSolicitacaoInput[] | PedidoCompraUncheckedCreateWithoutSolicitacaoInput[]
    connectOrCreate?: PedidoCompraCreateOrConnectWithoutSolicitacaoInput | PedidoCompraCreateOrConnectWithoutSolicitacaoInput[]
    createMany?: PedidoCompraCreateManySolicitacaoInputEnvelope
    connect?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
  }

  export type AnexoSolicitacaoUncheckedCreateNestedManyWithoutSolicitacaoInput = {
    create?: XOR<AnexoSolicitacaoCreateWithoutSolicitacaoInput, AnexoSolicitacaoUncheckedCreateWithoutSolicitacaoInput> | AnexoSolicitacaoCreateWithoutSolicitacaoInput[] | AnexoSolicitacaoUncheckedCreateWithoutSolicitacaoInput[]
    connectOrCreate?: AnexoSolicitacaoCreateOrConnectWithoutSolicitacaoInput | AnexoSolicitacaoCreateOrConnectWithoutSolicitacaoInput[]
    createMany?: AnexoSolicitacaoCreateManySolicitacaoInputEnvelope
    connect?: AnexoSolicitacaoWhereUniqueInput | AnexoSolicitacaoWhereUniqueInput[]
  }

  export type NullableDecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string | null
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type EnumStatusSolicitacaoFieldUpdateOperationsInput = {
    set?: $Enums.StatusSolicitacao
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type UsuarioUpdateOneRequiredWithoutSolicitacoes_criadasNestedInput = {
    create?: XOR<UsuarioCreateWithoutSolicitacoes_criadasInput, UsuarioUncheckedCreateWithoutSolicitacoes_criadasInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutSolicitacoes_criadasInput
    upsert?: UsuarioUpsertWithoutSolicitacoes_criadasInput
    connect?: UsuarioWhereUniqueInput
    update?: XOR<XOR<UsuarioUpdateToOneWithWhereWithoutSolicitacoes_criadasInput, UsuarioUpdateWithoutSolicitacoes_criadasInput>, UsuarioUncheckedUpdateWithoutSolicitacoes_criadasInput>
  }

  export type CentrosCustoUpdateOneRequiredWithoutSolicitacoesNestedInput = {
    create?: XOR<CentrosCustoCreateWithoutSolicitacoesInput, CentrosCustoUncheckedCreateWithoutSolicitacoesInput>
    connectOrCreate?: CentrosCustoCreateOrConnectWithoutSolicitacoesInput
    upsert?: CentrosCustoUpsertWithoutSolicitacoesInput
    connect?: CentrosCustoWhereUniqueInput
    update?: XOR<XOR<CentrosCustoUpdateToOneWithWhereWithoutSolicitacoesInput, CentrosCustoUpdateWithoutSolicitacoesInput>, CentrosCustoUncheckedUpdateWithoutSolicitacoesInput>
  }

  export type ItemSolicitacaoUpdateManyWithoutSolicitacaoNestedInput = {
    create?: XOR<ItemSolicitacaoCreateWithoutSolicitacaoInput, ItemSolicitacaoUncheckedCreateWithoutSolicitacaoInput> | ItemSolicitacaoCreateWithoutSolicitacaoInput[] | ItemSolicitacaoUncheckedCreateWithoutSolicitacaoInput[]
    connectOrCreate?: ItemSolicitacaoCreateOrConnectWithoutSolicitacaoInput | ItemSolicitacaoCreateOrConnectWithoutSolicitacaoInput[]
    upsert?: ItemSolicitacaoUpsertWithWhereUniqueWithoutSolicitacaoInput | ItemSolicitacaoUpsertWithWhereUniqueWithoutSolicitacaoInput[]
    createMany?: ItemSolicitacaoCreateManySolicitacaoInputEnvelope
    set?: ItemSolicitacaoWhereUniqueInput | ItemSolicitacaoWhereUniqueInput[]
    disconnect?: ItemSolicitacaoWhereUniqueInput | ItemSolicitacaoWhereUniqueInput[]
    delete?: ItemSolicitacaoWhereUniqueInput | ItemSolicitacaoWhereUniqueInput[]
    connect?: ItemSolicitacaoWhereUniqueInput | ItemSolicitacaoWhereUniqueInput[]
    update?: ItemSolicitacaoUpdateWithWhereUniqueWithoutSolicitacaoInput | ItemSolicitacaoUpdateWithWhereUniqueWithoutSolicitacaoInput[]
    updateMany?: ItemSolicitacaoUpdateManyWithWhereWithoutSolicitacaoInput | ItemSolicitacaoUpdateManyWithWhereWithoutSolicitacaoInput[]
    deleteMany?: ItemSolicitacaoScalarWhereInput | ItemSolicitacaoScalarWhereInput[]
  }

  export type AprovacaoUpdateManyWithoutSolicitacaoNestedInput = {
    create?: XOR<AprovacaoCreateWithoutSolicitacaoInput, AprovacaoUncheckedCreateWithoutSolicitacaoInput> | AprovacaoCreateWithoutSolicitacaoInput[] | AprovacaoUncheckedCreateWithoutSolicitacaoInput[]
    connectOrCreate?: AprovacaoCreateOrConnectWithoutSolicitacaoInput | AprovacaoCreateOrConnectWithoutSolicitacaoInput[]
    upsert?: AprovacaoUpsertWithWhereUniqueWithoutSolicitacaoInput | AprovacaoUpsertWithWhereUniqueWithoutSolicitacaoInput[]
    createMany?: AprovacaoCreateManySolicitacaoInputEnvelope
    set?: AprovacaoWhereUniqueInput | AprovacaoWhereUniqueInput[]
    disconnect?: AprovacaoWhereUniqueInput | AprovacaoWhereUniqueInput[]
    delete?: AprovacaoWhereUniqueInput | AprovacaoWhereUniqueInput[]
    connect?: AprovacaoWhereUniqueInput | AprovacaoWhereUniqueInput[]
    update?: AprovacaoUpdateWithWhereUniqueWithoutSolicitacaoInput | AprovacaoUpdateWithWhereUniqueWithoutSolicitacaoInput[]
    updateMany?: AprovacaoUpdateManyWithWhereWithoutSolicitacaoInput | AprovacaoUpdateManyWithWhereWithoutSolicitacaoInput[]
    deleteMany?: AprovacaoScalarWhereInput | AprovacaoScalarWhereInput[]
  }

  export type CotacaoUpdateManyWithoutSolicitacaoNestedInput = {
    create?: XOR<CotacaoCreateWithoutSolicitacaoInput, CotacaoUncheckedCreateWithoutSolicitacaoInput> | CotacaoCreateWithoutSolicitacaoInput[] | CotacaoUncheckedCreateWithoutSolicitacaoInput[]
    connectOrCreate?: CotacaoCreateOrConnectWithoutSolicitacaoInput | CotacaoCreateOrConnectWithoutSolicitacaoInput[]
    upsert?: CotacaoUpsertWithWhereUniqueWithoutSolicitacaoInput | CotacaoUpsertWithWhereUniqueWithoutSolicitacaoInput[]
    createMany?: CotacaoCreateManySolicitacaoInputEnvelope
    set?: CotacaoWhereUniqueInput | CotacaoWhereUniqueInput[]
    disconnect?: CotacaoWhereUniqueInput | CotacaoWhereUniqueInput[]
    delete?: CotacaoWhereUniqueInput | CotacaoWhereUniqueInput[]
    connect?: CotacaoWhereUniqueInput | CotacaoWhereUniqueInput[]
    update?: CotacaoUpdateWithWhereUniqueWithoutSolicitacaoInput | CotacaoUpdateWithWhereUniqueWithoutSolicitacaoInput[]
    updateMany?: CotacaoUpdateManyWithWhereWithoutSolicitacaoInput | CotacaoUpdateManyWithWhereWithoutSolicitacaoInput[]
    deleteMany?: CotacaoScalarWhereInput | CotacaoScalarWhereInput[]
  }

  export type PedidoCompraUpdateManyWithoutSolicitacaoNestedInput = {
    create?: XOR<PedidoCompraCreateWithoutSolicitacaoInput, PedidoCompraUncheckedCreateWithoutSolicitacaoInput> | PedidoCompraCreateWithoutSolicitacaoInput[] | PedidoCompraUncheckedCreateWithoutSolicitacaoInput[]
    connectOrCreate?: PedidoCompraCreateOrConnectWithoutSolicitacaoInput | PedidoCompraCreateOrConnectWithoutSolicitacaoInput[]
    upsert?: PedidoCompraUpsertWithWhereUniqueWithoutSolicitacaoInput | PedidoCompraUpsertWithWhereUniqueWithoutSolicitacaoInput[]
    createMany?: PedidoCompraCreateManySolicitacaoInputEnvelope
    set?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
    disconnect?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
    delete?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
    connect?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
    update?: PedidoCompraUpdateWithWhereUniqueWithoutSolicitacaoInput | PedidoCompraUpdateWithWhereUniqueWithoutSolicitacaoInput[]
    updateMany?: PedidoCompraUpdateManyWithWhereWithoutSolicitacaoInput | PedidoCompraUpdateManyWithWhereWithoutSolicitacaoInput[]
    deleteMany?: PedidoCompraScalarWhereInput | PedidoCompraScalarWhereInput[]
  }

  export type AnexoSolicitacaoUpdateManyWithoutSolicitacaoNestedInput = {
    create?: XOR<AnexoSolicitacaoCreateWithoutSolicitacaoInput, AnexoSolicitacaoUncheckedCreateWithoutSolicitacaoInput> | AnexoSolicitacaoCreateWithoutSolicitacaoInput[] | AnexoSolicitacaoUncheckedCreateWithoutSolicitacaoInput[]
    connectOrCreate?: AnexoSolicitacaoCreateOrConnectWithoutSolicitacaoInput | AnexoSolicitacaoCreateOrConnectWithoutSolicitacaoInput[]
    upsert?: AnexoSolicitacaoUpsertWithWhereUniqueWithoutSolicitacaoInput | AnexoSolicitacaoUpsertWithWhereUniqueWithoutSolicitacaoInput[]
    createMany?: AnexoSolicitacaoCreateManySolicitacaoInputEnvelope
    set?: AnexoSolicitacaoWhereUniqueInput | AnexoSolicitacaoWhereUniqueInput[]
    disconnect?: AnexoSolicitacaoWhereUniqueInput | AnexoSolicitacaoWhereUniqueInput[]
    delete?: AnexoSolicitacaoWhereUniqueInput | AnexoSolicitacaoWhereUniqueInput[]
    connect?: AnexoSolicitacaoWhereUniqueInput | AnexoSolicitacaoWhereUniqueInput[]
    update?: AnexoSolicitacaoUpdateWithWhereUniqueWithoutSolicitacaoInput | AnexoSolicitacaoUpdateWithWhereUniqueWithoutSolicitacaoInput[]
    updateMany?: AnexoSolicitacaoUpdateManyWithWhereWithoutSolicitacaoInput | AnexoSolicitacaoUpdateManyWithWhereWithoutSolicitacaoInput[]
    deleteMany?: AnexoSolicitacaoScalarWhereInput | AnexoSolicitacaoScalarWhereInput[]
  }

  export type ItemSolicitacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput = {
    create?: XOR<ItemSolicitacaoCreateWithoutSolicitacaoInput, ItemSolicitacaoUncheckedCreateWithoutSolicitacaoInput> | ItemSolicitacaoCreateWithoutSolicitacaoInput[] | ItemSolicitacaoUncheckedCreateWithoutSolicitacaoInput[]
    connectOrCreate?: ItemSolicitacaoCreateOrConnectWithoutSolicitacaoInput | ItemSolicitacaoCreateOrConnectWithoutSolicitacaoInput[]
    upsert?: ItemSolicitacaoUpsertWithWhereUniqueWithoutSolicitacaoInput | ItemSolicitacaoUpsertWithWhereUniqueWithoutSolicitacaoInput[]
    createMany?: ItemSolicitacaoCreateManySolicitacaoInputEnvelope
    set?: ItemSolicitacaoWhereUniqueInput | ItemSolicitacaoWhereUniqueInput[]
    disconnect?: ItemSolicitacaoWhereUniqueInput | ItemSolicitacaoWhereUniqueInput[]
    delete?: ItemSolicitacaoWhereUniqueInput | ItemSolicitacaoWhereUniqueInput[]
    connect?: ItemSolicitacaoWhereUniqueInput | ItemSolicitacaoWhereUniqueInput[]
    update?: ItemSolicitacaoUpdateWithWhereUniqueWithoutSolicitacaoInput | ItemSolicitacaoUpdateWithWhereUniqueWithoutSolicitacaoInput[]
    updateMany?: ItemSolicitacaoUpdateManyWithWhereWithoutSolicitacaoInput | ItemSolicitacaoUpdateManyWithWhereWithoutSolicitacaoInput[]
    deleteMany?: ItemSolicitacaoScalarWhereInput | ItemSolicitacaoScalarWhereInput[]
  }

  export type AprovacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput = {
    create?: XOR<AprovacaoCreateWithoutSolicitacaoInput, AprovacaoUncheckedCreateWithoutSolicitacaoInput> | AprovacaoCreateWithoutSolicitacaoInput[] | AprovacaoUncheckedCreateWithoutSolicitacaoInput[]
    connectOrCreate?: AprovacaoCreateOrConnectWithoutSolicitacaoInput | AprovacaoCreateOrConnectWithoutSolicitacaoInput[]
    upsert?: AprovacaoUpsertWithWhereUniqueWithoutSolicitacaoInput | AprovacaoUpsertWithWhereUniqueWithoutSolicitacaoInput[]
    createMany?: AprovacaoCreateManySolicitacaoInputEnvelope
    set?: AprovacaoWhereUniqueInput | AprovacaoWhereUniqueInput[]
    disconnect?: AprovacaoWhereUniqueInput | AprovacaoWhereUniqueInput[]
    delete?: AprovacaoWhereUniqueInput | AprovacaoWhereUniqueInput[]
    connect?: AprovacaoWhereUniqueInput | AprovacaoWhereUniqueInput[]
    update?: AprovacaoUpdateWithWhereUniqueWithoutSolicitacaoInput | AprovacaoUpdateWithWhereUniqueWithoutSolicitacaoInput[]
    updateMany?: AprovacaoUpdateManyWithWhereWithoutSolicitacaoInput | AprovacaoUpdateManyWithWhereWithoutSolicitacaoInput[]
    deleteMany?: AprovacaoScalarWhereInput | AprovacaoScalarWhereInput[]
  }

  export type CotacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput = {
    create?: XOR<CotacaoCreateWithoutSolicitacaoInput, CotacaoUncheckedCreateWithoutSolicitacaoInput> | CotacaoCreateWithoutSolicitacaoInput[] | CotacaoUncheckedCreateWithoutSolicitacaoInput[]
    connectOrCreate?: CotacaoCreateOrConnectWithoutSolicitacaoInput | CotacaoCreateOrConnectWithoutSolicitacaoInput[]
    upsert?: CotacaoUpsertWithWhereUniqueWithoutSolicitacaoInput | CotacaoUpsertWithWhereUniqueWithoutSolicitacaoInput[]
    createMany?: CotacaoCreateManySolicitacaoInputEnvelope
    set?: CotacaoWhereUniqueInput | CotacaoWhereUniqueInput[]
    disconnect?: CotacaoWhereUniqueInput | CotacaoWhereUniqueInput[]
    delete?: CotacaoWhereUniqueInput | CotacaoWhereUniqueInput[]
    connect?: CotacaoWhereUniqueInput | CotacaoWhereUniqueInput[]
    update?: CotacaoUpdateWithWhereUniqueWithoutSolicitacaoInput | CotacaoUpdateWithWhereUniqueWithoutSolicitacaoInput[]
    updateMany?: CotacaoUpdateManyWithWhereWithoutSolicitacaoInput | CotacaoUpdateManyWithWhereWithoutSolicitacaoInput[]
    deleteMany?: CotacaoScalarWhereInput | CotacaoScalarWhereInput[]
  }

  export type PedidoCompraUncheckedUpdateManyWithoutSolicitacaoNestedInput = {
    create?: XOR<PedidoCompraCreateWithoutSolicitacaoInput, PedidoCompraUncheckedCreateWithoutSolicitacaoInput> | PedidoCompraCreateWithoutSolicitacaoInput[] | PedidoCompraUncheckedCreateWithoutSolicitacaoInput[]
    connectOrCreate?: PedidoCompraCreateOrConnectWithoutSolicitacaoInput | PedidoCompraCreateOrConnectWithoutSolicitacaoInput[]
    upsert?: PedidoCompraUpsertWithWhereUniqueWithoutSolicitacaoInput | PedidoCompraUpsertWithWhereUniqueWithoutSolicitacaoInput[]
    createMany?: PedidoCompraCreateManySolicitacaoInputEnvelope
    set?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
    disconnect?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
    delete?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
    connect?: PedidoCompraWhereUniqueInput | PedidoCompraWhereUniqueInput[]
    update?: PedidoCompraUpdateWithWhereUniqueWithoutSolicitacaoInput | PedidoCompraUpdateWithWhereUniqueWithoutSolicitacaoInput[]
    updateMany?: PedidoCompraUpdateManyWithWhereWithoutSolicitacaoInput | PedidoCompraUpdateManyWithWhereWithoutSolicitacaoInput[]
    deleteMany?: PedidoCompraScalarWhereInput | PedidoCompraScalarWhereInput[]
  }

  export type AnexoSolicitacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput = {
    create?: XOR<AnexoSolicitacaoCreateWithoutSolicitacaoInput, AnexoSolicitacaoUncheckedCreateWithoutSolicitacaoInput> | AnexoSolicitacaoCreateWithoutSolicitacaoInput[] | AnexoSolicitacaoUncheckedCreateWithoutSolicitacaoInput[]
    connectOrCreate?: AnexoSolicitacaoCreateOrConnectWithoutSolicitacaoInput | AnexoSolicitacaoCreateOrConnectWithoutSolicitacaoInput[]
    upsert?: AnexoSolicitacaoUpsertWithWhereUniqueWithoutSolicitacaoInput | AnexoSolicitacaoUpsertWithWhereUniqueWithoutSolicitacaoInput[]
    createMany?: AnexoSolicitacaoCreateManySolicitacaoInputEnvelope
    set?: AnexoSolicitacaoWhereUniqueInput | AnexoSolicitacaoWhereUniqueInput[]
    disconnect?: AnexoSolicitacaoWhereUniqueInput | AnexoSolicitacaoWhereUniqueInput[]
    delete?: AnexoSolicitacaoWhereUniqueInput | AnexoSolicitacaoWhereUniqueInput[]
    connect?: AnexoSolicitacaoWhereUniqueInput | AnexoSolicitacaoWhereUniqueInput[]
    update?: AnexoSolicitacaoUpdateWithWhereUniqueWithoutSolicitacaoInput | AnexoSolicitacaoUpdateWithWhereUniqueWithoutSolicitacaoInput[]
    updateMany?: AnexoSolicitacaoUpdateManyWithWhereWithoutSolicitacaoInput | AnexoSolicitacaoUpdateManyWithWhereWithoutSolicitacaoInput[]
    deleteMany?: AnexoSolicitacaoScalarWhereInput | AnexoSolicitacaoScalarWhereInput[]
  }

  export type SolicitacaoCreateNestedOneWithoutItensInput = {
    create?: XOR<SolicitacaoCreateWithoutItensInput, SolicitacaoUncheckedCreateWithoutItensInput>
    connectOrCreate?: SolicitacaoCreateOrConnectWithoutItensInput
    connect?: SolicitacaoWhereUniqueInput
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type SolicitacaoUpdateOneRequiredWithoutItensNestedInput = {
    create?: XOR<SolicitacaoCreateWithoutItensInput, SolicitacaoUncheckedCreateWithoutItensInput>
    connectOrCreate?: SolicitacaoCreateOrConnectWithoutItensInput
    upsert?: SolicitacaoUpsertWithoutItensInput
    connect?: SolicitacaoWhereUniqueInput
    update?: XOR<XOR<SolicitacaoUpdateToOneWithWhereWithoutItensInput, SolicitacaoUpdateWithoutItensInput>, SolicitacaoUncheckedUpdateWithoutItensInput>
  }

  export type SolicitacaoCreateNestedOneWithoutAnexosInput = {
    create?: XOR<SolicitacaoCreateWithoutAnexosInput, SolicitacaoUncheckedCreateWithoutAnexosInput>
    connectOrCreate?: SolicitacaoCreateOrConnectWithoutAnexosInput
    connect?: SolicitacaoWhereUniqueInput
  }

  export type SolicitacaoUpdateOneRequiredWithoutAnexosNestedInput = {
    create?: XOR<SolicitacaoCreateWithoutAnexosInput, SolicitacaoUncheckedCreateWithoutAnexosInput>
    connectOrCreate?: SolicitacaoCreateOrConnectWithoutAnexosInput
    upsert?: SolicitacaoUpsertWithoutAnexosInput
    connect?: SolicitacaoWhereUniqueInput
    update?: XOR<XOR<SolicitacaoUpdateToOneWithWhereWithoutAnexosInput, SolicitacaoUpdateWithoutAnexosInput>, SolicitacaoUncheckedUpdateWithoutAnexosInput>
  }

  export type SolicitacaoCreateNestedOneWithoutAprovacoesInput = {
    create?: XOR<SolicitacaoCreateWithoutAprovacoesInput, SolicitacaoUncheckedCreateWithoutAprovacoesInput>
    connectOrCreate?: SolicitacaoCreateOrConnectWithoutAprovacoesInput
    connect?: SolicitacaoWhereUniqueInput
  }

  export type UsuarioCreateNestedOneWithoutAprovacoesInput = {
    create?: XOR<UsuarioCreateWithoutAprovacoesInput, UsuarioUncheckedCreateWithoutAprovacoesInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutAprovacoesInput
    connect?: UsuarioWhereUniqueInput
  }

  export type SolicitacaoUpdateOneRequiredWithoutAprovacoesNestedInput = {
    create?: XOR<SolicitacaoCreateWithoutAprovacoesInput, SolicitacaoUncheckedCreateWithoutAprovacoesInput>
    connectOrCreate?: SolicitacaoCreateOrConnectWithoutAprovacoesInput
    upsert?: SolicitacaoUpsertWithoutAprovacoesInput
    connect?: SolicitacaoWhereUniqueInput
    update?: XOR<XOR<SolicitacaoUpdateToOneWithWhereWithoutAprovacoesInput, SolicitacaoUpdateWithoutAprovacoesInput>, SolicitacaoUncheckedUpdateWithoutAprovacoesInput>
  }

  export type UsuarioUpdateOneRequiredWithoutAprovacoesNestedInput = {
    create?: XOR<UsuarioCreateWithoutAprovacoesInput, UsuarioUncheckedCreateWithoutAprovacoesInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutAprovacoesInput
    upsert?: UsuarioUpsertWithoutAprovacoesInput
    connect?: UsuarioWhereUniqueInput
    update?: XOR<XOR<UsuarioUpdateToOneWithWhereWithoutAprovacoesInput, UsuarioUpdateWithoutAprovacoesInput>, UsuarioUncheckedUpdateWithoutAprovacoesInput>
  }

  export type SolicitacaoCreateNestedOneWithoutCotacoesInput = {
    create?: XOR<SolicitacaoCreateWithoutCotacoesInput, SolicitacaoUncheckedCreateWithoutCotacoesInput>
    connectOrCreate?: SolicitacaoCreateOrConnectWithoutCotacoesInput
    connect?: SolicitacaoWhereUniqueInput
  }

  export type FornecedorCreateNestedOneWithoutCotacoesInput = {
    create?: XOR<FornecedorCreateWithoutCotacoesInput, FornecedorUncheckedCreateWithoutCotacoesInput>
    connectOrCreate?: FornecedorCreateOrConnectWithoutCotacoesInput
    connect?: FornecedorWhereUniqueInput
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type SolicitacaoUpdateOneRequiredWithoutCotacoesNestedInput = {
    create?: XOR<SolicitacaoCreateWithoutCotacoesInput, SolicitacaoUncheckedCreateWithoutCotacoesInput>
    connectOrCreate?: SolicitacaoCreateOrConnectWithoutCotacoesInput
    upsert?: SolicitacaoUpsertWithoutCotacoesInput
    connect?: SolicitacaoWhereUniqueInput
    update?: XOR<XOR<SolicitacaoUpdateToOneWithWhereWithoutCotacoesInput, SolicitacaoUpdateWithoutCotacoesInput>, SolicitacaoUncheckedUpdateWithoutCotacoesInput>
  }

  export type FornecedorUpdateOneRequiredWithoutCotacoesNestedInput = {
    create?: XOR<FornecedorCreateWithoutCotacoesInput, FornecedorUncheckedCreateWithoutCotacoesInput>
    connectOrCreate?: FornecedorCreateOrConnectWithoutCotacoesInput
    upsert?: FornecedorUpsertWithoutCotacoesInput
    connect?: FornecedorWhereUniqueInput
    update?: XOR<XOR<FornecedorUpdateToOneWithWhereWithoutCotacoesInput, FornecedorUpdateWithoutCotacoesInput>, FornecedorUncheckedUpdateWithoutCotacoesInput>
  }

  export type SolicitacaoCreateNestedOneWithoutPedidosInput = {
    create?: XOR<SolicitacaoCreateWithoutPedidosInput, SolicitacaoUncheckedCreateWithoutPedidosInput>
    connectOrCreate?: SolicitacaoCreateOrConnectWithoutPedidosInput
    connect?: SolicitacaoWhereUniqueInput
  }

  export type FornecedorCreateNestedOneWithoutPedidosInput = {
    create?: XOR<FornecedorCreateWithoutPedidosInput, FornecedorUncheckedCreateWithoutPedidosInput>
    connectOrCreate?: FornecedorCreateOrConnectWithoutPedidosInput
    connect?: FornecedorWhereUniqueInput
  }

  export type UsuarioCreateNestedOneWithoutPedidos_criadosInput = {
    create?: XOR<UsuarioCreateWithoutPedidos_criadosInput, UsuarioUncheckedCreateWithoutPedidos_criadosInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutPedidos_criadosInput
    connect?: UsuarioWhereUniqueInput
  }

  export type SolicitacaoUpdateOneRequiredWithoutPedidosNestedInput = {
    create?: XOR<SolicitacaoCreateWithoutPedidosInput, SolicitacaoUncheckedCreateWithoutPedidosInput>
    connectOrCreate?: SolicitacaoCreateOrConnectWithoutPedidosInput
    upsert?: SolicitacaoUpsertWithoutPedidosInput
    connect?: SolicitacaoWhereUniqueInput
    update?: XOR<XOR<SolicitacaoUpdateToOneWithWhereWithoutPedidosInput, SolicitacaoUpdateWithoutPedidosInput>, SolicitacaoUncheckedUpdateWithoutPedidosInput>
  }

  export type FornecedorUpdateOneRequiredWithoutPedidosNestedInput = {
    create?: XOR<FornecedorCreateWithoutPedidosInput, FornecedorUncheckedCreateWithoutPedidosInput>
    connectOrCreate?: FornecedorCreateOrConnectWithoutPedidosInput
    upsert?: FornecedorUpsertWithoutPedidosInput
    connect?: FornecedorWhereUniqueInput
    update?: XOR<XOR<FornecedorUpdateToOneWithWhereWithoutPedidosInput, FornecedorUpdateWithoutPedidosInput>, FornecedorUncheckedUpdateWithoutPedidosInput>
  }

  export type UsuarioUpdateOneRequiredWithoutPedidos_criadosNestedInput = {
    create?: XOR<UsuarioCreateWithoutPedidos_criadosInput, UsuarioUncheckedCreateWithoutPedidos_criadosInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutPedidos_criadosInput
    upsert?: UsuarioUpsertWithoutPedidos_criadosInput
    connect?: UsuarioWhereUniqueInput
    update?: XOR<XOR<UsuarioUpdateToOneWithWhereWithoutPedidos_criadosInput, UsuarioUpdateWithoutPedidos_criadosInput>, UsuarioUncheckedUpdateWithoutPedidos_criadosInput>
  }

  export type UsuarioCreateNestedOneWithoutAuth_logsInput = {
    create?: XOR<UsuarioCreateWithoutAuth_logsInput, UsuarioUncheckedCreateWithoutAuth_logsInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutAuth_logsInput
    connect?: UsuarioWhereUniqueInput
  }

  export type UsuarioUpdateOneWithoutAuth_logsNestedInput = {
    create?: XOR<UsuarioCreateWithoutAuth_logsInput, UsuarioUncheckedCreateWithoutAuth_logsInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutAuth_logsInput
    upsert?: UsuarioUpsertWithoutAuth_logsInput
    disconnect?: UsuarioWhereInput | boolean
    delete?: UsuarioWhereInput | boolean
    connect?: UsuarioWhereUniqueInput
    update?: XOR<XOR<UsuarioUpdateToOneWithWhereWithoutAuth_logsInput, UsuarioUpdateWithoutAuth_logsInput>, UsuarioUncheckedUpdateWithoutAuth_logsInput>
  }

  export type UsuarioCreateNestedOneWithoutArquivosInput = {
    create?: XOR<UsuarioCreateWithoutArquivosInput, UsuarioUncheckedCreateWithoutArquivosInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutArquivosInput
    connect?: UsuarioWhereUniqueInput
  }

  export type UsuarioUpdateOneWithoutArquivosNestedInput = {
    create?: XOR<UsuarioCreateWithoutArquivosInput, UsuarioUncheckedCreateWithoutArquivosInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutArquivosInput
    upsert?: UsuarioUpsertWithoutArquivosInput
    disconnect?: UsuarioWhereInput | boolean
    delete?: UsuarioWhereInput | boolean
    connect?: UsuarioWhereUniqueInput
    update?: XOR<XOR<UsuarioUpdateToOneWithWhereWithoutArquivosInput, UsuarioUpdateWithoutArquivosInput>, UsuarioUncheckedUpdateWithoutArquivosInput>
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

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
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

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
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

  export type NestedEnumRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[]
    notIn?: $Enums.Role[]
    not?: NestedEnumRoleFilter<$PrismaModel> | $Enums.Role
  }

  export type NestedEnumRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[]
    notIn?: $Enums.Role[]
    not?: NestedEnumRoleWithAggregatesFilter<$PrismaModel> | $Enums.Role
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRoleFilter<$PrismaModel>
    _max?: NestedEnumRoleFilter<$PrismaModel>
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

  export type NestedEnumStatusSolicitacaoFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusSolicitacao | EnumStatusSolicitacaoFieldRefInput<$PrismaModel>
    in?: $Enums.StatusSolicitacao[]
    notIn?: $Enums.StatusSolicitacao[]
    not?: NestedEnumStatusSolicitacaoFilter<$PrismaModel> | $Enums.StatusSolicitacao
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

  export type NestedEnumStatusSolicitacaoWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusSolicitacao | EnumStatusSolicitacaoFieldRefInput<$PrismaModel>
    in?: $Enums.StatusSolicitacao[]
    notIn?: $Enums.StatusSolicitacao[]
    not?: NestedEnumStatusSolicitacaoWithAggregatesFilter<$PrismaModel> | $Enums.StatusSolicitacao
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusSolicitacaoFilter<$PrismaModel>
    _max?: NestedEnumStatusSolicitacaoFilter<$PrismaModel>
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

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[]
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[]
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[]
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[]
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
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

  export type UsuarioCreateWithoutCentro_custoInput = {
    id?: string
    email: string
    nome_completo: string
    password_hash?: string | null
    telefone?: string | null
    departamento?: string | null
    papel?: $Enums.Role
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    solicitacoes_criadas?: SolicitacaoCreateNestedManyWithoutSolicitanteInput
    aprovacoes?: AprovacaoCreateNestedManyWithoutAprovadorInput
    pedidos_criados?: PedidoCompraCreateNestedManyWithoutCompradorInput
    auth_logs?: AuthLogCreateNestedManyWithoutUsuarioInput
    arquivos?: ArquivoCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioUncheckedCreateWithoutCentro_custoInput = {
    id?: string
    email: string
    nome_completo: string
    password_hash?: string | null
    telefone?: string | null
    departamento?: string | null
    papel?: $Enums.Role
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    solicitacoes_criadas?: SolicitacaoUncheckedCreateNestedManyWithoutSolicitanteInput
    aprovacoes?: AprovacaoUncheckedCreateNestedManyWithoutAprovadorInput
    pedidos_criados?: PedidoCompraUncheckedCreateNestedManyWithoutCompradorInput
    auth_logs?: AuthLogUncheckedCreateNestedManyWithoutUsuarioInput
    arquivos?: ArquivoUncheckedCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioCreateOrConnectWithoutCentro_custoInput = {
    where: UsuarioWhereUniqueInput
    create: XOR<UsuarioCreateWithoutCentro_custoInput, UsuarioUncheckedCreateWithoutCentro_custoInput>
  }

  export type UsuarioCreateManyCentro_custoInputEnvelope = {
    data: UsuarioCreateManyCentro_custoInput | UsuarioCreateManyCentro_custoInput[]
    skipDuplicates?: boolean
  }

  export type SolicitacaoCreateWithoutCentro_custoInput = {
    id?: string
    titulo: string
    descricao: string
    valor_estimado?: Decimal | DecimalJsLike | number | string | null
    prioridade?: string
    status?: $Enums.StatusSolicitacao
    justificativa?: string | null
    observacoes?: string | null
    data_necessidade?: Date | string | null
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    solicitante: UsuarioCreateNestedOneWithoutSolicitacoes_criadasInput
    itens?: ItemSolicitacaoCreateNestedManyWithoutSolicitacaoInput
    aprovacoes?: AprovacaoCreateNestedManyWithoutSolicitacaoInput
    cotacoes?: CotacaoCreateNestedManyWithoutSolicitacaoInput
    pedidos?: PedidoCompraCreateNestedManyWithoutSolicitacaoInput
    anexos?: AnexoSolicitacaoCreateNestedManyWithoutSolicitacaoInput
  }

  export type SolicitacaoUncheckedCreateWithoutCentro_custoInput = {
    id?: string
    titulo: string
    descricao: string
    valor_estimado?: Decimal | DecimalJsLike | number | string | null
    prioridade?: string
    status?: $Enums.StatusSolicitacao
    justificativa?: string | null
    observacoes?: string | null
    data_necessidade?: Date | string | null
    solicitante_id: string
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    itens?: ItemSolicitacaoUncheckedCreateNestedManyWithoutSolicitacaoInput
    aprovacoes?: AprovacaoUncheckedCreateNestedManyWithoutSolicitacaoInput
    cotacoes?: CotacaoUncheckedCreateNestedManyWithoutSolicitacaoInput
    pedidos?: PedidoCompraUncheckedCreateNestedManyWithoutSolicitacaoInput
    anexos?: AnexoSolicitacaoUncheckedCreateNestedManyWithoutSolicitacaoInput
  }

  export type SolicitacaoCreateOrConnectWithoutCentro_custoInput = {
    where: SolicitacaoWhereUniqueInput
    create: XOR<SolicitacaoCreateWithoutCentro_custoInput, SolicitacaoUncheckedCreateWithoutCentro_custoInput>
  }

  export type SolicitacaoCreateManyCentro_custoInputEnvelope = {
    data: SolicitacaoCreateManyCentro_custoInput | SolicitacaoCreateManyCentro_custoInput[]
    skipDuplicates?: boolean
  }

  export type UsuarioUpsertWithWhereUniqueWithoutCentro_custoInput = {
    where: UsuarioWhereUniqueInput
    update: XOR<UsuarioUpdateWithoutCentro_custoInput, UsuarioUncheckedUpdateWithoutCentro_custoInput>
    create: XOR<UsuarioCreateWithoutCentro_custoInput, UsuarioUncheckedCreateWithoutCentro_custoInput>
  }

  export type UsuarioUpdateWithWhereUniqueWithoutCentro_custoInput = {
    where: UsuarioWhereUniqueInput
    data: XOR<UsuarioUpdateWithoutCentro_custoInput, UsuarioUncheckedUpdateWithoutCentro_custoInput>
  }

  export type UsuarioUpdateManyWithWhereWithoutCentro_custoInput = {
    where: UsuarioScalarWhereInput
    data: XOR<UsuarioUpdateManyMutationInput, UsuarioUncheckedUpdateManyWithoutCentro_custoInput>
  }

  export type UsuarioScalarWhereInput = {
    AND?: UsuarioScalarWhereInput | UsuarioScalarWhereInput[]
    OR?: UsuarioScalarWhereInput[]
    NOT?: UsuarioScalarWhereInput | UsuarioScalarWhereInput[]
    id?: StringFilter<"Usuario"> | string
    email?: StringFilter<"Usuario"> | string
    nome_completo?: StringFilter<"Usuario"> | string
    password_hash?: StringNullableFilter<"Usuario"> | string | null
    telefone?: StringNullableFilter<"Usuario"> | string | null
    departamento?: StringNullableFilter<"Usuario"> | string | null
    papel?: EnumRoleFilter<"Usuario"> | $Enums.Role
    centro_custo_id?: StringFilter<"Usuario"> | string
    ativo?: BoolFilter<"Usuario"> | boolean
    data_criacao?: DateTimeFilter<"Usuario"> | Date | string
    data_atualizacao?: DateTimeFilter<"Usuario"> | Date | string
  }

  export type SolicitacaoUpsertWithWhereUniqueWithoutCentro_custoInput = {
    where: SolicitacaoWhereUniqueInput
    update: XOR<SolicitacaoUpdateWithoutCentro_custoInput, SolicitacaoUncheckedUpdateWithoutCentro_custoInput>
    create: XOR<SolicitacaoCreateWithoutCentro_custoInput, SolicitacaoUncheckedCreateWithoutCentro_custoInput>
  }

  export type SolicitacaoUpdateWithWhereUniqueWithoutCentro_custoInput = {
    where: SolicitacaoWhereUniqueInput
    data: XOR<SolicitacaoUpdateWithoutCentro_custoInput, SolicitacaoUncheckedUpdateWithoutCentro_custoInput>
  }

  export type SolicitacaoUpdateManyWithWhereWithoutCentro_custoInput = {
    where: SolicitacaoScalarWhereInput
    data: XOR<SolicitacaoUpdateManyMutationInput, SolicitacaoUncheckedUpdateManyWithoutCentro_custoInput>
  }

  export type SolicitacaoScalarWhereInput = {
    AND?: SolicitacaoScalarWhereInput | SolicitacaoScalarWhereInput[]
    OR?: SolicitacaoScalarWhereInput[]
    NOT?: SolicitacaoScalarWhereInput | SolicitacaoScalarWhereInput[]
    id?: StringFilter<"Solicitacao"> | string
    titulo?: StringFilter<"Solicitacao"> | string
    descricao?: StringFilter<"Solicitacao"> | string
    valor_estimado?: DecimalNullableFilter<"Solicitacao"> | Decimal | DecimalJsLike | number | string | null
    prioridade?: StringFilter<"Solicitacao"> | string
    status?: EnumStatusSolicitacaoFilter<"Solicitacao"> | $Enums.StatusSolicitacao
    justificativa?: StringNullableFilter<"Solicitacao"> | string | null
    observacoes?: StringNullableFilter<"Solicitacao"> | string | null
    data_necessidade?: DateTimeNullableFilter<"Solicitacao"> | Date | string | null
    solicitante_id?: StringFilter<"Solicitacao"> | string
    centro_custo_id?: StringFilter<"Solicitacao"> | string
    data_criacao?: DateTimeFilter<"Solicitacao"> | Date | string
    data_atualizacao?: DateTimeFilter<"Solicitacao"> | Date | string
  }

  export type CentrosCustoCreateWithoutUsuariosInput = {
    id?: string
    codigo: string
    nome: string
    descricao?: string | null
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    solicitacoes?: SolicitacaoCreateNestedManyWithoutCentro_custoInput
  }

  export type CentrosCustoUncheckedCreateWithoutUsuariosInput = {
    id?: string
    codigo: string
    nome: string
    descricao?: string | null
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    solicitacoes?: SolicitacaoUncheckedCreateNestedManyWithoutCentro_custoInput
  }

  export type CentrosCustoCreateOrConnectWithoutUsuariosInput = {
    where: CentrosCustoWhereUniqueInput
    create: XOR<CentrosCustoCreateWithoutUsuariosInput, CentrosCustoUncheckedCreateWithoutUsuariosInput>
  }

  export type SolicitacaoCreateWithoutSolicitanteInput = {
    id?: string
    titulo: string
    descricao: string
    valor_estimado?: Decimal | DecimalJsLike | number | string | null
    prioridade?: string
    status?: $Enums.StatusSolicitacao
    justificativa?: string | null
    observacoes?: string | null
    data_necessidade?: Date | string | null
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    centro_custo: CentrosCustoCreateNestedOneWithoutSolicitacoesInput
    itens?: ItemSolicitacaoCreateNestedManyWithoutSolicitacaoInput
    aprovacoes?: AprovacaoCreateNestedManyWithoutSolicitacaoInput
    cotacoes?: CotacaoCreateNestedManyWithoutSolicitacaoInput
    pedidos?: PedidoCompraCreateNestedManyWithoutSolicitacaoInput
    anexos?: AnexoSolicitacaoCreateNestedManyWithoutSolicitacaoInput
  }

  export type SolicitacaoUncheckedCreateWithoutSolicitanteInput = {
    id?: string
    titulo: string
    descricao: string
    valor_estimado?: Decimal | DecimalJsLike | number | string | null
    prioridade?: string
    status?: $Enums.StatusSolicitacao
    justificativa?: string | null
    observacoes?: string | null
    data_necessidade?: Date | string | null
    centro_custo_id: string
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    itens?: ItemSolicitacaoUncheckedCreateNestedManyWithoutSolicitacaoInput
    aprovacoes?: AprovacaoUncheckedCreateNestedManyWithoutSolicitacaoInput
    cotacoes?: CotacaoUncheckedCreateNestedManyWithoutSolicitacaoInput
    pedidos?: PedidoCompraUncheckedCreateNestedManyWithoutSolicitacaoInput
    anexos?: AnexoSolicitacaoUncheckedCreateNestedManyWithoutSolicitacaoInput
  }

  export type SolicitacaoCreateOrConnectWithoutSolicitanteInput = {
    where: SolicitacaoWhereUniqueInput
    create: XOR<SolicitacaoCreateWithoutSolicitanteInput, SolicitacaoUncheckedCreateWithoutSolicitanteInput>
  }

  export type SolicitacaoCreateManySolicitanteInputEnvelope = {
    data: SolicitacaoCreateManySolicitanteInput | SolicitacaoCreateManySolicitanteInput[]
    skipDuplicates?: boolean
  }

  export type AprovacaoCreateWithoutAprovadorInput = {
    id?: string
    status: string
    comentarios?: string | null
    data_aprovacao?: Date | string | null
    data_criacao?: Date | string
    solicitacao: SolicitacaoCreateNestedOneWithoutAprovacoesInput
  }

  export type AprovacaoUncheckedCreateWithoutAprovadorInput = {
    id?: string
    solicitacao_id: string
    status: string
    comentarios?: string | null
    data_aprovacao?: Date | string | null
    data_criacao?: Date | string
  }

  export type AprovacaoCreateOrConnectWithoutAprovadorInput = {
    where: AprovacaoWhereUniqueInput
    create: XOR<AprovacaoCreateWithoutAprovadorInput, AprovacaoUncheckedCreateWithoutAprovadorInput>
  }

  export type AprovacaoCreateManyAprovadorInputEnvelope = {
    data: AprovacaoCreateManyAprovadorInput | AprovacaoCreateManyAprovadorInput[]
    skipDuplicates?: boolean
  }

  export type PedidoCompraCreateWithoutCompradorInput = {
    id?: string
    numero_pedido: string
    valor_total: Decimal | DecimalJsLike | number | string
    status?: string
    data_emissao?: Date | string
    data_entrega_prevista?: Date | string | null
    observacoes?: string | null
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    solicitacao: SolicitacaoCreateNestedOneWithoutPedidosInput
    fornecedor: FornecedorCreateNestedOneWithoutPedidosInput
  }

  export type PedidoCompraUncheckedCreateWithoutCompradorInput = {
    id?: string
    numero_pedido: string
    solicitacao_id: string
    fornecedor_id: string
    valor_total: Decimal | DecimalJsLike | number | string
    status?: string
    data_emissao?: Date | string
    data_entrega_prevista?: Date | string | null
    observacoes?: string | null
    data_criacao?: Date | string
    data_atualizacao?: Date | string
  }

  export type PedidoCompraCreateOrConnectWithoutCompradorInput = {
    where: PedidoCompraWhereUniqueInput
    create: XOR<PedidoCompraCreateWithoutCompradorInput, PedidoCompraUncheckedCreateWithoutCompradorInput>
  }

  export type PedidoCompraCreateManyCompradorInputEnvelope = {
    data: PedidoCompraCreateManyCompradorInput | PedidoCompraCreateManyCompradorInput[]
    skipDuplicates?: boolean
  }

  export type AuthLogCreateWithoutUsuarioInput = {
    id?: string
    evento: string
    ip_address?: string | null
    user_agent?: string | null
    detalhes?: string | null
    data_evento?: Date | string
  }

  export type AuthLogUncheckedCreateWithoutUsuarioInput = {
    id?: string
    evento: string
    ip_address?: string | null
    user_agent?: string | null
    detalhes?: string | null
    data_evento?: Date | string
  }

  export type AuthLogCreateOrConnectWithoutUsuarioInput = {
    where: AuthLogWhereUniqueInput
    create: XOR<AuthLogCreateWithoutUsuarioInput, AuthLogUncheckedCreateWithoutUsuarioInput>
  }

  export type AuthLogCreateManyUsuarioInputEnvelope = {
    data: AuthLogCreateManyUsuarioInput | AuthLogCreateManyUsuarioInput[]
    skipDuplicates?: boolean
  }

  export type ArquivoCreateWithoutUsuarioInput = {
    id?: string
    nome_original: string
    nome_arquivo: string
    tipo_mime: string
    tamanho: number
    caminho_arquivo: string
    url_acesso: string
    data_upload?: Date | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    publico?: boolean
  }

  export type ArquivoUncheckedCreateWithoutUsuarioInput = {
    id?: string
    nome_original: string
    nome_arquivo: string
    tipo_mime: string
    tamanho: number
    caminho_arquivo: string
    url_acesso: string
    data_upload?: Date | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    publico?: boolean
  }

  export type ArquivoCreateOrConnectWithoutUsuarioInput = {
    where: ArquivoWhereUniqueInput
    create: XOR<ArquivoCreateWithoutUsuarioInput, ArquivoUncheckedCreateWithoutUsuarioInput>
  }

  export type ArquivoCreateManyUsuarioInputEnvelope = {
    data: ArquivoCreateManyUsuarioInput | ArquivoCreateManyUsuarioInput[]
    skipDuplicates?: boolean
  }

  export type CentrosCustoUpsertWithoutUsuariosInput = {
    update: XOR<CentrosCustoUpdateWithoutUsuariosInput, CentrosCustoUncheckedUpdateWithoutUsuariosInput>
    create: XOR<CentrosCustoCreateWithoutUsuariosInput, CentrosCustoUncheckedCreateWithoutUsuariosInput>
    where?: CentrosCustoWhereInput
  }

  export type CentrosCustoUpdateToOneWithWhereWithoutUsuariosInput = {
    where?: CentrosCustoWhereInput
    data: XOR<CentrosCustoUpdateWithoutUsuariosInput, CentrosCustoUncheckedUpdateWithoutUsuariosInput>
  }

  export type CentrosCustoUpdateWithoutUsuariosInput = {
    id?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    descricao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    solicitacoes?: SolicitacaoUpdateManyWithoutCentro_custoNestedInput
  }

  export type CentrosCustoUncheckedUpdateWithoutUsuariosInput = {
    id?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    descricao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    solicitacoes?: SolicitacaoUncheckedUpdateManyWithoutCentro_custoNestedInput
  }

  export type SolicitacaoUpsertWithWhereUniqueWithoutSolicitanteInput = {
    where: SolicitacaoWhereUniqueInput
    update: XOR<SolicitacaoUpdateWithoutSolicitanteInput, SolicitacaoUncheckedUpdateWithoutSolicitanteInput>
    create: XOR<SolicitacaoCreateWithoutSolicitanteInput, SolicitacaoUncheckedCreateWithoutSolicitanteInput>
  }

  export type SolicitacaoUpdateWithWhereUniqueWithoutSolicitanteInput = {
    where: SolicitacaoWhereUniqueInput
    data: XOR<SolicitacaoUpdateWithoutSolicitanteInput, SolicitacaoUncheckedUpdateWithoutSolicitanteInput>
  }

  export type SolicitacaoUpdateManyWithWhereWithoutSolicitanteInput = {
    where: SolicitacaoScalarWhereInput
    data: XOR<SolicitacaoUpdateManyMutationInput, SolicitacaoUncheckedUpdateManyWithoutSolicitanteInput>
  }

  export type AprovacaoUpsertWithWhereUniqueWithoutAprovadorInput = {
    where: AprovacaoWhereUniqueInput
    update: XOR<AprovacaoUpdateWithoutAprovadorInput, AprovacaoUncheckedUpdateWithoutAprovadorInput>
    create: XOR<AprovacaoCreateWithoutAprovadorInput, AprovacaoUncheckedCreateWithoutAprovadorInput>
  }

  export type AprovacaoUpdateWithWhereUniqueWithoutAprovadorInput = {
    where: AprovacaoWhereUniqueInput
    data: XOR<AprovacaoUpdateWithoutAprovadorInput, AprovacaoUncheckedUpdateWithoutAprovadorInput>
  }

  export type AprovacaoUpdateManyWithWhereWithoutAprovadorInput = {
    where: AprovacaoScalarWhereInput
    data: XOR<AprovacaoUpdateManyMutationInput, AprovacaoUncheckedUpdateManyWithoutAprovadorInput>
  }

  export type AprovacaoScalarWhereInput = {
    AND?: AprovacaoScalarWhereInput | AprovacaoScalarWhereInput[]
    OR?: AprovacaoScalarWhereInput[]
    NOT?: AprovacaoScalarWhereInput | AprovacaoScalarWhereInput[]
    id?: StringFilter<"Aprovacao"> | string
    solicitacao_id?: StringFilter<"Aprovacao"> | string
    aprovador_id?: StringFilter<"Aprovacao"> | string
    status?: StringFilter<"Aprovacao"> | string
    comentarios?: StringNullableFilter<"Aprovacao"> | string | null
    data_aprovacao?: DateTimeNullableFilter<"Aprovacao"> | Date | string | null
    data_criacao?: DateTimeFilter<"Aprovacao"> | Date | string
  }

  export type PedidoCompraUpsertWithWhereUniqueWithoutCompradorInput = {
    where: PedidoCompraWhereUniqueInput
    update: XOR<PedidoCompraUpdateWithoutCompradorInput, PedidoCompraUncheckedUpdateWithoutCompradorInput>
    create: XOR<PedidoCompraCreateWithoutCompradorInput, PedidoCompraUncheckedCreateWithoutCompradorInput>
  }

  export type PedidoCompraUpdateWithWhereUniqueWithoutCompradorInput = {
    where: PedidoCompraWhereUniqueInput
    data: XOR<PedidoCompraUpdateWithoutCompradorInput, PedidoCompraUncheckedUpdateWithoutCompradorInput>
  }

  export type PedidoCompraUpdateManyWithWhereWithoutCompradorInput = {
    where: PedidoCompraScalarWhereInput
    data: XOR<PedidoCompraUpdateManyMutationInput, PedidoCompraUncheckedUpdateManyWithoutCompradorInput>
  }

  export type PedidoCompraScalarWhereInput = {
    AND?: PedidoCompraScalarWhereInput | PedidoCompraScalarWhereInput[]
    OR?: PedidoCompraScalarWhereInput[]
    NOT?: PedidoCompraScalarWhereInput | PedidoCompraScalarWhereInput[]
    id?: StringFilter<"PedidoCompra"> | string
    numero_pedido?: StringFilter<"PedidoCompra"> | string
    solicitacao_id?: StringFilter<"PedidoCompra"> | string
    fornecedor_id?: StringFilter<"PedidoCompra"> | string
    comprador_id?: StringFilter<"PedidoCompra"> | string
    valor_total?: DecimalFilter<"PedidoCompra"> | Decimal | DecimalJsLike | number | string
    status?: StringFilter<"PedidoCompra"> | string
    data_emissao?: DateTimeFilter<"PedidoCompra"> | Date | string
    data_entrega_prevista?: DateTimeNullableFilter<"PedidoCompra"> | Date | string | null
    observacoes?: StringNullableFilter<"PedidoCompra"> | string | null
    data_criacao?: DateTimeFilter<"PedidoCompra"> | Date | string
    data_atualizacao?: DateTimeFilter<"PedidoCompra"> | Date | string
  }

  export type AuthLogUpsertWithWhereUniqueWithoutUsuarioInput = {
    where: AuthLogWhereUniqueInput
    update: XOR<AuthLogUpdateWithoutUsuarioInput, AuthLogUncheckedUpdateWithoutUsuarioInput>
    create: XOR<AuthLogCreateWithoutUsuarioInput, AuthLogUncheckedCreateWithoutUsuarioInput>
  }

  export type AuthLogUpdateWithWhereUniqueWithoutUsuarioInput = {
    where: AuthLogWhereUniqueInput
    data: XOR<AuthLogUpdateWithoutUsuarioInput, AuthLogUncheckedUpdateWithoutUsuarioInput>
  }

  export type AuthLogUpdateManyWithWhereWithoutUsuarioInput = {
    where: AuthLogScalarWhereInput
    data: XOR<AuthLogUpdateManyMutationInput, AuthLogUncheckedUpdateManyWithoutUsuarioInput>
  }

  export type AuthLogScalarWhereInput = {
    AND?: AuthLogScalarWhereInput | AuthLogScalarWhereInput[]
    OR?: AuthLogScalarWhereInput[]
    NOT?: AuthLogScalarWhereInput | AuthLogScalarWhereInput[]
    id?: StringFilter<"AuthLog"> | string
    usuario_id?: StringNullableFilter<"AuthLog"> | string | null
    evento?: StringFilter<"AuthLog"> | string
    ip_address?: StringNullableFilter<"AuthLog"> | string | null
    user_agent?: StringNullableFilter<"AuthLog"> | string | null
    detalhes?: StringNullableFilter<"AuthLog"> | string | null
    data_evento?: DateTimeFilter<"AuthLog"> | Date | string
  }

  export type ArquivoUpsertWithWhereUniqueWithoutUsuarioInput = {
    where: ArquivoWhereUniqueInput
    update: XOR<ArquivoUpdateWithoutUsuarioInput, ArquivoUncheckedUpdateWithoutUsuarioInput>
    create: XOR<ArquivoCreateWithoutUsuarioInput, ArquivoUncheckedCreateWithoutUsuarioInput>
  }

  export type ArquivoUpdateWithWhereUniqueWithoutUsuarioInput = {
    where: ArquivoWhereUniqueInput
    data: XOR<ArquivoUpdateWithoutUsuarioInput, ArquivoUncheckedUpdateWithoutUsuarioInput>
  }

  export type ArquivoUpdateManyWithWhereWithoutUsuarioInput = {
    where: ArquivoScalarWhereInput
    data: XOR<ArquivoUpdateManyMutationInput, ArquivoUncheckedUpdateManyWithoutUsuarioInput>
  }

  export type ArquivoScalarWhereInput = {
    AND?: ArquivoScalarWhereInput | ArquivoScalarWhereInput[]
    OR?: ArquivoScalarWhereInput[]
    NOT?: ArquivoScalarWhereInput | ArquivoScalarWhereInput[]
    id?: StringFilter<"Arquivo"> | string
    nome_original?: StringFilter<"Arquivo"> | string
    nome_arquivo?: StringFilter<"Arquivo"> | string
    tipo_mime?: StringFilter<"Arquivo"> | string
    tamanho?: IntFilter<"Arquivo"> | number
    caminho_arquivo?: StringFilter<"Arquivo"> | string
    url_acesso?: StringFilter<"Arquivo"> | string
    data_upload?: DateTimeFilter<"Arquivo"> | Date | string
    metadata?: JsonNullableFilter<"Arquivo">
    publico?: BoolFilter<"Arquivo"> | boolean
    usuario_upload?: StringNullableFilter<"Arquivo"> | string | null
  }

  export type CotacaoCreateWithoutFornecedorInput = {
    id?: string
    valor_total: Decimal | DecimalJsLike | number | string
    prazo_entrega: number
    condicoes_pagamento?: string | null
    validade_proposta?: Date | string | null
    observacoes?: string | null
    is_vencedora?: boolean
    data_criacao?: Date | string
    solicitacao: SolicitacaoCreateNestedOneWithoutCotacoesInput
  }

  export type CotacaoUncheckedCreateWithoutFornecedorInput = {
    id?: string
    solicitacao_id: string
    valor_total: Decimal | DecimalJsLike | number | string
    prazo_entrega: number
    condicoes_pagamento?: string | null
    validade_proposta?: Date | string | null
    observacoes?: string | null
    is_vencedora?: boolean
    data_criacao?: Date | string
  }

  export type CotacaoCreateOrConnectWithoutFornecedorInput = {
    where: CotacaoWhereUniqueInput
    create: XOR<CotacaoCreateWithoutFornecedorInput, CotacaoUncheckedCreateWithoutFornecedorInput>
  }

  export type CotacaoCreateManyFornecedorInputEnvelope = {
    data: CotacaoCreateManyFornecedorInput | CotacaoCreateManyFornecedorInput[]
    skipDuplicates?: boolean
  }

  export type PedidoCompraCreateWithoutFornecedorInput = {
    id?: string
    numero_pedido: string
    valor_total: Decimal | DecimalJsLike | number | string
    status?: string
    data_emissao?: Date | string
    data_entrega_prevista?: Date | string | null
    observacoes?: string | null
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    solicitacao: SolicitacaoCreateNestedOneWithoutPedidosInput
    comprador: UsuarioCreateNestedOneWithoutPedidos_criadosInput
  }

  export type PedidoCompraUncheckedCreateWithoutFornecedorInput = {
    id?: string
    numero_pedido: string
    solicitacao_id: string
    comprador_id: string
    valor_total: Decimal | DecimalJsLike | number | string
    status?: string
    data_emissao?: Date | string
    data_entrega_prevista?: Date | string | null
    observacoes?: string | null
    data_criacao?: Date | string
    data_atualizacao?: Date | string
  }

  export type PedidoCompraCreateOrConnectWithoutFornecedorInput = {
    where: PedidoCompraWhereUniqueInput
    create: XOR<PedidoCompraCreateWithoutFornecedorInput, PedidoCompraUncheckedCreateWithoutFornecedorInput>
  }

  export type PedidoCompraCreateManyFornecedorInputEnvelope = {
    data: PedidoCompraCreateManyFornecedorInput | PedidoCompraCreateManyFornecedorInput[]
    skipDuplicates?: boolean
  }

  export type CotacaoUpsertWithWhereUniqueWithoutFornecedorInput = {
    where: CotacaoWhereUniqueInput
    update: XOR<CotacaoUpdateWithoutFornecedorInput, CotacaoUncheckedUpdateWithoutFornecedorInput>
    create: XOR<CotacaoCreateWithoutFornecedorInput, CotacaoUncheckedCreateWithoutFornecedorInput>
  }

  export type CotacaoUpdateWithWhereUniqueWithoutFornecedorInput = {
    where: CotacaoWhereUniqueInput
    data: XOR<CotacaoUpdateWithoutFornecedorInput, CotacaoUncheckedUpdateWithoutFornecedorInput>
  }

  export type CotacaoUpdateManyWithWhereWithoutFornecedorInput = {
    where: CotacaoScalarWhereInput
    data: XOR<CotacaoUpdateManyMutationInput, CotacaoUncheckedUpdateManyWithoutFornecedorInput>
  }

  export type CotacaoScalarWhereInput = {
    AND?: CotacaoScalarWhereInput | CotacaoScalarWhereInput[]
    OR?: CotacaoScalarWhereInput[]
    NOT?: CotacaoScalarWhereInput | CotacaoScalarWhereInput[]
    id?: StringFilter<"Cotacao"> | string
    solicitacao_id?: StringFilter<"Cotacao"> | string
    fornecedor_id?: StringFilter<"Cotacao"> | string
    valor_total?: DecimalFilter<"Cotacao"> | Decimal | DecimalJsLike | number | string
    prazo_entrega?: IntFilter<"Cotacao"> | number
    condicoes_pagamento?: StringNullableFilter<"Cotacao"> | string | null
    validade_proposta?: DateTimeNullableFilter<"Cotacao"> | Date | string | null
    observacoes?: StringNullableFilter<"Cotacao"> | string | null
    is_vencedora?: BoolFilter<"Cotacao"> | boolean
    data_criacao?: DateTimeFilter<"Cotacao"> | Date | string
  }

  export type PedidoCompraUpsertWithWhereUniqueWithoutFornecedorInput = {
    where: PedidoCompraWhereUniqueInput
    update: XOR<PedidoCompraUpdateWithoutFornecedorInput, PedidoCompraUncheckedUpdateWithoutFornecedorInput>
    create: XOR<PedidoCompraCreateWithoutFornecedorInput, PedidoCompraUncheckedCreateWithoutFornecedorInput>
  }

  export type PedidoCompraUpdateWithWhereUniqueWithoutFornecedorInput = {
    where: PedidoCompraWhereUniqueInput
    data: XOR<PedidoCompraUpdateWithoutFornecedorInput, PedidoCompraUncheckedUpdateWithoutFornecedorInput>
  }

  export type PedidoCompraUpdateManyWithWhereWithoutFornecedorInput = {
    where: PedidoCompraScalarWhereInput
    data: XOR<PedidoCompraUpdateManyMutationInput, PedidoCompraUncheckedUpdateManyWithoutFornecedorInput>
  }

  export type UsuarioCreateWithoutSolicitacoes_criadasInput = {
    id?: string
    email: string
    nome_completo: string
    password_hash?: string | null
    telefone?: string | null
    departamento?: string | null
    papel?: $Enums.Role
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    centro_custo: CentrosCustoCreateNestedOneWithoutUsuariosInput
    aprovacoes?: AprovacaoCreateNestedManyWithoutAprovadorInput
    pedidos_criados?: PedidoCompraCreateNestedManyWithoutCompradorInput
    auth_logs?: AuthLogCreateNestedManyWithoutUsuarioInput
    arquivos?: ArquivoCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioUncheckedCreateWithoutSolicitacoes_criadasInput = {
    id?: string
    email: string
    nome_completo: string
    password_hash?: string | null
    telefone?: string | null
    departamento?: string | null
    papel?: $Enums.Role
    centro_custo_id: string
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    aprovacoes?: AprovacaoUncheckedCreateNestedManyWithoutAprovadorInput
    pedidos_criados?: PedidoCompraUncheckedCreateNestedManyWithoutCompradorInput
    auth_logs?: AuthLogUncheckedCreateNestedManyWithoutUsuarioInput
    arquivos?: ArquivoUncheckedCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioCreateOrConnectWithoutSolicitacoes_criadasInput = {
    where: UsuarioWhereUniqueInput
    create: XOR<UsuarioCreateWithoutSolicitacoes_criadasInput, UsuarioUncheckedCreateWithoutSolicitacoes_criadasInput>
  }

  export type CentrosCustoCreateWithoutSolicitacoesInput = {
    id?: string
    codigo: string
    nome: string
    descricao?: string | null
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    usuarios?: UsuarioCreateNestedManyWithoutCentro_custoInput
  }

  export type CentrosCustoUncheckedCreateWithoutSolicitacoesInput = {
    id?: string
    codigo: string
    nome: string
    descricao?: string | null
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    usuarios?: UsuarioUncheckedCreateNestedManyWithoutCentro_custoInput
  }

  export type CentrosCustoCreateOrConnectWithoutSolicitacoesInput = {
    where: CentrosCustoWhereUniqueInput
    create: XOR<CentrosCustoCreateWithoutSolicitacoesInput, CentrosCustoUncheckedCreateWithoutSolicitacoesInput>
  }

  export type ItemSolicitacaoCreateWithoutSolicitacaoInput = {
    id?: string
    descricao_item: string
    quantidade: number
    unidade_medida: string
    valor_unitario?: Decimal | DecimalJsLike | number | string | null
    especificacoes?: string | null
    marca_preferencial?: string | null
    data_criacao?: Date | string
  }

  export type ItemSolicitacaoUncheckedCreateWithoutSolicitacaoInput = {
    id?: string
    descricao_item: string
    quantidade: number
    unidade_medida: string
    valor_unitario?: Decimal | DecimalJsLike | number | string | null
    especificacoes?: string | null
    marca_preferencial?: string | null
    data_criacao?: Date | string
  }

  export type ItemSolicitacaoCreateOrConnectWithoutSolicitacaoInput = {
    where: ItemSolicitacaoWhereUniqueInput
    create: XOR<ItemSolicitacaoCreateWithoutSolicitacaoInput, ItemSolicitacaoUncheckedCreateWithoutSolicitacaoInput>
  }

  export type ItemSolicitacaoCreateManySolicitacaoInputEnvelope = {
    data: ItemSolicitacaoCreateManySolicitacaoInput | ItemSolicitacaoCreateManySolicitacaoInput[]
    skipDuplicates?: boolean
  }

  export type AprovacaoCreateWithoutSolicitacaoInput = {
    id?: string
    status: string
    comentarios?: string | null
    data_aprovacao?: Date | string | null
    data_criacao?: Date | string
    aprovador: UsuarioCreateNestedOneWithoutAprovacoesInput
  }

  export type AprovacaoUncheckedCreateWithoutSolicitacaoInput = {
    id?: string
    aprovador_id: string
    status: string
    comentarios?: string | null
    data_aprovacao?: Date | string | null
    data_criacao?: Date | string
  }

  export type AprovacaoCreateOrConnectWithoutSolicitacaoInput = {
    where: AprovacaoWhereUniqueInput
    create: XOR<AprovacaoCreateWithoutSolicitacaoInput, AprovacaoUncheckedCreateWithoutSolicitacaoInput>
  }

  export type AprovacaoCreateManySolicitacaoInputEnvelope = {
    data: AprovacaoCreateManySolicitacaoInput | AprovacaoCreateManySolicitacaoInput[]
    skipDuplicates?: boolean
  }

  export type CotacaoCreateWithoutSolicitacaoInput = {
    id?: string
    valor_total: Decimal | DecimalJsLike | number | string
    prazo_entrega: number
    condicoes_pagamento?: string | null
    validade_proposta?: Date | string | null
    observacoes?: string | null
    is_vencedora?: boolean
    data_criacao?: Date | string
    fornecedor: FornecedorCreateNestedOneWithoutCotacoesInput
  }

  export type CotacaoUncheckedCreateWithoutSolicitacaoInput = {
    id?: string
    fornecedor_id: string
    valor_total: Decimal | DecimalJsLike | number | string
    prazo_entrega: number
    condicoes_pagamento?: string | null
    validade_proposta?: Date | string | null
    observacoes?: string | null
    is_vencedora?: boolean
    data_criacao?: Date | string
  }

  export type CotacaoCreateOrConnectWithoutSolicitacaoInput = {
    where: CotacaoWhereUniqueInput
    create: XOR<CotacaoCreateWithoutSolicitacaoInput, CotacaoUncheckedCreateWithoutSolicitacaoInput>
  }

  export type CotacaoCreateManySolicitacaoInputEnvelope = {
    data: CotacaoCreateManySolicitacaoInput | CotacaoCreateManySolicitacaoInput[]
    skipDuplicates?: boolean
  }

  export type PedidoCompraCreateWithoutSolicitacaoInput = {
    id?: string
    numero_pedido: string
    valor_total: Decimal | DecimalJsLike | number | string
    status?: string
    data_emissao?: Date | string
    data_entrega_prevista?: Date | string | null
    observacoes?: string | null
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    fornecedor: FornecedorCreateNestedOneWithoutPedidosInput
    comprador: UsuarioCreateNestedOneWithoutPedidos_criadosInput
  }

  export type PedidoCompraUncheckedCreateWithoutSolicitacaoInput = {
    id?: string
    numero_pedido: string
    fornecedor_id: string
    comprador_id: string
    valor_total: Decimal | DecimalJsLike | number | string
    status?: string
    data_emissao?: Date | string
    data_entrega_prevista?: Date | string | null
    observacoes?: string | null
    data_criacao?: Date | string
    data_atualizacao?: Date | string
  }

  export type PedidoCompraCreateOrConnectWithoutSolicitacaoInput = {
    where: PedidoCompraWhereUniqueInput
    create: XOR<PedidoCompraCreateWithoutSolicitacaoInput, PedidoCompraUncheckedCreateWithoutSolicitacaoInput>
  }

  export type PedidoCompraCreateManySolicitacaoInputEnvelope = {
    data: PedidoCompraCreateManySolicitacaoInput | PedidoCompraCreateManySolicitacaoInput[]
    skipDuplicates?: boolean
  }

  export type AnexoSolicitacaoCreateWithoutSolicitacaoInput = {
    id?: string
    nome_arquivo: string
    nome_original: string
    tipo_arquivo: string
    tamanho_arquivo: number
    caminho_arquivo: string
    data_upload?: Date | string
  }

  export type AnexoSolicitacaoUncheckedCreateWithoutSolicitacaoInput = {
    id?: string
    nome_arquivo: string
    nome_original: string
    tipo_arquivo: string
    tamanho_arquivo: number
    caminho_arquivo: string
    data_upload?: Date | string
  }

  export type AnexoSolicitacaoCreateOrConnectWithoutSolicitacaoInput = {
    where: AnexoSolicitacaoWhereUniqueInput
    create: XOR<AnexoSolicitacaoCreateWithoutSolicitacaoInput, AnexoSolicitacaoUncheckedCreateWithoutSolicitacaoInput>
  }

  export type AnexoSolicitacaoCreateManySolicitacaoInputEnvelope = {
    data: AnexoSolicitacaoCreateManySolicitacaoInput | AnexoSolicitacaoCreateManySolicitacaoInput[]
    skipDuplicates?: boolean
  }

  export type UsuarioUpsertWithoutSolicitacoes_criadasInput = {
    update: XOR<UsuarioUpdateWithoutSolicitacoes_criadasInput, UsuarioUncheckedUpdateWithoutSolicitacoes_criadasInput>
    create: XOR<UsuarioCreateWithoutSolicitacoes_criadasInput, UsuarioUncheckedCreateWithoutSolicitacoes_criadasInput>
    where?: UsuarioWhereInput
  }

  export type UsuarioUpdateToOneWithWhereWithoutSolicitacoes_criadasInput = {
    where?: UsuarioWhereInput
    data: XOR<UsuarioUpdateWithoutSolicitacoes_criadasInput, UsuarioUncheckedUpdateWithoutSolicitacoes_criadasInput>
  }

  export type UsuarioUpdateWithoutSolicitacoes_criadasInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nome_completo?: StringFieldUpdateOperationsInput | string
    password_hash?: NullableStringFieldUpdateOperationsInput | string | null
    telefone?: NullableStringFieldUpdateOperationsInput | string | null
    departamento?: NullableStringFieldUpdateOperationsInput | string | null
    papel?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    centro_custo?: CentrosCustoUpdateOneRequiredWithoutUsuariosNestedInput
    aprovacoes?: AprovacaoUpdateManyWithoutAprovadorNestedInput
    pedidos_criados?: PedidoCompraUpdateManyWithoutCompradorNestedInput
    auth_logs?: AuthLogUpdateManyWithoutUsuarioNestedInput
    arquivos?: ArquivoUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioUncheckedUpdateWithoutSolicitacoes_criadasInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nome_completo?: StringFieldUpdateOperationsInput | string
    password_hash?: NullableStringFieldUpdateOperationsInput | string | null
    telefone?: NullableStringFieldUpdateOperationsInput | string | null
    departamento?: NullableStringFieldUpdateOperationsInput | string | null
    papel?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    centro_custo_id?: StringFieldUpdateOperationsInput | string
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    aprovacoes?: AprovacaoUncheckedUpdateManyWithoutAprovadorNestedInput
    pedidos_criados?: PedidoCompraUncheckedUpdateManyWithoutCompradorNestedInput
    auth_logs?: AuthLogUncheckedUpdateManyWithoutUsuarioNestedInput
    arquivos?: ArquivoUncheckedUpdateManyWithoutUsuarioNestedInput
  }

  export type CentrosCustoUpsertWithoutSolicitacoesInput = {
    update: XOR<CentrosCustoUpdateWithoutSolicitacoesInput, CentrosCustoUncheckedUpdateWithoutSolicitacoesInput>
    create: XOR<CentrosCustoCreateWithoutSolicitacoesInput, CentrosCustoUncheckedCreateWithoutSolicitacoesInput>
    where?: CentrosCustoWhereInput
  }

  export type CentrosCustoUpdateToOneWithWhereWithoutSolicitacoesInput = {
    where?: CentrosCustoWhereInput
    data: XOR<CentrosCustoUpdateWithoutSolicitacoesInput, CentrosCustoUncheckedUpdateWithoutSolicitacoesInput>
  }

  export type CentrosCustoUpdateWithoutSolicitacoesInput = {
    id?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    descricao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    usuarios?: UsuarioUpdateManyWithoutCentro_custoNestedInput
  }

  export type CentrosCustoUncheckedUpdateWithoutSolicitacoesInput = {
    id?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    nome?: StringFieldUpdateOperationsInput | string
    descricao?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    usuarios?: UsuarioUncheckedUpdateManyWithoutCentro_custoNestedInput
  }

  export type ItemSolicitacaoUpsertWithWhereUniqueWithoutSolicitacaoInput = {
    where: ItemSolicitacaoWhereUniqueInput
    update: XOR<ItemSolicitacaoUpdateWithoutSolicitacaoInput, ItemSolicitacaoUncheckedUpdateWithoutSolicitacaoInput>
    create: XOR<ItemSolicitacaoCreateWithoutSolicitacaoInput, ItemSolicitacaoUncheckedCreateWithoutSolicitacaoInput>
  }

  export type ItemSolicitacaoUpdateWithWhereUniqueWithoutSolicitacaoInput = {
    where: ItemSolicitacaoWhereUniqueInput
    data: XOR<ItemSolicitacaoUpdateWithoutSolicitacaoInput, ItemSolicitacaoUncheckedUpdateWithoutSolicitacaoInput>
  }

  export type ItemSolicitacaoUpdateManyWithWhereWithoutSolicitacaoInput = {
    where: ItemSolicitacaoScalarWhereInput
    data: XOR<ItemSolicitacaoUpdateManyMutationInput, ItemSolicitacaoUncheckedUpdateManyWithoutSolicitacaoInput>
  }

  export type ItemSolicitacaoScalarWhereInput = {
    AND?: ItemSolicitacaoScalarWhereInput | ItemSolicitacaoScalarWhereInput[]
    OR?: ItemSolicitacaoScalarWhereInput[]
    NOT?: ItemSolicitacaoScalarWhereInput | ItemSolicitacaoScalarWhereInput[]
    id?: StringFilter<"ItemSolicitacao"> | string
    solicitacao_id?: StringFilter<"ItemSolicitacao"> | string
    descricao_item?: StringFilter<"ItemSolicitacao"> | string
    quantidade?: IntFilter<"ItemSolicitacao"> | number
    unidade_medida?: StringFilter<"ItemSolicitacao"> | string
    valor_unitario?: DecimalNullableFilter<"ItemSolicitacao"> | Decimal | DecimalJsLike | number | string | null
    especificacoes?: StringNullableFilter<"ItemSolicitacao"> | string | null
    marca_preferencial?: StringNullableFilter<"ItemSolicitacao"> | string | null
    data_criacao?: DateTimeFilter<"ItemSolicitacao"> | Date | string
  }

  export type AprovacaoUpsertWithWhereUniqueWithoutSolicitacaoInput = {
    where: AprovacaoWhereUniqueInput
    update: XOR<AprovacaoUpdateWithoutSolicitacaoInput, AprovacaoUncheckedUpdateWithoutSolicitacaoInput>
    create: XOR<AprovacaoCreateWithoutSolicitacaoInput, AprovacaoUncheckedCreateWithoutSolicitacaoInput>
  }

  export type AprovacaoUpdateWithWhereUniqueWithoutSolicitacaoInput = {
    where: AprovacaoWhereUniqueInput
    data: XOR<AprovacaoUpdateWithoutSolicitacaoInput, AprovacaoUncheckedUpdateWithoutSolicitacaoInput>
  }

  export type AprovacaoUpdateManyWithWhereWithoutSolicitacaoInput = {
    where: AprovacaoScalarWhereInput
    data: XOR<AprovacaoUpdateManyMutationInput, AprovacaoUncheckedUpdateManyWithoutSolicitacaoInput>
  }

  export type CotacaoUpsertWithWhereUniqueWithoutSolicitacaoInput = {
    where: CotacaoWhereUniqueInput
    update: XOR<CotacaoUpdateWithoutSolicitacaoInput, CotacaoUncheckedUpdateWithoutSolicitacaoInput>
    create: XOR<CotacaoCreateWithoutSolicitacaoInput, CotacaoUncheckedCreateWithoutSolicitacaoInput>
  }

  export type CotacaoUpdateWithWhereUniqueWithoutSolicitacaoInput = {
    where: CotacaoWhereUniqueInput
    data: XOR<CotacaoUpdateWithoutSolicitacaoInput, CotacaoUncheckedUpdateWithoutSolicitacaoInput>
  }

  export type CotacaoUpdateManyWithWhereWithoutSolicitacaoInput = {
    where: CotacaoScalarWhereInput
    data: XOR<CotacaoUpdateManyMutationInput, CotacaoUncheckedUpdateManyWithoutSolicitacaoInput>
  }

  export type PedidoCompraUpsertWithWhereUniqueWithoutSolicitacaoInput = {
    where: PedidoCompraWhereUniqueInput
    update: XOR<PedidoCompraUpdateWithoutSolicitacaoInput, PedidoCompraUncheckedUpdateWithoutSolicitacaoInput>
    create: XOR<PedidoCompraCreateWithoutSolicitacaoInput, PedidoCompraUncheckedCreateWithoutSolicitacaoInput>
  }

  export type PedidoCompraUpdateWithWhereUniqueWithoutSolicitacaoInput = {
    where: PedidoCompraWhereUniqueInput
    data: XOR<PedidoCompraUpdateWithoutSolicitacaoInput, PedidoCompraUncheckedUpdateWithoutSolicitacaoInput>
  }

  export type PedidoCompraUpdateManyWithWhereWithoutSolicitacaoInput = {
    where: PedidoCompraScalarWhereInput
    data: XOR<PedidoCompraUpdateManyMutationInput, PedidoCompraUncheckedUpdateManyWithoutSolicitacaoInput>
  }

  export type AnexoSolicitacaoUpsertWithWhereUniqueWithoutSolicitacaoInput = {
    where: AnexoSolicitacaoWhereUniqueInput
    update: XOR<AnexoSolicitacaoUpdateWithoutSolicitacaoInput, AnexoSolicitacaoUncheckedUpdateWithoutSolicitacaoInput>
    create: XOR<AnexoSolicitacaoCreateWithoutSolicitacaoInput, AnexoSolicitacaoUncheckedCreateWithoutSolicitacaoInput>
  }

  export type AnexoSolicitacaoUpdateWithWhereUniqueWithoutSolicitacaoInput = {
    where: AnexoSolicitacaoWhereUniqueInput
    data: XOR<AnexoSolicitacaoUpdateWithoutSolicitacaoInput, AnexoSolicitacaoUncheckedUpdateWithoutSolicitacaoInput>
  }

  export type AnexoSolicitacaoUpdateManyWithWhereWithoutSolicitacaoInput = {
    where: AnexoSolicitacaoScalarWhereInput
    data: XOR<AnexoSolicitacaoUpdateManyMutationInput, AnexoSolicitacaoUncheckedUpdateManyWithoutSolicitacaoInput>
  }

  export type AnexoSolicitacaoScalarWhereInput = {
    AND?: AnexoSolicitacaoScalarWhereInput | AnexoSolicitacaoScalarWhereInput[]
    OR?: AnexoSolicitacaoScalarWhereInput[]
    NOT?: AnexoSolicitacaoScalarWhereInput | AnexoSolicitacaoScalarWhereInput[]
    id?: StringFilter<"AnexoSolicitacao"> | string
    solicitacao_id?: StringFilter<"AnexoSolicitacao"> | string
    nome_arquivo?: StringFilter<"AnexoSolicitacao"> | string
    nome_original?: StringFilter<"AnexoSolicitacao"> | string
    tipo_arquivo?: StringFilter<"AnexoSolicitacao"> | string
    tamanho_arquivo?: IntFilter<"AnexoSolicitacao"> | number
    caminho_arquivo?: StringFilter<"AnexoSolicitacao"> | string
    data_upload?: DateTimeFilter<"AnexoSolicitacao"> | Date | string
  }

  export type SolicitacaoCreateWithoutItensInput = {
    id?: string
    titulo: string
    descricao: string
    valor_estimado?: Decimal | DecimalJsLike | number | string | null
    prioridade?: string
    status?: $Enums.StatusSolicitacao
    justificativa?: string | null
    observacoes?: string | null
    data_necessidade?: Date | string | null
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    solicitante: UsuarioCreateNestedOneWithoutSolicitacoes_criadasInput
    centro_custo: CentrosCustoCreateNestedOneWithoutSolicitacoesInput
    aprovacoes?: AprovacaoCreateNestedManyWithoutSolicitacaoInput
    cotacoes?: CotacaoCreateNestedManyWithoutSolicitacaoInput
    pedidos?: PedidoCompraCreateNestedManyWithoutSolicitacaoInput
    anexos?: AnexoSolicitacaoCreateNestedManyWithoutSolicitacaoInput
  }

  export type SolicitacaoUncheckedCreateWithoutItensInput = {
    id?: string
    titulo: string
    descricao: string
    valor_estimado?: Decimal | DecimalJsLike | number | string | null
    prioridade?: string
    status?: $Enums.StatusSolicitacao
    justificativa?: string | null
    observacoes?: string | null
    data_necessidade?: Date | string | null
    solicitante_id: string
    centro_custo_id: string
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    aprovacoes?: AprovacaoUncheckedCreateNestedManyWithoutSolicitacaoInput
    cotacoes?: CotacaoUncheckedCreateNestedManyWithoutSolicitacaoInput
    pedidos?: PedidoCompraUncheckedCreateNestedManyWithoutSolicitacaoInput
    anexos?: AnexoSolicitacaoUncheckedCreateNestedManyWithoutSolicitacaoInput
  }

  export type SolicitacaoCreateOrConnectWithoutItensInput = {
    where: SolicitacaoWhereUniqueInput
    create: XOR<SolicitacaoCreateWithoutItensInput, SolicitacaoUncheckedCreateWithoutItensInput>
  }

  export type SolicitacaoUpsertWithoutItensInput = {
    update: XOR<SolicitacaoUpdateWithoutItensInput, SolicitacaoUncheckedUpdateWithoutItensInput>
    create: XOR<SolicitacaoCreateWithoutItensInput, SolicitacaoUncheckedCreateWithoutItensInput>
    where?: SolicitacaoWhereInput
  }

  export type SolicitacaoUpdateToOneWithWhereWithoutItensInput = {
    where?: SolicitacaoWhereInput
    data: XOR<SolicitacaoUpdateWithoutItensInput, SolicitacaoUncheckedUpdateWithoutItensInput>
  }

  export type SolicitacaoUpdateWithoutItensInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    valor_estimado?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    prioridade?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusSolicitacaoFieldUpdateOperationsInput | $Enums.StatusSolicitacao
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_necessidade?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    solicitante?: UsuarioUpdateOneRequiredWithoutSolicitacoes_criadasNestedInput
    centro_custo?: CentrosCustoUpdateOneRequiredWithoutSolicitacoesNestedInput
    aprovacoes?: AprovacaoUpdateManyWithoutSolicitacaoNestedInput
    cotacoes?: CotacaoUpdateManyWithoutSolicitacaoNestedInput
    pedidos?: PedidoCompraUpdateManyWithoutSolicitacaoNestedInput
    anexos?: AnexoSolicitacaoUpdateManyWithoutSolicitacaoNestedInput
  }

  export type SolicitacaoUncheckedUpdateWithoutItensInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    valor_estimado?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    prioridade?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusSolicitacaoFieldUpdateOperationsInput | $Enums.StatusSolicitacao
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_necessidade?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    solicitante_id?: StringFieldUpdateOperationsInput | string
    centro_custo_id?: StringFieldUpdateOperationsInput | string
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    aprovacoes?: AprovacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput
    cotacoes?: CotacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput
    pedidos?: PedidoCompraUncheckedUpdateManyWithoutSolicitacaoNestedInput
    anexos?: AnexoSolicitacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput
  }

  export type SolicitacaoCreateWithoutAnexosInput = {
    id?: string
    titulo: string
    descricao: string
    valor_estimado?: Decimal | DecimalJsLike | number | string | null
    prioridade?: string
    status?: $Enums.StatusSolicitacao
    justificativa?: string | null
    observacoes?: string | null
    data_necessidade?: Date | string | null
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    solicitante: UsuarioCreateNestedOneWithoutSolicitacoes_criadasInput
    centro_custo: CentrosCustoCreateNestedOneWithoutSolicitacoesInput
    itens?: ItemSolicitacaoCreateNestedManyWithoutSolicitacaoInput
    aprovacoes?: AprovacaoCreateNestedManyWithoutSolicitacaoInput
    cotacoes?: CotacaoCreateNestedManyWithoutSolicitacaoInput
    pedidos?: PedidoCompraCreateNestedManyWithoutSolicitacaoInput
  }

  export type SolicitacaoUncheckedCreateWithoutAnexosInput = {
    id?: string
    titulo: string
    descricao: string
    valor_estimado?: Decimal | DecimalJsLike | number | string | null
    prioridade?: string
    status?: $Enums.StatusSolicitacao
    justificativa?: string | null
    observacoes?: string | null
    data_necessidade?: Date | string | null
    solicitante_id: string
    centro_custo_id: string
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    itens?: ItemSolicitacaoUncheckedCreateNestedManyWithoutSolicitacaoInput
    aprovacoes?: AprovacaoUncheckedCreateNestedManyWithoutSolicitacaoInput
    cotacoes?: CotacaoUncheckedCreateNestedManyWithoutSolicitacaoInput
    pedidos?: PedidoCompraUncheckedCreateNestedManyWithoutSolicitacaoInput
  }

  export type SolicitacaoCreateOrConnectWithoutAnexosInput = {
    where: SolicitacaoWhereUniqueInput
    create: XOR<SolicitacaoCreateWithoutAnexosInput, SolicitacaoUncheckedCreateWithoutAnexosInput>
  }

  export type SolicitacaoUpsertWithoutAnexosInput = {
    update: XOR<SolicitacaoUpdateWithoutAnexosInput, SolicitacaoUncheckedUpdateWithoutAnexosInput>
    create: XOR<SolicitacaoCreateWithoutAnexosInput, SolicitacaoUncheckedCreateWithoutAnexosInput>
    where?: SolicitacaoWhereInput
  }

  export type SolicitacaoUpdateToOneWithWhereWithoutAnexosInput = {
    where?: SolicitacaoWhereInput
    data: XOR<SolicitacaoUpdateWithoutAnexosInput, SolicitacaoUncheckedUpdateWithoutAnexosInput>
  }

  export type SolicitacaoUpdateWithoutAnexosInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    valor_estimado?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    prioridade?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusSolicitacaoFieldUpdateOperationsInput | $Enums.StatusSolicitacao
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_necessidade?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    solicitante?: UsuarioUpdateOneRequiredWithoutSolicitacoes_criadasNestedInput
    centro_custo?: CentrosCustoUpdateOneRequiredWithoutSolicitacoesNestedInput
    itens?: ItemSolicitacaoUpdateManyWithoutSolicitacaoNestedInput
    aprovacoes?: AprovacaoUpdateManyWithoutSolicitacaoNestedInput
    cotacoes?: CotacaoUpdateManyWithoutSolicitacaoNestedInput
    pedidos?: PedidoCompraUpdateManyWithoutSolicitacaoNestedInput
  }

  export type SolicitacaoUncheckedUpdateWithoutAnexosInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    valor_estimado?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    prioridade?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusSolicitacaoFieldUpdateOperationsInput | $Enums.StatusSolicitacao
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_necessidade?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    solicitante_id?: StringFieldUpdateOperationsInput | string
    centro_custo_id?: StringFieldUpdateOperationsInput | string
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    itens?: ItemSolicitacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput
    aprovacoes?: AprovacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput
    cotacoes?: CotacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput
    pedidos?: PedidoCompraUncheckedUpdateManyWithoutSolicitacaoNestedInput
  }

  export type SolicitacaoCreateWithoutAprovacoesInput = {
    id?: string
    titulo: string
    descricao: string
    valor_estimado?: Decimal | DecimalJsLike | number | string | null
    prioridade?: string
    status?: $Enums.StatusSolicitacao
    justificativa?: string | null
    observacoes?: string | null
    data_necessidade?: Date | string | null
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    solicitante: UsuarioCreateNestedOneWithoutSolicitacoes_criadasInput
    centro_custo: CentrosCustoCreateNestedOneWithoutSolicitacoesInput
    itens?: ItemSolicitacaoCreateNestedManyWithoutSolicitacaoInput
    cotacoes?: CotacaoCreateNestedManyWithoutSolicitacaoInput
    pedidos?: PedidoCompraCreateNestedManyWithoutSolicitacaoInput
    anexos?: AnexoSolicitacaoCreateNestedManyWithoutSolicitacaoInput
  }

  export type SolicitacaoUncheckedCreateWithoutAprovacoesInput = {
    id?: string
    titulo: string
    descricao: string
    valor_estimado?: Decimal | DecimalJsLike | number | string | null
    prioridade?: string
    status?: $Enums.StatusSolicitacao
    justificativa?: string | null
    observacoes?: string | null
    data_necessidade?: Date | string | null
    solicitante_id: string
    centro_custo_id: string
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    itens?: ItemSolicitacaoUncheckedCreateNestedManyWithoutSolicitacaoInput
    cotacoes?: CotacaoUncheckedCreateNestedManyWithoutSolicitacaoInput
    pedidos?: PedidoCompraUncheckedCreateNestedManyWithoutSolicitacaoInput
    anexos?: AnexoSolicitacaoUncheckedCreateNestedManyWithoutSolicitacaoInput
  }

  export type SolicitacaoCreateOrConnectWithoutAprovacoesInput = {
    where: SolicitacaoWhereUniqueInput
    create: XOR<SolicitacaoCreateWithoutAprovacoesInput, SolicitacaoUncheckedCreateWithoutAprovacoesInput>
  }

  export type UsuarioCreateWithoutAprovacoesInput = {
    id?: string
    email: string
    nome_completo: string
    password_hash?: string | null
    telefone?: string | null
    departamento?: string | null
    papel?: $Enums.Role
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    centro_custo: CentrosCustoCreateNestedOneWithoutUsuariosInput
    solicitacoes_criadas?: SolicitacaoCreateNestedManyWithoutSolicitanteInput
    pedidos_criados?: PedidoCompraCreateNestedManyWithoutCompradorInput
    auth_logs?: AuthLogCreateNestedManyWithoutUsuarioInput
    arquivos?: ArquivoCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioUncheckedCreateWithoutAprovacoesInput = {
    id?: string
    email: string
    nome_completo: string
    password_hash?: string | null
    telefone?: string | null
    departamento?: string | null
    papel?: $Enums.Role
    centro_custo_id: string
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    solicitacoes_criadas?: SolicitacaoUncheckedCreateNestedManyWithoutSolicitanteInput
    pedidos_criados?: PedidoCompraUncheckedCreateNestedManyWithoutCompradorInput
    auth_logs?: AuthLogUncheckedCreateNestedManyWithoutUsuarioInput
    arquivos?: ArquivoUncheckedCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioCreateOrConnectWithoutAprovacoesInput = {
    where: UsuarioWhereUniqueInput
    create: XOR<UsuarioCreateWithoutAprovacoesInput, UsuarioUncheckedCreateWithoutAprovacoesInput>
  }

  export type SolicitacaoUpsertWithoutAprovacoesInput = {
    update: XOR<SolicitacaoUpdateWithoutAprovacoesInput, SolicitacaoUncheckedUpdateWithoutAprovacoesInput>
    create: XOR<SolicitacaoCreateWithoutAprovacoesInput, SolicitacaoUncheckedCreateWithoutAprovacoesInput>
    where?: SolicitacaoWhereInput
  }

  export type SolicitacaoUpdateToOneWithWhereWithoutAprovacoesInput = {
    where?: SolicitacaoWhereInput
    data: XOR<SolicitacaoUpdateWithoutAprovacoesInput, SolicitacaoUncheckedUpdateWithoutAprovacoesInput>
  }

  export type SolicitacaoUpdateWithoutAprovacoesInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    valor_estimado?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    prioridade?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusSolicitacaoFieldUpdateOperationsInput | $Enums.StatusSolicitacao
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_necessidade?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    solicitante?: UsuarioUpdateOneRequiredWithoutSolicitacoes_criadasNestedInput
    centro_custo?: CentrosCustoUpdateOneRequiredWithoutSolicitacoesNestedInput
    itens?: ItemSolicitacaoUpdateManyWithoutSolicitacaoNestedInput
    cotacoes?: CotacaoUpdateManyWithoutSolicitacaoNestedInput
    pedidos?: PedidoCompraUpdateManyWithoutSolicitacaoNestedInput
    anexos?: AnexoSolicitacaoUpdateManyWithoutSolicitacaoNestedInput
  }

  export type SolicitacaoUncheckedUpdateWithoutAprovacoesInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    valor_estimado?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    prioridade?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusSolicitacaoFieldUpdateOperationsInput | $Enums.StatusSolicitacao
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_necessidade?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    solicitante_id?: StringFieldUpdateOperationsInput | string
    centro_custo_id?: StringFieldUpdateOperationsInput | string
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    itens?: ItemSolicitacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput
    cotacoes?: CotacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput
    pedidos?: PedidoCompraUncheckedUpdateManyWithoutSolicitacaoNestedInput
    anexos?: AnexoSolicitacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput
  }

  export type UsuarioUpsertWithoutAprovacoesInput = {
    update: XOR<UsuarioUpdateWithoutAprovacoesInput, UsuarioUncheckedUpdateWithoutAprovacoesInput>
    create: XOR<UsuarioCreateWithoutAprovacoesInput, UsuarioUncheckedCreateWithoutAprovacoesInput>
    where?: UsuarioWhereInput
  }

  export type UsuarioUpdateToOneWithWhereWithoutAprovacoesInput = {
    where?: UsuarioWhereInput
    data: XOR<UsuarioUpdateWithoutAprovacoesInput, UsuarioUncheckedUpdateWithoutAprovacoesInput>
  }

  export type UsuarioUpdateWithoutAprovacoesInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nome_completo?: StringFieldUpdateOperationsInput | string
    password_hash?: NullableStringFieldUpdateOperationsInput | string | null
    telefone?: NullableStringFieldUpdateOperationsInput | string | null
    departamento?: NullableStringFieldUpdateOperationsInput | string | null
    papel?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    centro_custo?: CentrosCustoUpdateOneRequiredWithoutUsuariosNestedInput
    solicitacoes_criadas?: SolicitacaoUpdateManyWithoutSolicitanteNestedInput
    pedidos_criados?: PedidoCompraUpdateManyWithoutCompradorNestedInput
    auth_logs?: AuthLogUpdateManyWithoutUsuarioNestedInput
    arquivos?: ArquivoUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioUncheckedUpdateWithoutAprovacoesInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nome_completo?: StringFieldUpdateOperationsInput | string
    password_hash?: NullableStringFieldUpdateOperationsInput | string | null
    telefone?: NullableStringFieldUpdateOperationsInput | string | null
    departamento?: NullableStringFieldUpdateOperationsInput | string | null
    papel?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    centro_custo_id?: StringFieldUpdateOperationsInput | string
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    solicitacoes_criadas?: SolicitacaoUncheckedUpdateManyWithoutSolicitanteNestedInput
    pedidos_criados?: PedidoCompraUncheckedUpdateManyWithoutCompradorNestedInput
    auth_logs?: AuthLogUncheckedUpdateManyWithoutUsuarioNestedInput
    arquivos?: ArquivoUncheckedUpdateManyWithoutUsuarioNestedInput
  }

  export type SolicitacaoCreateWithoutCotacoesInput = {
    id?: string
    titulo: string
    descricao: string
    valor_estimado?: Decimal | DecimalJsLike | number | string | null
    prioridade?: string
    status?: $Enums.StatusSolicitacao
    justificativa?: string | null
    observacoes?: string | null
    data_necessidade?: Date | string | null
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    solicitante: UsuarioCreateNestedOneWithoutSolicitacoes_criadasInput
    centro_custo: CentrosCustoCreateNestedOneWithoutSolicitacoesInput
    itens?: ItemSolicitacaoCreateNestedManyWithoutSolicitacaoInput
    aprovacoes?: AprovacaoCreateNestedManyWithoutSolicitacaoInput
    pedidos?: PedidoCompraCreateNestedManyWithoutSolicitacaoInput
    anexos?: AnexoSolicitacaoCreateNestedManyWithoutSolicitacaoInput
  }

  export type SolicitacaoUncheckedCreateWithoutCotacoesInput = {
    id?: string
    titulo: string
    descricao: string
    valor_estimado?: Decimal | DecimalJsLike | number | string | null
    prioridade?: string
    status?: $Enums.StatusSolicitacao
    justificativa?: string | null
    observacoes?: string | null
    data_necessidade?: Date | string | null
    solicitante_id: string
    centro_custo_id: string
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    itens?: ItemSolicitacaoUncheckedCreateNestedManyWithoutSolicitacaoInput
    aprovacoes?: AprovacaoUncheckedCreateNestedManyWithoutSolicitacaoInput
    pedidos?: PedidoCompraUncheckedCreateNestedManyWithoutSolicitacaoInput
    anexos?: AnexoSolicitacaoUncheckedCreateNestedManyWithoutSolicitacaoInput
  }

  export type SolicitacaoCreateOrConnectWithoutCotacoesInput = {
    where: SolicitacaoWhereUniqueInput
    create: XOR<SolicitacaoCreateWithoutCotacoesInput, SolicitacaoUncheckedCreateWithoutCotacoesInput>
  }

  export type FornecedorCreateWithoutCotacoesInput = {
    id?: string
    nome_empresa: string
    cnpj: string
    email?: string | null
    telefone?: string | null
    endereco?: string | null
    cidade?: string | null
    estado?: string | null
    cep?: string | null
    contato_nome?: string | null
    contato_cargo?: string | null
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    pedidos?: PedidoCompraCreateNestedManyWithoutFornecedorInput
  }

  export type FornecedorUncheckedCreateWithoutCotacoesInput = {
    id?: string
    nome_empresa: string
    cnpj: string
    email?: string | null
    telefone?: string | null
    endereco?: string | null
    cidade?: string | null
    estado?: string | null
    cep?: string | null
    contato_nome?: string | null
    contato_cargo?: string | null
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    pedidos?: PedidoCompraUncheckedCreateNestedManyWithoutFornecedorInput
  }

  export type FornecedorCreateOrConnectWithoutCotacoesInput = {
    where: FornecedorWhereUniqueInput
    create: XOR<FornecedorCreateWithoutCotacoesInput, FornecedorUncheckedCreateWithoutCotacoesInput>
  }

  export type SolicitacaoUpsertWithoutCotacoesInput = {
    update: XOR<SolicitacaoUpdateWithoutCotacoesInput, SolicitacaoUncheckedUpdateWithoutCotacoesInput>
    create: XOR<SolicitacaoCreateWithoutCotacoesInput, SolicitacaoUncheckedCreateWithoutCotacoesInput>
    where?: SolicitacaoWhereInput
  }

  export type SolicitacaoUpdateToOneWithWhereWithoutCotacoesInput = {
    where?: SolicitacaoWhereInput
    data: XOR<SolicitacaoUpdateWithoutCotacoesInput, SolicitacaoUncheckedUpdateWithoutCotacoesInput>
  }

  export type SolicitacaoUpdateWithoutCotacoesInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    valor_estimado?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    prioridade?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusSolicitacaoFieldUpdateOperationsInput | $Enums.StatusSolicitacao
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_necessidade?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    solicitante?: UsuarioUpdateOneRequiredWithoutSolicitacoes_criadasNestedInput
    centro_custo?: CentrosCustoUpdateOneRequiredWithoutSolicitacoesNestedInput
    itens?: ItemSolicitacaoUpdateManyWithoutSolicitacaoNestedInput
    aprovacoes?: AprovacaoUpdateManyWithoutSolicitacaoNestedInput
    pedidos?: PedidoCompraUpdateManyWithoutSolicitacaoNestedInput
    anexos?: AnexoSolicitacaoUpdateManyWithoutSolicitacaoNestedInput
  }

  export type SolicitacaoUncheckedUpdateWithoutCotacoesInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    valor_estimado?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    prioridade?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusSolicitacaoFieldUpdateOperationsInput | $Enums.StatusSolicitacao
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_necessidade?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    solicitante_id?: StringFieldUpdateOperationsInput | string
    centro_custo_id?: StringFieldUpdateOperationsInput | string
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    itens?: ItemSolicitacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput
    aprovacoes?: AprovacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput
    pedidos?: PedidoCompraUncheckedUpdateManyWithoutSolicitacaoNestedInput
    anexos?: AnexoSolicitacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput
  }

  export type FornecedorUpsertWithoutCotacoesInput = {
    update: XOR<FornecedorUpdateWithoutCotacoesInput, FornecedorUncheckedUpdateWithoutCotacoesInput>
    create: XOR<FornecedorCreateWithoutCotacoesInput, FornecedorUncheckedCreateWithoutCotacoesInput>
    where?: FornecedorWhereInput
  }

  export type FornecedorUpdateToOneWithWhereWithoutCotacoesInput = {
    where?: FornecedorWhereInput
    data: XOR<FornecedorUpdateWithoutCotacoesInput, FornecedorUncheckedUpdateWithoutCotacoesInput>
  }

  export type FornecedorUpdateWithoutCotacoesInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome_empresa?: StringFieldUpdateOperationsInput | string
    cnpj?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    telefone?: NullableStringFieldUpdateOperationsInput | string | null
    endereco?: NullableStringFieldUpdateOperationsInput | string | null
    cidade?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: NullableStringFieldUpdateOperationsInput | string | null
    cep?: NullableStringFieldUpdateOperationsInput | string | null
    contato_nome?: NullableStringFieldUpdateOperationsInput | string | null
    contato_cargo?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    pedidos?: PedidoCompraUpdateManyWithoutFornecedorNestedInput
  }

  export type FornecedorUncheckedUpdateWithoutCotacoesInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome_empresa?: StringFieldUpdateOperationsInput | string
    cnpj?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    telefone?: NullableStringFieldUpdateOperationsInput | string | null
    endereco?: NullableStringFieldUpdateOperationsInput | string | null
    cidade?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: NullableStringFieldUpdateOperationsInput | string | null
    cep?: NullableStringFieldUpdateOperationsInput | string | null
    contato_nome?: NullableStringFieldUpdateOperationsInput | string | null
    contato_cargo?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    pedidos?: PedidoCompraUncheckedUpdateManyWithoutFornecedorNestedInput
  }

  export type SolicitacaoCreateWithoutPedidosInput = {
    id?: string
    titulo: string
    descricao: string
    valor_estimado?: Decimal | DecimalJsLike | number | string | null
    prioridade?: string
    status?: $Enums.StatusSolicitacao
    justificativa?: string | null
    observacoes?: string | null
    data_necessidade?: Date | string | null
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    solicitante: UsuarioCreateNestedOneWithoutSolicitacoes_criadasInput
    centro_custo: CentrosCustoCreateNestedOneWithoutSolicitacoesInput
    itens?: ItemSolicitacaoCreateNestedManyWithoutSolicitacaoInput
    aprovacoes?: AprovacaoCreateNestedManyWithoutSolicitacaoInput
    cotacoes?: CotacaoCreateNestedManyWithoutSolicitacaoInput
    anexos?: AnexoSolicitacaoCreateNestedManyWithoutSolicitacaoInput
  }

  export type SolicitacaoUncheckedCreateWithoutPedidosInput = {
    id?: string
    titulo: string
    descricao: string
    valor_estimado?: Decimal | DecimalJsLike | number | string | null
    prioridade?: string
    status?: $Enums.StatusSolicitacao
    justificativa?: string | null
    observacoes?: string | null
    data_necessidade?: Date | string | null
    solicitante_id: string
    centro_custo_id: string
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    itens?: ItemSolicitacaoUncheckedCreateNestedManyWithoutSolicitacaoInput
    aprovacoes?: AprovacaoUncheckedCreateNestedManyWithoutSolicitacaoInput
    cotacoes?: CotacaoUncheckedCreateNestedManyWithoutSolicitacaoInput
    anexos?: AnexoSolicitacaoUncheckedCreateNestedManyWithoutSolicitacaoInput
  }

  export type SolicitacaoCreateOrConnectWithoutPedidosInput = {
    where: SolicitacaoWhereUniqueInput
    create: XOR<SolicitacaoCreateWithoutPedidosInput, SolicitacaoUncheckedCreateWithoutPedidosInput>
  }

  export type FornecedorCreateWithoutPedidosInput = {
    id?: string
    nome_empresa: string
    cnpj: string
    email?: string | null
    telefone?: string | null
    endereco?: string | null
    cidade?: string | null
    estado?: string | null
    cep?: string | null
    contato_nome?: string | null
    contato_cargo?: string | null
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    cotacoes?: CotacaoCreateNestedManyWithoutFornecedorInput
  }

  export type FornecedorUncheckedCreateWithoutPedidosInput = {
    id?: string
    nome_empresa: string
    cnpj: string
    email?: string | null
    telefone?: string | null
    endereco?: string | null
    cidade?: string | null
    estado?: string | null
    cep?: string | null
    contato_nome?: string | null
    contato_cargo?: string | null
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    cotacoes?: CotacaoUncheckedCreateNestedManyWithoutFornecedorInput
  }

  export type FornecedorCreateOrConnectWithoutPedidosInput = {
    where: FornecedorWhereUniqueInput
    create: XOR<FornecedorCreateWithoutPedidosInput, FornecedorUncheckedCreateWithoutPedidosInput>
  }

  export type UsuarioCreateWithoutPedidos_criadosInput = {
    id?: string
    email: string
    nome_completo: string
    password_hash?: string | null
    telefone?: string | null
    departamento?: string | null
    papel?: $Enums.Role
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    centro_custo: CentrosCustoCreateNestedOneWithoutUsuariosInput
    solicitacoes_criadas?: SolicitacaoCreateNestedManyWithoutSolicitanteInput
    aprovacoes?: AprovacaoCreateNestedManyWithoutAprovadorInput
    auth_logs?: AuthLogCreateNestedManyWithoutUsuarioInput
    arquivos?: ArquivoCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioUncheckedCreateWithoutPedidos_criadosInput = {
    id?: string
    email: string
    nome_completo: string
    password_hash?: string | null
    telefone?: string | null
    departamento?: string | null
    papel?: $Enums.Role
    centro_custo_id: string
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    solicitacoes_criadas?: SolicitacaoUncheckedCreateNestedManyWithoutSolicitanteInput
    aprovacoes?: AprovacaoUncheckedCreateNestedManyWithoutAprovadorInput
    auth_logs?: AuthLogUncheckedCreateNestedManyWithoutUsuarioInput
    arquivos?: ArquivoUncheckedCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioCreateOrConnectWithoutPedidos_criadosInput = {
    where: UsuarioWhereUniqueInput
    create: XOR<UsuarioCreateWithoutPedidos_criadosInput, UsuarioUncheckedCreateWithoutPedidos_criadosInput>
  }

  export type SolicitacaoUpsertWithoutPedidosInput = {
    update: XOR<SolicitacaoUpdateWithoutPedidosInput, SolicitacaoUncheckedUpdateWithoutPedidosInput>
    create: XOR<SolicitacaoCreateWithoutPedidosInput, SolicitacaoUncheckedCreateWithoutPedidosInput>
    where?: SolicitacaoWhereInput
  }

  export type SolicitacaoUpdateToOneWithWhereWithoutPedidosInput = {
    where?: SolicitacaoWhereInput
    data: XOR<SolicitacaoUpdateWithoutPedidosInput, SolicitacaoUncheckedUpdateWithoutPedidosInput>
  }

  export type SolicitacaoUpdateWithoutPedidosInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    valor_estimado?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    prioridade?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusSolicitacaoFieldUpdateOperationsInput | $Enums.StatusSolicitacao
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_necessidade?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    solicitante?: UsuarioUpdateOneRequiredWithoutSolicitacoes_criadasNestedInput
    centro_custo?: CentrosCustoUpdateOneRequiredWithoutSolicitacoesNestedInput
    itens?: ItemSolicitacaoUpdateManyWithoutSolicitacaoNestedInput
    aprovacoes?: AprovacaoUpdateManyWithoutSolicitacaoNestedInput
    cotacoes?: CotacaoUpdateManyWithoutSolicitacaoNestedInput
    anexos?: AnexoSolicitacaoUpdateManyWithoutSolicitacaoNestedInput
  }

  export type SolicitacaoUncheckedUpdateWithoutPedidosInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    valor_estimado?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    prioridade?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusSolicitacaoFieldUpdateOperationsInput | $Enums.StatusSolicitacao
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_necessidade?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    solicitante_id?: StringFieldUpdateOperationsInput | string
    centro_custo_id?: StringFieldUpdateOperationsInput | string
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    itens?: ItemSolicitacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput
    aprovacoes?: AprovacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput
    cotacoes?: CotacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput
    anexos?: AnexoSolicitacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput
  }

  export type FornecedorUpsertWithoutPedidosInput = {
    update: XOR<FornecedorUpdateWithoutPedidosInput, FornecedorUncheckedUpdateWithoutPedidosInput>
    create: XOR<FornecedorCreateWithoutPedidosInput, FornecedorUncheckedCreateWithoutPedidosInput>
    where?: FornecedorWhereInput
  }

  export type FornecedorUpdateToOneWithWhereWithoutPedidosInput = {
    where?: FornecedorWhereInput
    data: XOR<FornecedorUpdateWithoutPedidosInput, FornecedorUncheckedUpdateWithoutPedidosInput>
  }

  export type FornecedorUpdateWithoutPedidosInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome_empresa?: StringFieldUpdateOperationsInput | string
    cnpj?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    telefone?: NullableStringFieldUpdateOperationsInput | string | null
    endereco?: NullableStringFieldUpdateOperationsInput | string | null
    cidade?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: NullableStringFieldUpdateOperationsInput | string | null
    cep?: NullableStringFieldUpdateOperationsInput | string | null
    contato_nome?: NullableStringFieldUpdateOperationsInput | string | null
    contato_cargo?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    cotacoes?: CotacaoUpdateManyWithoutFornecedorNestedInput
  }

  export type FornecedorUncheckedUpdateWithoutPedidosInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome_empresa?: StringFieldUpdateOperationsInput | string
    cnpj?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    telefone?: NullableStringFieldUpdateOperationsInput | string | null
    endereco?: NullableStringFieldUpdateOperationsInput | string | null
    cidade?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: NullableStringFieldUpdateOperationsInput | string | null
    cep?: NullableStringFieldUpdateOperationsInput | string | null
    contato_nome?: NullableStringFieldUpdateOperationsInput | string | null
    contato_cargo?: NullableStringFieldUpdateOperationsInput | string | null
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    cotacoes?: CotacaoUncheckedUpdateManyWithoutFornecedorNestedInput
  }

  export type UsuarioUpsertWithoutPedidos_criadosInput = {
    update: XOR<UsuarioUpdateWithoutPedidos_criadosInput, UsuarioUncheckedUpdateWithoutPedidos_criadosInput>
    create: XOR<UsuarioCreateWithoutPedidos_criadosInput, UsuarioUncheckedCreateWithoutPedidos_criadosInput>
    where?: UsuarioWhereInput
  }

  export type UsuarioUpdateToOneWithWhereWithoutPedidos_criadosInput = {
    where?: UsuarioWhereInput
    data: XOR<UsuarioUpdateWithoutPedidos_criadosInput, UsuarioUncheckedUpdateWithoutPedidos_criadosInput>
  }

  export type UsuarioUpdateWithoutPedidos_criadosInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nome_completo?: StringFieldUpdateOperationsInput | string
    password_hash?: NullableStringFieldUpdateOperationsInput | string | null
    telefone?: NullableStringFieldUpdateOperationsInput | string | null
    departamento?: NullableStringFieldUpdateOperationsInput | string | null
    papel?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    centro_custo?: CentrosCustoUpdateOneRequiredWithoutUsuariosNestedInput
    solicitacoes_criadas?: SolicitacaoUpdateManyWithoutSolicitanteNestedInput
    aprovacoes?: AprovacaoUpdateManyWithoutAprovadorNestedInput
    auth_logs?: AuthLogUpdateManyWithoutUsuarioNestedInput
    arquivos?: ArquivoUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioUncheckedUpdateWithoutPedidos_criadosInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nome_completo?: StringFieldUpdateOperationsInput | string
    password_hash?: NullableStringFieldUpdateOperationsInput | string | null
    telefone?: NullableStringFieldUpdateOperationsInput | string | null
    departamento?: NullableStringFieldUpdateOperationsInput | string | null
    papel?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    centro_custo_id?: StringFieldUpdateOperationsInput | string
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    solicitacoes_criadas?: SolicitacaoUncheckedUpdateManyWithoutSolicitanteNestedInput
    aprovacoes?: AprovacaoUncheckedUpdateManyWithoutAprovadorNestedInput
    auth_logs?: AuthLogUncheckedUpdateManyWithoutUsuarioNestedInput
    arquivos?: ArquivoUncheckedUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioCreateWithoutAuth_logsInput = {
    id?: string
    email: string
    nome_completo: string
    password_hash?: string | null
    telefone?: string | null
    departamento?: string | null
    papel?: $Enums.Role
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    centro_custo: CentrosCustoCreateNestedOneWithoutUsuariosInput
    solicitacoes_criadas?: SolicitacaoCreateNestedManyWithoutSolicitanteInput
    aprovacoes?: AprovacaoCreateNestedManyWithoutAprovadorInput
    pedidos_criados?: PedidoCompraCreateNestedManyWithoutCompradorInput
    arquivos?: ArquivoCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioUncheckedCreateWithoutAuth_logsInput = {
    id?: string
    email: string
    nome_completo: string
    password_hash?: string | null
    telefone?: string | null
    departamento?: string | null
    papel?: $Enums.Role
    centro_custo_id: string
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    solicitacoes_criadas?: SolicitacaoUncheckedCreateNestedManyWithoutSolicitanteInput
    aprovacoes?: AprovacaoUncheckedCreateNestedManyWithoutAprovadorInput
    pedidos_criados?: PedidoCompraUncheckedCreateNestedManyWithoutCompradorInput
    arquivos?: ArquivoUncheckedCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioCreateOrConnectWithoutAuth_logsInput = {
    where: UsuarioWhereUniqueInput
    create: XOR<UsuarioCreateWithoutAuth_logsInput, UsuarioUncheckedCreateWithoutAuth_logsInput>
  }

  export type UsuarioUpsertWithoutAuth_logsInput = {
    update: XOR<UsuarioUpdateWithoutAuth_logsInput, UsuarioUncheckedUpdateWithoutAuth_logsInput>
    create: XOR<UsuarioCreateWithoutAuth_logsInput, UsuarioUncheckedCreateWithoutAuth_logsInput>
    where?: UsuarioWhereInput
  }

  export type UsuarioUpdateToOneWithWhereWithoutAuth_logsInput = {
    where?: UsuarioWhereInput
    data: XOR<UsuarioUpdateWithoutAuth_logsInput, UsuarioUncheckedUpdateWithoutAuth_logsInput>
  }

  export type UsuarioUpdateWithoutAuth_logsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nome_completo?: StringFieldUpdateOperationsInput | string
    password_hash?: NullableStringFieldUpdateOperationsInput | string | null
    telefone?: NullableStringFieldUpdateOperationsInput | string | null
    departamento?: NullableStringFieldUpdateOperationsInput | string | null
    papel?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    centro_custo?: CentrosCustoUpdateOneRequiredWithoutUsuariosNestedInput
    solicitacoes_criadas?: SolicitacaoUpdateManyWithoutSolicitanteNestedInput
    aprovacoes?: AprovacaoUpdateManyWithoutAprovadorNestedInput
    pedidos_criados?: PedidoCompraUpdateManyWithoutCompradorNestedInput
    arquivos?: ArquivoUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioUncheckedUpdateWithoutAuth_logsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nome_completo?: StringFieldUpdateOperationsInput | string
    password_hash?: NullableStringFieldUpdateOperationsInput | string | null
    telefone?: NullableStringFieldUpdateOperationsInput | string | null
    departamento?: NullableStringFieldUpdateOperationsInput | string | null
    papel?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    centro_custo_id?: StringFieldUpdateOperationsInput | string
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    solicitacoes_criadas?: SolicitacaoUncheckedUpdateManyWithoutSolicitanteNestedInput
    aprovacoes?: AprovacaoUncheckedUpdateManyWithoutAprovadorNestedInput
    pedidos_criados?: PedidoCompraUncheckedUpdateManyWithoutCompradorNestedInput
    arquivos?: ArquivoUncheckedUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioCreateWithoutArquivosInput = {
    id?: string
    email: string
    nome_completo: string
    password_hash?: string | null
    telefone?: string | null
    departamento?: string | null
    papel?: $Enums.Role
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    centro_custo: CentrosCustoCreateNestedOneWithoutUsuariosInput
    solicitacoes_criadas?: SolicitacaoCreateNestedManyWithoutSolicitanteInput
    aprovacoes?: AprovacaoCreateNestedManyWithoutAprovadorInput
    pedidos_criados?: PedidoCompraCreateNestedManyWithoutCompradorInput
    auth_logs?: AuthLogCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioUncheckedCreateWithoutArquivosInput = {
    id?: string
    email: string
    nome_completo: string
    password_hash?: string | null
    telefone?: string | null
    departamento?: string | null
    papel?: $Enums.Role
    centro_custo_id: string
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
    solicitacoes_criadas?: SolicitacaoUncheckedCreateNestedManyWithoutSolicitanteInput
    aprovacoes?: AprovacaoUncheckedCreateNestedManyWithoutAprovadorInput
    pedidos_criados?: PedidoCompraUncheckedCreateNestedManyWithoutCompradorInput
    auth_logs?: AuthLogUncheckedCreateNestedManyWithoutUsuarioInput
  }

  export type UsuarioCreateOrConnectWithoutArquivosInput = {
    where: UsuarioWhereUniqueInput
    create: XOR<UsuarioCreateWithoutArquivosInput, UsuarioUncheckedCreateWithoutArquivosInput>
  }

  export type UsuarioUpsertWithoutArquivosInput = {
    update: XOR<UsuarioUpdateWithoutArquivosInput, UsuarioUncheckedUpdateWithoutArquivosInput>
    create: XOR<UsuarioCreateWithoutArquivosInput, UsuarioUncheckedCreateWithoutArquivosInput>
    where?: UsuarioWhereInput
  }

  export type UsuarioUpdateToOneWithWhereWithoutArquivosInput = {
    where?: UsuarioWhereInput
    data: XOR<UsuarioUpdateWithoutArquivosInput, UsuarioUncheckedUpdateWithoutArquivosInput>
  }

  export type UsuarioUpdateWithoutArquivosInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nome_completo?: StringFieldUpdateOperationsInput | string
    password_hash?: NullableStringFieldUpdateOperationsInput | string | null
    telefone?: NullableStringFieldUpdateOperationsInput | string | null
    departamento?: NullableStringFieldUpdateOperationsInput | string | null
    papel?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    centro_custo?: CentrosCustoUpdateOneRequiredWithoutUsuariosNestedInput
    solicitacoes_criadas?: SolicitacaoUpdateManyWithoutSolicitanteNestedInput
    aprovacoes?: AprovacaoUpdateManyWithoutAprovadorNestedInput
    pedidos_criados?: PedidoCompraUpdateManyWithoutCompradorNestedInput
    auth_logs?: AuthLogUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioUncheckedUpdateWithoutArquivosInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nome_completo?: StringFieldUpdateOperationsInput | string
    password_hash?: NullableStringFieldUpdateOperationsInput | string | null
    telefone?: NullableStringFieldUpdateOperationsInput | string | null
    departamento?: NullableStringFieldUpdateOperationsInput | string | null
    papel?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    centro_custo_id?: StringFieldUpdateOperationsInput | string
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    solicitacoes_criadas?: SolicitacaoUncheckedUpdateManyWithoutSolicitanteNestedInput
    aprovacoes?: AprovacaoUncheckedUpdateManyWithoutAprovadorNestedInput
    pedidos_criados?: PedidoCompraUncheckedUpdateManyWithoutCompradorNestedInput
    auth_logs?: AuthLogUncheckedUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioCreateManyCentro_custoInput = {
    id?: string
    email: string
    nome_completo: string
    password_hash?: string | null
    telefone?: string | null
    departamento?: string | null
    papel?: $Enums.Role
    ativo?: boolean
    data_criacao?: Date | string
    data_atualizacao?: Date | string
  }

  export type SolicitacaoCreateManyCentro_custoInput = {
    id?: string
    titulo: string
    descricao: string
    valor_estimado?: Decimal | DecimalJsLike | number | string | null
    prioridade?: string
    status?: $Enums.StatusSolicitacao
    justificativa?: string | null
    observacoes?: string | null
    data_necessidade?: Date | string | null
    solicitante_id: string
    data_criacao?: Date | string
    data_atualizacao?: Date | string
  }

  export type UsuarioUpdateWithoutCentro_custoInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nome_completo?: StringFieldUpdateOperationsInput | string
    password_hash?: NullableStringFieldUpdateOperationsInput | string | null
    telefone?: NullableStringFieldUpdateOperationsInput | string | null
    departamento?: NullableStringFieldUpdateOperationsInput | string | null
    papel?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    solicitacoes_criadas?: SolicitacaoUpdateManyWithoutSolicitanteNestedInput
    aprovacoes?: AprovacaoUpdateManyWithoutAprovadorNestedInput
    pedidos_criados?: PedidoCompraUpdateManyWithoutCompradorNestedInput
    auth_logs?: AuthLogUpdateManyWithoutUsuarioNestedInput
    arquivos?: ArquivoUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioUncheckedUpdateWithoutCentro_custoInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nome_completo?: StringFieldUpdateOperationsInput | string
    password_hash?: NullableStringFieldUpdateOperationsInput | string | null
    telefone?: NullableStringFieldUpdateOperationsInput | string | null
    departamento?: NullableStringFieldUpdateOperationsInput | string | null
    papel?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    solicitacoes_criadas?: SolicitacaoUncheckedUpdateManyWithoutSolicitanteNestedInput
    aprovacoes?: AprovacaoUncheckedUpdateManyWithoutAprovadorNestedInput
    pedidos_criados?: PedidoCompraUncheckedUpdateManyWithoutCompradorNestedInput
    auth_logs?: AuthLogUncheckedUpdateManyWithoutUsuarioNestedInput
    arquivos?: ArquivoUncheckedUpdateManyWithoutUsuarioNestedInput
  }

  export type UsuarioUncheckedUpdateManyWithoutCentro_custoInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nome_completo?: StringFieldUpdateOperationsInput | string
    password_hash?: NullableStringFieldUpdateOperationsInput | string | null
    telefone?: NullableStringFieldUpdateOperationsInput | string | null
    departamento?: NullableStringFieldUpdateOperationsInput | string | null
    papel?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    ativo?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SolicitacaoUpdateWithoutCentro_custoInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    valor_estimado?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    prioridade?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusSolicitacaoFieldUpdateOperationsInput | $Enums.StatusSolicitacao
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_necessidade?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    solicitante?: UsuarioUpdateOneRequiredWithoutSolicitacoes_criadasNestedInput
    itens?: ItemSolicitacaoUpdateManyWithoutSolicitacaoNestedInput
    aprovacoes?: AprovacaoUpdateManyWithoutSolicitacaoNestedInput
    cotacoes?: CotacaoUpdateManyWithoutSolicitacaoNestedInput
    pedidos?: PedidoCompraUpdateManyWithoutSolicitacaoNestedInput
    anexos?: AnexoSolicitacaoUpdateManyWithoutSolicitacaoNestedInput
  }

  export type SolicitacaoUncheckedUpdateWithoutCentro_custoInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    valor_estimado?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    prioridade?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusSolicitacaoFieldUpdateOperationsInput | $Enums.StatusSolicitacao
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_necessidade?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    solicitante_id?: StringFieldUpdateOperationsInput | string
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    itens?: ItemSolicitacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput
    aprovacoes?: AprovacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput
    cotacoes?: CotacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput
    pedidos?: PedidoCompraUncheckedUpdateManyWithoutSolicitacaoNestedInput
    anexos?: AnexoSolicitacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput
  }

  export type SolicitacaoUncheckedUpdateManyWithoutCentro_custoInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    valor_estimado?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    prioridade?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusSolicitacaoFieldUpdateOperationsInput | $Enums.StatusSolicitacao
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_necessidade?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    solicitante_id?: StringFieldUpdateOperationsInput | string
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SolicitacaoCreateManySolicitanteInput = {
    id?: string
    titulo: string
    descricao: string
    valor_estimado?: Decimal | DecimalJsLike | number | string | null
    prioridade?: string
    status?: $Enums.StatusSolicitacao
    justificativa?: string | null
    observacoes?: string | null
    data_necessidade?: Date | string | null
    centro_custo_id: string
    data_criacao?: Date | string
    data_atualizacao?: Date | string
  }

  export type AprovacaoCreateManyAprovadorInput = {
    id?: string
    solicitacao_id: string
    status: string
    comentarios?: string | null
    data_aprovacao?: Date | string | null
    data_criacao?: Date | string
  }

  export type PedidoCompraCreateManyCompradorInput = {
    id?: string
    numero_pedido: string
    solicitacao_id: string
    fornecedor_id: string
    valor_total: Decimal | DecimalJsLike | number | string
    status?: string
    data_emissao?: Date | string
    data_entrega_prevista?: Date | string | null
    observacoes?: string | null
    data_criacao?: Date | string
    data_atualizacao?: Date | string
  }

  export type AuthLogCreateManyUsuarioInput = {
    id?: string
    evento: string
    ip_address?: string | null
    user_agent?: string | null
    detalhes?: string | null
    data_evento?: Date | string
  }

  export type ArquivoCreateManyUsuarioInput = {
    id?: string
    nome_original: string
    nome_arquivo: string
    tipo_mime: string
    tamanho: number
    caminho_arquivo: string
    url_acesso: string
    data_upload?: Date | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    publico?: boolean
  }

  export type SolicitacaoUpdateWithoutSolicitanteInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    valor_estimado?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    prioridade?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusSolicitacaoFieldUpdateOperationsInput | $Enums.StatusSolicitacao
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_necessidade?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    centro_custo?: CentrosCustoUpdateOneRequiredWithoutSolicitacoesNestedInput
    itens?: ItemSolicitacaoUpdateManyWithoutSolicitacaoNestedInput
    aprovacoes?: AprovacaoUpdateManyWithoutSolicitacaoNestedInput
    cotacoes?: CotacaoUpdateManyWithoutSolicitacaoNestedInput
    pedidos?: PedidoCompraUpdateManyWithoutSolicitacaoNestedInput
    anexos?: AnexoSolicitacaoUpdateManyWithoutSolicitacaoNestedInput
  }

  export type SolicitacaoUncheckedUpdateWithoutSolicitanteInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    valor_estimado?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    prioridade?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusSolicitacaoFieldUpdateOperationsInput | $Enums.StatusSolicitacao
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_necessidade?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    centro_custo_id?: StringFieldUpdateOperationsInput | string
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    itens?: ItemSolicitacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput
    aprovacoes?: AprovacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput
    cotacoes?: CotacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput
    pedidos?: PedidoCompraUncheckedUpdateManyWithoutSolicitacaoNestedInput
    anexos?: AnexoSolicitacaoUncheckedUpdateManyWithoutSolicitacaoNestedInput
  }

  export type SolicitacaoUncheckedUpdateManyWithoutSolicitanteInput = {
    id?: StringFieldUpdateOperationsInput | string
    titulo?: StringFieldUpdateOperationsInput | string
    descricao?: StringFieldUpdateOperationsInput | string
    valor_estimado?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    prioridade?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusSolicitacaoFieldUpdateOperationsInput | $Enums.StatusSolicitacao
    justificativa?: NullableStringFieldUpdateOperationsInput | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_necessidade?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    centro_custo_id?: StringFieldUpdateOperationsInput | string
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AprovacaoUpdateWithoutAprovadorInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    comentarios?: NullableStringFieldUpdateOperationsInput | string | null
    data_aprovacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    solicitacao?: SolicitacaoUpdateOneRequiredWithoutAprovacoesNestedInput
  }

  export type AprovacaoUncheckedUpdateWithoutAprovadorInput = {
    id?: StringFieldUpdateOperationsInput | string
    solicitacao_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    comentarios?: NullableStringFieldUpdateOperationsInput | string | null
    data_aprovacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AprovacaoUncheckedUpdateManyWithoutAprovadorInput = {
    id?: StringFieldUpdateOperationsInput | string
    solicitacao_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    comentarios?: NullableStringFieldUpdateOperationsInput | string | null
    data_aprovacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PedidoCompraUpdateWithoutCompradorInput = {
    id?: StringFieldUpdateOperationsInput | string
    numero_pedido?: StringFieldUpdateOperationsInput | string
    valor_total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: StringFieldUpdateOperationsInput | string
    data_emissao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_entrega_prevista?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    solicitacao?: SolicitacaoUpdateOneRequiredWithoutPedidosNestedInput
    fornecedor?: FornecedorUpdateOneRequiredWithoutPedidosNestedInput
  }

  export type PedidoCompraUncheckedUpdateWithoutCompradorInput = {
    id?: StringFieldUpdateOperationsInput | string
    numero_pedido?: StringFieldUpdateOperationsInput | string
    solicitacao_id?: StringFieldUpdateOperationsInput | string
    fornecedor_id?: StringFieldUpdateOperationsInput | string
    valor_total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: StringFieldUpdateOperationsInput | string
    data_emissao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_entrega_prevista?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PedidoCompraUncheckedUpdateManyWithoutCompradorInput = {
    id?: StringFieldUpdateOperationsInput | string
    numero_pedido?: StringFieldUpdateOperationsInput | string
    solicitacao_id?: StringFieldUpdateOperationsInput | string
    fornecedor_id?: StringFieldUpdateOperationsInput | string
    valor_total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: StringFieldUpdateOperationsInput | string
    data_emissao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_entrega_prevista?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuthLogUpdateWithoutUsuarioInput = {
    id?: StringFieldUpdateOperationsInput | string
    evento?: StringFieldUpdateOperationsInput | string
    ip_address?: NullableStringFieldUpdateOperationsInput | string | null
    user_agent?: NullableStringFieldUpdateOperationsInput | string | null
    detalhes?: NullableStringFieldUpdateOperationsInput | string | null
    data_evento?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuthLogUncheckedUpdateWithoutUsuarioInput = {
    id?: StringFieldUpdateOperationsInput | string
    evento?: StringFieldUpdateOperationsInput | string
    ip_address?: NullableStringFieldUpdateOperationsInput | string | null
    user_agent?: NullableStringFieldUpdateOperationsInput | string | null
    detalhes?: NullableStringFieldUpdateOperationsInput | string | null
    data_evento?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuthLogUncheckedUpdateManyWithoutUsuarioInput = {
    id?: StringFieldUpdateOperationsInput | string
    evento?: StringFieldUpdateOperationsInput | string
    ip_address?: NullableStringFieldUpdateOperationsInput | string | null
    user_agent?: NullableStringFieldUpdateOperationsInput | string | null
    detalhes?: NullableStringFieldUpdateOperationsInput | string | null
    data_evento?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArquivoUpdateWithoutUsuarioInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome_original?: StringFieldUpdateOperationsInput | string
    nome_arquivo?: StringFieldUpdateOperationsInput | string
    tipo_mime?: StringFieldUpdateOperationsInput | string
    tamanho?: IntFieldUpdateOperationsInput | number
    caminho_arquivo?: StringFieldUpdateOperationsInput | string
    url_acesso?: StringFieldUpdateOperationsInput | string
    data_upload?: DateTimeFieldUpdateOperationsInput | Date | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    publico?: BoolFieldUpdateOperationsInput | boolean
  }

  export type ArquivoUncheckedUpdateWithoutUsuarioInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome_original?: StringFieldUpdateOperationsInput | string
    nome_arquivo?: StringFieldUpdateOperationsInput | string
    tipo_mime?: StringFieldUpdateOperationsInput | string
    tamanho?: IntFieldUpdateOperationsInput | number
    caminho_arquivo?: StringFieldUpdateOperationsInput | string
    url_acesso?: StringFieldUpdateOperationsInput | string
    data_upload?: DateTimeFieldUpdateOperationsInput | Date | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    publico?: BoolFieldUpdateOperationsInput | boolean
  }

  export type ArquivoUncheckedUpdateManyWithoutUsuarioInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome_original?: StringFieldUpdateOperationsInput | string
    nome_arquivo?: StringFieldUpdateOperationsInput | string
    tipo_mime?: StringFieldUpdateOperationsInput | string
    tamanho?: IntFieldUpdateOperationsInput | number
    caminho_arquivo?: StringFieldUpdateOperationsInput | string
    url_acesso?: StringFieldUpdateOperationsInput | string
    data_upload?: DateTimeFieldUpdateOperationsInput | Date | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    publico?: BoolFieldUpdateOperationsInput | boolean
  }

  export type CotacaoCreateManyFornecedorInput = {
    id?: string
    solicitacao_id: string
    valor_total: Decimal | DecimalJsLike | number | string
    prazo_entrega: number
    condicoes_pagamento?: string | null
    validade_proposta?: Date | string | null
    observacoes?: string | null
    is_vencedora?: boolean
    data_criacao?: Date | string
  }

  export type PedidoCompraCreateManyFornecedorInput = {
    id?: string
    numero_pedido: string
    solicitacao_id: string
    comprador_id: string
    valor_total: Decimal | DecimalJsLike | number | string
    status?: string
    data_emissao?: Date | string
    data_entrega_prevista?: Date | string | null
    observacoes?: string | null
    data_criacao?: Date | string
    data_atualizacao?: Date | string
  }

  export type CotacaoUpdateWithoutFornecedorInput = {
    id?: StringFieldUpdateOperationsInput | string
    valor_total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    prazo_entrega?: IntFieldUpdateOperationsInput | number
    condicoes_pagamento?: NullableStringFieldUpdateOperationsInput | string | null
    validade_proposta?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    is_vencedora?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    solicitacao?: SolicitacaoUpdateOneRequiredWithoutCotacoesNestedInput
  }

  export type CotacaoUncheckedUpdateWithoutFornecedorInput = {
    id?: StringFieldUpdateOperationsInput | string
    solicitacao_id?: StringFieldUpdateOperationsInput | string
    valor_total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    prazo_entrega?: IntFieldUpdateOperationsInput | number
    condicoes_pagamento?: NullableStringFieldUpdateOperationsInput | string | null
    validade_proposta?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    is_vencedora?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CotacaoUncheckedUpdateManyWithoutFornecedorInput = {
    id?: StringFieldUpdateOperationsInput | string
    solicitacao_id?: StringFieldUpdateOperationsInput | string
    valor_total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    prazo_entrega?: IntFieldUpdateOperationsInput | number
    condicoes_pagamento?: NullableStringFieldUpdateOperationsInput | string | null
    validade_proposta?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    is_vencedora?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PedidoCompraUpdateWithoutFornecedorInput = {
    id?: StringFieldUpdateOperationsInput | string
    numero_pedido?: StringFieldUpdateOperationsInput | string
    valor_total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: StringFieldUpdateOperationsInput | string
    data_emissao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_entrega_prevista?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    solicitacao?: SolicitacaoUpdateOneRequiredWithoutPedidosNestedInput
    comprador?: UsuarioUpdateOneRequiredWithoutPedidos_criadosNestedInput
  }

  export type PedidoCompraUncheckedUpdateWithoutFornecedorInput = {
    id?: StringFieldUpdateOperationsInput | string
    numero_pedido?: StringFieldUpdateOperationsInput | string
    solicitacao_id?: StringFieldUpdateOperationsInput | string
    comprador_id?: StringFieldUpdateOperationsInput | string
    valor_total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: StringFieldUpdateOperationsInput | string
    data_emissao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_entrega_prevista?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PedidoCompraUncheckedUpdateManyWithoutFornecedorInput = {
    id?: StringFieldUpdateOperationsInput | string
    numero_pedido?: StringFieldUpdateOperationsInput | string
    solicitacao_id?: StringFieldUpdateOperationsInput | string
    comprador_id?: StringFieldUpdateOperationsInput | string
    valor_total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: StringFieldUpdateOperationsInput | string
    data_emissao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_entrega_prevista?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ItemSolicitacaoCreateManySolicitacaoInput = {
    id?: string
    descricao_item: string
    quantidade: number
    unidade_medida: string
    valor_unitario?: Decimal | DecimalJsLike | number | string | null
    especificacoes?: string | null
    marca_preferencial?: string | null
    data_criacao?: Date | string
  }

  export type AprovacaoCreateManySolicitacaoInput = {
    id?: string
    aprovador_id: string
    status: string
    comentarios?: string | null
    data_aprovacao?: Date | string | null
    data_criacao?: Date | string
  }

  export type CotacaoCreateManySolicitacaoInput = {
    id?: string
    fornecedor_id: string
    valor_total: Decimal | DecimalJsLike | number | string
    prazo_entrega: number
    condicoes_pagamento?: string | null
    validade_proposta?: Date | string | null
    observacoes?: string | null
    is_vencedora?: boolean
    data_criacao?: Date | string
  }

  export type PedidoCompraCreateManySolicitacaoInput = {
    id?: string
    numero_pedido: string
    fornecedor_id: string
    comprador_id: string
    valor_total: Decimal | DecimalJsLike | number | string
    status?: string
    data_emissao?: Date | string
    data_entrega_prevista?: Date | string | null
    observacoes?: string | null
    data_criacao?: Date | string
    data_atualizacao?: Date | string
  }

  export type AnexoSolicitacaoCreateManySolicitacaoInput = {
    id?: string
    nome_arquivo: string
    nome_original: string
    tipo_arquivo: string
    tamanho_arquivo: number
    caminho_arquivo: string
    data_upload?: Date | string
  }

  export type ItemSolicitacaoUpdateWithoutSolicitacaoInput = {
    id?: StringFieldUpdateOperationsInput | string
    descricao_item?: StringFieldUpdateOperationsInput | string
    quantidade?: IntFieldUpdateOperationsInput | number
    unidade_medida?: StringFieldUpdateOperationsInput | string
    valor_unitario?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    especificacoes?: NullableStringFieldUpdateOperationsInput | string | null
    marca_preferencial?: NullableStringFieldUpdateOperationsInput | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ItemSolicitacaoUncheckedUpdateWithoutSolicitacaoInput = {
    id?: StringFieldUpdateOperationsInput | string
    descricao_item?: StringFieldUpdateOperationsInput | string
    quantidade?: IntFieldUpdateOperationsInput | number
    unidade_medida?: StringFieldUpdateOperationsInput | string
    valor_unitario?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    especificacoes?: NullableStringFieldUpdateOperationsInput | string | null
    marca_preferencial?: NullableStringFieldUpdateOperationsInput | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ItemSolicitacaoUncheckedUpdateManyWithoutSolicitacaoInput = {
    id?: StringFieldUpdateOperationsInput | string
    descricao_item?: StringFieldUpdateOperationsInput | string
    quantidade?: IntFieldUpdateOperationsInput | number
    unidade_medida?: StringFieldUpdateOperationsInput | string
    valor_unitario?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    especificacoes?: NullableStringFieldUpdateOperationsInput | string | null
    marca_preferencial?: NullableStringFieldUpdateOperationsInput | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AprovacaoUpdateWithoutSolicitacaoInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    comentarios?: NullableStringFieldUpdateOperationsInput | string | null
    data_aprovacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    aprovador?: UsuarioUpdateOneRequiredWithoutAprovacoesNestedInput
  }

  export type AprovacaoUncheckedUpdateWithoutSolicitacaoInput = {
    id?: StringFieldUpdateOperationsInput | string
    aprovador_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    comentarios?: NullableStringFieldUpdateOperationsInput | string | null
    data_aprovacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AprovacaoUncheckedUpdateManyWithoutSolicitacaoInput = {
    id?: StringFieldUpdateOperationsInput | string
    aprovador_id?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    comentarios?: NullableStringFieldUpdateOperationsInput | string | null
    data_aprovacao?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CotacaoUpdateWithoutSolicitacaoInput = {
    id?: StringFieldUpdateOperationsInput | string
    valor_total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    prazo_entrega?: IntFieldUpdateOperationsInput | number
    condicoes_pagamento?: NullableStringFieldUpdateOperationsInput | string | null
    validade_proposta?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    is_vencedora?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    fornecedor?: FornecedorUpdateOneRequiredWithoutCotacoesNestedInput
  }

  export type CotacaoUncheckedUpdateWithoutSolicitacaoInput = {
    id?: StringFieldUpdateOperationsInput | string
    fornecedor_id?: StringFieldUpdateOperationsInput | string
    valor_total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    prazo_entrega?: IntFieldUpdateOperationsInput | number
    condicoes_pagamento?: NullableStringFieldUpdateOperationsInput | string | null
    validade_proposta?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    is_vencedora?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CotacaoUncheckedUpdateManyWithoutSolicitacaoInput = {
    id?: StringFieldUpdateOperationsInput | string
    fornecedor_id?: StringFieldUpdateOperationsInput | string
    valor_total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    prazo_entrega?: IntFieldUpdateOperationsInput | number
    condicoes_pagamento?: NullableStringFieldUpdateOperationsInput | string | null
    validade_proposta?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    is_vencedora?: BoolFieldUpdateOperationsInput | boolean
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PedidoCompraUpdateWithoutSolicitacaoInput = {
    id?: StringFieldUpdateOperationsInput | string
    numero_pedido?: StringFieldUpdateOperationsInput | string
    valor_total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: StringFieldUpdateOperationsInput | string
    data_emissao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_entrega_prevista?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
    fornecedor?: FornecedorUpdateOneRequiredWithoutPedidosNestedInput
    comprador?: UsuarioUpdateOneRequiredWithoutPedidos_criadosNestedInput
  }

  export type PedidoCompraUncheckedUpdateWithoutSolicitacaoInput = {
    id?: StringFieldUpdateOperationsInput | string
    numero_pedido?: StringFieldUpdateOperationsInput | string
    fornecedor_id?: StringFieldUpdateOperationsInput | string
    comprador_id?: StringFieldUpdateOperationsInput | string
    valor_total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: StringFieldUpdateOperationsInput | string
    data_emissao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_entrega_prevista?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PedidoCompraUncheckedUpdateManyWithoutSolicitacaoInput = {
    id?: StringFieldUpdateOperationsInput | string
    numero_pedido?: StringFieldUpdateOperationsInput | string
    fornecedor_id?: StringFieldUpdateOperationsInput | string
    comprador_id?: StringFieldUpdateOperationsInput | string
    valor_total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: StringFieldUpdateOperationsInput | string
    data_emissao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_entrega_prevista?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    observacoes?: NullableStringFieldUpdateOperationsInput | string | null
    data_criacao?: DateTimeFieldUpdateOperationsInput | Date | string
    data_atualizacao?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnexoSolicitacaoUpdateWithoutSolicitacaoInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome_arquivo?: StringFieldUpdateOperationsInput | string
    nome_original?: StringFieldUpdateOperationsInput | string
    tipo_arquivo?: StringFieldUpdateOperationsInput | string
    tamanho_arquivo?: IntFieldUpdateOperationsInput | number
    caminho_arquivo?: StringFieldUpdateOperationsInput | string
    data_upload?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnexoSolicitacaoUncheckedUpdateWithoutSolicitacaoInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome_arquivo?: StringFieldUpdateOperationsInput | string
    nome_original?: StringFieldUpdateOperationsInput | string
    tipo_arquivo?: StringFieldUpdateOperationsInput | string
    tamanho_arquivo?: IntFieldUpdateOperationsInput | number
    caminho_arquivo?: StringFieldUpdateOperationsInput | string
    data_upload?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnexoSolicitacaoUncheckedUpdateManyWithoutSolicitacaoInput = {
    id?: StringFieldUpdateOperationsInput | string
    nome_arquivo?: StringFieldUpdateOperationsInput | string
    nome_original?: StringFieldUpdateOperationsInput | string
    tipo_arquivo?: StringFieldUpdateOperationsInput | string
    tamanho_arquivo?: IntFieldUpdateOperationsInput | number
    caminho_arquivo?: StringFieldUpdateOperationsInput | string
    data_upload?: DateTimeFieldUpdateOperationsInput | Date | string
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