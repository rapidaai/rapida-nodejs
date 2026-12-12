// GENERATED CODE -- DO NOT EDIT!

// package: web_api
// file: access-management-api.proto

import * as access_management_api_pb from "./access-management-api_pb";
import * as grpc from "grpc";

interface IAccessManagementServiceService extends grpc.ServiceDefinition<grpc.UntypedServiceImplementation> {
  listPermissions: grpc.MethodDefinition<access_management_api_pb.ListPermissionsRequest, access_management_api_pb.ListPermissionsResponse>;
  listRoles: grpc.MethodDefinition<access_management_api_pb.ListRolesRequest, access_management_api_pb.ListRolesResponse>;
  getRole: grpc.MethodDefinition<access_management_api_pb.GetRoleRequest, access_management_api_pb.GetRoleResponse>;
  createCustomRole: grpc.MethodDefinition<access_management_api_pb.CreateCustomRoleRequest, access_management_api_pb.CreateCustomRoleResponse>;
  updateCustomRole: grpc.MethodDefinition<access_management_api_pb.UpdateCustomRoleRequest, access_management_api_pb.UpdateCustomRoleResponse>;
  reduceCustomRolePermissions: grpc.MethodDefinition<access_management_api_pb.ReduceCustomRolePermissionsRequest, access_management_api_pb.ReduceCustomRolePermissionsResponse>;
  archiveCustomRole: grpc.MethodDefinition<access_management_api_pb.ArchiveCustomRoleRequest, access_management_api_pb.ArchiveCustomRoleResponse>;
}

export const AccessManagementServiceService: IAccessManagementServiceService;

export interface IAccessManagementServiceServer extends grpc.UntypedServiceImplementation {
  listPermissions: grpc.handleUnaryCall<access_management_api_pb.ListPermissionsRequest, access_management_api_pb.ListPermissionsResponse>;
  listRoles: grpc.handleUnaryCall<access_management_api_pb.ListRolesRequest, access_management_api_pb.ListRolesResponse>;
  getRole: grpc.handleUnaryCall<access_management_api_pb.GetRoleRequest, access_management_api_pb.GetRoleResponse>;
  createCustomRole: grpc.handleUnaryCall<access_management_api_pb.CreateCustomRoleRequest, access_management_api_pb.CreateCustomRoleResponse>;
  updateCustomRole: grpc.handleUnaryCall<access_management_api_pb.UpdateCustomRoleRequest, access_management_api_pb.UpdateCustomRoleResponse>;
  reduceCustomRolePermissions: grpc.handleUnaryCall<access_management_api_pb.ReduceCustomRolePermissionsRequest, access_management_api_pb.ReduceCustomRolePermissionsResponse>;
  archiveCustomRole: grpc.handleUnaryCall<access_management_api_pb.ArchiveCustomRoleRequest, access_management_api_pb.ArchiveCustomRoleResponse>;
}

