Platform User Api

1. register user to main company
POST http://localhost:5000/api/maincompanyuser/register

{
  "name": "Admin",
  "phone": "9876543210",
  "email": "adminn@gmail.com",
  "password": "admin",
  "maincompany_id": "da55d24b-8370-4386-873b-1ae47d95a5b2"
}

{
  "statusCode": 201,
  "data": {
    "maincompanyuser_uuid": "d462e78b-7d4a-4951-acea-b3c86d1393ad",
    "name": "Admin",
    "phone": "9876543210",
    "email": "adminn@gmail.com",
    "maincompany_id": "da55d24b-8370-4386-873b-1ae47d95a5b2",
    "createdAt": "2026-08-20T16:06:39.928Z",
    "updatedAt": "2026-08-20T16:06:39.928Z"
  },
  "message": "Platform user created successfully",
  "success": true
}


2. login to main company
POST http://localhost:5000/api/maincompanyuser/login
{
  "email": "superadmin@gmail.com",
  "password": "admin"
}

{
  "statusCode": 200,
  "data": {
    "user": {
      "maincompanyuser_uuid": "71f6b8bd-5bbf-44be-bde2-10327d189a10",
      "name": "Super Admin",
      "phone": "9999999999",
      "email": "superadmin@gmail.com",
      "maincompany_id": "da55d24b-8370-4386-873b-1ae47d95a5b2",
      "role_id": "feba465e-7744-43c1-82dc-d8621ae683ce"
    }
  },
  "message": "Login successful",
  "success": true
}


3. Get all platform user

GET http://localhost:5000/api/maincompanyuser/users/da55d24b-8370-4386-873b-1ae47d95a5b2?limit=25

{
  "statusCode": 200,
  "data": {
    "data": [
      {
        "maincompanyuser_uuid": "d462e78b-7d4a-4951-acea-b3c86d1393ad",
        "name": "Admin",
        "email": "adminn@gmail.com",
        "phone": "9876543210",
        "isActive": true,
        "role_id": null,
        "createdAt": "2026-08-20T16:06:39.928Z",
        "updatedAt": "2026-08-20T16:06:39.928Z",
        "role": null
      },
      {
        "maincompanyuser_uuid": "71f6b8bd-5bbf-44be-bde2-10327d189a10",
        "name": "Super Admin",
        "email": "superadmin@gmail.com",
        "phone": "9999999999",
        "isActive": true,
        "role_id": "feba465e-7744-43c1-82dc-d8621ae683ce",
        "createdAt": "2026-08-19T07:19:37.786Z",
        "updatedAt": "2026-08-19T07:19:37.786Z",
        "role": {
          "role_uuid": "feba465e-7744-43c1-82dc-d8621ae683ce",
          "name": "SUPERADMIN"
        }
      }
    ],
    "pagination": {
      "total": 2,
      "page": 1,
      "limit": 25,
      "totalPages": 1
    }
  },
  "message": "Users fetched successfully",
  "success": true
}

4.Get one user
GET http://localhost:5000/api/maincompanyuser/user/71f6b8bd-5bbf-44be-bde2-10327d189a10
{
  "statusCode": 200,
  "data": {
    "maincompanyuser_uuid": "71f6b8bd-5bbf-44be-bde2-10327d189a10",
    "name": "Super Admin",
    "email": "superadmin@gmail.com",
    "phone": "9999999999",
    "maincompany_id": "da55d24b-8370-4386-873b-1ae47d95a5b2",
    "role_id": "feba465e-7744-43c1-82dc-d8621ae683ce",
    "createdAt": "2026-08-19T07:19:37.786Z",
    "updatedAt": "2026-08-19T07:19:37.786Z"
  },
  "message": "User fetched successfully",
  "success": true
}

5. create role on that platform
POST http://localhost:5000/api/platformrole


