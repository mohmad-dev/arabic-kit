import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { ArabicService } from "./arabic.service";

@Module({ controllers: [AppController], providers: [ArabicService] })
export class AppModule {}
