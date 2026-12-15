import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerRegulatoryOffice {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeFilingCount: {
      displayName: 'ActiveFilingCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    establishedDate: {
      displayName: 'EstablishedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isAutomated: {
      displayName: 'IsAutomated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    officeName: {
      displayName: 'OfficeName';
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
  };

  /**
   * Registers a new government regulatory office in the coordination practice's scope, establishing the organizational boundary for filing management.
   */
  export interface Params {
    readonly activeFilingCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly establishedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAutomated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly officeName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new government regulatory office in the coordination practice's scope, establishing the organizational boundary for filing management.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerRegulatoryOffice.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerRegulatoryOffice.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new government regulatory office in the coordination practice's scope, establishing the organizational boundary for filing management.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [activeFilingCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} establishedDate
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAutomated]
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"string">} officeName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerRegulatoryOffice extends ActionDefinition<registerRegulatoryOffice.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerRegulatoryOffice';
    description: "Registers a new government regulatory office in the coordination practice's scope, establishing the organizational boundary for filing management.";
    displayName: 'Register Regulatory Office';
    modifiedEntities: {
      RegulatoryOffice: {
        created: true;
        modified: false;
      };
    };
    parameters: registerRegulatoryOffice.ParamsDefinition;
    rid: 'ri.action.register-regulatory-office';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-regulatory-office';

    signatures: registerRegulatoryOffice.Signatures;
  };
  apiName: 'registerRegulatoryOffice';
  type: 'action';
  unsanitizedApiName: 'register-regulatory-office';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerRegulatoryOffice: registerRegulatoryOffice = {
  apiName: 'registerRegulatoryOffice',
  type: 'action',
  unsanitizedApiName: 'register-regulatory-office',
  osdkMetadata: $osdkMetadata,
};
