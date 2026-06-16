POST http://localhost:5000/api/platformpermission
{
  "name": "PERMISSION_CREATE"
}

{
  "statusCode": 201,
  "data": {
    "permission_uuid": "21164472-8412-491f-b024-a37889655c8c",
    "name": "PERMISSION_CREATE"
  },
  "message": "Permission created successfully",
  "success": true
}

GET http://localhost:5000/api/platformpermission
{
  "statusCode": 200,
  "data": [
    {
      "permission_uuid": "529ec445-afcd-4272-b4fe-11bd516a0a6a",
      "name": "ROLE_CREATE"
    },
    {
      "permission_uuid": "50baaed5-c28f-44e3-8c13-c7f322ba321a",
      "name": "ROLE_READ"
    },
    {
      "permission_uuid": "02d38ef1-806f-496b-9d4d-5cd1262e5e9e",
      "name": "USER_CREATE"
    },
    {
      "permission_uuid": "8359de2a-1eae-44c0-93e3-64bc55a0bc08",
      "name": "USER_MANAGE"
    },
    {
      "permission_uuid": "99594e97-8df0-4316-acd8-887251c17ec8",
      "name": "USER_READ"
    },
    {
      "permission_uuid": "34d256f0-2b54-4aef-850c-6d3ff7ec1656",
      "name": "USER_UPDATE"
    }
  ],
  "message": "Permissions fetched successfully",
  "success": true
}

http://localhost:5000/api/platformpermission/02d38ef1-806f-496b-9d4d-5cd1262e5e9e
{
  "statusCode": 200,
  "data": {
    "permission_uuid": "02d38ef1-806f-496b-9d4d-5cd1262e5e9e",
    "name": "USER_CREATE",
    "createdAt": "2026-04-18T19:42:06.941Z"
  },
  "message": "Permission fetched successfully",
  "success": true
}

Remark: In permission table there is no need of update and delete needed so and also no sorting, pagination etc  here is backend code

const getPermissions = asyncHandler(async (req, res) => {
  const permissions = await prisma.platformPermission.findMany({
    orderBy: { name: "asc" },
    select: {
      permission_uuid: true,
      name: true,
    },
  });

  return res
    .status(200)
    .json(
      new ApiResponse(200, permissions, "Permissions fetched successfully")
    );
});

because permission is going to be limited.

Try mot to create table for permission decided something else like left side User Module then right side all permission start with USER_