{
  "name": "Sr ADMIN",
  "maincompany_id": "da55d24b-8370-4386-873b-1ae47d95a5b2"
}

{
  "statusCode": 201,
  "data": {
    "role_uuid": "935021e7-181a-406e-87cd-6d2ed2567ee5",
    "name": "Sr ADMIN",
    "maincompany_id": "da55d24b-8370-4386-873b-1ae47d95a5b2"
  },
  "message": "Role created successfully",
  "success": true
}



6. Assign role to platform user

PATCH http://localhost:5000/api/maincompanyuser/assign-role/d462e78b-7d4a-4951-acea-b3c86d1393ad
{
  "roleId":"935021e7-181a-406e-87cd-6d2ed2567ee5"
}

{
  "statusCode": 200,
  "data": {
    "maincompanyuser_uuid": "d462e78b-7d4a-4951-acea-b3c86d1393ad",
    "name": "Admin",
    "email": "adminn@gmail.com",
    "role_id": "935021e7-181a-406e-87cd-6d2ed2567ee5",
    "maincompany_id": "da55d24b-8370-4386-873b-1ae47d95a5b2"
  },
  "message": "Role assigned successfully",
  "success": true
}

7. get assigned role of a platform user
GET http://localhost:5000/api/maincompanyuser/user/role/d462e78b-7d4a-4951-acea-b3c86d1393ad
{
  "statusCode": 200,
  "data": {
    "role_uuid": "935021e7-181a-406e-87cd-6d2ed2567ee5",
    "name": "Sr UPDATED ADMIN"
  },
  "message": "User role fetched successfully",
  "success": true
}


8. delete platform user
DELETE http://localhost:5000/api/maincompanyuser/user/e5346fe2-f101-4868-a48c-a16176024639
{
  "statusCode": 200,
  "data": null,
  "message": "User deactivated successfully",
  "success": true
}


9. get soft deletd user 
GET http://localhost:5000/api/maincompanyuser/users/1dcf8a12-95f6-438c-99ec-f88152aeae0f?limit=25&isActive=false
{
  "statusCode": 200,
  "data": {
    "data": [
      {
        "maincompanyuser_uuid": "e5346fe2-f101-4868-a48c-a16176024639",
        "name": "userfordelete",
        "email": "admindelete@gmail.com",
        "phone": "9876243210",
        "isActive": false,
        "role_id": null,
        "createdAt": "2026-08-20T16:43:26.761Z",
        "updatedAt": "2026-08-20T16:43:56.658Z",
        "role": null
      }
    ],
    "pagination": {
      "total": 1,
      "page": 1,
      "limit": 25,
      "totalPages": 1
    }
  },
  "message": "Users fetched successfully",
  "success": true
}


10. update platform user 
PUT http://localhost:5000/api/maincompanyuser/user/71f6b8bd-5bbf-44be-bde2-10327d189a10
{
  "name": "Super Admin",
  "phone": "9999999998",
  "email": "superadmin@gmail.com",
  "password": "admin"
}

{
  "statusCode": 200,
  "data": {
    "maincompanyuser_uuid": "71f6b8bd-5bbf-44be-bde2-10327d189a10",
    "name": "Super Admin",
    "email": "superadmin@gmail.com",
    "phone": "9999999998",
    "isActive": true,
    "role_id": "feba465e-7744-43c1-82dc-d8621ae683ce",
    "updatedAt": "2026-08-20T16:47:32.647Z"
  },
  "message": "User updated successfully",
  "success": true
}


