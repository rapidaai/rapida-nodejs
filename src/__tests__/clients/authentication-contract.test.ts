import {
  Authentication,
  Organization,
  Project,
  User,
} from "@/rapida/clients/protos/authentication_pb";
import {
  AuthenticateResponse,
  Token,
} from "@/rapida/clients/protos/web-api_pb";
import * as publicAPI from "../../index";

describe("authentication contract", () => {
  // Successful authentication preserves the canonical graph and token across the wire.
  it("decodes authentication and token from the current response fields", () => {
    const project = new Project();
    project.setId("30");
    project.setName("Console");

    const organization = new Organization();
    organization.setId("20");
    organization.setName("Rapida");
    organization.setProjectsList([project]);

    const user = new User();
    user.setId("42");
    user.setEmail("ada@example.com");

    const authentication = new Authentication();
    authentication.setUser(user);
    authentication.setOrganizationsList([organization]);

    const token = new Token();
    token.setToken("credential");

    const response = new AuthenticateResponse();
    response.setCode(200);
    response.setSuccess(true);
    response.setAuthentication(authentication);
    response.setToken(token);

    const decoded = AuthenticateResponse.deserializeBinary(
      response.serializeBinary(),
    );

    expect(decoded.getAuthentication()?.getUser()?.getEmail()).toBe(
      "ada@example.com",
    );
    expect(
      decoded
        .getAuthentication()
        ?.getOrganizationsList()[0]
        .getProjectsList()[0]
        .getId(),
    ).toBe("30");
    expect(decoded.getToken()?.getToken()).toBe("credential");
  });

  // The removed legacy data wrapper must not reappear in the public SDK contract.
  it("does not expose the removed data accessor", () => {
    const response = new AuthenticateResponse();

    expect((response as unknown as { getData?: unknown }).getData).toBeUndefined();
  });

  // Package exports expose canonical authentication types and omit deleted role projections.
  it("exports only the current authentication surface", () => {
    expect(publicAPI.Authentication).toBe(Authentication);
    expect(publicAPI.AuthenticationUser).toBe(User);
    expect(
      (publicAPI as unknown as Record<string, unknown>).OrganizationRole,
    ).toBeUndefined();
    expect(
      (publicAPI as unknown as Record<string, unknown>).ScopedAuthentication,
    ).toBeUndefined();
  });
});
