http://localhost:5000/api/maincompanyuser/users/1dcf8a12-95f6-438c-99ec-f88152aeae0f?page=2&limit=2

{
	"statusCode": 200,
	"data": {
		"data": [
			{
				"maincompanyuser_uuid": "2b62ecce-02f8-4c7e-8300-68d8e3cee015",
				"name": "thirteen",
				"email": "thirteen@gmail.com",
				"role_id": null,
				"createdAt": "2026-04-10T14:19:10.058Z",
				"updatedAt": "2026-04-10T14:19:10.058Z"
			},
			{
				"maincompanyuser_uuid": "6f6fd40f-3423-4249-ba04-49017dcba962",
				"name": "twelve",
				"email": "tweleve@gmail.com",
				"role_id": null,
				"createdAt": "2026-04-10T14:18:54.928Z",
				"updatedAt": "2026-04-10T14:18:54.928Z"
			}
		],
		"pagination": {
			"total": 19,
			"page": 2,
			"limit": 2,
			"totalPages": 10
		}
	},
	"message": "Users fetched successfully",
	"success": true
}




http://localhost:5000/api/maincompanyuser/users/1dcf8a12-95f6-438c-99ec-f88152aeae0f?search=two
{
	"statusCode": 200,
	"data": {
		"data": [
			{
				"maincompanyuser_uuid": "323db3d8-a9a6-4579-9446-34c9e1f60e70",
				"name": "two",
				"email": "two@gmail.com",
				"role_id": null,
				"createdAt": "2026-04-10T14:12:26.783Z",
				"updatedAt": "2026-04-10T14:12:26.783Z"
			}
		],
		"pagination": {
			"total": 1,
			"page": 1,
			"limit": 10,
			"totalPages": 1
		}
	},
	"message": "Users fetched successfully",
	"success": true
}

http://localhost:5000/api/maincompanyuser/users/1dcf8a12-95f6-438c-99ec-f88152aeae0f?sortBy=createdAt&order=asc
{
	"statusCode": 200,
	"data": {
		"data": [
			{
				"maincompanyuser_uuid": "75546ab4-f724-4f1b-9291-5a74a4e9a67c",
				"name": "Super Admin",
				"email": "superadmin@priyamond.com",
				"role_id": "9de4c306-38af-42a6-ba4f-c6a379fbcc1d",
				"createdAt": "2026-03-29T06:27:57.033Z",
				"updatedAt": "2026-03-29T06:27:57.033Z"
			},
			{
				"maincompanyuser_uuid": "2324c25b-9c01-44e5-b6c6-e6bf2bfaed51",
				"name": "Priyanshu",
				"email": "priyanshu@gmail.com",
				"role_id": "3c30aa97-6d49-445c-90df-48be995d5b8a",
				"createdAt": "2026-03-30T04:49:09.567Z",
				"updatedAt": "2026-03-30T17:28:37.335Z"
			},
			{
				"maincompanyuser_uuid": "9721901b-d090-4d62-aa72-2e81a93dd900",
				"name": "Rani",
				"email": "rani@gmail.com",
				"role_id": "a9624163-1fb5-4315-9e43-30d52f3d3061",
				"createdAt": "2026-03-30T06:02:44.625Z",
				"updatedAt": "2026-03-30T17:29:31.068Z"
			},
			{
				"maincompanyuser_uuid": "6266c8bf-abee-465c-b1f1-6c62bd10a6b3",
				"name": "CreatedByRani",
				"email": "rani1@gmail.com",
				"role_id": null,
				"createdAt": "2026-03-30T17:34:02.382Z",
				"updatedAt": "2026-03-30T17:34:02.382Z"
			},
			{
				"maincompanyuser_uuid": "909bc0e0-e248-43eb-b79a-f44887d0c511",
				"name": "one",
				"email": "one@gmail.com",
				"role_id": null,
				"createdAt": "2026-04-10T14:12:06.121Z",
				"updatedAt": "2026-04-10T14:12:06.121Z"
			},
			{
				"maincompanyuser_uuid": "323db3d8-a9a6-4579-9446-34c9e1f60e70",
				"name": "two",
				"email": "two@gmail.com",
				"role_id": null,
				"createdAt": "2026-04-10T14:12:26.783Z",
				"updatedAt": "2026-04-10T14:12:26.783Z"
			},
			{
				"maincompanyuser_uuid": "319cd6dd-8a52-4e2e-bddd-d9b69c5a204a",
				"name": "three",
				"email": "three@gmail.com",
				"role_id": null,
				"createdAt": "2026-04-10T14:12:44.712Z",
				"updatedAt": "2026-04-10T14:12:44.712Z"
			},
			{
				"maincompanyuser_uuid": "c0ff8b3d-45e4-4efb-b979-96591c67aa18",
				"name": "four",
				"email": "four@gmail.com",
				"role_id": null,
				"createdAt": "2026-04-10T14:13:10.800Z",
				"updatedAt": "2026-04-10T14:13:10.800Z"
			},
			{
				"maincompanyuser_uuid": "d95d85da-f6df-46c6-8683-cecc6154da11",
				"name": "five",
				"email": "five@gmail.com",
				"role_id": null,
				"createdAt": "2026-04-10T14:15:33.467Z",
				"updatedAt": "2026-04-10T14:15:33.467Z"
			},
			{
				"maincompanyuser_uuid": "0113577b-d369-48a7-881f-e23c93218b4e",
				"name": "six",
				"email": "six@gmail.com",
				"role_id": null,
				"createdAt": "2026-04-10T14:15:51.347Z",
				"updatedAt": "2026-04-10T14:15:51.347Z"
			}
		],
		"pagination": {
			"total": 19,
			"page": 1,
			"limit": 10,
			"totalPages": 2
		}
	},
	"message": "Users fetched successfully",
	"success": true
}


http://localhost:5000/api/maincompanyuser/users/1dcf8a12-95f6-438c-99ec-f88152aeae0f?page=1&limit=10&search=rani&sortBy=name&order=asc
{
	"statusCode": 200,
	"data": {
		"data": [
			{
				"maincompanyuser_uuid": "6266c8bf-abee-465c-b1f1-6c62bd10a6b3",
				"name": "CreatedByRani",
				"email": "rani1@gmail.com",
				"role_id": null,
				"createdAt": "2026-03-30T17:34:02.382Z",
				"updatedAt": "2026-03-30T17:34:02.382Z"
			},
			{
				"maincompanyuser_uuid": "9721901b-d090-4d62-aa72-2e81a93dd900",
				"name": "Rani",
				"email": "rani@gmail.com",
				"role_id": "a9624163-1fb5-4315-9e43-30d52f3d3061",
				"createdAt": "2026-03-30T06:02:44.625Z",
				"updatedAt": "2026-03-30T17:29:31.068Z"
			}
		],
		"pagination": {
			"total": 2,
			"page": 1,
			"limit": 10,
			"totalPages": 1
		}
	},
	"message": "Users fetched successfully",
	"success": true
}