11. get all roles available for platform user
GET http://localhost:5000/api/platformrole/company/da55d24b-8370-4386-873b-1ae47d95a5b2?limit=10
{
  "statusCode": 200,
  "data": {
    "data": [
      {
        "role_uuid": "28cfac27-7357-4b24-8263-9a5e2dd57a0a",
        "name": "Sr SupportTeam",
        "createdAt": "2026-08-20T16:50:25.577Z",
        "updatedAt": "2026-08-20T16:50:25.577Z"
      },
      {
        "role_uuid": "935021e7-181a-406e-87cd-6d2ed2567ee5",
        "name": "Sr ADMIN",
        "createdAt": "2026-08-20T16:31:32.101Z",
        "updatedAt": "2026-08-20T16:31:32.101Z"
      },
      {
        "role_uuid": "feba465e-7744-43c1-82dc-d8621ae683ce",
        "name": "SUPERADMIN",
        "createdAt": "2026-08-19T07:19:37.786Z",
        "updatedAt": "2026-08-19T07:19:37.786Z"
      }
    ],
    "pagination": {
      "total": 3,
      "page": 1,
      "limit": 10,
      "totalPages": 1
    }
  },
  "message": "Roles fetched successfully",
  "success": true
}



12. GET ONE PLATFORM ROLE
GET http://localhost:5000/api/platformrole/935021e7-181a-406e-87cd-6d2ed2567ee5

{
  "statusCode": 200,
  "data": {
    "role_uuid": "935021e7-181a-406e-87cd-6d2ed2567ee5",
    "name": "Sr ADMIN",
    "maincompany_id": "da55d24b-8370-4386-873b-1ae47d95a5b2",
    "createdAt": "2026-08-20T16:31:32.101Z",
    "updatedAt": "2026-08-20T16:31:32.101Z"
  },
  "message": "Role fetched successfully",
  "success": true
}


13. update platform role
PUT http://localhost:5000/api/platformrole/935021e7-181a-406e-87cd-6d2ed2567ee5
{
  "name": "Sr UPDATED ADMIN"
}

{
  "statusCode": 200,
  "data": {
    "role_uuid": "935021e7-181a-406e-87cd-6d2ed2567ee5",
    "name": "Sr UPDATED ADMIN",
    "updatedAt": "2026-08-20T16:54:00.600Z"
  },
  "message": "Role updated successfully",
  "success": true
}


14. delete role
DELETE http://localhost:5000/api/platformrole/28cfac27-7357-4b24-8263-9a5e2dd57a0a
{
  "statusCode": 200,
  "data": null,
  "message": "Role deleted successfully",
  "success": true
}

15. create permission(IN REAL PRODUCTION IT WILL BE NOT NEEDED AS AFTER DEPLOYMENT I WILL CREATE ALL AVAILABLE PERMISSION OF THE APPLICATION AT ONCE)
POST http://localhost:5000/api/platformpermission
{
  "name": "USER_CREATE"
}
{
  "statusCode": 201,
  "data": {
    "permission_uuid": "cb21942d-f332-4985-a959-a87d6a03e839",
    "name": "USER_CREATE"
  },
  "message": "Permission created successfully",
  "success": true
}


16. GET ALL PERMISSION
GET http://localhost:5000/api/platformpermission
{
  "statusCode": 200,
  "data": [
    {
      "permission_uuid": "cb21942d-f332-4985-a959-a87d6a03e839",
      "name": "USER_CREATE"
    },
    {
      "permission_uuid": "ca2f1057-8469-4910-a69a-2b5524699e88",
      "name": "USER_MANAGE"
    },
    {
      "permission_uuid": "57e241a2-cc81-4118-b445-e097bf52d6ac",
      "name": "USER_READ"
    }
  ],
  "message": "Permissions fetched successfully",
  "success": true
}


17. GET ONE PERMISSION 
GET http://localhost:5000/api/platformpermission/cb21942d-f332-4985-a959-a87d6a03e839
{
  "statusCode": 200,
  "data": {
    "permission_uuid": "cb21942d-f332-4985-a959-a87d6a03e839",
    "name": "USER_CREATE",
    "createdAt": "2026-08-20T16:57:20.819Z"
  },
  "message": "Permission fetched successfully",
  "success": true
}



