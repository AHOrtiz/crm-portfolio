import { ConflictException, Injectable } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto.js';
import { UpdateUsuarioDto } from './dto/update-usuario.dto.js';
import { Usuario } from './entities/usuario.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuariosRepo: Repository<Usuario>,
  ) {}
  async create(createUsuarioDto: CreateUsuarioDto) {
    const existe = await this.usuariosRepo.findOneBy({
      email: createUsuarioDto.email,
    });
    if (existe) {
      throw new ConflictException('El email ya está registrado');
    }
    const hash = await bcrypt.hash(createUsuarioDto.password, 10);
    const usuario = this.usuariosRepo.create({
      ...createUsuarioDto,
      password: hash,
    });
    const guardado = await this.usuariosRepo.save(usuario);
    const { password, ...seguro } = guardado;
    return seguro;
  }

  findAll() {
    return `This action returns all usuarios`;
  }

  findOne(id: number) {
    return `This action returns a #${id} usuario`;
  }

  update(id: number, updateUsuarioDto: UpdateUsuarioDto) {
    return `This action updates a #${id} usuario`;
  }

  remove(id: number) {
    return `This action removes a #${id} usuario`;
  }
}
