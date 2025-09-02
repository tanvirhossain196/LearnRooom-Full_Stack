/**
 * @swagger
 * /:
 *   get:
 *     summary: Home Page
 *     description: Returns the Home Page message.
 *     responses:
 *       200:
 *         description: Successful response with Home Page text.
 *         content:
 *           application/json:
 *             schema:
 *               type: string
 *               example: HOME Page
 */

/**
 * @swagger
 * /login:
 *   post:
 *     summary: Login user
 *     description: Authenticate user and redirect based on role (student, teacher, admin).
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 example: student@mail.com
 *               password:
 *                 type: string
 *                 example: 123456
 *     responses:
 *       302:
 *         description: Redirect to dashboard
 *       400:
 *         description: Invalid credentials
 */

/**
 * @swagger
 * /register:
 *   post:
 *     summary: Register a new user
 *     description: Create new user with hashed password.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               role:
 *                 type: string
 *                 enum: [student, teacher, admin]
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: Registration failed
 */

/**
 * @swagger
 * /profile:
 *   post:
 *     summary: Create or update user profile
 *     description: Save student profile to database.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               name:
 *                 type: string
 *               phone:
 *                 type: string
 *               dob:
 *                 type: string
 *               address:
 *                 type: string
 *               about:
 *                 type: string
 *     responses:
 *       201:
 *         description: Profile created successfully
 *       400:
 *         description: Error creating profile
 */

/**
 * @swagger
 * /course:
 *   get:
 *     summary: Get all courses
 *     description: Returns list of all courses.
 *     responses:
 *       200:
 *         description: Successful response with course list
 *       400:
 *         description: Error fetching courses
 *
 *   post:
 *     summary: Create new course
 *     description: Save a new course to database.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               section:
 *                 type: string
 *               subject:
 *                 type: string
 *               room:
 *                 type: string
 *     responses:
 *       201:
 *         description: Course created successfully
 *       400:
 *         description: Error creating course
 */

/**
 * @swagger
 * /student:
 *   get:
 *     summary: Student dashboard
 *     description: Returns student dashboard page.
 *     responses:
 *       200:
 *         description: Rendered student page
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /studentProfile:
 *   get:
 *     summary: Student profile page
 *     description: Returns student profile view.
 *     responses:
 *       200:
 *         description: Rendered student profile page
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /student-archive:
 *   get:
 *     summary: Student archive
 *     description: Returns student archive page.
 *     responses:
 *       200:
 *         description: Rendered student archive page
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /student-settings:
 *   get:
 *     summary: Student settings
 *     description: Returns student settings page.
 *     responses:
 *       200:
 *         description: Rendered student settings page
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /student-help:
 *   get:
 *     summary: Student help page
 *     description: Returns student help view.
 *     responses:
 *       200:
 *         description: Rendered student help page
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /teacher:
 *   get:
 *     summary: Teacher dashboard
 *     description: Returns teacher dashboard page.
 *     responses:
 *       200:
 *         description: Rendered teacher page
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /teacherProfile:
 *   get:
 *     summary: Teacher profile page
 *     description: Returns teacher profile view.
 *     responses:
 *       200:
 *         description: Rendered teacher profile page
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /teacherSettings:
 *   get:
 *     summary: Teacher settings
 *     description: Returns teacher settings page.
 *     responses:
 *       200:
 *         description: Rendered teacher settings page
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /teacherStream:
 *   get:
 *     summary: Teacher stream
 *     description: Returns teacher stream page.
 *     responses:
 *       200:
 *         description: Rendered teacher stream page
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /teacherArchive:
 *   get:
 *     summary: Teacher archive
 *     description: Returns teacher archive page.
 *     responses:
 *       200:
 *         description: Rendered teacher archive page
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /admin:
 *   get:
 *     summary: Admin dashboard
 *     description: Returns admin dashboard page.
 *     responses:
 *       200:
 *         description: Rendered admin page
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /assignment:
 *   get:
 *     summary: Assignment page
 *     description: Returns assignment page.
 *     responses:
 *       200:
 *         description: Rendered assignment page
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /classwork:
 *   get:
 *     summary: Classwork page
 *     description: Returns classwork page.
 *     responses:
 *       200:
 *         description: Rendered classwork page
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /help:
 *   get:
 *     summary: Help page
 *     description: Returns help page.
 *     responses:
 *       200:
 *         description: Rendered help page
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /logout:
 *   get:
 *     summary: Logout user
 *     description: Logs out the current user and redirects to home.
 *     responses:
 *       302:
 *         description: Redirected to home page
 *       400:
 *         description: Logout failed
 */
