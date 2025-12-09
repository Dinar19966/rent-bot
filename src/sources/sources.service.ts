import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class SourcesService {
    constructor(
        private readonly prisma: PrismaService,
    ) {}

    async createSourse(params: {
        type: SourseType,
        url?: string | null,
        title?: string | null,
        rawContent?: string | null,
        contentText?: string | null,
        meta: Record<string, any> | null,
        publishedAt?: Date | null,
    }) {
        const {
            type,
            url,
            title,
            rawContent,
            contentText,
            meta,
            publishedAt,
        } = params; 
    })
}
