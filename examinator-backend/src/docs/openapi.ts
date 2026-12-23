/** OpenAPI 3 spec for endpoints that are already implemented. */

const bearerAuth = [{ bearerAuth: [] }];

const messageResponse = {
  type: "object",
  properties: {
    message: { type: "string" },
  },
};

const pagination = {
  type: "object",
  properties: {
    page: { type: "integer", example: 1 },
    limit: { type: "integer", example: 50 },
    total: { type: "integer", example: 14 },
    pages: { type: "integer", example: 1 },
  },
};

const passwordRules =
  "Minimum 6 characters, with at least one letter, one number, and one special character.";

export const openApiSpec = {
  openapi: "3.0.3",
  info: {
    title: "Examinator API",
    version: "1.0.0",
    description: [
      "Interactive docs for the Examinator backend endpoints that are already built.",
      "",
      "**How to retest**",
      "1. Register a lecturer with `POST /api/auth/register-examiner`.",
      "2. Open the verification link from Mailpit, or call `GET /api/auth/verify-email`.",
      "3. Login with `POST /api/auth/login` and copy `accessToken`.",
      "4. Click **Authorize** and paste the token (Swagger adds `Bearer` for you).",
      "5. Create courses, students, and enrollments.",
      "",
      "Validation errors return `400` with `{ \"message\": \"field: error\\\\field2: error2\" }`.",
    ].join("\n"),
  },
  servers: [
    { url: "http://localhost:8989", description: "Local development" },
  ],
  tags: [
    { name: "Health", description: "Server and database checks" },
    { name: "Auth", description: "Registration, verification, login, password reset" },
    { name: "Courses", description: "Lecturer course CRUD and bulk operations" },
    { name: "Students", description: "Lecturer student roster and student self-service" },
    { name: "Enrollment", description: "Put students on a course, list roster, unenroll" },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
        description: "Paste the `accessToken` from login. Do not include the word Bearer.",
      },
    },
    schemas: {
      Message: messageResponse,
      Pagination: pagination,
      ExaminerRegister: {
        type: "object",
        required: ["firstName", "lastName", "email", "password", "school"],
        properties: {
          firstName: { type: "string", example: "Jane" },
          lastName: { type: "string", example: "Doe" },
          email: { type: "string", format: "email", example: "jane@university.edu" },
          password: { type: "string", example: "Secure1!", description: passwordRules },
          school: { type: "string", example: "Example University" },
          country: { type: "string", example: "NG" },
          department: { type: "string", example: "Computer Science" },
          faculty: { type: "string", example: "Science" },
        },
      },
      StudentRegister: {
        type: "object",
        required: ["firstName", "lastName", "matricNumber", "email", "password", "school"],
        properties: {
          firstName: { type: "string", example: "Mary" },
          lastName: { type: "string", example: "James" },
          middleName: { type: "string" },
          matricNumber: { type: "string", example: "CSC/2025/002" },
          email: { type: "string", format: "email", example: "mary@university.edu" },
          password: { type: "string", example: "Secure1!", description: passwordRules },
          school: { type: "string", example: "Example University" },
          department: { type: "string" },
          faculty: { type: "string" },
          country: { type: "string" },
        },
      },
      Login: {
        type: "object",
        required: ["password"],
        properties: {
          school: {
            type: "string",
            example: "Example University",
            description: "Required for matric login. Optional for email if only one account uses that email.",
          },
          email: { type: "string", format: "email", example: "jane@university.edu" },
          matricNumber: { type: "string", example: "CSC/2025/001" },
          password: { type: "string", example: "Secure1!" },
        },
        description: "Send either `email` or `matricNumber`, plus `password`.",
      },
      CourseInput: {
        type: "object",
        required: ["courseCode", "title", "academicYear", "semester"],
        properties: {
          courseCode: { type: "string", example: "CSC101", maxLength: 40 },
          title: { type: "string", example: "Introduction to Programming" },
          description: { type: "string", example: "First-year course." },
          academicYear: { type: "string", example: "2025-2026" },
          semester: { type: "string", example: "harmattan" },
          studentLevel: { type: "string", nullable: true, example: "100" },
          meta: {
            type: "object",
            additionalProperties: true,
            example: { labels: { semester: "Harmattan Semester", level: "100 Level" } },
          },
        },
      },
      CourseUpdate: {
        type: "object",
        minProperties: 1,
        properties: {
          courseCode: { type: "string", example: "CSC101" },
          title: { type: "string" },
          description: { type: "string" },
          academicYear: { type: "string" },
          semester: { type: "string" },
          studentLevel: { type: "string", nullable: true },
          meta: { type: "object", additionalProperties: true, nullable: true },
        },
      },
      CreateStudent: {
        type: "object",
        required: ["firstName", "lastName", "matricNumber"],
        properties: {
          firstName: { type: "string", example: "John" },
          lastName: { type: "string", example: "Doe" },
          middleName: { type: "string" },
          matricNumber: { type: "string", example: "CSC/2025/001" },
          email: { type: "string", format: "email", example: "john@university.edu" },
          password: {
            type: "string",
            example: "Optional1!",
            description: "Optional. If omitted, the initial password is the student's last name.",
          },
          department: { type: "string", example: "Computer Science" },
          faculty: { type: "string" },
          country: { type: "string" },
          courseIds: {
            type: "array",
            items: { type: "string", format: "uuid" },
            description: "Optional. Enroll the student into these courses immediately.",
          },
        },
      },
      BulkStudents: {
        type: "object",
        required: ["students"],
        properties: {
          students: {
            type: "array",
            minItems: 1,
            maxItems: 1000,
            items: {
              type: "object",
              required: ["firstName", "lastName", "matricNumber"],
              properties: {
                firstName: { type: "string", example: "John" },
                lastName: { type: "string", example: "Doe" },
                middleName: { type: "string" },
                matricNumber: { type: "string", example: "CSC001" },
                email: { type: "string", format: "email" },
                password: { type: "string" },
                department: { type: "string" },
                faculty: { type: "string" },
              },
            },
          },
          courseIds: {
            type: "array",
            items: { type: "string", format: "uuid" },
          },
        },
      },
      EnrollOne: {
        type: "object",
        properties: {
          studentId: { type: "string", format: "uuid" },
          matricNumber: { type: "string", example: "CSC/2025/001" },
        },
        description: "Provide `studentId` or `matricNumber`.",
      },
      EnrollBulk: {
        type: "object",
        properties: {
          studentIds: {
            type: "array",
            items: { type: "string", format: "uuid" },
            maxItems: 1000,
          },
          matricNumbers: {
            type: "array",
            items: { type: "string" },
            maxItems: 1000,
            example: ["CSC/2025/001", "CSC/2025/002"],
          },
        },
        description: "Provide `studentIds` or `matricNumbers`.",
      },
    },
    responses: {
      Unauthorized: {
        description: "Missing, invalid, or expired token",
        content: { "application/json": { schema: { $ref: "#/components/schemas/Message" } } },
      },
      Forbidden: {
        description: "Authenticated, but the wrong role",
        content: { "application/json": { schema: { $ref: "#/components/schemas/Message" } } },
      },
      ValidationError: {
        description: "Request body failed validation",
        content: { "application/json": { schema: { $ref: "#/components/schemas/Message" } } },
      },
    },
  },
  paths: {
    "/health": {
      get: {
        tags: ["Health"],
        summary: "Liveness check",
        responses: {
          "200": { description: "API process is running" },
        },
      },
    },
    "/ready": {
      get: {
        tags: ["Health"],
        summary: "Readiness check (includes database)",
        responses: {
          "200": { description: "API and database are ready" },
          "503": { description: "Database is not reachable" },
        },
      },
    },
    "/api/auth/register-examiner": {
      post: {
        tags: ["Auth"],
        summary: "Register a lecturer",
        description: "Creates an EXAMINER account and sends a verification email.",
        requestBody: {
          required: true,
          content: {
            "application/json": { schema: { $ref: "#/components/schemas/ExaminerRegister" } },
          },
        },
        responses: {
          "201": {
            description: "Account created",
            content: { "application/json": { schema: { $ref: "#/components/schemas/Message" } } },
          },
          "400": { $ref: "#/components/responses/ValidationError" },
        },
      },
    },
    "/api/auth/register-student": {
      post: {
        tags: ["Auth"],
        summary: "Student self-registration",
        description: "Creates a STUDENT account. The student must verify email before login.",
        requestBody: {
          required: true,
          content: {
            "application/json": { schema: { $ref: "#/components/schemas/StudentRegister" } },
          },
        },
        responses: {
          "201": { description: "Account created; verification email sent" },
          "400": { $ref: "#/components/responses/ValidationError" },
          "409": { description: "Email or matric already registered at this school" },
        },
      },
    },
    "/api/auth/verify-email": {
      get: {
        tags: ["Auth"],
        summary: "Verify email from the link token",
        parameters: [
          {
            name: "token",
            in: "query",
            required: true,
            schema: { type: "string" },
            description: "JWT from the verification email",
          },
        ],
        responses: {
          "200": { description: "Email verified, or already verified" },
          "400": { description: "Missing or invalid token" },
          "401": { description: "Verification link expired" },
          "404": { description: "User not found" },
        },
      },
    },
    "/api/auth/resend-verification-email": {
      post: {
        tags: ["Auth"],
        summary: "Resend verification email",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email"],
                properties: {
                  email: { type: "string", format: "email", example: "jane@university.edu" },
                  school: {
                    type: "string",
                    example: "Example University",
                    description: "Required if the same email exists at more than one school",
                  },
                },
              },
            },
          },
        },
        responses: {
          "200": { description: "Verification email resent" },
          "400": { description: "Already verified, or school is required" },
          "404": { description: "User not found" },
        },
      },
    },
    "/api/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Login with email or matric",
        description:
          "Returns `accessToken` (1 hour) and `refreshToken` (7 days). Copy `accessToken` into Authorize.",
        requestBody: {
          required: true,
          content: {
            "application/json": { schema: { $ref: "#/components/schemas/Login" } },
          },
        },
        responses: {
          "200": { description: "Tokens and user profile" },
          "400": { description: "School required, or email is used at multiple schools" },
          "401": { description: "Invalid credentials or email not verified" },
        },
      },
    },
    "/api/auth/forgot-password": {
      post: {
        tags: ["Auth"],
        summary: "Request a password reset email",
        description:
          "Always returns the same success message. Optional `school` if the email exists at multiple schools.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email"],
                properties: {
                  email: { type: "string", format: "email" },
                  school: { type: "string" },
                },
              },
            },
          },
        },
        responses: {
          "200": { description: "Reset instructions sent if the account exists" },
        },
      },
    },
    "/api/auth/reset-password": {
      post: {
        tags: ["Auth"],
        summary: "Set a new password from the reset token",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["token", "password"],
                properties: {
                  token: { type: "string", description: "Token from the reset email link" },
                  password: { type: "string", example: "NewSecure1!", description: passwordRules },
                },
              },
            },
          },
        },
        responses: {
          "200": { description: "Password updated" },
          "400": { description: "Invalid or expired reset link" },
        },
      },
    },
    "/api/course": {
      post: {
        tags: ["Courses"],
        summary: "Create one course",
        security: bearerAuth,
        requestBody: {
          required: true,
          content: {
            "application/json": { schema: { $ref: "#/components/schemas/CourseInput" } },
          },
        },
        responses: {
          "201": { description: "Course created" },
          "401": { $ref: "#/components/responses/Unauthorized" },
          "403": { $ref: "#/components/responses/Forbidden" },
          "409": { description: "You already have a course with this code" },
        },
      },
    },
    "/api/course/{id}": {
      get: {
        tags: ["Courses"],
        summary: "Get one course",
        security: bearerAuth,
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }],
        responses: {
          "200": { description: "Course object" },
          "401": { $ref: "#/components/responses/Unauthorized" },
          "403": { $ref: "#/components/responses/Forbidden" },
          "404": { description: "Course not found" },
        },
      },
      patch: {
        tags: ["Courses"],
        summary: "Update one course",
        security: bearerAuth,
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }],
        requestBody: {
          required: true,
          content: {
            "application/json": { schema: { $ref: "#/components/schemas/CourseUpdate" } },
          },
        },
        responses: {
          "200": { description: "Updated course" },
          "401": { $ref: "#/components/responses/Unauthorized" },
          "403": { $ref: "#/components/responses/Forbidden" },
          "404": { description: "Course not found" },
          "409": { description: "Duplicate course code" },
        },
      },
      delete: {
        tags: ["Courses"],
        summary: "Delete one course",
        security: bearerAuth,
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }],
        responses: {
          "200": { description: "Course deleted" },
          "401": { $ref: "#/components/responses/Unauthorized" },
          "403": { $ref: "#/components/responses/Forbidden" },
          "404": { description: "Course not found" },
        },
      },
    },
    "/api/courses": {
      get: {
        tags: ["Courses"],
        summary: "List your courses",
        security: bearerAuth,
        parameters: [
          { name: "page", in: "query", schema: { type: "integer", default: 1 } },
          { name: "limit", in: "query", schema: { type: "integer", default: 50, maximum: 100 } },
          { name: "academicYear", in: "query", schema: { type: "string" } },
          { name: "semester", in: "query", schema: { type: "string" } },
          { name: "studentLevel", in: "query", schema: { type: "string" } },
          { name: "courseCode", in: "query", schema: { type: "string" } },
        ],
        responses: {
          "200": { description: "Paginated list of your courses" },
          "401": { $ref: "#/components/responses/Unauthorized" },
          "403": { $ref: "#/components/responses/Forbidden" },
        },
      },
      post: {
        tags: ["Courses"],
        summary: "Bulk create courses",
        description: "Body is a JSON array of 1–50 course objects. All succeed or none are created.",
        security: bearerAuth,
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "array",
                minItems: 1,
                maxItems: 50,
                items: { $ref: "#/components/schemas/CourseInput" },
              },
            },
          },
        },
        responses: {
          "201": { description: "Courses created" },
          "401": { $ref: "#/components/responses/Unauthorized" },
          "403": { $ref: "#/components/responses/Forbidden" },
          "409": { description: "One or more course codes conflict" },
        },
      },
      delete: {
        tags: ["Courses"],
        summary: "Bulk delete courses",
        description: 'Send `{ "ids": ["uuid", "..."] }` or a raw array of course ids. Max 50.',
        security: bearerAuth,
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                oneOf: [
                  {
                    type: "object",
                    required: ["ids"],
                    properties: {
                      ids: {
                        type: "array",
                        items: { type: "string", format: "uuid" },
                        minItems: 1,
                        maxItems: 50,
                      },
                    },
                  },
                  {
                    type: "array",
                    items: { type: "string", format: "uuid" },
                    minItems: 1,
                    maxItems: 50,
                  },
                ],
              },
            },
          },
        },
        responses: {
          "200": { description: "Delete result with deletedCount" },
          "401": { $ref: "#/components/responses/Unauthorized" },
          "403": { $ref: "#/components/responses/Forbidden" },
        },
      },
    },
    "/api/students": {
      post: {
        tags: ["Students"],
        summary: "Create or update one student",
        description:
          "If the student already exists at your school (same matric or email), the profile is updated. Password is unchanged unless you send one.",
        security: bearerAuth,
        requestBody: {
          required: true,
          content: {
            "application/json": { schema: { $ref: "#/components/schemas/CreateStudent" } },
          },
        },
        responses: {
          "201": { description: "Student created" },
          "200": { description: "Existing student matched or updated" },
          "401": { $ref: "#/components/responses/Unauthorized" },
          "403": { $ref: "#/components/responses/Forbidden" },
          "409": { description: "Matric and email belong to different students" },
        },
      },
      get: {
        tags: ["Students"],
        summary: "List students you created or who are on your courses",
        security: bearerAuth,
        parameters: [
          { name: "page", in: "query", schema: { type: "integer", default: 1 } },
          { name: "limit", in: "query", schema: { type: "integer", default: 50, maximum: 100 } },
          { name: "search", in: "query", schema: { type: "string" }, description: "Name, matric, or email" },
        ],
        responses: {
          "200": { description: "Paginated student list" },
          "401": { $ref: "#/components/responses/Unauthorized" },
          "403": { $ref: "#/components/responses/Forbidden" },
        },
      },
    },
    "/api/students/bulk": {
      post: {
        tags: ["Students"],
        summary: "Bulk create or update students",
        description: "Max 1000 students. Optional `courseIds` enrolls everyone after create/match.",
        security: bearerAuth,
        requestBody: {
          required: true,
          content: {
            "application/json": { schema: { $ref: "#/components/schemas/BulkStudents" } },
          },
        },
        responses: {
          "201": { description: "Bulk result with created/matched/updated/enrolled counts" },
          "401": { $ref: "#/components/responses/Unauthorized" },
          "403": { $ref: "#/components/responses/Forbidden" },
        },
      },
    },
    "/api/students/me/courses": {
      get: {
        tags: ["Students"],
        summary: "Student: list my courses",
        description: "Requires a STUDENT token. Returns ACTIVE enrollments for the logged-in student.",
        security: bearerAuth,
        parameters: [
          { name: "page", in: "query", schema: { type: "integer", default: 1 } },
          { name: "limit", in: "query", schema: { type: "integer", default: 50, maximum: 100 } },
        ],
        responses: {
          "200": { description: "Student courses" },
          "401": { $ref: "#/components/responses/Unauthorized" },
          "403": { $ref: "#/components/responses/Forbidden" },
        },
      },
    },
    "/api/course/{courseId}/students": {
      post: {
        tags: ["Enrollment"],
        summary: "Enroll one student in a course",
        security: bearerAuth,
        parameters: [
          { name: "courseId", in: "path", required: true, schema: { type: "string", format: "uuid" } },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": { schema: { $ref: "#/components/schemas/EnrollOne" } },
          },
        },
        responses: {
          "201": { description: "Student enrolled" },
          "200": { description: "Already enrolled (`skipped: true`)" },
          "401": { $ref: "#/components/responses/Unauthorized" },
          "403": { $ref: "#/components/responses/Forbidden" },
          "404": { description: "Course or student not found" },
        },
      },
      get: {
        tags: ["Enrollment"],
        summary: "List students on a course",
        security: bearerAuth,
        parameters: [
          { name: "courseId", in: "path", required: true, schema: { type: "string", format: "uuid" } },
          { name: "page", in: "query", schema: { type: "integer", default: 1 } },
          { name: "limit", in: "query", schema: { type: "integer", default: 50, maximum: 100 } },
        ],
        responses: {
          "200": { description: "Course roster" },
          "401": { $ref: "#/components/responses/Unauthorized" },
          "403": { $ref: "#/components/responses/Forbidden" },
          "404": { description: "Course not found" },
        },
      },
    },
    "/api/course/{courseId}/students/bulk": {
      post: {
        tags: ["Enrollment"],
        summary: "Enroll many students in a course",
        security: bearerAuth,
        parameters: [
          { name: "courseId", in: "path", required: true, schema: { type: "string", format: "uuid" } },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": { schema: { $ref: "#/components/schemas/EnrollBulk" } },
          },
        },
        responses: {
          "200": { description: "Counts of enrolled, skipped, and errors" },
          "401": { $ref: "#/components/responses/Unauthorized" },
          "403": { $ref: "#/components/responses/Forbidden" },
        },
      },
    },
    "/api/course/{courseId}/students/{studentId}": {
      delete: {
        tags: ["Enrollment"],
        summary: "Remove a student from a course",
        description: "Soft unenroll: the enrollment is marked DROPPED.",
        security: bearerAuth,
        parameters: [
          { name: "courseId", in: "path", required: true, schema: { type: "string", format: "uuid" } },
          { name: "studentId", in: "path", required: true, schema: { type: "string", format: "uuid" } },
        ],
        responses: {
          "200": { description: "Student removed from course" },
          "401": { $ref: "#/components/responses/Unauthorized" },
          "403": { $ref: "#/components/responses/Forbidden" },
          "404": { description: "Course not found, or student is not enrolled" },
        },
      },
    },
  },
};
