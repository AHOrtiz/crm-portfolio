import { Injectable } from '@nestjs/common';
import { CreateClienteDto } from './dto/create-cliente.dto.js';
import { UpdateClienteDto } from './dto/update-cliente.dto.js';

@Injectable()
export class ClientesService {
  private clientes = [
    { id: 1, nombre: 'Ana', empresa: 'Prueba', etapa: 'nuevo' },
    { id: 2, nombre: 'Pedro', empresa: 'El Sol', etapa: 'contactado' },
    { id: 3, nombre: 'Juan', empresa: 'Universidad', etapa: 'propuesta' },
  ];
  create(createClienteDto: CreateClienteDto) {
    return 'This action adds a new cliente';
  }

  findAll() {
    return this.clientes;
  }

  findOne(id: number) {
    return `This action returns a #${id} cliente`;
  }

  update(id: number, updateClienteDto: UpdateClienteDto) {
    return `This action updates a #${id} cliente`;
  }

  remove(id: number) {
    return `This action removes a #${id} cliente`;
  }
}
