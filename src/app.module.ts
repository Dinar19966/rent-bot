import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { SourcesModule } from './sources/sources.module';
import { SnippetsModule } from './snippets/snippets.module';
import { PromptsModule } from './prompts/prompts.module';
import { PostModule } from './post/post.module';
import { IngestionModule } from './ingestion/ingestion.module';
import { LlmModule } from './llm/llm.module';
import { SheldulerModule } from './shelduler/shelduler.module';
import { TelegramModule } from './telegram/telegram.module';

@Module({
  imports: [PrismaModule, SourcesModule, SnippetsModule, PromptsModule, PostModule, IngestionModule, LlmModule, SheldulerModule, TelegramModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
