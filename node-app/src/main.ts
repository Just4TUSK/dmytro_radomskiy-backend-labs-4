import {NestFactory} from '@nestjs/core';
import {AppModule} from './app.module';
import {SwaggerModule} from '@nestjs/swagger';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);



    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const YAML = require('yamljs');
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { join } = require('path');

    const yamlDocument = YAML.load(join(__dirname, '../swagger.yaml'));
    SwaggerModule.setup('api', app, yamlDocument);

    await app.listen(3000, '0.0.0.0');
}

bootstrap();
