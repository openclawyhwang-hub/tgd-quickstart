export function generateSampleSkillMd(): string {
  return `---
name: hello-world
description: "A sample skill to demonstrate tGD skill structure"
---

# Hello World

A minimal tGD skill that greets the user.

## Usage

\`\`\`bash
echo "Hello from tGD!"
\`\`\`

## Output

Prints a greeting message to stdout.

## Troubleshooting

- Ensure the script has execute permissions: \`chmod +x script.sh\`
`;
}
