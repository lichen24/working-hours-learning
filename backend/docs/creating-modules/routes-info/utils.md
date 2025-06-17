# **Utilities**

The purpose of `utils.ts` file is to avoid code duplication and keep the code clean and organized. It is not always needed. As the file name suggests, this should only contain utility functions and by having them in a separate file, the other critical files are more readable and focus on their main tasks.

## Utils example

In the example below the `utils` file is being used for time calculations. These are used often so they were moved into a separate file named `projectWork.utils.ts`.

```ts
const workDurationCalc = async (/*...*/) => {
  // ...
}

const workDurationInHours = (/*...*/) => {
  // ...
}

const combinedWorkHoursCalc = (/*...*/) => {
  // ...
}

export const projectWorkUtils = {
  workDurationCalc,
  workDurationInHours,
  combinedWorkHoursCalc,
}
```
