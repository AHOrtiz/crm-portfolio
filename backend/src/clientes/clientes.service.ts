import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateClienteDto } from './dto/create-cliente.dto.js';
import { UpdateClienteDto } from './dto/update-cliente.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Cliente } from './entities/cliente.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class ClientesService {
  private clientes = [
    { id: 1, nombre: 'Ana', empresa: 'Prueba', etapa: 'nuevo' },
    { id: 2, nombre: 'Pedro', empresa: 'El Sol', etapa: 'contactado' },
    { id: 3, nombre: 'Juan', empresa: 'Universidad', etapa: 'propuesta' },
  ];

  constructor(
    @InjectRepository(Cliente)
    private readonly clientesRepo: Repository<Cliente>,
  ) {}
  create(createClienteDto: CreateClienteDto) {
    const cliente = this.clientesRepo.create(createClienteDto);
    return this.clientesRepo.save(cliente);
  }

  findAll() {
    return this.clientesRepo.find();
  }

  async findOne(id: number) {
    const cliente = await this.clientesRepo.findOneBy({ id });
    if (!cliente) {
      throw new NotFoundException(`Cliente con id ${id} no encontrado`);
    }
    return cliente;
  }

  async update(id: number, updateClienteDto: UpdateClienteDto) {
    const cliente = await this.findOne(id);
    Object.assign(cliente, updateClienteDto);
    return this.clientesRepo.save(cliente);
  }

  async remove(id: number) {
    const cliente = await this.findOne(id);
    return this.clientesRepo.remove(cliente);
  }
}
