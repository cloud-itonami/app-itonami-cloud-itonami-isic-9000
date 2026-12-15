import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordCulturalAccessEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accessCount: {
      displayName: 'AccessCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    accessMode: {
      displayName: 'AccessMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPubliclyAccessible: {
      displayName: 'IsPubliclyAccessible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastAccessedAt: {
      displayName: 'LastAccessedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Logs a new access event against a cultural access record and increments the access count.
   */
  export interface Params {
    readonly accessCount: ActionParam.PrimitiveType<'integer'>;

    readonly accessMode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPubliclyAccessible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastAccessedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a new access event against a cultural access record and increments the access count.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordCulturalAccessEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordCulturalAccessEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a new access event against a cultural access record and increments the access count.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} accessCount
 * @param {ActionParam.PrimitiveType<"string">} accessMode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPubliclyAccessible]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastAccessedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordCulturalAccessEvent extends ActionDefinition<recordCulturalAccessEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordCulturalAccessEvent';
    description: 'Logs a new access event against a cultural access record and increments the access count.';
    displayName: 'Record Cultural Access Event';
    modifiedEntities: {
      CulturalAccessRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordCulturalAccessEvent.ParamsDefinition;
    rid: 'ri.action.record-cultural-access-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-cultural-access-event';

    signatures: recordCulturalAccessEvent.Signatures;
  };
  apiName: 'recordCulturalAccessEvent';
  type: 'action';
  unsanitizedApiName: 'record-cultural-access-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordCulturalAccessEvent: recordCulturalAccessEvent = {
  apiName: 'recordCulturalAccessEvent',
  type: 'action',
  unsanitizedApiName: 'record-cultural-access-event',
  osdkMetadata: $osdkMetadata,
};
