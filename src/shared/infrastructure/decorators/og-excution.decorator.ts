export function LogExecution() {
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor,
  ) {
    const originalMethod = descriptor.value;

    descriptor.value = function (...args: any[]) {
      console.log(`Before ${propertyKey}`);

      const result = originalMethod.apply(this, args);

      console.log(`After ${propertyKey}`);

      return result;
    };

    return descriptor;
  };
}