18. assign existing platform permissions to role
POST http://localhost:5000/api/platformrolepermission/assign/935021e7-181a-406e-87cd-6d2ed2567ee5

{
  "permissionIds": ["cb21942d-f332-4985-a959-a87d6a03e839", "ca2f1057-8469-4910-a69a-2b5524699e88"]
}

{
  "statusCode": 200,
  "data": null,
  "message": "Permissions assigned to role successfully",
  "success": true
}


19. GET ASSIGNED ROLE'S PERMISSIONS
GET http://localhost:5000/api/platformrolepermission/935021e7-181a-406e-87cd-6d2ed2567ee5

{
  "statusCode": 200,
  "data": [
    {
      "permission_uuid": "cb21942d-f332-4985-a959-a87d6a03e839",
      "name": "USER_CREATE"
    },
    {
      "permission_uuid": "ca2f1057-8469-4910-a69a-2b5524699e88",
      "name": "USER_MANAGE"
    }
  ],
  "message": "Role permissions fetched successfully",
  "success": true
}



_______________________now comes intresting apis_______________

20. override assigned role's permissions of a user(previously USER_CREATE, AND USER_MANAGE was given to role lets say xyz which was assigned to user abc so when i am overriding permission here it is on user level so i am doing
something like USER_MANAGE false i.e this permission i am removing from user abc so rest of user having role xyz will still have these both permissions)

POST http://localhost:5000/api/maincompanyuser/override-permission/d462e78b-7d4a-4951-acea-b3c86d1393ad
{
  "permissions": [
    {
      "permissionId": "cb21942d-f332-4985-a959-a87d6a03e839",
      "allowed": true
    },
    {
      "permissionId": "ca2f1057-8469-4910-a69a-2b5524699e88",
      "allowed": false
    },
    {
      "permissionId": "57e241a2-cc81-4118-b445-e097bf52d6ac",
      "allowed": true
    }
  ]
}

{
  "statusCode": 200,
  "data": null,
  "message": "User permissions updated (diff-based override)",
  "success": true
}


21. Get those permission which is altered i mean changed on user level 
GET http://localhost:5000/api/maincompanyuser/user/permissions/d462e78b-7d4a-4951-acea-b3c86d1393ad


{
  "statusCode": 200,
  "data": [
    {
      "permission": "USER_MANAGE",
      "allowed": false
    },
    {
      "permission": "USER_READ",
      "allowed": true
    }
  ],
  "message": "User permissions fetched",
  "success": true
}

here on user level i have given one extra permission and i removed one permission 


22. get effective assigned permission on user level
GEThttp://localhost:5000/api/maincompanyuser/user/all-permissions/d462e78b-7d4a-4951-acea-b3c86d1393ad
{
  "statusCode": 200,
  "data": [
    {
      "permission": "USER_CREATE",
      "allowed": true
    },
    {
      "permission": "USER_MANAGE",
      "allowed": false
    },
    {
      "permission": "USER_READ",
      "allowed": true
    }
  ],
  "message": "Effective permissions fetched",
  "success": true
}



------------------------------------------- ROUTES-----------------------------------------
import express from "express";
import { 
  createPlatformUser,
  loginPlatformUser,
  logoutPlatformUser,
  getPlatformUser,
  getPlatformUsers,
  updatePlatformUser,
  deletePlatformUser,
  assignRoleToUser,
  getUserRole,
  getUserPermissions,
  getEffectiveUserPermissions,
  assignPermissionsToUser
} from "./maincompanyuser.js";

import platformAuth from "../../../helpers/platform/platformauth.js";
import authorize from "../../../helpers/platform/authorize.js";

const router = express.Router();

