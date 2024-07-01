declare namespace Cypress {
  interface Cypress {
    env(key: 'savedProductId'): string;
    env(key: string, value: any): void;
  }
}