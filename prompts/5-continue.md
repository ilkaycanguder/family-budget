TASK 005 CONTINUATION — COMPLETE FAMILYBUDGET AI FRONTEND MVP

Continue TASK 005.

IMPORTANT:
Do NOT start a new architecture.
Do NOT redesign the backend.
Do NOT modify the database.
Do NOT modify docker-compose.yml.

The backend API contract has now been manually verified from the actual controllers.

You must use the following API contract as the source of truth.

==================================================
LOCKED INFRASTRUCTURE
==================================================

DO NOT MODIFY:

docker-compose.yml

This file is locked.

Do not change:

- services
- ports
- environment variables
- PostgreSQL configuration
- volumes
- healthchecks
- networking

Do not modify it under any circumstances during this task.

Also do not modify backend architecture.

The existing backend is the source of truth.

==================================================
VERIFIED BACKEND API CONTRACT
==================================================

Authentication:

POST /api/auth/login
POST /api/auth/register

Authentication endpoints do NOT require JWT.

Dashboard:

GET /api/Dashboard?month={month}&year={year}

Dashboard requires JWT.

Incomes:

POST /api/Incomes
GET /api/Incomes
DELETE /api/Incomes/{id}

Incomes require JWT.

IMPORTANT:
There is NO PUT/PATCH endpoint for incomes.

Do not create or use updateIncome functionality.

Expenses:

POST /api/Expenses
GET /api/Expenses
DELETE /api/Expenses/{id}

Expenses require JWT.

IMPORTANT:
There is NO PUT/PATCH endpoint for expenses.

Do not create or use updateExpense functionality.

Bills:

POST /api/Bills
GET /api/Bills
PUT /api/Bills/{id}/pay
DELETE /api/Bills/{id}

Bills require JWT.

Categories:

POST /api/Categories
GET /api/Categories
DELETE /api/Categories/{id}

Categories require JWT.

==================================================
CURRENT FRONTEND API PROBLEMS
==================================================

The existing frontend currently contains incorrect/simplified routes such as:

/api/income
/api/expense
/api/category

These must be corrected to the actual backend routes:

/api/Incomes
/api/Expenses
/api/Categories
/api/Bills
/api/Dashboard

Do not invent routes.

The existing dashboardApi currently does not provide month/year parameters.

It must support:

GET /api/Dashboard?month={month}&year={year}

==================================================
HTTP CLIENT
==================================================

The existing:

src/api/httpClient.ts

already contains the basic JWT mechanism:

localStorage.getItem('token')

and:

Authorization: Bearer <token>

Preserve this centralized approach.

Do not create separate token handling in every API file.

Improve it only if necessary.

The HTTP client should:

- attach JWT automatically
- parse JSON responses
- handle 204 responses
- throw typed errors for non-success responses
- handle network errors
- support configurable API base URL

Use:

VITE_API_BASE_URL

for the frontend API base URL.

==================================================
API LAYER
==================================================

Correct the existing API layer.

Expected structure:

src/api/
authApi.ts
dashboardApi.ts
incomeApi.ts
expenseApi.ts
billApi.ts
categoryApi.ts
httpClient.ts

Correct API implementations according to the verified backend contract.

Dashboard:

getDashboard(month, year)

Income:

getIncomes()
createIncome()
deleteIncome()

Expense:

getExpenses()
createExpense()
deleteExpense()

Bills:

getBills()
createBill()
markBillAsPaid()
deleteBill()

Categories:

getCategories()
createCategory()
deleteCategory()

Do NOT expose updateIncome or updateExpense because those backend endpoints do not exist.

==================================================
LOGIN PAGE
==================================================

The current Login.tsx is only a placeholder.

Replace it with a real functional login page.

Requirements:

- username/email field according to the existing LoginDto
- password field
- submit button
- loading state
- error state
- call POST /api/auth/login
- store the returned JWT
- redirect to Dashboard after successful login

Inspect the existing AuthResponseDto before implementing token storage.

Do not guess the JWT property name.

==================================================
ROUTE PROTECTION
==================================================

The current App.tsx allows:

/
/login

but does not protect authenticated routes.

Implement a simple protected-route mechanism.

If there is no token:

- redirect protected pages to /login

If login succeeds:

- redirect to Dashboard

Do not introduce an unnecessary authentication framework.

React Router is already being used.

==================================================
MAIN LAYOUT
==================================================

Create a simple MVP application layout.

Suggested structure:

src/
components/
layouts/
pages/

The layout should include:

Sidebar or top navigation:

- Dashboard
- Income
- Expenses
- Bills
- Logout

Keep the design simple and professional.

Do not over-engineer the UI.

==================================================
DASHBOARD PAGE
==================================================

Replace the current Dashboard placeholder.

Dashboard must call:

GET /api/Dashboard?month={month}&year={year}

Default:

current month
current year

Display:

- Total Income
- Total Expense
- Remaining Balance
- Spending Trends
- Financial Warnings

Use actual API response data.

Do NOT hardcode financial values.

Provide:

- loading state
- empty state
- error state

For example:

No trends available yet.

No financial warnings.

==================================================
INCOME PAGE
==================================================

Create a functional Income page.

Use:

GET /api/Incomes
POST /api/Incomes
DELETE /api/Incomes/{id}

UI should provide:

- income list
- add income form
- amount
- description
- date
- category if supported by CreateIncomeDto
- delete action

Do not create edit functionality because the backend has no update endpoint.

After create/delete:

- refresh the list
- show appropriate feedback

