import { Injectable } from '@nestjs/common';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';
import { Repository } from 'typeorm';
import { Movie } from './entities/movie.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class MoviesService {
  constructor(
    @InjectRepository(Movie)
    private moviesRepository: Repository<Movie>,
  ) {}

  create(createMovieDto: CreateMovieDto) {
    const newMovie = this.moviesRepository.create(createMovieDto);
    return this.moviesRepository.save(newMovie);
  }

  findAll() {
    return this.moviesRepository.find();
  }

  async findOne(id: number) {
    const movie = await this.moviesRepository.findOneBy({ id });
    if (!movie) {
      return { message: `Movie with ID ${id} not found.` };
    }
    return movie;
  }

  async update(id: number, updateMovieDto: UpdateMovieDto) {
    const movie = await this.moviesRepository.preload({
      id,
      ...updateMovieDto,
    });
    if (!movie) {
      return { message: `Movie with id ${id} not found.` };
    }
    return this.moviesRepository.save(movie);
  }

  async remove(id: number) {
    const movie = await this.moviesRepository.delete(id);
    if (movie.affected === 0) {
      return { message: `Movie with id ${id} not found.` };
    }
    return { message: `Movie with id ${id} has been deleted.` };
  }
}
