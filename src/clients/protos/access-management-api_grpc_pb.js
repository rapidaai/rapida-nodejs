// GENERATED CODE -- DO NOT EDIT!

'use strict';
var grpc = require('@grpc/grpc-js');
var access$management$api_pb = require('./access-management-api_pb.js');
var common_pb = require('./common_pb.js');
var google_protobuf_timestamp_pb = require('google-protobuf/google/protobuf/timestamp_pb.js');

function serialize_web_api_ArchiveCustomRoleRequest(arg) {
  if (!(arg instanceof access$management$api_pb.ArchiveCustomRoleRequest)) {
    throw new Error('Expected argument of type web_api.ArchiveCustomRoleRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_web_api_ArchiveCustomRoleRequest(buffer_arg) {
  return access$management$api_pb.ArchiveCustomRoleRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_web_api_ArchiveCustomRoleResponse(arg) {
  if (!(arg instanceof access$management$api_pb.ArchiveCustomRoleResponse)) {
    throw new Error('Expected argument of type web_api.ArchiveCustomRoleResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_web_api_ArchiveCustomRoleResponse(buffer_arg) {
  return access$management$api_pb.ArchiveCustomRoleResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_web_api_CreateCustomRoleRequest(arg) {
  if (!(arg instanceof access$management$api_pb.CreateCustomRoleRequest)) {
    throw new Error('Expected argument of type web_api.CreateCustomRoleRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_web_api_CreateCustomRoleRequest(buffer_arg) {
  return access$management$api_pb.CreateCustomRoleRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_web_api_CreateCustomRoleResponse(arg) {
  if (!(arg instanceof access$management$api_pb.CreateCustomRoleResponse)) {
    throw new Error('Expected argument of type web_api.CreateCustomRoleResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_web_api_CreateCustomRoleResponse(buffer_arg) {
  return access$management$api_pb.CreateCustomRoleResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_web_api_GetRoleRequest(arg) {
  if (!(arg instanceof access$management$api_pb.GetRoleRequest)) {
    throw new Error('Expected argument of type web_api.GetRoleRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_web_api_GetRoleRequest(buffer_arg) {
  return access$management$api_pb.GetRoleRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_web_api_GetRoleResponse(arg) {
  if (!(arg instanceof access$management$api_pb.GetRoleResponse)) {
    throw new Error('Expected argument of type web_api.GetRoleResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_web_api_GetRoleResponse(buffer_arg) {
  return access$management$api_pb.GetRoleResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_web_api_ListPermissionsRequest(arg) {
  if (!(arg instanceof access$management$api_pb.ListPermissionsRequest)) {
    throw new Error('Expected argument of type web_api.ListPermissionsRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_web_api_ListPermissionsRequest(buffer_arg) {
  return access$management$api_pb.ListPermissionsRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_web_api_ListPermissionsResponse(arg) {
  if (!(arg instanceof access$management$api_pb.ListPermissionsResponse)) {
    throw new Error('Expected argument of type web_api.ListPermissionsResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_web_api_ListPermissionsResponse(buffer_arg) {
  return access$management$api_pb.ListPermissionsResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_web_api_ListRolesRequest(arg) {
  if (!(arg instanceof access$management$api_pb.ListRolesRequest)) {
    throw new Error('Expected argument of type web_api.ListRolesRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_web_api_ListRolesRequest(buffer_arg) {
  return access$management$api_pb.ListRolesRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_web_api_ListRolesResponse(arg) {
  if (!(arg instanceof access$management$api_pb.ListRolesResponse)) {
    throw new Error('Expected argument of type web_api.ListRolesResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_web_api_ListRolesResponse(buffer_arg) {
  return access$management$api_pb.ListRolesResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_web_api_ReduceCustomRolePermissionsRequest(arg) {
  if (!(arg instanceof access$management$api_pb.ReduceCustomRolePermissionsRequest)) {
    throw new Error('Expected argument of type web_api.ReduceCustomRolePermissionsRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_web_api_ReduceCustomRolePermissionsRequest(buffer_arg) {
  return access$management$api_pb.ReduceCustomRolePermissionsRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_web_api_ReduceCustomRolePermissionsResponse(arg) {
  if (!(arg instanceof access$management$api_pb.ReduceCustomRolePermissionsResponse)) {
    throw new Error('Expected argument of type web_api.ReduceCustomRolePermissionsResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_web_api_ReduceCustomRolePermissionsResponse(buffer_arg) {
  return access$management$api_pb.ReduceCustomRolePermissionsResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_web_api_UpdateCustomRoleRequest(arg) {
  if (!(arg instanceof access$management$api_pb.UpdateCustomRoleRequest)) {
    throw new Error('Expected argument of type web_api.UpdateCustomRoleRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_web_api_UpdateCustomRoleRequest(buffer_arg) {
  return access$management$api_pb.UpdateCustomRoleRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_web_api_UpdateCustomRoleResponse(arg) {
  if (!(arg instanceof access$management$api_pb.UpdateCustomRoleResponse)) {
    throw new Error('Expected argument of type web_api.UpdateCustomRoleResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_web_api_UpdateCustomRoleResponse(buffer_arg) {
  return access$management$api_pb.UpdateCustomRoleResponse.deserializeBinary(new Uint8Array(buffer_arg));
}


var AccessManagementServiceService = exports.AccessManagementServiceService = {
  listPermissions: {
    path: '/web_api.AccessManagementService/ListPermissions',
    requestStream: false,
    responseStream: false,
    requestType: access$management$api_pb.ListPermissionsRequest,
    responseType: access$management$api_pb.ListPermissionsResponse,
    requestSerialize: serialize_web_api_ListPermissionsRequest,
    requestDeserialize: deserialize_web_api_ListPermissionsRequest,
    responseSerialize: serialize_web_api_ListPermissionsResponse,
    responseDeserialize: deserialize_web_api_ListPermissionsResponse,
  },
  listRoles: {
    path: '/web_api.AccessManagementService/ListRoles',
    requestStream: false,
    responseStream: false,
    requestType: access$management$api_pb.ListRolesRequest,
    responseType: access$management$api_pb.ListRolesResponse,
    requestSerialize: serialize_web_api_ListRolesRequest,
    requestDeserialize: deserialize_web_api_ListRolesRequest,
    responseSerialize: serialize_web_api_ListRolesResponse,
    responseDeserialize: deserialize_web_api_ListRolesResponse,
  },
  getRole: {
    path: '/web_api.AccessManagementService/GetRole',
    requestStream: false,
    responseStream: false,
    requestType: access$management$api_pb.GetRoleRequest,
    responseType: access$management$api_pb.GetRoleResponse,
    requestSerialize: serialize_web_api_GetRoleRequest,
    requestDeserialize: deserialize_web_api_GetRoleRequest,
    responseSerialize: serialize_web_api_GetRoleResponse,
    responseDeserialize: deserialize_web_api_GetRoleResponse,
  },
  createCustomRole: {
    path: '/web_api.AccessManagementService/CreateCustomRole',
    requestStream: false,
    responseStream: false,
    requestType: access$management$api_pb.CreateCustomRoleRequest,
    responseType: access$management$api_pb.CreateCustomRoleResponse,
    requestSerialize: serialize_web_api_CreateCustomRoleRequest,
    requestDeserialize: deserialize_web_api_CreateCustomRoleRequest,
    responseSerialize: serialize_web_api_CreateCustomRoleResponse,
    responseDeserialize: deserialize_web_api_CreateCustomRoleResponse,
  },
  updateCustomRole: {
    path: '/web_api.AccessManagementService/UpdateCustomRole',
    requestStream: false,
    responseStream: false,
    requestType: access$management$api_pb.UpdateCustomRoleRequest,
    responseType: access$management$api_pb.UpdateCustomRoleResponse,
    requestSerialize: serialize_web_api_UpdateCustomRoleRequest,
    requestDeserialize: deserialize_web_api_UpdateCustomRoleRequest,
    responseSerialize: serialize_web_api_UpdateCustomRoleResponse,
    responseDeserialize: deserialize_web_api_UpdateCustomRoleResponse,
  },
  reduceCustomRolePermissions: {
    path: '/web_api.AccessManagementService/ReduceCustomRolePermissions',
    requestStream: false,
    responseStream: false,
    requestType: access$management$api_pb.ReduceCustomRolePermissionsRequest,
    responseType: access$management$api_pb.ReduceCustomRolePermissionsResponse,
    requestSerialize: serialize_web_api_ReduceCustomRolePermissionsRequest,
    requestDeserialize: deserialize_web_api_ReduceCustomRolePermissionsRequest,
    responseSerialize: serialize_web_api_ReduceCustomRolePermissionsResponse,
    responseDeserialize: deserialize_web_api_ReduceCustomRolePermissionsResponse,
  },
  archiveCustomRole: {
    path: '/web_api.AccessManagementService/ArchiveCustomRole',
    requestStream: false,
    responseStream: false,
    requestType: access$management$api_pb.ArchiveCustomRoleRequest,
    responseType: access$management$api_pb.ArchiveCustomRoleResponse,
    requestSerialize: serialize_web_api_ArchiveCustomRoleRequest,
    requestDeserialize: deserialize_web_api_ArchiveCustomRoleRequest,
    responseSerialize: serialize_web_api_ArchiveCustomRoleResponse,
    responseDeserialize: deserialize_web_api_ArchiveCustomRoleResponse,
  },
};

exports.AccessManagementServiceClient = grpc.makeGenericClientConstructor(AccessManagementServiceService, 'AccessManagementService');
