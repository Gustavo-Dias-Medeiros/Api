1. npm init -y
2. npm i express
3. npm i -D typescript @types/node @types/express tsx
4. Criar o .gitignore (node_modules)
5. npx tsc --init
6. Configurar o tsconfig.json, dessa maneira: 
{
  "compilerOptions": {
    "rootDir": "./src",
    "outDir": "./dist",
    "module": "commonjs", 
    "target": "es2020",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
  },
  "include": ["src/**/*"]
}
7. Ajustar so scripts do package.json, dessa maneira:
"scripts": {
    "dev": "npx tsx watch src/server.ts",
    "build": "npx tsc",
    "start": "node dist/server.js"
  }
8. Criar a pasta src e o server.ts