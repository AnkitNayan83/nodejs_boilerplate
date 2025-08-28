// Setup test environment variables
process.env['NODE_ENV'] = 'test';
process.env['MONGODB_URL'] = 'mongodb://localhost:27017/node-ts-boilerplate-test';
process.env['JWT_SECRET'] = 'thisisasamplesecret';
process.env['JWT_ACCESS_EXPIRATION_MINUTES'] = '30';
process.env['JWT_REFRESH_EXPIRATION_DAYS'] = '30';
process.env['JWT_RESET_PASSWORD_EXPIRATION_MINUTES'] = '10';
process.env['JWT_VERIFY_EMAIL_EXPIRATION_MINUTES'] = '10';
