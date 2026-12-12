// GENERATED CODE -- DO NOT EDIT!

// package: dashboard_api
// file: dashboard-api.proto

import * as dashboard_api_pb from "./dashboard-api_pb";
import * as grpc from "grpc";

interface IDashboardServiceService extends grpc.ServiceDefinition<grpc.UntypedServiceImplementation> {
  getProjectDashboard: grpc.MethodDefinition<dashboard_api_pb.GetProjectDashboardRequest, dashboard_api_pb.GetProjectDashboardResponse>;
}

export const DashboardServiceService: IDashboardServiceService;

export interface IDashboardServiceServer extends grpc.UntypedServiceImplementation {
  getProjectDashboard: grpc.handleUnaryCall<dashboard_api_pb.GetProjectDashboardRequest, dashboard_api_pb.GetProjectDashboardResponse>;
}

export class DashboardServiceClient extends grpc.Client {
  constructor(address: string, credentials: grpc.ChannelCredentials, options?: object);
  getProjectDashboard(argument: dashboard_api_pb.GetProjectDashboardRequest, callback: grpc.requestCallback<dashboard_api_pb.GetProjectDashboardResponse>): grpc.ClientUnaryCall;
  getProjectDashboard(argument: dashboard_api_pb.GetProjectDashboardRequest, metadataOrOptions: grpc.Metadata | grpc.CallOptions | null, callback: grpc.requestCallback<dashboard_api_pb.GetProjectDashboardResponse>): grpc.ClientUnaryCall;
  getProjectDashboard(argument: dashboard_api_pb.GetProjectDashboardRequest, metadata: grpc.Metadata | null, options: grpc.CallOptions | null, callback: grpc.requestCallback<dashboard_api_pb.GetProjectDashboardResponse>): grpc.ClientUnaryCall;
}

interface IProjectDashboardAnalyticsServiceService extends grpc.ServiceDefinition<grpc.UntypedServiceImplementation> {
  getProjectDashboardAnalytics: grpc.MethodDefinition<dashboard_api_pb.GetProjectDashboardAnalyticsRequest, dashboard_api_pb.GetProjectDashboardAnalyticsResponse>;
}

export const ProjectDashboardAnalyticsServiceService: IProjectDashboardAnalyticsServiceService;

export interface IProjectDashboardAnalyticsServiceServer extends grpc.UntypedServiceImplementation {
  getProjectDashboardAnalytics: grpc.handleUnaryCall<dashboard_api_pb.GetProjectDashboardAnalyticsRequest, dashboard_api_pb.GetProjectDashboardAnalyticsResponse>;
}

export class ProjectDashboardAnalyticsServiceClient extends grpc.Client {
  constructor(address: string, credentials: grpc.ChannelCredentials, options?: object);
  getProjectDashboardAnalytics(argument: dashboard_api_pb.GetProjectDashboardAnalyticsRequest, callback: grpc.requestCallback<dashboard_api_pb.GetProjectDashboardAnalyticsResponse>): grpc.ClientUnaryCall;
  getProjectDashboardAnalytics(argument: dashboard_api_pb.GetProjectDashboardAnalyticsRequest, metadataOrOptions: grpc.Metadata | grpc.CallOptions | null, callback: grpc.requestCallback<dashboard_api_pb.GetProjectDashboardAnalyticsResponse>): grpc.ClientUnaryCall;
  getProjectDashboardAnalytics(argument: dashboard_api_pb.GetProjectDashboardAnalyticsRequest, metadata: grpc.Metadata | null, options: grpc.CallOptions | null, callback: grpc.requestCallback<dashboard_api_pb.GetProjectDashboardAnalyticsResponse>): grpc.ClientUnaryCall;
}
