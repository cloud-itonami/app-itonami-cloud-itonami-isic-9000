import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueProductionRelease {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    distributionChannels: {
      displayName: 'DistributionChannels';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isReleased: {
      displayName: 'IsReleased';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    releaseDate: {
      displayName: 'ReleaseDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    releaseTitle: {
      displayName: 'ReleaseTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    revenueEstimate: {
      displayName: 'RevenueEstimate';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Finalizes and issues a production release after all prerequisites are satisfied.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly distributionChannels: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReleased?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly releaseDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly releaseTitle: ActionParam.PrimitiveType<'string'>;

    readonly revenueEstimate?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes and issues a production release after all prerequisites are satisfied.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueProductionRelease.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueProductionRelease.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes and issues a production release after all prerequisites are satisfied.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} distributionChannels
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReleased]
 * @param {ActionParam.PrimitiveType<"timestamp">} releaseDate
 * @param {ActionParam.PrimitiveType<"string">} releaseTitle
 * @param {ActionParam.PrimitiveType<"double">} [revenueEstimate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueProductionRelease extends ActionDefinition<issueProductionRelease.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueProductionRelease';
    description: 'Finalizes and issues a production release after all prerequisites are satisfied.';
    displayName: 'Issue Production Release';
    modifiedEntities: {
      ProductionRelease: {
        created: true;
        modified: false;
      };
    };
    parameters: issueProductionRelease.ParamsDefinition;
    rid: 'ri.action.issue-production-release';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-production-release';

    signatures: issueProductionRelease.Signatures;
  };
  apiName: 'issueProductionRelease';
  type: 'action';
  unsanitizedApiName: 'issue-production-release';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueProductionRelease: issueProductionRelease = {
  apiName: 'issueProductionRelease',
  type: 'action',
  unsanitizedApiName: 'issue-production-release',
  osdkMetadata: $osdkMetadata,
};
