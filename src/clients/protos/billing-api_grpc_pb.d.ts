// GENERATED CODE -- DO NOT EDIT!

// package: billing_api
// file: billing-api.proto

import * as billing_api_pb from "./billing-api_pb";
import * as grpc from "grpc";

interface IBillingServiceService extends grpc.ServiceDefinition<grpc.UntypedServiceImplementation> {
  getAllPlans: grpc.MethodDefinition<billing_api_pb.GetAllPlansRequest, billing_api_pb.GetAllPlansResponse>;
  getSubscription: grpc.MethodDefinition<billing_api_pb.GetSubscriptionRequest, billing_api_pb.GetSubscriptionResponse>;
  updateSubscription: grpc.MethodDefinition<billing_api_pb.UpdateSubscriptionRequest, billing_api_pb.UpdateSubscriptionResponse>;
}

export const BillingServiceService: IBillingServiceService;

export interface IBillingServiceServer extends grpc.UntypedServiceImplementation {
  getAllPlans: grpc.handleUnaryCall<billing_api_pb.GetAllPlansRequest, billing_api_pb.GetAllPlansResponse>;
  getSubscription: grpc.handleUnaryCall<billing_api_pb.GetSubscriptionRequest, billing_api_pb.GetSubscriptionResponse>;
  updateSubscription: grpc.handleUnaryCall<billing_api_pb.UpdateSubscriptionRequest, billing_api_pb.UpdateSubscriptionResponse>;
}

export class BillingServiceClient extends grpc.Client {
  constructor(address: string, credentials: grpc.ChannelCredentials, options?: object);
  getAllPlans(argument: billing_api_pb.GetAllPlansRequest, callback: grpc.requestCallback<billing_api_pb.GetAllPlansResponse>): grpc.ClientUnaryCall;
  getAllPlans(argument: billing_api_pb.GetAllPlansRequest, metadataOrOptions: grpc.Metadata | grpc.CallOptions | null, callback: grpc.requestCallback<billing_api_pb.GetAllPlansResponse>): grpc.ClientUnaryCall;
  getAllPlans(argument: billing_api_pb.GetAllPlansRequest, metadata: grpc.Metadata | null, options: grpc.CallOptions | null, callback: grpc.requestCallback<billing_api_pb.GetAllPlansResponse>): grpc.ClientUnaryCall;
  getSubscription(argument: billing_api_pb.GetSubscriptionRequest, callback: grpc.requestCallback<billing_api_pb.GetSubscriptionResponse>): grpc.ClientUnaryCall;
  getSubscription(argument: billing_api_pb.GetSubscriptionRequest, metadataOrOptions: grpc.Metadata | grpc.CallOptions | null, callback: grpc.requestCallback<billing_api_pb.GetSubscriptionResponse>): grpc.ClientUnaryCall;
  getSubscription(argument: billing_api_pb.GetSubscriptionRequest, metadata: grpc.Metadata | null, options: grpc.CallOptions | null, callback: grpc.requestCallback<billing_api_pb.GetSubscriptionResponse>): grpc.ClientUnaryCall;
  updateSubscription(argument: billing_api_pb.UpdateSubscriptionRequest, callback: grpc.requestCallback<billing_api_pb.UpdateSubscriptionResponse>): grpc.ClientUnaryCall;
  updateSubscription(argument: billing_api_pb.UpdateSubscriptionRequest, metadataOrOptions: grpc.Metadata | grpc.CallOptions | null, callback: grpc.requestCallback<billing_api_pb.UpdateSubscriptionResponse>): grpc.ClientUnaryCall;
  updateSubscription(argument: billing_api_pb.UpdateSubscriptionRequest, metadata: grpc.Metadata | null, options: grpc.CallOptions | null, callback: grpc.requestCallback<billing_api_pb.UpdateSubscriptionResponse>): grpc.ClientUnaryCall;
}

interface IProductUsageServiceService extends grpc.ServiceDefinition<grpc.UntypedServiceImplementation> {
  createProductUsage: grpc.MethodDefinition<billing_api_pb.CreateProductUsageRequest, billing_api_pb.GetProductUsageResponse>;
  getProductUsages: grpc.MethodDefinition<billing_api_pb.GetProductUsagesRequest, billing_api_pb.GetUsagesResponse>;
  getOrganizationUsages: grpc.MethodDefinition<billing_api_pb.GetOrganizationUsagesRequest, billing_api_pb.GetUsagesResponse>;
}

export const ProductUsageServiceService: IProductUsageServiceService;

export interface IProductUsageServiceServer extends grpc.UntypedServiceImplementation {
  createProductUsage: grpc.handleUnaryCall<billing_api_pb.CreateProductUsageRequest, billing_api_pb.GetProductUsageResponse>;
  getProductUsages: grpc.handleUnaryCall<billing_api_pb.GetProductUsagesRequest, billing_api_pb.GetUsagesResponse>;
  getOrganizationUsages: grpc.handleUnaryCall<billing_api_pb.GetOrganizationUsagesRequest, billing_api_pb.GetUsagesResponse>;
}

export class ProductUsageServiceClient extends grpc.Client {
  constructor(address: string, credentials: grpc.ChannelCredentials, options?: object);
  createProductUsage(argument: billing_api_pb.CreateProductUsageRequest, callback: grpc.requestCallback<billing_api_pb.GetProductUsageResponse>): grpc.ClientUnaryCall;
  createProductUsage(argument: billing_api_pb.CreateProductUsageRequest, metadataOrOptions: grpc.Metadata | grpc.CallOptions | null, callback: grpc.requestCallback<billing_api_pb.GetProductUsageResponse>): grpc.ClientUnaryCall;
  createProductUsage(argument: billing_api_pb.CreateProductUsageRequest, metadata: grpc.Metadata | null, options: grpc.CallOptions | null, callback: grpc.requestCallback<billing_api_pb.GetProductUsageResponse>): grpc.ClientUnaryCall;
  getProductUsages(argument: billing_api_pb.GetProductUsagesRequest, callback: grpc.requestCallback<billing_api_pb.GetUsagesResponse>): grpc.ClientUnaryCall;
  getProductUsages(argument: billing_api_pb.GetProductUsagesRequest, metadataOrOptions: grpc.Metadata | grpc.CallOptions | null, callback: grpc.requestCallback<billing_api_pb.GetUsagesResponse>): grpc.ClientUnaryCall;
  getProductUsages(argument: billing_api_pb.GetProductUsagesRequest, metadata: grpc.Metadata | null, options: grpc.CallOptions | null, callback: grpc.requestCallback<billing_api_pb.GetUsagesResponse>): grpc.ClientUnaryCall;
  getOrganizationUsages(argument: billing_api_pb.GetOrganizationUsagesRequest, callback: grpc.requestCallback<billing_api_pb.GetUsagesResponse>): grpc.ClientUnaryCall;
  getOrganizationUsages(argument: billing_api_pb.GetOrganizationUsagesRequest, metadataOrOptions: grpc.Metadata | grpc.CallOptions | null, callback: grpc.requestCallback<billing_api_pb.GetUsagesResponse>): grpc.ClientUnaryCall;
  getOrganizationUsages(argument: billing_api_pb.GetOrganizationUsagesRequest, metadata: grpc.Metadata | null, options: grpc.CallOptions | null, callback: grpc.requestCallback<billing_api_pb.GetUsagesResponse>): grpc.ClientUnaryCall;
}
