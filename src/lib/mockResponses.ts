const mockResponses = [
  `Here's a helpful response to your question:

I can help you with various programming tasks. Let me show you an example:

\`\`\`typescript
function greet(name: string): string {
  return \`Hello, \${name}!\`;
}

console.log(greet('World')); // Output: Hello, World!
\`\`\`

This function demonstrates:
- Type annotations
- Template literals
- Console logging

Let me know if you need more examples or have any questions!`,

  `Great question! Here's what I found:

The solution involves several key components:

1. **Understanding the problem**
2. **Breaking it down into smaller steps**
3. **Implementing each step**

Here's a Python example:

\`\`\`python
def process_data(data: list) -> dict:
    result = {
        'count': len(data),
        'sum': sum(data),
        'average': sum(data) / len(data) if data else 0
    }
    return result

numbers = [1, 2, 3, 4, 5]
print(process_data(numbers))
\`\`\`

This approach ensures clean, maintainable code.`,

  `I'd be happy to help with that!

Here are some important considerations:

- **Performance**: Always consider time and space complexity
- **Readability**: Write code that others can understand
- **Testing**: Ensure your code is well-tested

Example in TypeScript:

\`\`\`typescript
interface User {
  id: number;
  name: string;
  email: string;
}

function findUserById(users: User[], id: number): User | undefined {
  return users.find(user => user.id === id);
}

const users: User[] = [
  { id: 1, name: 'Alice', email: 'alice@example.com' },
  { id: 2, name: 'Bob', email: 'bob@example.com' }
];

console.log(findUserById(users, 1));
\`\`\`

Let me know if you need more specific examples!`,

  `Here's a comprehensive answer:

**Key Points to Remember:**

- Always use meaningful variable names
- Comment your code when necessary
- Follow consistent coding standards

Here's a practical example:

\`\`\`typescript
class Calculator {
  private history: string[] = [];

  add(a: number, b: number): number {
    const result = a + b;
    this.history.push(\`\${a} + \${b} = \${result}\`);
    return result;
  }

  subtract(a: number, b: number): number {
    const result = a - b;
    this.history.push(\`\${a} - \${b} = \${result}\`);
    return result;
  }

  getHistory(): string[] {
    return [...this.history];
  }
}

const calc = new Calculator();
console.log(calc.add(5, 3));
console.log(calc.subtract(10, 4));
console.log(calc.getHistory());
\`\`\`

This demonstrates encapsulation, history tracking, and clean API design.`
];

export function generateMockResponse(): string {
  const randomIndex = Math.floor(Math.random() * mockResponses.length);
  return mockResponses[randomIndex];
}