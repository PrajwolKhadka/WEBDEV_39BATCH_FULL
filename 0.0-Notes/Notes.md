# Notes for the class

## how to write commmits
A commit message explains what changes you made to your project.
1. feat:
When you add a new feature to your project.

Example:
feat(login): added user login functionality
2. fix:
When you fix a bug or an issue in your project.

Example:
fix(login): fixed login button not responding
3. test:
When you add or update test cases in your project.

Example:
test(login): added login validation test cases
4. docs:
When you add or update project documentation.

Example:
docs(readme): updated project instructions
5. style:
When you make formatting changes that do not affect the code's functionality.

Example:
style(login): fixed indentation and spacing
6. refactor:
When you improve or reorganize existing code without changing its functionality.

Example:
refactor(auth): separated authentication logic into middleware
7. perf:
When you improve the performance or efficiency of your application.

Example:
perf(api): reduced unnecessary database queries
8. build:
When you make changes to dependencies, build tools, or project configuration.

Example:
build(deps): added mongoose dependency
9. ci:
When you make changes to automated testing or deployment workflows.

Example:
ci(github): added GitHub Actions workflow
10. chore:
When you make general maintenance changes that do not directly add features or fix bugs.

Example:
chore(project): updated gitignore file
11. revert:
When you undo a previous commit.

Example:
revert(login): reverted login validation changes
Commit Message Format
type(scope): short description
- type: The category of change.
- scope: The part of the project affected (optional).
- description: A short explanation of what you changed.
Remember: Keep commit messages short, clear, and meaningful.


Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
Set-ExecutionPolicy -Scope Process Bypass


# JWT
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# React 
npm create vite@latest frontend -- --templet react
cd frontend
npm install

# Tailwind
npm install tailwindcss @tailwindcss/vite
npm install react-router-dom