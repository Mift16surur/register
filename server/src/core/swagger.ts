
import swaggerJSDoc from 'swagger-jsdoc';
import path from 'path';

const baseDefinition = {
  openapi: '3.0.0',
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
    responses: {
      UnauthorizedError: {
        description: 'Access token is missing or invalid',
      },
    },
  },
  security: [
    {
      bearerAuth: [],
    },
  ],
};

import dotenv from 'dotenv';

dotenv.config();

const port = process.env.PORT;

const createSpec = (title: string, description: string, apiPaths: string[]) => {
  return swaggerJSDoc({
    definition: {
      ...baseDefinition,
      info: {
        title,
        version: '1.0.0',
        description,
      },
      servers: [
        {
          url: process.env.BASE_URL || `http://localhost:${process.env.PORT }`,
          description: 'Local development server',
        },
      ],
    },
    apis: apiPaths.map(p => path.resolve(__dirname, p)),
  });
};

export const authSpec = createSpec(
  'Superapps Auth API',
  'Authentication and Authorization module.',
  ['../modules/auth/**/*.route.ts', '../modules/auth/**/*.ts']
);

export const hrisSpec = createSpec(
  'Superapps HRIS API',
  'Human Resource Information System module.',
  ['../docs/hris/**/*.yaml']
);

export const masterSpec = createSpec(
  'Superapps Master API',
  'Master data management module.',
  ['../docs/master/**/*.yaml', '../modules/master/**/*.route.ts', '../modules/master/**/*.ts']
);

export const sdmkSpec = createSpec(
  'Superapps SDMK API',
  'SDMK hierarchy module (Kategori → Rumpun → SubRumpun → Jenis).',
  ['../docs/sdmk/**/*.yaml']
);

export const registerSpec = createSpec(
  'Superapps Register API',
  'Registration module (IGD, Ranap, IBS).',
  ['../docs/register/**/*.yaml']
);

export const pasienSpec = createSpec(
  'Superapps Pasien API',
  'Patient data management module.',
  ['../docs/pasien/**/*.yaml']
);

export const dokterSpec = createSpec(
  'Superapps Dokter API',
  'Doctor data management module.',
  ['../docs/dokter/**/*.yaml']
);


export const combinedSpec = createSpec(
  'Superapps Full API',
  'All modules combined.',
  ['../modules/**/*.route.ts', '../modules/**/*.ts', '../docs/**/*.yaml']
);
