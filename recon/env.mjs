// Lee una variable de entorno obligatoria. Falla claro si falta, sin imprimir el valor.
export function requiredEnv(name) {
  const value = process.env[name];
  if (typeof value !== 'string' || value.trim() === '') {
    console.error(`Falta la variable de entorno ${name}. Defínela antes de ejecutar este script.`);
    process.exit(1);
  }
  return value;
}