router.post("/login", loginPlatformUser);
router.post("/logout", platformAuth, logoutPlatformUser);
router.post("/register", platformAuth, authorize("USER_CREATE"), createPlatformUser);
router.get("/users/:maincompany_id", platformAuth, authorize("USER_READ"), getPlatformUsers);
router.get("/user/:maincompanyuser_uuid", platformAuth, authorize("USER_READ"), getPlatformUser);
router.put("/user/:maincompanyuser_uuid", platformAuth, authorize("USER_UPDATE"), updatePlatformUser);
router.delete("/user/:maincompanyuser_uuid", platformAuth, authorize("USER_DELETE"), deletePlatformUser);

router.get( "/user/role/:maincompanyuser_uuid", platformAuth, authorize("USER_READ"), getUserRole);
router.get("/user/permissions/:maincompanyuser_uuid", platformAuth, authorize("USER_READ"), getUserPermissions);
router.get("/user/all-permissions/:maincompanyuser_uuid", platformAuth, authorize("USER_READ"), getEffectiveUserPermissions);

router.patch("/assign-role/:maincompanyuser_uuid", platformAuth, authorize("PLATFORMUSER_UPDATE"), assignRoleToUser);
router.post("/override-permission/:maincompanyuser_uuid", platformAuth, authorize("PLATFORMUSER_UPDATE"), assignPermissionsToUser);

export default router;



import express from "express";
import {
  createPermission,
  getPermissions,
  getPermission,
} from "./platformpermission.js";

import platformAuth from "../../../helpers/platform/platformauth.js";
import authorize from "../../../helpers/platform/authorize.js";

const router = express.Router();

router.post(
  "/",
  platformAuth,
  authorize("PERMISSION_CREATE"),
  createPermission
);

router.get(
  "/",
  platformAuth,
  authorize("PERMISSION_READ"),
  getPermissions
);

router.get(
  "/:permission_id",
  platformAuth,
  authorize("PERMISSION_READ"),
  getPermission
);

export default router;



import express from "express";
import {
  createRole,
  getRole,
  getRoles,
  updateRole,
  deleteRole,
} from "./platformrole.js";

import platformAuth from "../../../helpers/platform/platformauth.js";
import authorize from "../../../helpers/platform/authorize.js";

const router = express.Router();

//////////////////////////////////////////////////
// CREATE ROLE
//////////////////////////////////////////////////
router.post(
  "/",
  platformAuth,
  authorize("ROLE_CREATE"),
  createRole
);

//////////////////////////////////////////////////
// GET ALL ROLES (BY COMPANY)
//////////////////////////////////////////////////
router.get(
  "/company/:maincompany_id",
  platformAuth,
  authorize("ROLE_READ"),
  getRoles
);

//////////////////////////////////////////////////
// GET SINGLE ROLE
//////////////////////////////////////////////////
router.get(
  "/:role_id",
  platformAuth,
  authorize("ROLE_READ"),
  getRole
);

//////////////////////////////////////////////////
// UPDATE ROLE
//////////////////////////////////////////////////
router.put(
  "/:role_id",
  platformAuth,
  authorize("ROLE_UPDATE"),
  updateRole
);

//////////////////////////////////////////////////
// DELETE ROLE
//////////////////////////////////////////////////
router.delete(
  "/:role_id",
  platformAuth,
  authorize("ROLE_DELETE"),
  deleteRole
);

export default router;


import express from "express";
import {
  assignPermissionsToRole,
  getRolePermissions,
} from "./platformrolepermission.js";

import platformAuth from "../../../helpers/platform/platformauth.js";
import authorize from "../../../helpers/platform/authorize.js";

const router = express.Router();

//////////////////////////////////////////////////
// ASSIGN PERMISSIONS TO ROLE
//////////////////////////////////////////////////
router.post(
  "/assign/:role_uuid",
  platformAuth,
  authorize("ROLE_UPDATE"),
  assignPermissionsToRole
);

//////////////////////////////////////////////////
// GET ROLE PERMISSIONS
//////////////////////////////////////////////////
router.get(
  "/:role_uuid",
  platformAuth,
  authorize("ROLE_READ"),
  getRolePermissions
);

export default router;