export class AccessManagementServiceClient extends grpc.Client {
  constructor(address: string, credentials: grpc.ChannelCredentials, options?: object);
  listPermissions(argument: access_management_api_pb.ListPermissionsRequest, callback: grpc.requestCallback<access_management_api_pb.ListPermissionsResponse>): grpc.ClientUnaryCall;
  listPermissions(argument: access_management_api_pb.ListPermissionsRequest, metadataOrOptions: grpc.Metadata | grpc.CallOptions | null, callback: grpc.requestCallback<access_management_api_pb.ListPermissionsResponse>): grpc.ClientUnaryCall;
  listPermissions(argument: access_management_api_pb.ListPermissionsRequest, metadata: grpc.Metadata | null, options: grpc.CallOptions | null, callback: grpc.requestCallback<access_management_api_pb.ListPermissionsResponse>): grpc.ClientUnaryCall;
  listRoles(argument: access_management_api_pb.ListRolesRequest, callback: grpc.requestCallback<access_management_api_pb.ListRolesResponse>): grpc.ClientUnaryCall;
  listRoles(argument: access_management_api_pb.ListRolesRequest, metadataOrOptions: grpc.Metadata | grpc.CallOptions | null, callback: grpc.requestCallback<access_management_api_pb.ListRolesResponse>): grpc.ClientUnaryCall;
  listRoles(argument: access_management_api_pb.ListRolesRequest, metadata: grpc.Metadata | null, options: grpc.CallOptions | null, callback: grpc.requestCallback<access_management_api_pb.ListRolesResponse>): grpc.ClientUnaryCall;
  getRole(argument: access_management_api_pb.GetRoleRequest, callback: grpc.requestCallback<access_management_api_pb.GetRoleResponse>): grpc.ClientUnaryCall;
  getRole(argument: access_management_api_pb.GetRoleRequest, metadataOrOptions: grpc.Metadata | grpc.CallOptions | null, callback: grpc.requestCallback<access_management_api_pb.GetRoleResponse>): grpc.ClientUnaryCall;
  getRole(argument: access_management_api_pb.GetRoleRequest, metadata: grpc.Metadata | null, options: grpc.CallOptions | null, callback: grpc.requestCallback<access_management_api_pb.GetRoleResponse>): grpc.ClientUnaryCall;
  createCustomRole(argument: access_management_api_pb.CreateCustomRoleRequest, callback: grpc.requestCallback<access_management_api_pb.CreateCustomRoleResponse>): grpc.ClientUnaryCall;
  createCustomRole(argument: access_management_api_pb.CreateCustomRoleRequest, metadataOrOptions: grpc.Metadata | grpc.CallOptions | null, callback: grpc.requestCallback<access_management_api_pb.CreateCustomRoleResponse>): grpc.ClientUnaryCall;
  createCustomRole(argument: access_management_api_pb.CreateCustomRoleRequest, metadata: grpc.Metadata | null, options: grpc.CallOptions | null, callback: grpc.requestCallback<access_management_api_pb.CreateCustomRoleResponse>): grpc.ClientUnaryCall;
  updateCustomRole(argument: access_management_api_pb.UpdateCustomRoleRequest, callback: grpc.requestCallback<access_management_api_pb.UpdateCustomRoleResponse>): grpc.ClientUnaryCall;
  updateCustomRole(argument: access_management_api_pb.UpdateCustomRoleRequest, metadataOrOptions: grpc.Metadata | grpc.CallOptions | null, callback: grpc.requestCallback<access_management_api_pb.UpdateCustomRoleResponse>): grpc.ClientUnaryCall;
  updateCustomRole(argument: access_management_api_pb.UpdateCustomRoleRequest, metadata: grpc.Metadata | null, options: grpc.CallOptions | null, callback: grpc.requestCallback<access_management_api_pb.UpdateCustomRoleResponse>): grpc.ClientUnaryCall;
  reduceCustomRolePermissions(argument: access_management_api_pb.ReduceCustomRolePermissionsRequest, callback: grpc.requestCallback<access_management_api_pb.ReduceCustomRolePermissionsResponse>): grpc.ClientUnaryCall;
  reduceCustomRolePermissions(argument: access_management_api_pb.ReduceCustomRolePermissionsRequest, metadataOrOptions: grpc.Metadata | grpc.CallOptions | null, callback: grpc.requestCallback<access_management_api_pb.ReduceCustomRolePermissionsResponse>): grpc.ClientUnaryCall;
  reduceCustomRolePermissions(argument: access_management_api_pb.ReduceCustomRolePermissionsRequest, metadata: grpc.Metadata | null, options: grpc.CallOptions | null, callback: grpc.requestCallback<access_management_api_pb.ReduceCustomRolePermissionsResponse>): grpc.ClientUnaryCall;
  archiveCustomRole(argument: access_management_api_pb.ArchiveCustomRoleRequest, callback: grpc.requestCallback<access_management_api_pb.ArchiveCustomRoleResponse>): grpc.ClientUnaryCall;
  archiveCustomRole(argument: access_management_api_pb.ArchiveCustomRoleRequest, metadataOrOptions: grpc.Metadata | grpc.CallOptions | null, callback: grpc.requestCallback<access_management_api_pb.ArchiveCustomRoleResponse>): grpc.ClientUnaryCall;
  archiveCustomRole(argument: access_management_api_pb.ArchiveCustomRoleRequest, metadata: grpc.Metadata | null, options: grpc.CallOptions | null, callback: grpc.requestCallback<access_management_api_pb.ArchiveCustomRoleResponse>): grpc.ClientUnaryCall;
}
