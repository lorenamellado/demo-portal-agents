# Implement LoginForm Component

Create a `LoginForm` component that allows users to authenticate using their email and password. The component will follow the guidelines defined in `AGENTS.md`, using React Hook Form, Zod for validation, and the `useAuth` hook.

## Proposed Changes

### [LoginForm Component]

Create the `LoginForm` component and its corresponding test file.

#### [NEW] [LoginForm.tsx](file:///Users/lorena.mellado/Desktop/demo-AGENTSmd/demo-portal-agents/src/components/LoginForm.tsx)

- Implementation of the login form using `useForm` and `zodResolver`.
- Use `Input` and `Button` from `@/components/ui/`.
- Handle form submission by calling the `login` function from `useAuth`.
- Display validation errors and API errors.
- Disable the submit button while login is in progress.

#### [NEW] [LoginForm.test.tsx](file:///Users/lorena.mellado/Desktop/demo-AGENTSmd/demo-portal-agents/src/components/LoginForm.test.tsx)

- Standard tests as required by `AGENTS.md`:
  - Renders email and password fields.
  - Shows error for invalid email.
  - Shows error for short password.
  - Calls `login` with correct credentials.
  - Disables button during login.
  - Shows API error message if login fails.

## Verification Plan

### Automated Tests

- Run the new component tests using Jest:
  ```bash
  npm test src/components/LoginForm.test.tsx
  ```
- Run all project tests to ensure no regressions:
  ```bash
  npm test
  ```

### Manual Verification

- Integrate the `LoginForm` into a temporary page (e.g., `App.tsx`) to verify visual appearance and basic interaction if necessary.
