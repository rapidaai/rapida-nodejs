// GENERATED CODE -- DO NOT EDIT!

'use strict';
var grpc = require('@grpc/grpc-js');
var dashboard$api_pb = require('./dashboard-api_pb.js');
var common_pb = require('./common_pb.js');
var google_protobuf_timestamp_pb = require('google-protobuf/google/protobuf/timestamp_pb.js');

function serialize_dashboard_api_GetProjectDashboardAnalyticsRequest(arg) {
  if (!(arg instanceof dashboard$api_pb.GetProjectDashboardAnalyticsRequest)) {
    throw new Error('Expected argument of type dashboard_api.GetProjectDashboardAnalyticsRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_dashboard_api_GetProjectDashboardAnalyticsRequest(buffer_arg) {
  return dashboard$api_pb.GetProjectDashboardAnalyticsRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_dashboard_api_GetProjectDashboardAnalyticsResponse(arg) {
  if (!(arg instanceof dashboard$api_pb.GetProjectDashboardAnalyticsResponse)) {
    throw new Error('Expected argument of type dashboard_api.GetProjectDashboardAnalyticsResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_dashboard_api_GetProjectDashboardAnalyticsResponse(buffer_arg) {
  return dashboard$api_pb.GetProjectDashboardAnalyticsResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_dashboard_api_GetProjectDashboardRequest(arg) {
  if (!(arg instanceof dashboard$api_pb.GetProjectDashboardRequest)) {
    throw new Error('Expected argument of type dashboard_api.GetProjectDashboardRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_dashboard_api_GetProjectDashboardRequest(buffer_arg) {
  return dashboard$api_pb.GetProjectDashboardRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_dashboard_api_GetProjectDashboardResponse(arg) {
  if (!(arg instanceof dashboard$api_pb.GetProjectDashboardResponse)) {
    throw new Error('Expected argument of type dashboard_api.GetProjectDashboardResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_dashboard_api_GetProjectDashboardResponse(buffer_arg) {
  return dashboard$api_pb.GetProjectDashboardResponse.deserializeBinary(new Uint8Array(buffer_arg));
}


var DashboardServiceService = exports.DashboardServiceService = {
  getProjectDashboard: {
    path: '/dashboard_api.DashboardService/GetProjectDashboard',
    requestStream: false,
    responseStream: false,
    requestType: dashboard$api_pb.GetProjectDashboardRequest,
    responseType: dashboard$api_pb.GetProjectDashboardResponse,
    requestSerialize: serialize_dashboard_api_GetProjectDashboardRequest,
    requestDeserialize: deserialize_dashboard_api_GetProjectDashboardRequest,
    responseSerialize: serialize_dashboard_api_GetProjectDashboardResponse,
    responseDeserialize: deserialize_dashboard_api_GetProjectDashboardResponse,
  },
};

exports.DashboardServiceClient = grpc.makeGenericClientConstructor(DashboardServiceService, 'DashboardService');
var ProjectDashboardAnalyticsServiceService = exports.ProjectDashboardAnalyticsServiceService = {
  getProjectDashboardAnalytics: {
    path: '/dashboard_api.ProjectDashboardAnalyticsService/GetProjectDashboardAnalytics',
    requestStream: false,
    responseStream: false,
    requestType: dashboard$api_pb.GetProjectDashboardAnalyticsRequest,
    responseType: dashboard$api_pb.GetProjectDashboardAnalyticsResponse,
    requestSerialize: serialize_dashboard_api_GetProjectDashboardAnalyticsRequest,
    requestDeserialize: deserialize_dashboard_api_GetProjectDashboardAnalyticsRequest,
    responseSerialize: serialize_dashboard_api_GetProjectDashboardAnalyticsResponse,
    responseDeserialize: deserialize_dashboard_api_GetProjectDashboardAnalyticsResponse,
  },
};

exports.ProjectDashboardAnalyticsServiceClient = grpc.makeGenericClientConstructor(ProjectDashboardAnalyticsServiceService, 'ProjectDashboardAnalyticsService');
