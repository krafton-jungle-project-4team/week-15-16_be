import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Public } from '../auth/decorators/public.decorator';
import { CommentsService } from './comments.service';
import { CommentResponseDto } from './dto/comment-response.dto';
import { CreateCommentDto } from './dto/create-comment.dto';
import { DeleteCommentResponseDto } from './dto/delete-comment-response.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';

@Controller()
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Post('posts/:postId/comments')
  create(
    @Param('postId', ParseIntPipe) postId: number,
    @CurrentUser('id') authorId: number,
    @Body() createCommentDto: CreateCommentDto,
  ): Promise<CommentResponseDto> {
    return this.commentsService.create(postId, authorId, createCommentDto);
  }

  @Public()
  @Get('posts/:postId/comments')
  findAllByPostId(
    @Param('postId', ParseIntPipe) postId: number,
  ): Promise<CommentResponseDto[]> {
    return this.commentsService.findAllByPostId(postId);
  }

  @Put('comments/:id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser('id') authorId: number,
    @Body() updateCommentDto: UpdateCommentDto,
  ): Promise<CommentResponseDto> {
    return this.commentsService.update(id, authorId, updateCommentDto);
  }

  @Delete('comments/:id')
  remove(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser('id') authorId: number,
  ): Promise<DeleteCommentResponseDto> {
    return this.commentsService.remove(id, authorId);
  }
}
