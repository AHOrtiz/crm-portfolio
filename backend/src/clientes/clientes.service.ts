import { Injectable, NotFoundException } from '@nestjs/common';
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
    const nuevo = { id: Date.now(), ...createClienteDto };
    this.clientes = [...this.clientes, nuevo];
    return nuevo;
  }

  findAll() {
    return this.clientes;
  }

  findOne(id: number) {
    const cliente = this.clientes.find((c) => c.id === id);
    if (!cliente) {
      throw new NotFoundException(`Cliente con id ${id} no encontrado`);     
    }
     return cliente;
  }

  update(id: number, updateClienteDto: UpdateClienteDto) {
    return `This action updates a #${id} cliente`;
  }

  remove(id: number) {
    return `This action removes a #${id} cliente`;
  }
}
