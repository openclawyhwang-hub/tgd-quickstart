export function generateGitignore(): string {
  return `node_modules/
dist/
.env
*.local
.DS_Store
*.tsbuildinfo
`;
}
