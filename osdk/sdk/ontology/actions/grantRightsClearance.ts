import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace grantRightsClearance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    clearedAt: {
      displayName: 'ClearedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isCleared: {
      displayName: 'IsCleared';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    licenseType: {
      displayName: 'LicenseType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rightsHolder: {
      displayName: 'RightsHolder';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    workTitle: {
      displayName: 'WorkTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records a rights clearance decision and updates the clearance status.
   */
  export interface Params {
    readonly clearedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCleared?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly licenseType: ActionParam.PrimitiveType<'string'>;

    readonly rightsHolder: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workTitle: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a rights clearance decision and updates the clearance status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: grantRightsClearance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<grantRightsClearance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a rights clearance decision and updates the clearance status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [clearedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCleared]
 * @param {ActionParam.PrimitiveType<"string">} licenseType
 * @param {ActionParam.PrimitiveType<"string">} rightsHolder
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workTitle
 */
export interface grantRightsClearance extends ActionDefinition<grantRightsClearance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'grantRightsClearance';
    description: 'Records a rights clearance decision and updates the clearance status.';
    displayName: 'Grant Rights Clearance';
    modifiedEntities: {
      RightsClearance: {
        created: true;
        modified: false;
      };
    };
    parameters: grantRightsClearance.ParamsDefinition;
    rid: 'ri.action.grant-rights-clearance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'grant-rights-clearance';

    signatures: grantRightsClearance.Signatures;
  };
  apiName: 'grantRightsClearance';
  type: 'action';
  unsanitizedApiName: 'grant-rights-clearance';
  osdkMetadata: typeof $osdkMetadata;
}

export const grantRightsClearance: grantRightsClearance = {
  apiName: 'grantRightsClearance',
  type: 'action',
  unsanitizedApiName: 'grant-rights-clearance',
  osdkMetadata: $osdkMetadata,
};
