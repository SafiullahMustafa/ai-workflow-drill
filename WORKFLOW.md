# AI Workflow Comparison

## Feature

I implemented a React settings form twice to compare the effect of different AI prompting workflows.

### Round 1 – Vague Prompt

For the first round, I used a single prompt: "Create a React settings form."

The AI generated a working interface with several settings fields and basic styling. However, it made many assumptions because I provided almost no context. The generated solution did not include input validation, automated tests, or any verification process. I also had to manually review the code to determine whether it met the expected requirements.

### Round 2 – Planned and Verified Workflow

For the second round, I started a fresh AI session and used Plan mode before implementation. My prompt included specific requirements such as the required fields, validation rules, accessibility expectations, implementation constraints, and a verification step.

The AI first created an implementation plan and then generated the code. It added validation logic (`src/validation.ts`), automated tests (`SettingsForm.test.tsx` and `validation.test.ts`), testing configuration, and updated the Vite configuration to support testing. It also performed a build and test verification before considering the task complete.

## Comparison

The second workflow produced a more reliable result. Compared to Round 1, it introduced dedicated validation logic, automated tests, testing setup, and explicit verification. The Git diff showed new validation and test files, modifications to the project configuration, and updates to the settings form implementation.

Accessibility also improved because every input was associated with a label and validation messages were clearly displayed.

The biggest AI mistake I noticed in Round 1 was that it assumed a simple UI was sufficient and omitted validation and testing entirely. While the interface looked complete, important quality checks were missing.

Although Round 2 required more time initially because of the planning stage, it reduced the amount of manual review afterwards. Having the AI plan, implement, test, and verify the feature produced a more complete and dependable solution than generating code immediately from a vague prompt.