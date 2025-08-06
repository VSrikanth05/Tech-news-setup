# Contributing to Tech News Website

Thank you for your interest in contributing to our tech news platform! This document provides guidelines and information for contributors.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Redis 6+
- Git

### Setup Development Environment

1. **Fork the repository**
   \`\`\`bash
   # Fork on GitHub, then clone your fork
   git clone https://github.com/YOUR_USERNAME/tech-news-website.git
   cd tech-news-website
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Set up environment variables**
   \`\`\`bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   \`\`\`

4. **Set up database**
   \`\`\`bash
   npx prisma migrate dev
   npx prisma generate
   \`\`\`

5. **Start development server**
   \`\`\`bash
   npm run dev
   \`\`\`

## 📋 Development Workflow

### Branch Strategy
- `main`: Production-ready code
- `develop`: Integration branch for features
- `feature/*`: Feature development branches
- `hotfix/*`: Critical bug fixes
- `release/*`: Release preparation

### Creating a Feature Branch
\`\`\`bash
git checkout develop
git pull origin develop
git checkout -b feature/your-feature-name
\`\`\`

### Making Changes
1. Write your code
2. Add tests for new functionality
3. Run tests: `npm test`
4. Run linting: `npm run lint`
5. Format code: `npm run format`

### Committing Changes
We use conventional commits:

\`\`\`bash
git add .
git commit -m "feat(component): add news article card

- Create responsive article card component
- Add bookmark functionality
- Include social sharing buttons

Closes #123"
\`\`\`

### Submitting Pull Request
1. Push your branch: `git push origin feature/your-feature-name`
2. Create pull request on GitHub
3. Fill out the PR template
4. Wait for review and address feedback

## 🧪 Testing

### Running Tests
\`\`\`bash
# Unit tests
npm test

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage

# E2E tests
npm run test:e2e
\`\`\`

### Writing Tests
- Write unit tests for utilities and components
- Add integration tests for API endpoints
- Include E2E tests for critical user flows

## 📝 Code Style

### TypeScript
- Use TypeScript for all new code
- Define proper types and interfaces
- Avoid `any` type

### React Components
- Use functional components with hooks
- Follow React best practices
- Use proper prop types

### Styling
- Use Tailwind CSS for styling
- Follow mobile-first approach
- Ensure accessibility compliance

## 🐛 Bug Reports

When reporting bugs, please include:
- Clear description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Environment details

## 💡 Feature Requests

For feature requests:
- Describe the feature clearly
- Explain the use case
- Consider implementation complexity
- Check if similar features exist

## 📚 Documentation

- Update README.md for new features
- Add JSDoc comments for functions
- Update API documentation
- Include examples where helpful

## 🔍 Code Review Process

### For Contributors
- Ensure CI passes
- Address reviewer feedback
- Keep PRs focused and small
- Write clear commit messages

### For Reviewers
- Be constructive and helpful
- Check for security issues
- Verify tests are adequate
- Ensure documentation is updated

## 🏷️ Release Process

1. Create release branch from develop
2. Update version numbers
3. Update CHANGELOG.md
4. Test thoroughly
5. Merge to main
6. Tag release
7. Deploy to production

## 📞 Getting Help

- Open an issue for bugs or questions
- Join our community discussions
- Check existing documentation
- Ask in pull request comments

## 🙏 Recognition

Contributors will be:
- Listed in README.md
- Mentioned in release notes
- Invited to contributor discussions

Thank you for contributing to making tech news more accessible!
