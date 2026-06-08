import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Tag } from './entities/tag.entity';

@Injectable()
export class TagsService {
  constructor(
    @InjectRepository(Tag)
    private readonly tagsRepository: Repository<Tag>,
  ) {}

  normalizeName(name: string): string {
    return name.trim().toLowerCase();
  }

  normalizeNames(names: string[] = []): string[] {
    return [...new Set(names.map((name) => this.normalizeName(name)))].filter(
      (name) => name.length > 0,
    );
  }

  async findOrCreateByNames(names: string[]): Promise<Tag[]> {
    const normalizedNames = this.normalizeNames(names);

    if (normalizedNames.length === 0) {
      return [];
    }

    const existingTags = await this.tagsRepository.find({
      where: {
        name: In(normalizedNames),
      },
    });
    const existingNames = new Set(existingTags.map((tag) => tag.name));
    const newTags = normalizedNames // 정규화 한 것에서 이미 존재하지 않은 것만 새로 생성
      .filter((name) => !existingNames.has(name))
      .map((name) => this.tagsRepository.create({ name }));
    const savedNewTags =
      newTags.length > 0 ? await this.tagsRepository.save(newTags) : [];

    return [...existingTags, ...savedNewTags];
  }
}
