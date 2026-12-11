import {
  AddUserToProjectsRequest,
  ProjectRoleAssignment,
} from "../../index";

describe("project role contract", () => {
  // Public SDK consumers can construct explicit role assignments for project membership.
  it("exports the complete add-user request surface", () => {
    const assignment = new ProjectRoleAssignment();
    assignment.setProjectid("30");
    assignment.setRoledefinitionidsList(["109", "110"]);

    const request = new AddUserToProjectsRequest();
    request.setUserid("42");
    request.setProjectrolesList([assignment]);

    expect(request.getProjectrolesList()[0].getProjectid()).toBe("30");
    expect(
      request.getProjectrolesList()[0].getRoledefinitionidsList(),
    ).toEqual(["109", "110"]);
  });
});
