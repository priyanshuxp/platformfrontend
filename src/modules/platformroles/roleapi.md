POST http://localhost:5000/api/platformrole
{
  "name": "Sr ADMIN",
  "maincompany_id": "1dcf8a12-95f6-438c-99ec-f88152aeae0f"
}
{
  "statusCode": 201,
  "data": {
    "role_uuid": "5ce0e4a1-5541-46cc-b4e3-1ecdde7ecbef",
    "name": "Sr ADMIN",
    "maincompany_id": "1dcf8a12-95f6-438c-99ec-f88152aeae0f"
  },
  "message": "Role created successfully",
  "success": true
}

GET http://localhost:5000/api/platformrole/company/1dcf8a12-95f6-438c-99ec-f88152aeae0f?limit=10
{
  "statusCode": 200,
  "data": {
    "data": [
      {
        "role_uuid": "a9624163-1fb5-4315-9e43-30d52f3d3061",
        "name": "SELLER",
        "createdAt": "2026-04-18T19:42:06.941Z",
        "updatedAt": "2026-04-18T19:42:06.941Z"
      },
      {
        "role_uuid": "3c30aa97-6d49-445c-90df-48be995d5b8a",
        "name": "ADMIN",
        "createdAt": "2026-04-18T19:42:06.941Z",
        "updatedAt": "2026-04-18T19:42:06.941Z"
      },
      {
        "role_uuid": "0f52ddd5-01d7-43f6-9d32-9ce17ce3dfac",
        "name": "Manager",
        "createdAt": "2026-04-18T19:42:06.941Z",
        "updatedAt": "2026-04-18T19:42:06.941Z"
      },
      {
        "role_uuid": "9de4c306-38af-42a6-ba4f-c6a379fbcc1d",
        "name": "SUPERADMIN",
        "createdAt": "2026-04-18T19:42:06.941Z",
        "updatedAt": "2026-04-18T18:00:52.179Z"
      }
    ],
    "pagination": {
      "total": 4,
      "page": 1,
      "limit": 10,
      "totalPages": 1
    }
  },
  "message": "Roles fetched successfully",
  "success": true
}

GET http://localhost:5000/api/platformrole/9de4c306-38af-42a6-ba4f-c6a379fbcc1d
{
  "statusCode": 200,
  "data": {
    "role_uuid": "9de4c306-38af-42a6-ba4f-c6a379fbcc1d",
    "name": "SUPERADMIN",
    "maincompany_id": "1dcf8a12-95f6-438c-99ec-f88152aeae0f",
    "createdAt": "2026-04-18T19:42:06.941Z",
    "updatedAt": "2026-04-18T19:42:06.941Z"
  },
  "message": "Role fetched successfully",
  "success": true
}

PUT http://localhost:5000/api/platformrole/5ce0e4a1-5541-46cc-b4e3-1ecdde7ecbef

{
  "name": "Sr UPDATED ADMIN"
}
{
  "statusCode": 200,
  "data": {
    "role_uuid": "5ce0e4a1-5541-46cc-b4e3-1ecdde7ecbef",
    "name": "Sr UPDATED ADMIN",
    "updatedAt": "2026-04-18T18:02:57.728Z"
  },
  "message": "Role updated successfully",
  "success": true
}

DELETE http://localhost:5000/api/platformrole/0f52ddd5-01d7-43f6-9d32-9ce17ce3dfac

{
  "statusCode": 200,
  "data": null,
  "message": "Role deleted successfully",
  "success": true
}