==================================================
EXPENSE PAGE
==================================================

Create a functional Expenses page.

Use:

GET /api/Expenses
POST /api/Expenses
DELETE /api/Expenses/{id}

UI should provide:

- expense list
- add expense form
- amount
- description
- date
- category if supported by CreateExpenseDto
- delete action

Do not create edit functionality.

After create/delete:

- refresh the list
- show appropriate feedback

==================================================
BILLS PAGE
==================================================

Create:

src/pages/Bills.tsx

and:

src/api/billApi.ts

Use ONLY these backend endpoints:

GET /api/Bills
POST /api/Bills
PUT /api/Bills/{id}/pay
DELETE /api/Bills/{id}

UI should provide:

- bill list
- add bill
- title according to actual CreateBillDto
- amount
- due date
- category if supported
- paid/unpaid status if supported by actual DTO
- mark as paid
- delete

Do not create a generic update bill endpoint.

Only mark-as-paid is supported by the backend.

==================================================
CATEGORY INTEGRATION
==================================================

The backend has:

GET /api/Categories
POST /api/Categories
DELETE /api/Categories/{id}

Use the existing category API.

For Income/Expense/Bill forms:

If their DTOs contain CategoryId:

- load categories
- provide a category dropdown
- submit the selected CategoryId

Do not invent category fields.

Inspect the actual frontend/backend DTOs.

==================================================
TYPESCRIPT TYPES
==================================================

Review existing frontend types against the actual backend DTOs.

Do not arbitrarily make fields optional.

Match the actual API contract.

In particular inspect:

- AuthResponseDto
- LoginDto
- IncomeDto
- CreateIncomeDto
- ExpenseDto
- CreateExpenseDto
- BillDto
- CreateBillDto
- CategoryDto
- CreateCategoryDto
- DashboardDto

Frontend types should accurately reflect backend responses.

==================================================
ERROR HANDLING
==================================================

Implement user-friendly error handling.

Handle:

400
401
403
404
500
network errors

Do not display raw ASP.NET exception stack traces.

For 401:

- clear invalid token if appropriate
- redirect to login

==================================================
LOADING / EMPTY STATES
==================================================

Every data page must have:

- loading state
- empty state
- error state

Examples:

"No income records yet."

"No expense records yet."

"No bills found."

"No spending trends available."

"No warnings."

==================================================
DESIGN
==================================================

The application currently has placeholder UI.

Replace it with a real MVP design.

Requirements:

- clean
- modern
- simple
- responsive
- financial dashboard oriented
- consistent cards/forms/tables/buttons
- readable typography
- reasonable spacing

Do not introduce excessive animations.

Do not add unnecessary dependencies.

The project is an MVP.

==================================================
ENVIRONMENT
==================================================

Use:

VITE_API_BASE_URL

Do not hardcode the API URL throughout the application.

Create:

frontend/.env.example

with the expected variable.

Do NOT modify docker-compose.yml to provide this value.

If Docker runtime requires a frontend API configuration that cannot be solved without modifying docker-compose.yml, STOP and report the issue instead of modifying docker-compose.yml.

==================================================
DOCKER
==================================================

The existing Dockerfile must continue to build the frontend.

You may inspect the Dockerfile.

Do not modify docker-compose.yml.

Only modify frontend/Dockerfile if absolutely required for the frontend build.

If modified, report exactly why.

==================================================
NO BACKEND CHANGES
==================================================

Do not modify backend files in this task.

The backend API contract has already been verified.

Do not add:

- new controllers
- new endpoints
- new services
- new repositories
- new database tables
- new migrations

The objective is frontend completion.

==================================================
TESTING
==================================================

Verify:

1. frontend builds
2. login works
3. JWT is stored
4. authenticated requests contain Authorization: Bearer
5. unauthenticated routes redirect to login
6. dashboard loads real data
7. income list/create/delete works
8. expense list/create/delete works
9. bills list/create/pay/delete works
10. categories load correctly
11. category dropdowns work where supported
12. loading states work
13. empty states work
14. API errors are handled
15. logout clears token
16. frontend works inside existing Docker environment

Do not modify docker-compose.yml during testing.

==================================================
SCOPE CONTROL
==================================================

Do NOT implement:

- AI financial advisor
- bank integrations
- investment tracking
- cryptocurrency
- notifications
- Kafka
- Redis
- blockchain
- microservices
- advanced analytics
- family permissions
- multi-currency
- complex reporting

Keep this strictly MVP.

==================================================
AI WORK LOG
==================================================

The project owner manually maintains:

AI_WORK_LOG.md

Do NOT modify or overwrite it.

At the end provide a concise entry for manual recording:

Date:
Task:
Agent:
Current State:
Completed Work:
API Integration:
Frontend Changes:
Files Changed:
Architectural Decisions:
Blockers:
Risks:
Next Recommended Action:

==================================================
PROMPT STORAGE
==================================================

The project owner manually stores prompts under:

prompts/

Do not modify prompt files.

==================================================
FINAL REPORT
==================================================

At completion report:

1. API routes used
2. Login implementation
3. JWT handling
4. Route protection
5. Dashboard
6. Income
7. Expenses
8. Bills
9. Categories
10. UI/layout
11. Error/loading/empty states
12. Type corrections
13. Files changed
14. Build result
15. Docker verification
16. Confirmation that docker-compose.yml was NOT modified
17. Any remaining issues

Do not start another task automatically.

The goal is to finish the existing frontend MVP, not expand the project.
