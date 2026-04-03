# Cypress E2E Project for saucedemo.com

This project uses Cypress for end-to-end testing of https://www.saucedemo.com/.

## Getting Started

1. Install dependencies:
   ```
   npm install
   ```
2. Add your credentials in the `.env` file (already included):
   - CYPRESS_baseUrl=https://www.saucedemo.com/
   - CYPRESS_username=standard_user
   - CYPRESS_password=secret_sauce
3. Run Cypress tests:
   ```
   npx cypress open
   ```

## Project Structure
- `cypress/` - Cypress tests and support files
- `cypress.config.js` - Cypress configuration
- `.env` - Environment variables for Cypress

## Notes
- Credentials are stored in `.env` and loaded automatically.
- Update tests as needed for your scenarios.
